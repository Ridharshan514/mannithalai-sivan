<?php
/**
 * Site Data Cache Builder — Manniththalai Sivan Kovil CMS
 * Aggregates all public dynamic content into a single ultra-fast JSON file.
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

class CacheBuilder {
    public static function rebuild(): array {
        // 1. Translations dictionary
        $transRows = Database::fetchAll("SELECT key_name, text_en, text_ta FROM translations");
        $enDict = [];
        $taDict = [];
        foreach ($transRows as $row) {
            $enDict[$row['key_name']] = $row['text_en'];
            $taDict[$row['key_name']] = $row['text_ta'];
        }

        // 2. Site settings (explicitly exclude security-sensitive keys such as admin_slug)
        $settingRows = Database::fetchAll(
            "SELECT setting_key, setting_value FROM site_settings WHERE setting_group != 'security' AND setting_key != 'admin_slug'"
        );
        $settings = [];
        foreach ($settingRows as $r) {
            $settings[$r['setting_key']] = $r['setting_value'];
        }

        // 3. Sections
        $sections = Database::fetchAll("SELECT section_key, label_en, label_ta, is_active, sort_order FROM page_sections ORDER BY sort_order ASC");

        // 4. Navigation
        $navigation = Database::fetchAll("SELECT name_key, label_en, label_ta, href, sort_order, is_visible FROM navigation_menu ORDER BY sort_order ASC");

        // 5. SEO Pages
        $seoRows = Database::fetchAll("SELECT page_key, meta_title, meta_description, keywords, og_image FROM seo_pages");
        $seo = [];
        foreach ($seoRows as $sr) {
            $seo[$sr['page_key']] = [
                'title'       => $sr['meta_title'],
                'description' => $sr['meta_description'],
                'keywords'    => $sr['keywords'],
                'ogImage'     => $sr['og_image']
            ];
        }

        // 6. Events & Festivals
        $events = Database::fetchAll("SELECT id, title_en, title_ta, event_date, description_en, description_ta, image_url, video_url, is_active, sort_order FROM events WHERE is_active = 1 ORDER BY event_date ASC, sort_order ASC");

        // 7. Gallery Albums & Featured Items
        $albums = Database::fetchAll("SELECT slug, title_en, title_ta, desc_en, desc_ta, cover_image, sort_order FROM gallery_albums ORDER BY sort_order ASC");
        $galleryItems = Database::fetchAll("SELECT id, album_slug, file_path, thumb_path, title_en, title_ta, alt_text, aspect_ratio, is_featured, sort_order FROM gallery_items ORDER BY sort_order ASC");

        // 8. Recent Blog Posts (Summary for homepage or widgets)
        $now = Database::getActiveDriver() === 'sqlite' ? "datetime('now')" : "NOW()";
        $recentBlog = Database::fetchAll("SELECT id, slug, title_en, title_ta, excerpt_en, excerpt_ta, featured_image, category, author_en, author_ta, read_time_min, published_at FROM blog_posts WHERE status = 'published' AND published_at <= {$now} ORDER BY published_at DESC LIMIT 6");

        $payload = [
            'version'      => time(),
            'generated_at' => date('c'),
            'settings'     => $settings,
            'translations' => [
                'en' => $enDict,
                'ta' => $taDict
            ],
            'sections'     => $sections,
            'navigation'   => $navigation,
            'seo'          => $seo,
            'events'       => $events,
            'gallery'      => [
                'albums' => $albums,
                'items'  => $galleryItems
            ],
            'recent_blog'  => $recentBlog
        ];

        // Write atomically
        $cacheFile = CACHE_DIR . '/site-data.json';
        $tempFile  = $cacheFile . '.tmp.' . uniqid();
        file_put_contents($tempFile, json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
        rename($tempFile, $cacheFile);

        return $payload;
    }
}
