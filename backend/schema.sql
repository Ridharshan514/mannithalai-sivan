-- -------------------------------------------------------------
-- Relational Schema: Manniththalai Sivan Kovil CMS
-- Designed for MySQL 8.x / MariaDB 10.x & SQLite 3
-- -------------------------------------------------------------

-- 1. Admin Users & Security
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(64) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    totp_secret VARCHAR(64) NULL,
    totp_enabled TINYINT(1) DEFAULT 0,
    failed_attempts INT DEFAULT 0,
    locked_until DATETIME NULL,
    last_login DATETIME NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. General Temple Settings & Contacts
CREATE TABLE IF NOT EXISTS site_settings (
    setting_key VARCHAR(64) PRIMARY KEY,
    setting_value LONGTEXT NULL,
    setting_group VARCHAR(32) DEFAULT 'general',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bilingual UI Translations Dictionary (English & Tamil)
CREATE TABLE IF NOT EXISTS translations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(128) NOT NULL UNIQUE,
    category VARCHAR(64) DEFAULT 'general',
    text_en TEXT NOT NULL,
    text_ta TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Homepage Section Ordering and Visibility
CREATE TABLE IF NOT EXISTS page_sections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section_key VARCHAR(64) NOT NULL UNIQUE,
    label_en VARCHAR(128) NOT NULL,
    label_ta VARCHAR(128) NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    sort_order INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Blog & News Articles (Bilingual with Media Embeds)
CREATE TABLE IF NOT EXISTS blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(191) NOT NULL UNIQUE,
    title_en VARCHAR(255) NOT NULL,
    title_ta VARCHAR(255) NOT NULL,
    excerpt_en TEXT NULL,
    excerpt_ta TEXT NULL,
    content_en LONGTEXT NULL,
    content_ta LONGTEXT NULL,
    featured_image VARCHAR(255) NULL,
    video_type VARCHAR(16) DEFAULT 'none', -- none, embed, upload
    video_url VARCHAR(500) NULL,
    category VARCHAR(64) DEFAULT 'news',
    tags VARCHAR(255) NULL,
    author_en VARCHAR(128) DEFAULT 'Manniththalai Sivan Kovil',
    author_ta VARCHAR(128) DEFAULT 'மண்ணித்தலை சிவன் கோவில்',
    read_time_min INT DEFAULT 5,
    status VARCHAR(16) DEFAULT 'published', -- published, draft, scheduled
    published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    meta_title VARCHAR(255) NULL,
    meta_description TEXT NULL,
    og_image VARCHAR(255) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Events & Festivals Calendar
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title_en VARCHAR(255) NOT NULL,
    title_ta VARCHAR(255) NOT NULL,
    event_date DATE NOT NULL,
    description_en TEXT NULL,
    description_ta TEXT NULL,
    image_url VARCHAR(255) NULL,
    video_url VARCHAR(500) NULL,
    is_active TINYINT(1) DEFAULT 1,
    sort_order INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Gallery Albums & Chapters
CREATE TABLE IF NOT EXISTS gallery_albums (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(64) NOT NULL UNIQUE,
    title_en VARCHAR(255) NOT NULL,
    title_ta VARCHAR(255) NOT NULL,
    desc_en TEXT NULL,
    desc_ta TEXT NULL,
    cover_image VARCHAR(255) NULL,
    sort_order INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Gallery Photos & Media Items
CREATE TABLE IF NOT EXISTS gallery_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    album_slug VARCHAR(64) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    thumb_path VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NULL,
    title_ta VARCHAR(255) NULL,
    alt_text VARCHAR(255) NULL,
    aspect_ratio VARCHAR(16) DEFAULT 'landscape', -- landscape, portrait, square
    is_featured TINYINT(1) DEFAULT 0,
    sort_order INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_album (album_slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Per-Page SEO Metadata
CREATE TABLE IF NOT EXISTS seo_pages (
    page_key VARCHAR(64) PRIMARY KEY, -- home, about, gallery, divineLife, blog
    meta_title VARCHAR(255) NOT NULL,
    meta_description TEXT NOT NULL,
    keywords TEXT NULL,
    og_image VARCHAR(255) NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Navigation Menu Items
CREATE TABLE IF NOT EXISTS navigation_menu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name_key VARCHAR(64) NOT NULL UNIQUE,
    label_en VARCHAR(64) NOT NULL,
    label_ta VARCHAR(64) NOT NULL,
    href VARCHAR(128) NOT NULL,
    sort_order INT DEFAULT 0,
    is_visible TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Security Audit & Activity Log
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    action VARCHAR(64) NOT NULL,
    details TEXT NULL,
    ip_address VARCHAR(45) NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
