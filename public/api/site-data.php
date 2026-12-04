<?php
/**
 * Public REST API — Aggregated Site Data
 * Serves pre-cached dynamic content for instant <10ms response times.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Cache-Control: public, max-age=30, stale-while-revalidate=120');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$backendDir = null;
if (file_exists(dirname(__DIR__, 1) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 1) . '/backend';
} elseif (file_exists(dirname(__DIR__, 2) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 2) . '/backend';
} else {
    $backendDir = __DIR__ . '/../../backend';
}

$cacheFile = $backendDir . '/cache/site-data.json';

if (file_exists($cacheFile)) {
    // Stream directly from disk cache for maximum performance
    readfile($cacheFile);
    exit;
}

// If cache file is absent, trigger immediate rebuild
require_once $backendDir . '/config.php';
require_once $backendDir . '/db.php';
require_once $backendDir . '/cache_builder.php';

$payload = CacheBuilder::rebuild();
echo json_encode($payload, JSON_UNESCAPED_UNICODE);
