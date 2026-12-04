<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/cache_builder.php';

$res = CacheBuilder::rebuild();
echo "Cache rebuilt successfully! Generated at: " . $res['generated_at'] . "\n";
echo "Hero Image URL in cache: " . ($res['settings']['hero_image_url'] ?? 'not set') . "\n";
?>
