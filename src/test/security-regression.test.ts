import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const rootDir = path.resolve(__dirname, "../..");
const readRepoFile = (relPath: string) => fs.readFileSync(path.join(rootDir, relPath), "utf-8");

describe("Security Hardening Regression Tests", () => {
  it("excludes security settings and admin_slug from public cache builder, seeder, and API output", () => {
    const cacheBuilder = readRepoFile("backend/cache_builder.php");
    expect(cacheBuilder).toContain("setting_group != 'security'");
    expect(cacheBuilder).toContain("setting_key != 'admin_slug'");

    const seed = readRepoFile("backend/seed.php");
    expect(seed).not.toContain("'admin_slug', ADMIN_SLUG");

    const siteDataApi = readRepoFile("public/api/site-data.php");
    expect(siteDataApi).toContain("sanitizePublicSitePayload");
    expect(siteDataApi).toContain("admin_slug");
    expect(siteDataApi).not.toContain("Access-Control-Allow-Origin: *");
  });

  it("never sends TOTP 2FA secrets to third-party QR image services", () => {
    const totp = readRepoFile("backend/totp.php");
    const securityPage = readRepoFile("public/admin-panel/security.php");

    expect(totp).not.toContain("api.qrserver.com");
    expect(totp).not.toContain("chart.googleapis.com");
    expect(securityPage).not.toContain("getQRCodeUrl");
    expect(securityPage).toContain("getOtpAuthUrl");
  });

  it("prevents raw unescaped HTML injection in the admin blog editor", () => {
    const blogEdit = readRepoFile("public/admin-panel/blog-edit.php");

    expect(blogEdit).not.toContain('<div id="editor_en"><?= $post[\'content_en\']');
    expect(blogEdit).not.toContain('<div id="editor_ta"><?= $post[\'content_ta\']');
    expect(blogEdit).toContain("JSON_HEX_TAG");
    expect(blogEdit).toContain("dangerouslyPasteHTML");
  });

  it("requires POST with CSRF validation for SQL and media backup exports", () => {
    const backup = readRepoFile("public/admin-panel/backup.php");

    expect(backup).not.toContain("$_GET['download']");
    expect(backup).toContain("Auth::verifyCsrf");
    expect(backup).toContain("download_sql");
    expect(backup).toContain("download_media");
  });

  it("enforces least-privilege permissions and commit SHA pinning in GitHub Actions CI", () => {
    const ci = readRepoFile(".github/workflows/ci.yml");

    expect(ci).toContain("permissions:\n  contents: read");
    const usesLines = ci.match(/uses:\s+[^\s]+/g) || [];
    expect(usesLines.length).toBeGreaterThanOrEqual(3);
    for (const line of usesLines) {
      expect(line).toMatch(/@[0-9a-f]{40}$/);
    }
  });
});
