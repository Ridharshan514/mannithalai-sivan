<?php
/**
 * Database Seed Script â€” Manniththalai Sivan Kovil CMS
 * Populates all tables with authentic temple content, bilingual strings, photos, and articles.
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

if (!function_exists('seedLog')) {
    function seedLog(string $msg): void {
        if (php_sapi_name() === 'cli') {
            seedLog(rtrim($msg) . "\n");
        }
    }
}


seedLog("Connecting to database...\n");
$pdo = Database::getConnection();
$driver = Database::getActiveDriver();
seedLog("Active driver: {$driver}\n");

// 1. Execute schema
seedLog("Creating tables from schema...\n");
$schemaSql = file_get_contents(__DIR__ . '/schema.sql');
$stmts = array_filter(array_map('trim', explode(';', $schemaSql)));

foreach ($stmts as $s) {
    if (empty($s)) continue;
    if ($driver === 'sqlite') {
        $clean = preg_replace('/ENGINE=InnoDB.*$/im', '', $s);
        $clean = preg_replace('/ON UPDATE CURRENT_TIMESTAMP/i', '', $clean);
        $clean = preg_replace('/INT AUTO_INCREMENT PRIMARY KEY/i', 'INTEGER PRIMARY KEY AUTOINCREMENT', $clean);
        $clean = preg_replace('/AUTO_INCREMENT/i', '', $clean);
        $clean = preg_replace('/,\s*INDEX\s+idx_\w+\s*\([^)]+\)/i', '', $clean);
        $clean = preg_replace('/COLLATE\s+utf8mb4_unicode_ci/i', '', $clean);
        $clean = preg_replace('/DEFAULT CHARSET=utf8mb4/i', '', $clean);
        $pdo->exec($clean);
    } else {
        $pdo->exec($s);
    }
}
seedLog("Tables verified!\n");

// Helper for date/time compatibility between MySQL and SQLite
function nowFunc($driver) {
    return $driver === 'sqlite' ? "datetime('now')" : "NOW()";
}
$now = nowFunc($driver);

// 2. Default Admin User
$adminUser = getenv('ADMIN_DEFAULT_USER') ?: 'admin';
$adminPass = getenv('ADMIN_DEFAULT_PASSWORD') ?: 'ChangeMe!LocalDev2026';
$passHash = password_hash($adminPass, PASSWORD_DEFAULT);

$existing = Database::fetchOne("SELECT id FROM admin_users WHERE username = ?", [$adminUser]);
if (!$existing) {
    Database::execute(
        "INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, {$now})",
        [$adminUser, $passHash]
    );
    seedLog("Created default admin user: {$adminUser}\n");
}

// 3. Site Settings
$settings = [
    ['temple_name_en', 'Manniththalai Sivan Kovil', 'general'],
    ['temple_name_ta', 'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯', 'general'],
    ['tagline_en', 'Protected Ancient Coral-Stone Shiva Sanctuary of Pooneryn', 'general'],
    ['tagline_ta', 'à®ªà¯‚à®¨à®•à®°à®¿à®¯à®¿à®©à¯ à®¤à¯Šà®©à¯à®®à¯ˆà®¯à®¾à®© à®•à¯‹à®±à¯ˆà®•à¯à®•à®²à¯ à®šà®¿à®µà®¾à®²à®¯à®®à¯', 'general'],
    ['address_en', 'Manniththalai, Pooneryn, Kilinochchi, Northern Province, Sri Lanka', 'contact'],
    ['address_ta', 'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ, à®ªà¯‚à®¨à®•à®°à®¿, à®•à®¿à®³à®¿à®¨à¯Šà®šà¯à®šà®¿, à®µà®Ÿ à®®à®¾à®•à®¾à®£à®®à¯, à®‡à®²à®™à¯à®•à¯ˆ', 'contact'],
    ['phone_1', '+94 77 123 4567', 'contact'],
    ['phone_2', '+94 21 228 1234', 'contact'],
    ['email', 'contact@manniththalaisivan.com', 'contact'],
    ['hours_en', 'Morning: 6:00 AM â€“ 12:30 PM | Evening: 4:30 PM â€“ 8:30 PM', 'contact'],
    ['hours_ta', 'à®•à®¾à®²à¯ˆ: 6:00 â€“ 12:30 | à®®à®¾à®²à¯ˆ: 4:30 â€“ 8:30', 'contact'],
    ['pooja_timings_en', 'Ushakkala: 6:30 AM | Ucchikala: 11:30 AM | Sayaratchai: 5:30 PM | Arthajama: 7:30 PM', 'contact'],
    ['pooja_timings_ta', 'à®‰à®·à®•à¯à®•à®¾à®² à®ªà¯‚à®œà¯ˆ: à®•à®¾à®²à¯ˆ 6:30 | à®‰à®šà¯à®šà®¿à®•à®¾à®² à®ªà¯‚à®œà¯ˆ: à®ªà®•à®²à¯ 11:30 | à®šà®¾à®¯à®°à®Ÿà¯à®šà¯ˆ à®ªà¯‚à®œà¯ˆ: à®®à®¾à®²à¯ˆ 5:30 | à®…à®°à¯à®¤à¯à®¤à®œà®¾à®® à®ªà¯‚à®œà¯ˆ: à®‡à®°à®µà¯ 7:30', 'contact'],
    ['map_coordinates', '9.5294,80.1256', 'contact'],
    ['map_embed_url', 'https://maps.google.com/maps?q=Manniththalai+Sivan+Kovil+Poonakary&t=&z=13&ie=UTF8&iwloc=&output=embed', 'contact'],
    ['hero_video_type', 'upload', 'hero'],
    ['hero_video_url', '/videos/hero-30s.mp4', 'hero'],
    ['hero_video_embed', '', 'hero'],
    ['hero_image_url', '/images/hero-temple.jpg', 'hero'],
    ['admin_slug', ADMIN_SLUG, 'security'],
    ['social_facebook', 'https://facebook.com', 'social'],
    ['social_youtube', 'https://youtube.com', 'social'],
    ['social_whatsapp', '+94771234567', 'social'],
];

foreach ($settings as [$k, $v, $g]) {
    $exists = Database::fetchOne("SELECT setting_key FROM site_settings WHERE setting_key = ?", [$k]);
    if (!$exists) {
        Database::execute("INSERT INTO site_settings (setting_key, setting_value, setting_group) VALUES (?, ?, ?)", [$k, $v, $g]);
    }
}
seedLog("Site settings seeded!\n");

// 4. Page Sections (Order and visibility)
$sections = [
    ['hero', 'Hero Video & Title', 'à®®à¯à®•à®ªà¯à®ªà¯ à®µà¯€à®Ÿà®¿à®¯à¯‹ & à®¤à®²à¯ˆà®ªà¯à®ªà¯', 1, 1],
    ['about', 'Temple Heritage & History', 'à®•à¯‹à®µà®¿à®²à¯ à®µà®°à®²à®¾à®±à¯ & à®¤à¯Šà®²à¯à®ªà¯Šà®°à¯à®³à¯', 1, 2],
    ['deities', 'Divine Sanctum & Deities', 'à®¤à¯†à®¯à¯à®µà¯€à®• à®šà®¨à¯à®¨à®¿à®¤à®¿à®•à®³à¯', 1, 3],
    ['pooja', 'Daily Sacred Poojas', 'à®¤à®¿à®©à®šà®°à®¿ à®¨à®¿à®¤à¯à®¤à®¿à®¯ à®ªà¯‚à®œà¯ˆà®•à®³à¯', 1, 4],
    ['festivals', 'Festivals & Annual Chariot', 'à®¤à®¿à®°à¯à®µà®¿à®´à®¾à®•à¯à®•à®³à¯ & à®¤à¯‡à®°à¯à®¤à¯à®¤à®¿à®°à¯à®µà®¿à®´à®¾', 1, 5],
    ['threed', '3D Interactive Kovil Sanctuary', '3D à®®à¯à®ªà¯à®ªà®°à®¿à®®à®¾à®£ à®•à¯‹à®µà®¿à®²à¯ à®•à®¾à®Ÿà¯à®šà®¿', 1, 6],
    ['gallery', 'Curated Heritage Gallery', 'à®ªà¯à®©à®¿à®¤ à®µà®°à®²à®¾à®±à¯à®±à¯à®ªà¯ à®ªà¯à®•à¯ˆà®ªà¯à®ªà®Ÿà®™à¯à®•à®³à¯', 1, 7],
    ['visit', 'Pilgrimage & Coastal Route', 'à®ªà¯à®©à®¿à®¤ à®¯à®¾à®¤à¯à®¤à®¿à®°à¯ˆ & à®…à®®à¯ˆà®µà®¿à®Ÿà®®à¯', 1, 8],
    ['blog', 'Latest Articles & Videos', 'à®šà¯†à®¯à¯à®¤à®¿à®•à®³à¯ & à®•à®¾à®£à¯Šà®³à®¿à®•à®³à¯', 1, 9]
];

foreach ($sections as [$secKey, $lblEn, $lblTa, $active, $order]) {
    $exists = Database::fetchOne("SELECT id FROM page_sections WHERE section_key = ?", [$secKey]);
    if (!$exists) {
        Database::execute(
            "INSERT INTO page_sections (section_key, label_en, label_ta, is_active, sort_order) VALUES (?, ?, ?, ?, ?)",
            [$secKey, $lblEn, $lblTa, $active, $order]
        );
    }
}
seedLog("Page sections seeded!\n");

// 5. Navigation Menu
$navItems = [
    ['home', 'Home', 'à®®à¯à®•à®ªà¯à®ªà¯', '/', 1, 1],
    ['about', 'Temple History', 'à®µà®°à®²à®¾à®±à¯', '/about', 2, 1],
    ['divine-life', 'Spiritual Legacy', 'à®ªà®¾à®°à®®à¯à®ªà®°à®¿à®¯à®®à¯', '/divine-life', 3, 1],
    ['gallery', 'Heritage Gallery', 'à®ªà®Ÿà®™à¯à®•à®³à¯', '/gallery', 4, 1],
    ['blog', 'Blog & Media', 'à®šà¯†à®¯à¯à®¤à®¿à®•à®³à¯', '/blog', 5, 1],
];

foreach ($navItems as [$key, $en, $ta, $href, $order, $vis]) {
    $exists = Database::fetchOne("SELECT id FROM navigation_menu WHERE name_key = ?", [$key]);
    if (!$exists) {
        Database::execute(
            "INSERT INTO navigation_menu (name_key, label_en, label_ta, href, sort_order, is_visible) VALUES (?, ?, ?, ?, ?, ?)",
            [$key, $en, $ta, $href, $order, $vis]
        );
    }
}
seedLog("Navigation menu seeded!\n");

// 6. Translations Dictionary
$transFile = __DIR__ . '/seed_translations.json';
if (file_exists($transFile)) {
    $rawTrans = json_decode(file_get_contents($transFile), true);
    $enDict = $rawTrans['en'] ?? [];
    $taDict = $rawTrans['ta'] ?? [];
    $allKeys = array_unique(array_merge(array_keys($enDict), array_keys($taDict)));

    $transCount = 0;
    foreach ($allKeys as $k) {
        $valEn = $enDict[$k] ?? '';
        $valTa = $taDict[$k] ?? '';
        
        $cat = 'general';
        if (str_starts_with($k, 'nav.')) $cat = 'navigation';
        elseif (str_starts_with($k, 'hero.')) $cat = 'hero';
        elseif (str_starts_with($k, 'about.')) $cat = 'about';
        elseif (str_starts_with($k, 'research.')) $cat = 'research';
        elseif (str_starts_with($k, 'deities.')) $cat = 'deities';
        elseif (str_starts_with($k, 'festivals.')) $cat = 'festivals';
        elseif (str_starts_with($k, 'pooja.')) $cat = 'pooja';
        elseif (str_starts_with($k, 'gallery.')) $cat = 'gallery';
        elseif (str_starts_with($k, 'visit.')) $cat = 'visit';
        elseif (str_starts_with($k, 'footer.')) $cat = 'footer';
        elseif (str_starts_with($k, 'divineLife.')) $cat = 'divineLife';

        $exists = Database::fetchOne("SELECT id FROM translations WHERE key_name = ?", [$k]);
        if (!$exists) {
            Database::execute(
                "INSERT INTO translations (key_name, category, text_en, text_ta) VALUES (?, ?, ?, ?)",
                [$k, $cat, $valEn, $valTa]
            );
            $transCount++;
        }
    }
    seedLog("Seeded {$transCount} translation strings!\n");
}

// 7. Blog Posts (from Blog.tsx)
$articles = [
    [
        'manniththalai-shiva-kovil-amazing-lanka',
        'Manniththalai Shiva Kovil â€” Amazing Lanka',
        'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯ â€” à®…à®®à¯‡à®¸à®¿à®™à¯ à®²à®™à¯à®•à®¾',
        'Ruins of old Shiva kovil can be found 12 km along the sandy road on the Jaffna sand bar. Declared a protected archaeological monument on 12 June 2015.',
        'à®¯à®¾à®´à¯à®ªà¯à®ªà®¾à®£ à®®à®£à¯à®Ÿà¯ˆà®¤à¯à®¤à¯€à®µà®¿à®©à¯ 22 à®•à®¿.à®®à¯€ à®¨à¯€à®³à®®à®¾à®© à®®à®£à®²à¯ à®ªà®¾à®¤à¯ˆà®¯à®¿à®²à¯ 12 à®•à®¿.à®®à¯€ à®¤à¯Šà®²à¯ˆà®µà®¿à®²à¯ à®‡à®¨à¯à®¤ à®ªà®´à®™à¯à®•à®¾à®² à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à®¿à®©à¯ à®‡à®Ÿà®¿à®ªà®¾à®Ÿà¯à®•à®³à¯ à®•à®¾à®£à®ªà¯à®ªà®Ÿà¯à®•à®¿à®©à¯à®±à®©. 2015 à®œà¯‚à®©à¯ 12 à®…à®©à¯à®±à¯ à®ªà®¾à®¤à¯à®•à®¾à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿ à®¤à¯Šà®²à¯à®²à®¿à®¯à®²à¯ à®¨à®¿à®©à¯ˆà®µà¯à®šà¯à®šà®¿à®©à¯à®©à®®à®¾à®• à®…à®±à®¿à®µà®¿à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯.',
        '<p>Ruins of an ancient Shiva temple can be found 12 km along the sandy coastal road on the Jaffna-Poonakary sand spit. Remains of this historic kovil are now being preserved with a dedicated shelter structure covering the foundation stones.</p><p>Built with sea coral stone masonry and early Chola-Pallava architecture, the site was surveyed by Prof. P. Pushparatnam of the University of Jaffna and officially gazetted as a Protected Archaeological Monument on 12 June 2015.</p>',
        '<p>à®¯à®¾à®´à¯à®ªà¯à®ªà®¾à®£ à®®à®£à®²à¯ à®ªà®¾à®¤à¯ˆà®¯à®¿à®²à¯ 12 à®•à®¿.à®®à¯€ à®¤à¯Šà®²à¯ˆà®µà®¿à®²à¯ à®…à®®à¯ˆà®¨à¯à®¤à¯à®³à¯à®³ à®‡à®¨à¯à®¤ à®ªà®´à®™à¯à®•à®¾à®² à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à®¿à®©à¯ à®‡à®Ÿà®¿à®ªà®¾à®Ÿà¯à®•à®³à¯ à®¤à¯Šà®²à¯à®ªà¯Šà®°à¯à®³à¯ à®¤à¯à®±à¯ˆà®¯à®¿à®©à®°à®¾à®²à¯ à®ªà®¾à®¤à¯à®•à®¾à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿà¯ à®µà®°à¯à®•à®¿à®©à¯à®±à®©.</p><p>à®•à®Ÿà®²à¯ à®•à¯‹à®±à¯ˆà®•à¯à®•à®²à¯ à®®à®±à¯à®±à¯à®®à¯ à®ªà®´à®™à¯à®•à®¾à®² à®šà¯à®Ÿà¯à®šà¯†à®™à¯à®•à®±à¯à®•à®³à®¾à®²à¯ à®•à®Ÿà¯à®Ÿà®ªà¯à®ªà®Ÿà¯à®Ÿ à®‡à®•à¯à®•à¯‹à®µà®¿à®²à¯ 2015 à®œà¯‚à®©à¯ 12 à®…à®©à¯à®±à¯ à®¤à¯Šà®²à¯à®ªà¯Šà®°à¯à®³à¯ à®¤à®¿à®£à¯ˆà®•à¯à®•à®³à®¤à¯à®¤à®¾à®²à¯ à®ªà®¾à®¤à¯à®•à®¾à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿ à®¨à®¿à®©à¯ˆà®µà¯à®šà¯à®šà®¿à®©à¯à®©à®®à®¾à®• à®ªà®¿à®°à®•à®Ÿà®©à®ªà¯à®ªà®Ÿà¯à®¤à¯à®¤à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯.</p>',
        '/assets/ruins-01.jpg',
        'none',
        '',
        'archaeology',
        'archaeology, heritage, monument',
        'Amazing Lanka Editorial',
        'à®…à®®à¯‡à®¸à®¿à®™à¯ à®²à®™à¯à®•à®¾ à®†à®šà®¿à®°à®¿à®¯à®°à¯',
        5,
        'published',
        '2020-10-25 00:00:00'
    ],
    [
        'manniththalai-shiva-aalayam-noolaham-wiki',
        'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®†à®²à®¯à®®à¯ â€” Noolaham Wiki',
        'à®¨à®¿à®±à¯à®µà®©à®®à¯:à®•à®¿à®³à®¿ / à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®†à®²à®¯à®®à¯ â€” à®¨à¯‚à®²à®•à®®à¯',
        'The Manniththalai Sivan Kovil wiki page on Noolaham â€” a Tamil knowledge archive documenting the historical and archaeological details of this ancient Shaiva shrine in Pooneryn.',
        'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à®¿à®©à¯ à®¤à®®à®¿à®´à¯ à®µà®¿à®•à¯à®•à®¿ à®ªà®•à¯à®•à®®à¯ â€” à®‡à®¨à¯à®¤ à®ªà®£à¯à®Ÿà¯ˆà®¯ à®šà¯ˆà®µ à®†à®²à®¯à®¤à¯à®¤à®¿à®©à¯ à®µà®°à®²à®¾à®±à¯à®±à¯ à®®à®±à¯à®±à¯à®®à¯ à®¤à¯Šà®²à¯à®²à®¿à®¯à®²à¯ à®µà®¿à®µà®°à®™à¯à®•à®³à¯ˆ à®†à®µà®£à®ªà¯à®ªà®Ÿà¯à®¤à¯à®¤à¯à®®à¯ à®¤à®®à®¿à®´à¯ à®…à®±à®¿à®µà¯ à®•à®¾à®ªà¯à®ªà®•à®®à¯.',
        '<p>The Manniththalai Sivan Kovil record on Noolaham documents the templeâ€™s historical origins, regional cultural significance, and the archaeological rediscovery in Pooneryn.</p>',
        '<p>à®¨à¯‚à®²à®•à®®à¯ à®¨à®¿à®±à¯à®µà®©à®¤à¯à®¤à®¿à®©à¯ à®†à®µà®£à®•à¯ à®•à®¾à®ªà¯à®ªà®•à®¤à¯à®¤à®¿à®²à¯ à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à®¿à®©à¯ à®µà®°à®²à®¾à®±à¯à®±à¯à®¤à¯ à®¤à¯Šà®©à¯à®®à¯ˆ à®®à®±à¯à®±à¯à®®à¯ à®•à®²à¯à®µà¯†à®Ÿà¯à®Ÿà¯ à®†à®¤à®¾à®°à®™à¯à®•à®³à¯ à®ªà®¤à®¿à®µà¯ à®šà¯†à®¯à¯à®¯à®ªà¯à®ªà®Ÿà¯à®Ÿà¯à®³à¯à®³à®©.</p>',
        '/assets/kovil-01.jpg',
        'none',
        '',
        'history',
        'history, wiki, noolaham',
        'Noolaham Contributors',
        'à®¨à¯‚à®²à®•à®®à¯ à®ªà®™à¯à®•à®³à®¿à®ªà¯à®ªà®¾à®³à®°à¯à®•à®³à¯',
        6,
        'published',
        '2018-03-15 00:00:00'
    ],
    [
        'manniththalai-sivan-kovil-virakesari',
        'Manniththalai Sivan Kovil â€” Virakesari Feature',
        'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯ â€” à®µà¯€à®°à®•à¯‡à®šà®°à®¿ à®šà®¿à®±à®ªà¯à®ªà¯à®šà¯ à®šà¯†à®¯à¯à®¤à®¿',
        'Virakesari report on the ancient Manniththalai Sivan Kovil â€” covering the archaeological discovery by Prof. Pushparatnam, coral-stone architecture and monument protection.',
        'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯ à®ªà®±à¯à®±à®¿à®¯ à®µà¯€à®°à®•à¯‡à®šà®°à®¿ à®šà¯†à®¯à¯à®¤à®¿ â€” à®ªà¯‡à®°à®¾. à®ªà¯à®¸à¯à®ªà®°à®Ÿà¯à®£à®¤à¯à®¤à®¿à®©à¯ à®¤à¯Šà®²à¯à®²à®¿à®¯à®²à¯ à®•à®£à¯à®Ÿà¯à®ªà®¿à®Ÿà®¿à®ªà¯à®ªà¯, à®•à¯‹à®±à¯ˆà®•à¯à®•à®²à¯ à®•à®Ÿà¯à®Ÿà®Ÿà®•à¯à®•à®²à¯ˆ à®®à®±à¯à®±à¯à®®à¯ à®•à¯‹à®µà®¿à®²à®¿à®©à¯ à®ªà®¾à®¤à¯à®•à®¾à®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®Ÿ à®¨à®¿à®©à¯ˆà®µà¯à®šà¯à®šà®¿à®©à¯à®© à®…à®¨à¯à®¤à®¸à¯à®¤à¯.',
        '<p>Virakesari national Tamil daily comprehensive report on the historic excavation, Chola architectural traditions, and the preservation initiatives undertaken by local devotees and archaeologists.</p>',
        '<p>à®µà¯€à®°à®•à¯‡à®šà®°à®¿ à®¨à®¾à®³à®¿à®¤à®´à®¿à®²à¯ à®µà¯†à®³à®¿à®¯à®¾à®© à®µà®¿à®°à®¿à®µà®¾à®© à®šà¯†à®¯à¯à®¤à®¿ à®…à®±à®¿à®•à¯à®•à¯ˆ â€” à®šà¯‹à®´à®°à¯ à®•à®¾à®² à®•à®Ÿà¯à®Ÿà®Ÿà®•à¯à®•à®²à¯ˆà®¯à¯à®®à¯ à®ªà¯‚à®¨à®•à®°à®¿ à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®ªà®•à¯à®¤à®¿à®¯à®¿à®©à¯ à®¤à¯Šà®©à¯à®®à¯ˆà®¯à¯à®®à¯ à®ªà®±à¯à®±à®¿à®¯ à®®à¯à®´à¯à®®à¯ˆà®¯à®¾à®© à®µà®¿à®ªà®°à®®à¯.</p>',
        '/assets/kovil-13.jpg',
        'none',
        '',
        'history',
        'news, virakesari, media',
        'Virakesari Correspondent',
        'à®µà¯€à®°à®•à¯‡à®šà®°à®¿ à®¨à®¿à®°à¯à®ªà®°à¯',
        7,
        'published',
        '2017-08-10 00:00:00'
    ],
    [
        'manniththalai-siva-temple-lanka-pradeepa',
        'Manniththalai Siva Temple â€” Lanka Pradeepa',
        'à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯ â€” à®²à®™à¯à®•à®¾ à®ªà®¿à®°à®¤à¯€à®ªà®¾ à®†à®¯à¯à®µà¯',
        'The ruined Manniththalai Siva Temple near Pooneryn is believed to have been built about 300 years ago, reflecting Tevakostam, Karnakkutu and Chola-era architectural traditions.',
        'à®ªà¯‚à®¨à®•à®°à®¿ à®…à®°à¯à®•à¯‡ à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®•à®¿à®°à®¾à®®à®¤à¯à®¤à®¿à®²à¯ à®…à®®à¯ˆà®¨à¯à®¤à¯à®³à¯à®³ à®‡à®¨à¯à®¤ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯ à®šà¯à®®à®¾à®°à¯ 300 à®†à®£à¯à®Ÿà¯à®•à®³à¯à®•à¯à®•à¯ à®®à¯à®©à¯à®ªà¯ à®•à®Ÿà¯à®Ÿà®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à®¾à®•à®•à¯ à®•à®°à¯à®¤à®ªà¯à®ªà®Ÿà¯à®•à®¿à®±à®¤à¯. à®šà¯‹à®´à®°à¯ à®•à®¾à®² à®•à®Ÿà¯à®Ÿà®Ÿà®•à¯à®•à®²à¯ˆà®¯à¯ˆ à®ªà®¿à®°à®¤à®¿à®ªà®²à®¿à®•à¯à®•à®¿à®±à®¤à¯.',
        '<p>Detailed structural and archaeological critique by Lanka Pradeepa, examining the unique sea-coral bonding mortar, pillar carvings, and coastal topography.</p>',
        '<p>à®²à®™à¯à®•à®¾ à®ªà®¿à®°à®¤à¯€à®ªà®¾ à®¤à¯Šà®²à¯à®ªà¯Šà®°à¯à®³à¯ à®†à®¯à¯à®µà¯à®•à¯ à®•à®Ÿà¯à®Ÿà¯à®°à¯ˆ â€” à®•à¯‹à®±à¯ˆà®•à¯à®•à®²à¯ à®•à®Ÿà¯à®Ÿà®®à¯ˆà®ªà¯à®ªà¯ à®®à®±à¯à®±à¯à®®à¯ à®¤à¯‚à®£à¯ à®µà¯‡à®²à¯ˆà®ªà¯à®ªà®¾à®Ÿà¯à®•à®³à¯ à®ªà®±à¯à®±à®¿à®¯ à®µà®¿à®°à®¿à®µà®¾à®© à®†à®¯à¯à®µà¯.</p>',
        '/assets/ruins-03.jpg',
        'none',
        '',
        'architecture',
        'architecture, chola, research',
        'Lanka Pradeepa Correspondent',
        'à®²à®™à¯à®•à®¾ à®ªà®¿à®°à®¤à¯€à®ªà®¾ à®¨à®¿à®°à¯à®ªà®°à¯',
        6,
        'published',
        '2022-04-13 00:00:00'
    ]
];

foreach ($articles as $a) {
    $exists = Database::fetchOne("SELECT id FROM blog_posts WHERE slug = ?", [$a[0]]);
    if (!$exists) {
        Database::execute(
            "INSERT INTO blog_posts (slug, title_en, title_ta, excerpt_en, excerpt_ta, content_en, content_ta, featured_image, video_type, video_url, category, tags, author_en, author_ta, read_time_min, status, published_at) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            $a
        );
    }
}
seedLog("Blog articles seeded!\n");

// 8. Gallery Albums and Photos
$galleryFile = __DIR__ . '/seed_gallery.json';
if (file_exists($galleryFile)) {
    $gData = json_decode(file_get_contents($galleryFile), true);
    
    // Seed albums
    $albums = $gData['albums'] ?? [];
    $order = 1;
    foreach ($albums as $alb) {
        $exists = Database::fetchOne("SELECT id FROM gallery_albums WHERE slug = ?", [$alb['id']]);
        if (!$exists) {
            Database::execute(
                "INSERT INTO gallery_albums (slug, title_en, title_ta, desc_en, desc_ta, cover_image, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)",
                [$alb['id'], $alb['titleEn'], $alb['titleTa'], $alb['descEn'], $alb['descTa'], $alb['cover'], $order++]
            );
        }
    }
    seedLog("Gallery albums seeded (" . count($albums) . ")!\n");

    // Seed photos
    $photos = $gData['photos'] ?? [];
    $pCount = 0;
    foreach ($photos as $p) {
        $exists = Database::fetchOne("SELECT id FROM gallery_items WHERE file_path = ?", [$p['src']]);
        if (!$exists) {
            Database::execute(
                "INSERT INTO gallery_items (album_slug, file_path, thumb_path, title_en, title_ta, alt_text, aspect_ratio, is_featured, sort_order) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [
                    $p['eventGroup'],
                    $p['src'],
                    $p['thumb'],
                    $p['titleEn'],
                    $p['titleTa'],
                    $p['titleEn'] . ' - Manniththalai Sivan Kovil',
                    $p['aspectRatio'],
                    !empty($p['featured']) ? 1 : 0,
                    $pCount
                ]
            );
            $pCount++;
        }
    }
    seedLog("Gallery photos seeded ({$pCount})!\n");
}

// 9. SEO Pages
$seoPages = [
    [
        'home',
        'Manniththalai Sivan Kovil | Ancient Shiva Temple Sri Lanka | Pooneryn, Kilinochchi',
        'Manniththalai Sivan Kovil â€” Sri Lanka\'s ancient coral-stone Shiva temple in Pooneryn, Kilinochchi. Protected archaeological monument (2015). Daily poojas, festivals & Kumbabishekam. à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯.',
        'Manniththalai Sivan Kovil, Sivan Kovil Sri Lanka, Jaffna kovil, Kilinochchi kovil, Hindu temple Sri Lanka, Shiva temple Sri Lanka, Pooneryn temple, à®®à®£à¯à®£à®¿à®¤à¯à®¤à®²à¯ˆ à®šà®¿à®µà®©à¯ à®•à¯‹à®µà®¿à®²à¯',
        '/images/hero-temple.jpg'
    ],
    [
        'about',
        'About Manniththalai Sivan Kovil | History & Architecture | Pooneryn, Sri Lanka',
        'Learn about the ancient history and Chola-era coral-stone architecture of Manniththalai Sivan Kovil â€” a protected archaeological monument in Pooneryn, Kilinochchi, Sri Lanka.',
        'Manniththalai Kovil history, Pooneryn temple history, Chola architecture Sri Lanka, coral stone temple, Prof Pushparatnam, Jaffna archaeology',
        '/images/hero-temple.jpg'
    ],
    [
        'gallery',
        'Heritage Photo Gallery | Manniththalai Sivan Kovil | Sacred Festivals & Drone Views',
        'Explore the authentic photo archive of Manniththalai Sivan Kovil â€” Maha Kumbhabhishekham, Ther chariot processions, cultural stage dramas, Yagasala havans, and aerial drone views.',
        'Manniththalai Kovil photos, Kumbhabhishekham photos, Pooneryn temple gallery, Ther festival photos, Jaffna kovil drone view',
        '/images/hero-temple.jpg'
    ],
    [
        'divineLife',
        'Spiritual Legacy & Divine Presence | Manniththalai Sivan Kovil',
        'Explore the sacred legends, spiritual sanctity, and unbroken devotional traditions of Manniththalai Sivan Kovil in Pooneryn.',
        'Manniththalai spiritual legacy, Pooneryn Hindu worship, Shiva bhakti Sri Lanka, coral temple deities',
        '/images/hero-temple.jpg'
    ],
    [
        'blog',
        'Blog & Media Coverage | Manniththalai Sivan Kovil | Articles & Video Archive',
        'Official media reports, archaeological research articles, press coverage, and video documentary archive about Manniththalai Sivan Kovil in Pooneryn, Kilinochchi.',
        'Manniththalai Kovil news, Pooneryn archaeological reports, Virakesari Manniththalai, Amazing Lanka Sivan Kovil, temple video documentary',
        '/images/hero-temple.jpg'
    ]
];

foreach ($seoPages as [$pk, $title, $desc, $kw, $og]) {
    $exists = Database::fetchOne("SELECT page_key FROM seo_pages WHERE page_key = ?", [$pk]);
    if (!$exists) {
        Database::execute(
            "INSERT INTO seo_pages (page_key, meta_title, meta_description, keywords, og_image) VALUES (?, ?, ?, ?, ?)",
            [$pk, $title, $desc, $kw, $og]
        );
    }
}
seedLog("SEO presets seeded!\n");

// 10. Initial Site Data Cache Rebuild
seedLog("Generating pre-cached site-data.json...\n");
require_once __DIR__ . '/cache_builder.php';
CacheBuilder::rebuild();
seedLog("Database and cache fully initialized successfully!\n");
