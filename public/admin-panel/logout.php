<?php
/**
 * Logout Handler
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

Auth::logout();
header('Location: login.php');
exit;
