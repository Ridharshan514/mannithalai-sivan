<?php
/**
 * Manual Cache Purge and Rebuild Endpoint
 */

$backendDir = null;
if (file_exists(dirname(__DIR__, 1) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 1) . '/backend';
} elseif (file_exists(dirname(__DIR__, 2) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 2) . '/backend';
} else {
    $backendDir = __DIR__ . '/../../backend';
}

require_once $backendDir . '/config.php';
require_once $backendDir . '/auth_helper.php';
require_once $backendDir . '/cache_builder.php';

Auth::requireAuth();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (Auth::verifyCsrf($token)) {
        CacheBuilder::rebuild();
        Auth::logActivity($_SESSION['kovil_admin_id'], 'cache_rebuilt', 'Manual cache purge and rebuild triggered');
    }
}

header('Location: index.php?rebuilt=1');
exit;
