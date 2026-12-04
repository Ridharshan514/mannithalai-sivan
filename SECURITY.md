# Security Policy

## Scope

This public repository contains a sanitized portfolio version of the Manniththalai Sivan Kovil web application. Production database credentials, private admin URL slugs, live database files, and server-specific secrets have been excluded.

## Built-In Security Controls

- **Database Access**: All SQL queries use PHP PDO prepared statements (`PDO::ATTR_EMULATE_PREPARES => false`).
- **Authentication**: Admin sessions use `HttpOnly` and `SameSite=Strict` cookies (with `Secure` enabled over HTTPS), `session_regenerate_id(true)` on login, 30-minute inactivity timeout, `password_hash`/`password_verify`, brute-force lockout (5 attempts / 15-minute cooldown), and RFC 6238 TOTP two-factor authentication.
- **CSRF Protection**: State-changing admin forms and upload endpoints require per-session cryptographic CSRF tokens validated via `hash_equals()`.
- **Upload Hardening**: Uploaded images are validated via `finfo` MIME inspection, re-encoded to WebP via PHP GD to strip EXIF metadata, and stored in `public/uploads/` where Apache `.htaccess` rules disable PHP and script execution.
- **Directory Protection**: `backend/.htaccess` denies all direct HTTP access to PHP configuration, database files, and cache artifacts.

## Reporting a Vulnerability

If you discover a security vulnerability in this codebase or the live site, please do **not** open a public GitHub issue. Instead, report it privately to the repository maintainer with steps to reproduce and potential impact so it can be addressed responsibly.
