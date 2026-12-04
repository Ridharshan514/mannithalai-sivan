# Manniththalai Sivan Kovil — Bilingual Heritage Web Platform & Custom CMS

A full-stack bilingual (English and Tamil) web platform and custom content management system built for **Manniththalai Sivan Kovil**, an ancient coral-stone Shaiva temple and protected archaeological monument in Pooneryn, Kilinochchi, Sri Lanka.

Live Website: [https://manniththalaisivan.com](https://manniththalaisivan.com)

> **Portfolio Repository Note**: This public repository is a sanitized portfolio edition prepared from the live production project. All production database credentials, private admin URL slugs, live database binaries, and server-specific verification tokens have been removed or replaced with environment-driven placeholders.

---

## 1. Purpose and Problem Solved

Cultural and religious heritage institutions often operate on shared hosting infrastructure (such as cPanel/Apache) without dedicated Node.js application servers or cloud budgets, yet still require:

- A fast, modern, mobile-responsive public frontend supporting both **English** and **Tamil** (`utf8mb4`).
- Rich visual storytelling, including curated WebP photo galleries, video headers, and interactive 3D sacred models.
- Self-service content updates (pooja timings, festival schedules, bilingual articles, gallery uploads, and SEO metadata) manageable by non-technical temple administrators without redeploying frontend code.

This project solves that constraint with a decoupled hybrid architecture: a **React + TypeScript + Vite SPA** hydrated from a **sub-10ms disk-cached PHP JSON API**, backed by a **zero-framework PHP 8 + MySQL/SQLite CMS** designed for standard shared hosting.

---

## 2. Key Features

- **Bilingual English / Tamil Support**: Dynamic translation hydration from the database merged with bundled static fallbacks (`LanguageContext.tsx`), persisted in `localStorage`.
- **Sub-10ms Cached Content Delivery**: Admin updates trigger atomic JSON cache regeneration (`backend/cache_builder.php`), allowing `/api/site-data.php` to stream pre-built payloads directly from disk.
- **Interactive 3D Sanctuary Scene**: WebGL rendering of `.glb` models (`shiva-kovil.glb`, `shiva-lingam.glb`, `nataraja.glb`) with Three.js, React Three Fiber, and automatic mobile performance scaling (`ShivaKovilScene.tsx`).
- **Curated Heritage Gallery**: Album-based WebP photo gallery with thumbnails, lazy loading, and admin upload support.
- **Bilingual Blog & Media Hub**: Paginated, searchable, category-filtered articles (`/api/blog.php`) edited via Quill.js in the CMS, plus YouTube/Vimeo embed support.
- **Custom Admin Control Panel**: 18-module PHP CMS managing translations, homepage section visibility/ordering, blog posts, gallery albums, events, hero videos, temple contact info, navigation menus, per-page SEO, security settings, and 1-click SQL/ZIP backups.
- **Security Hardening**: Prepared PDO queries, CSRF tokens, brute-force login lockouts, zero-dependency RFC 6238 TOTP 2FA, PHP GD WebP re-encoding (stripping EXIF metadata), and Apache `.htaccess` rules blocking script execution in `uploads/` and direct access to `backend/`.
- **Technical SEO**: Dynamic per-route meta tags (`useSEO.ts`), `hreflang` alternates, sitemap, and Schema.org JSON-LD (`HinduTemple`, `WebSite`, `BreadcrumbList`, `FAQPage`).

---

## 3. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Public Frontend** | React 18, TypeScript 5, Vite 5 (SWC), React Router DOM 6, Tailwind CSS 3, shadcn/ui (Radix UI), Framer Motion, Three.js (`@react-three/fiber`, `@react-three/drei`), Lucide React, TanStack React Query |
| **Admin Frontend** | Server-rendered PHP/HTML5, custom CSS/Vanilla JS, Quill.js 1.3.6 (CDN), Lucide Icons (unpkg CDN) |
| **Backend** | Native PHP 8.x (zero external Composer dependencies), PDO (`pdo_mysql`, `pdo_sqlite`), GD, Fileinfo, ZipArchive |
| **Database** | MySQL 8.x / MariaDB 10.x (production, InnoDB, `utf8mb4_unicode_ci`) with automatic SQLite 3 fallback for local development |
| **Web Server / Hosting** | Apache HTTP Server (`mod_rewrite`, `mod_headers`, `mod_deflate`, `mod_mime`) on cPanel shared hosting |
| **Testing & Tooling** | Vitest, Testing Library, jsdom, ESLint 9, PostCSS, Autoprefixer |

---

## 4. System Architecture

```mermaid
flowchart TB
    subgraph Client["Browser (Public Visitor)"]
        SPA["React + TypeScript SPA\n(Vite Bundle)"]
        Three["Three.js / R3F\n3D Scene (.glb)"]
        I18n["LanguageContext\n(EN / TA + localStorage)"]
        SPA --> Three
        SPA --> I18n
    end

    subgraph AdminBrowser["Browser (Temple Administrator)"]
        AdminUI["PHP Admin Panel\n(/admin-panel/ + Quill.js)"]
    end

    subgraph Apache["Apache HTTP Server (.htaccess)"]
        Router["SPA Fallback -> index.html\nScanner 404 Blocking\nGzip & Cache Headers"]
        SiteAPI["GET /api/site-data.php"]
        BlogAPI["GET /api/blog.php"]
        UploadAPI["POST /admin-panel/upload.php"]
    end

    subgraph Backend["Protected Backend (backend/ - HTTP Denied)"]
        Auth["Auth & RFC 6238 TOTP\n(auth_helper.php, totp.php)"]
        Cache["CacheBuilder\n(Atomic JSON Write)"]
        CacheFile[("backend/cache/site-data.json")]
        DBLayer["Database PDO Layer\n(db.php)"]
    end

    subgraph Storage["Data & Media Storage"]
        DB[("MySQL 8 / MariaDB\nor SQLite 3 Fallback\n(11 Tables)")]
        Uploads[("public/uploads/\n(WebP via GD, PHP Disabled)")]
        StaticMedia[("public/gallery/, videos/, models/")]
    end

    SPA -->|Static Assets| Router
    SPA -->|Hydrate Settings, EN/TA, Events, Gallery| SiteAPI
    SPA -->|Paginated / Slug Queries| BlogAPI
    SiteAPI -->|Stream Cached JSON| CacheFile
    SiteAPI -.->|Rebuild if Missing| Cache
    BlogAPI --> DBLayer
    AdminUI -->|Session + CSRF + TOTP| Auth
    AdminUI -->|CRUD Operations| DBLayer
    AdminUI -->|Rebuild Cache on Save| Cache
    AdminUI -->|Image/Video Upload| UploadAPI
    UploadAPI -->|GD WebP Conversion| Uploads
    Cache --> DBLayer
    Cache -->|Write Atomically| CacheFile
    DBLayer --> DB
    SPA --> StaticMedia
```

---

## 5. Project Directory Structure

```text
mannithalai-sivan/
├── backend/                     # Protected PHP core (HTTP access denied via .htaccess)
│   ├── .htaccess                # Blocks all direct web access
│   ├── auth_helper.php          # Session auth, lockout, CSRF, audit logging
│   ├── cache/                   # Generated runtime site-data.json cache (gitignored)
│   ├── cache_builder.php        # Aggregates DB tables into atomic JSON cache
│   ├── config.php               # Environment-driven DB, slug, and upload config
│   ├── db.php                   # PDO wrapper with MySQL -> SQLite fallback & auto-seed
│   ├── dump_seed.mjs            # Node.js ESM script to export TS data to JSON seeds
│   ├── parse_seed.py            # Python helper for translation seed extraction
│   ├── rebuild_cache_cli.php    # CLI cache rebuild utility
│   ├── schema.sql               # 11-table relational SQL schema
│   ├── seed.php                 # Schema initializer & default content seeder
│   ├── seed_gallery.json        # Initial gallery album/photo seed data
│   ├── seed_translations.json   # Initial EN/TA translation seed data
│   └── totp.php                 # Pure-PHP RFC 6238 TOTP 2FA implementation
├── public/
│   ├── .htaccess                # Apache SPA routing, security headers, Gzip, caching
│   ├── admin-panel/             # Sanitized PHP CMS (renamed to secret slug in production)
│   │   ├── assets/              # admin.css, admin.js
│   │   ├── backup.php           # 1-click SQL dump, media ZIP export, SQL restore
│   │   ├── blog.php / blog-edit.php
│   │   ├── events.php
│   │   ├── gallery.php
│   │   ├── index.php            # Admin dashboard
│   │   ├── login.php / logout.php
│   │   ├── navigation.php
│   │   ├── rebuild-cache.php
│   │   ├── sections.php
│   │   ├── security.php         # Password change, 2FA setup, audit trail
│   │   ├── seo.php
│   │   ├── temple-info.php
│   │   ├── translations.php
│   │   ├── upload.php           # Authenticated AJAX upload with GD WebP conversion
│   │   └── videos.php
│   ├── api/
│   │   ├── blog.php             # Public REST endpoint for blog listing & slugs
│   │   └── site-data.php        # Public REST endpoint streaming cached site JSON
│   ├── gallery/                 # Curated WebP gallery photos & thumbnails
│   ├── images/                  # Hero & static images
│   ├── models/                  # 3D .glb models (shiva-kovil, shiva-lingam, nataraja)
│   ├── uploads/                 # Runtime media uploads (.htaccess disables PHP)
│   ├── videos/                  # Hero background video
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── App.tsx                  # Root providers (QueryClient, Language, Router)
│   ├── components/              # Section components, 3D scene, decorative & premium UI
│   │   ├── 3d/                  # ShivaKovilScene.tsx, SceneOverlay.tsx
│   │   ├── decorative/          # GopuramFrame.tsx, KolamPattern.tsx
│   │   ├── premium/             # AmbientAudio, MagneticButton, ParallaxImage, RevealText
│   │   └── ui/                  # shadcn/ui (Radix UI) primitives
│   ├── contexts/
│   │   └── LanguageContext.tsx  # EN/TA state + /api/site-data.php hydration
│   ├── data/                    # Static fallback translations & gallery definitions
│   ├── hooks/                   # useSEO.ts, use-mobile.tsx, use-toast.ts
│   ├── pages/                   # Index, About, DivineLife, Gallery, Blog, NotFound
│   └── test/                    # Vitest setup and unit tests
├── .env.example                 # Environment variable template
├── index.html                   # Meta tags, Open Graph, JSON-LD Schema.org, Google Fonts
├── package.json
├── tailwind.config.ts
├── vite.config.ts               # Vite config + local PHP API dev middleware
└── vitest.config.ts
```

---

## 6. Frontend Architecture

- **Routing & Layout**: `src/App.tsx` wraps the application in `QueryClientProvider`, `LanguageProvider`, `TooltipProvider`, and `BrowserRouter`. Shared layout chrome (`Navigation`, `MobileBottomNav`, `Footer`, `ScrollProgress`, `Preloader`, `AmbientAudio`) is composed around page routes.
- **State & Data Hydration**: On mount, `LanguageProvider` (`src/contexts/LanguageContext.tsx`) fetches `/api/site-data.php`. If the backend is reachable, live CMS settings, translations, sections, events, and gallery records hydrate React state; otherwise, the SPA falls back gracefully to bundled static dictionaries (`src/data/translations.ts`, `src/data/galleryData.ts`).
- **3D Rendering**: `src/components/3d/ShivaKovilScene.tsx` loads `.glb` models via `useGLTF`, normalizes bounding boxes to fit the camera frustum, and switches between `DesktopScene3D` (shadows, stars, 6 lamps, incense/vibhuti particles) and `MobileScene3D` (reduced draw calls, lower DPR, no shadows) using `useIsMobile`.
- **Styling System**: Tailwind CSS with semantic CSS variables defined in `src/index.css` and mapped in `tailwind.config.ts`.

---

## 7. Backend Architecture

- **Zero-Dependency PHP 8**: Designed to run out-of-the-box on standard cPanel shared hosting without Composer or Node.js runtime requirements.
- **Dual-Path Resolution**: All public PHP entry points dynamically detect whether `backend/` sits inside `public_html/` or one directory above it (`config.php`, `site-data.php`, `blog.php`, `header.php`).
- **Read/Write Separation via Disk Cache**:
  - **Reads**: `/api/site-data.php` streams `backend/cache/site-data.json` via `readfile()`, avoiding database queries on normal page loads.
  - **Writes**: Every CMS mutation calls `CacheBuilder::rebuild()`, writing a temporary file and atomically replacing `site-data.json` with `rename()`.
- **Media Pipeline**: `public/admin-panel/upload.php` verifies authentication, CSRF token, real MIME type (`finfo`), and size limits (15 MB images, 60 MB videos), then converts uploaded images to WebP (quality 85) using PHP GD to reduce payload size and strip EXIF metadata.

---

## 8. Database Architecture

Defined in [`backend/schema.sql`](backend/schema.sql) for MySQL 8.x / MariaDB 10.x (with SQLite 3 compatibility transformations in `backend/seed.php`):

| Table | Purpose |
| :--- | :--- |
| `admin_users` | Admin credentials (`password_hash`), TOTP secret/enabled flag, failed attempt counter, lockout timestamp, last login |
| `site_settings` | Key-value store for temple name, contacts, pooja timings, map embed URL, hero video/image settings |
| `translations` | Bilingual (`text_en`, `text_ta`) UI strings grouped by category |
| `page_sections` | Homepage section activation flags and `sort_order` |
| `blog_posts` | Bilingual articles, HTML body, slug, category, tags, publish status (`published`/`draft`/`scheduled`), SEO fields |
| `events` | Festival and pooja calendar entries with dates and media |
| `gallery_albums` | Curated album chapters with bilingual titles and cover images |
| `gallery_items` | Photo records linked by `album_slug` (indexed), full/thumbnail paths, aspect ratio, featured flag |
| `seo_pages` | Per-route meta title, description, keywords, and Open Graph image |
| `navigation_menu` | Dynamic header navigation links and visibility |
| `activity_logs` | Security and CMS audit trail (`user_id`, `action`, `details`, `ip_address`, `created_at`) |

---

## 9. Authentication and Access Control

- **Scope**: Public routes and read APIs are anonymous. Write operations and CMS access are restricted to authenticated temple administrators (`admin_users`, single admin role).
- **Session Lifecycle (`backend/auth_helper.php`)**:
  - Custom session cookie (`kovil_admin_sess`) configured with `httponly: true`, `samesite: Strict`, and `secure: true` on HTTPS.
  - `session_regenerate_id(true)` on successful authentication to prevent session fixation.
  - Automatic logout after 30 minutes (`SESSION_LIFETIME = 1800`) of inactivity.
- **Brute-Force Protection**: 5 consecutive failed logins trigger a 15-minute account lockout (`locked_until`).
- **Two-Factor Authentication (`backend/totp.php`)**: Pure-PHP RFC 6238 TOTP (SHA-1, 6 digits, 30-second period, ±1 window clock-drift tolerance) compatible with Google Authenticator and Microsoft Authenticator.
- **CSRF & Audit Trail**: All admin POST forms and AJAX uploads validate a 64-hex-character session token via `hash_equals()`. Logins, failures, content edits, uploads, and backups are logged in `activity_logs`.

---

## 10. API Integrations and External Services

- **Google Maps Embed**: Embedded temple location map iframes and directions links (`Footer.tsx`, `VisitSection.tsx`, `DivineLife.tsx`).
- **YouTube & Vimeo**: Video links, `img.youtube.com` thumbnails (`Blog.tsx`), privacy-enhanced `youtube-nocookie.com/embed` and `player.vimeo.com/video` hero video support (`videos.php`).
- **Google Fonts**: `Outfit`, `Playfair Display`, `Cormorant Garamond`, `Quattrocento`, and `Source Sans 3`.
- **Pixabay CDN**: Ambient temple bell audio stream in `AmbientAudio.tsx`.
- **Quill.js CDN & unpkg CDN**: Rich-text editor (`cdn.quilljs.com`) and Lucide SVG icons (`unpkg.com`) used exclusively in the PHP admin panel.

---

## 11. Environment Variables and Configuration

See [`.env.example`](.env.example) for all supported backend environment variables:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `DB_DRIVER` | `sqlite` | `sqlite` for local zero-config dev, or `mysql` for production cPanel |
| `DB_HOST` | `localhost` | MySQL/MariaDB hostname |
| `DB_NAME` | `kovil_db` | Database name |
| `DB_USER` | `kovil_user` | Database user |
| `DB_PASS` | *(empty)* | Database password |
| `DB_CHARSET` | `utf8mb4` | Character set (must support Tamil Unicode) |
| `ADMIN_SLUG` | `admin-panel` | Admin directory slug (change to a random slug in production) |
| `ADMIN_DEFAULT_USER` | `admin` | Initial username created by `backend/seed.php` |
| `ADMIN_DEFAULT_PASSWORD` | *(placeholder)* | Initial password created by `backend/seed.php` |

---

## 12. Local Installation

### Prerequisites

- **Node.js** 18+ and **npm**
- **PHP** 8.1+ with `pdo_sqlite` (and optionally `gd`, `fileinfo`, `zip`, `pdo_mysql`) if running the PHP backend/CMS locally

### Setup

```bash
git clone https://github.com/<your-username>/mannithalai-sivan.git
cd mannithalai-sivan
npm install
```

---

## 13. Local Development

### Frontend Only (with Bundled Fallbacks & Dev Cache Middleware)

```bash
npm run dev
```

Starts the Vite dev server at `http://localhost:8080`. The custom `phpApiDevPlugin` middleware in `vite.config.ts` serves `backend/cache/site-data.json` (if present) for `/api/site-data.php` and `/api/blog.php`; otherwise, the SPA uses its bundled static translations and gallery data.

### Full Stack (Frontend + PHP Backend & Admin Panel)

1. Initialize the local SQLite database and generate the JSON cache:
   ```bash
   php backend/seed.php
   php backend/rebuild_cache_cli.php
   ```
2. Start PHP's built-in server pointing to `public/`:
   ```bash
   php -S localhost:8000 -t public
   ```
3. Access the admin panel at `http://localhost:8000/admin-panel/` and the API at `http://localhost:8000/api/site-data.php`.

---

## 14. Build and Testing

```bash
# Type-check and build production SPA bundle into dist/
npm run build

# Preview production build locally
npm run preview

# Run ESLint across TypeScript/React source files
npm run lint

# Run Vitest test suite
npm test
```

---

## 15. Database Setup and Seeding

- **SQLite (Local)**: Running `php backend/seed.php` with `DB_DRIVER=sqlite` automatically converts MySQL-specific clauses in `backend/schema.sql`, creates `backend/kovil_database.sqlite`, and seeds default settings, sections, navigation, bilingual translations, gallery albums, and an initial admin user.
- **MySQL / MariaDB (Production)**: Import `backend/schema.sql` into your database (or allow `Database::ensureSchema()` to run `seed.php` on first connection) after configuring `DB_DRIVER=mysql` and your database credentials in the server environment.

---

## 16. Security Considerations

- **Never commit real credentials**: `backend/config.php` reads credentials from environment variables; keep production secrets outside version control.
- **Rename the admin directory in production**: Rename `public/admin-panel/` to an unguessable slug, set `ADMIN_SLUG` to match, and update the corresponding `RewriteRule` in `public/.htaccess` and `Disallow` rule in `public/robots.txt`.
- **Keep `backend/` non-web-accessible**: Verify that `backend/.htaccess` is respected by Apache (or place `backend/` one directory above `public_html/`, which the codebase auto-detects).
- **Enable HTTPS**: Admin session cookies automatically enable the `Secure` flag when served over HTTPS.
- **Rotate default seed credentials**: Immediately change the initial admin password and enable TOTP 2FA via `security.php` after first login.

---

## 17. Future Improvements

- Migrate frontend data fetching in `LanguageContext.tsx` and `Blog.tsx` to fully leverage the already-configured `@tanstack/react-query` cache for background revalidation and optimistic updates.
- Align `security.php` QR rendering with `TOTP::getOtpAuthUrl()` using a local client-side QR generator instead of calling an undefined helper method.
- Replace the external Pixabay ambient audio stream in `AmbientAudio.tsx` with a self-hosted compressed audio asset.
- Expand Vitest unit and integration test coverage across bilingual routing, gallery filtering, and SEO hooks.

---

## License

This project is licensed under the [MIT License](LICENSE).
