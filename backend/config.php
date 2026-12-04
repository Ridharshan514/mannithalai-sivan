<?php
/**
 * Master Configuration — Manniththalai Sivan Kovil CMS & Admin
 * Secure, deployable on Namecheap cPanel PHP 8.x + MySQL/MariaDB
 */

// Error reporting: Disabled on production for security; set to true if debugging
define('DEBUG_MODE', false);
if (DEBUG_MODE) {
    ini_set('display_errors', '1');
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', '0');
    error_reporting(0);
}

if (!defined('BACKEND_DIR')) {
    define('BACKEND_DIR', __DIR__);
}

// -------------------------------------------------------------
// Database Configuration
// -------------------------------------------------------------
// Set DB_DRIVER to 'mysql' for cPanel MySQL/MariaDB production,
// or 'sqlite' for zero-config local development.
define('DB_DRIVER', getenv('DB_DRIVER') ?: 'sqlite');

// MySQL credentials (configured via environment variables; never commit real secrets)
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_NAME', getenv('DB_NAME') ?: 'kovil_db');
define('DB_USER', getenv('DB_USER') ?: 'kovil_user');
define('DB_PASS', getenv('DB_PASS') ?: '');
define('DB_CHARSET', getenv('DB_CHARSET') ?: 'utf8mb4');

// SQLite fallback file path (used when DB_DRIVER is 'sqlite' or MySQL connection fails)
define('SQLITE_FILE', __DIR__ . '/kovil_database.sqlite');

// -------------------------------------------------------------
// Admin Panel Configuration
// -------------------------------------------------------------
// In production, replace this with a unique, unguessable URL slug
// matching the renamed directory inside public_html/.
define('ADMIN_SLUG', getenv('ADMIN_SLUG') ?: 'admin-panel');

// -------------------------------------------------------------
// Security & Authentication Settings
// -------------------------------------------------------------
define('SESSION_NAME', 'kovil_admin_sess');
define('SESSION_LIFETIME', 1800); // 30 minutes of inactivity auto-logout
define('MAX_LOGIN_ATTEMPTS', 5); // Lockout after 5 failed login attempts
define('LOCKOUT_TIME_SECONDS', 900); // 15 minutes lockout duration
define('CSRF_TOKEN_NAME', 'csrf_token_kovil');

// -------------------------------------------------------------
// Upload Limits & Paths
// -------------------------------------------------------------
define('MAX_IMAGE_SIZE_MB', 15);
define('MAX_VIDEO_SIZE_MB', 60);
define('UPLOAD_MAX_MB', 60); // Maximum allowed file upload in MB
define('VIDEO_WARN_MB', 20); // Advise user if video > 20MB to prefer YouTube/Vimeo embed
define('ALLOWED_IMAGE_EXTS', ['jpg', 'jpeg', 'png', 'webp', 'gif']);
define('ALLOWED_VIDEO_EXTS', ['mp4', 'webm']);

// Absolute directory paths with dynamic cPanel / public_html auto-detection
define('BACKEND_DIR', __DIR__);
define('CACHE_DIR', __DIR__ . '/cache');

if (is_dir(dirname(__DIR__) . '/uploads')) {
    // When backend/ is inside public_html (standard cPanel upload)
    define('ROOT_DIR', dirname(__DIR__));
    define('PUBLIC_DIR', dirname(__DIR__));
    define('UPLOADS_DIR', dirname(__DIR__) . '/uploads');
} elseif (is_dir(dirname(__DIR__) . '/public_html/uploads')) {
    // When backend/ is placed one level above public_html
    define('ROOT_DIR', dirname(__DIR__));
    define('PUBLIC_DIR', dirname(__DIR__) . '/public_html');
    define('UPLOADS_DIR', dirname(__DIR__) . '/public_html/uploads');
} elseif (is_dir(dirname(__DIR__) . '/public/uploads')) {
    // Local development workspace with /public folder
    define('ROOT_DIR', dirname(__DIR__));
    define('PUBLIC_DIR', dirname(__DIR__) . '/public');
    define('UPLOADS_DIR', dirname(__DIR__) . '/public/uploads');
} else {
    // Default fallback
    define('ROOT_DIR', dirname(__DIR__));
    define('PUBLIC_DIR', dirname(__DIR__));
    define('UPLOADS_DIR', dirname(__DIR__) . '/uploads');
}

// Ensure cache and upload directories exist
if (!is_dir(CACHE_DIR)) {
    @mkdir(CACHE_DIR, 0755, true);
}
if (!is_dir(UPLOADS_DIR)) {
    @mkdir(UPLOADS_DIR, 0755, true);
}
