<?php
/**
 * Admin Panel Header & Layout Frame — Manniththalai Sivan Kovil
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

if (!defined('BACKEND_DIR')) {
    define('BACKEND_DIR', $backendDir);
}

Auth::requireAuth();

// Prevent search engine indexing and caching
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

$currentUser = Auth::user();
$currentScript = basename($_SERVER['PHP_SELF']);
$slug = ADMIN_SLUG;

if (!isset($pageTitle)) {
    $pageTitle = 'Control Panel';
}

function navActive($file, $current) {
    return $file === $current ? 'active' : '';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <title><?= htmlspecialchars($pageTitle) ?> — Manniththalai Sivan Kovil</title>
    <link rel="stylesheet" href="assets/admin.css">
    <!-- Lucide icons from cdn for crisp clean SVG icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body>

<div class="admin-wrapper">
    <!-- Sidebar Navigation -->
    <aside class="admin-sidebar">
        <div class="sidebar-header">
            <span class="om-symbol">ॐ</span>
            <div>
                <h2>மண்ணித்தலை சிவன்</h2>
                <small>Admin Control Panel</small>
            </div>
        </div>

        <nav class="sidebar-nav">
            <div class="nav-group-title">Overview</div>
            <a href="index.php" class="sidebar-link <?= navActive('index.php', $currentScript) ?>">
                <i data-lucide="layout-dashboard"></i> Dashboard
            </a>

            <div class="nav-group-title">Content Management</div>
            <a href="translations.php" class="sidebar-link <?= navActive('translations.php', $currentScript) ?>">
                <i data-lucide="languages"></i> Texts & Translations (EN/TA)
            </a>
            <a href="sections.php" class="sidebar-link <?= navActive('sections.php', $currentScript) ?>">
                <i data-lucide="layers"></i> Homepage Sections
            </a>
            <a href="blog.php" class="sidebar-link <?= in_array($currentScript, ['blog.php', 'blog-edit.php']) ? 'active' : '' ?>">
                <i data-lucide="newspaper"></i> Blog & Articles
            </a>
            <a href="gallery.php" class="sidebar-link <?= navActive('gallery.php', $currentScript) ?>">
                <i data-lucide="images"></i> Photo Gallery
            </a>
            <a href="events.php" class="sidebar-link <?= navActive('events.php', $currentScript) ?>">
                <i data-lucide="calendar"></i> Festivals & Poojas
            </a>
            <a href="videos.php" class="sidebar-link <?= navActive('videos.php', $currentScript) ?>">
                <i data-lucide="video"></i> Videos Hub
            </a>

            <div class="nav-group-title">Temple Setup</div>
            <a href="temple-info.php" class="sidebar-link <?= navActive('temple-info.php', $currentScript) ?>">
                <i data-lucide="landmark"></i> Temple Info & Contacts
            </a>
            <a href="seo.php" class="sidebar-link <?= navActive('seo.php', $currentScript) ?>">
                <i data-lucide="search"></i> SEO & Meta Tags
            </a>
            <a href="navigation.php" class="sidebar-link <?= navActive('navigation.php', $currentScript) ?>">
                <i data-lucide="menu"></i> Navigation Menu
            </a>

            <div class="nav-group-title">System & Security</div>
            <a href="security.php" class="sidebar-link <?= navActive('security.php', $currentScript) ?>">
                <i data-lucide="shield-check"></i> Security & 2FA
            </a>
            <a href="backup.php" class="sidebar-link <?= navActive('backup.php', $currentScript) ?>">
                <i data-lucide="database"></i> 1-Click Backups
            </a>
            <a href="/" target="_blank" class="sidebar-link">
                <i data-lucide="external-link"></i> View Live Site
            </a>
            <a href="logout.php" class="sidebar-link" style="color: #f87171;">
                <i data-lucide="log-out"></i> Sign Out
            </a>
        </nav>

        <div class="sidebar-footer">
            <span style="font-size: 11px; color: var(--text-muted);">v2.0 • Secured</span>
            <span style="font-size: 11px; color: var(--gold-primary);">Shiva ॐ</span>
        </div>
    </aside>

    <!-- Main Content Area -->
    <main class="admin-main">
        <header class="admin-topbar">
            <div class="topbar-left">
                <button class="menu-toggle" aria-label="Toggle navigation">
                    <i data-lucide="menu"></i>
                </button>
                <h1 style="font-size: 18px; font-weight: 600; color: var(--gold-light);"><?= htmlspecialchars($pageTitle) ?></h1>
            </div>
            <div class="topbar-right" style="display: flex; align-items: center; gap: 12px;">
                <span class="badge badge-success">● Connected</span>
                <span style="font-size: 13px; color: var(--text-muted);">
                    <i data-lucide="user" style="width: 14px; height: 14px; vertical-align: middle;"></i> 
                    <?= htmlspecialchars($currentUser['username'] ?? 'Admin') ?>
                </span>
            </div>
        </header>

        <div class="admin-body">
