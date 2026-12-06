<?php
/**
 * Public REST API — Aggregated Site Data
 * Serves pre-cached dynamic content with defense-in-depth filtering and CORS allowlist.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Vary: Origin');

$allowedOrigins = array_filter(array_map('trim', explode(',', getenv('CORS_ALLOWED_ORIGIN') ?: 'https://manniththalaisivan.com,https://www.manniththalaisivan.com')));
$requestOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($requestOrigin !== '') {
    $isLocalDev = (bool)preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#', $requestOrigin);
    if (in_array($requestOrigin, $allowedOrigins, true) || $isLocalDev) {
        header('Access-Control-Allow-Origin: ' . $requestOrigin);
    }
}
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

/**
 * Defense-in-depth sanitizer ensuring sensitive keys are never exposed,
 * even when serving a previously generated stale cache file.
 */
function sanitizePublicSitePayload(array $payload): array {
    if (isset($payload['settings']) && is_array($payload['settings'])) {
        foreach (array_keys($payload['settings']) as $key) {
            if ($key === 'admin_slug' || preg_match('/(secret|password|pass|token|private_key)/i', (string)$key)) {
                unset($payload['settings'][$key]);
            }
        }
    }
    return $payload;
}

$cacheFile = $backendDir . '/cache/site-data.json';

if (file_exists($cacheFile)) {
    $raw = file_get_contents($cacheFile);
    $decoded = json_decode($raw ?: '', true);
    if (is_array($decoded)) {
        echo json_encode(sanitizePublicSitePayload($decoded), JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// If cache file is absent or unreadable, trigger immediate rebuild
require_once $backendDir . '/config.php';
require_once $backendDir . '/db.php';
require_once $backendDir . '/cache_builder.php';

$payload = CacheBuilder::rebuild();
echo json_encode(sanitizePublicSitePayload($payload), JSON_UNESCAPED_UNICODE);
