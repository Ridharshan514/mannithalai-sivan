<?php
$pageTitle = '1-Click Backups & Restore';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$message = '';
$error = '';
$csrf = Auth::csrfToken();

// Handle POST Export Actions with CSRF protection (before headers sent)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && in_array($_POST['action'], ['download_sql', 'download_media'], true)) {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $type = $_POST['action'] === 'download_sql' ? 'sql' : 'media';

        if ($type === 'sql') {
            // SQL Database Dump
            $tables = ['admin_users', 'site_settings', 'translations', 'page_sections', 'blog_posts', 'events', 'gallery_albums', 'gallery_items', 'seo_pages', 'navigation_menu', 'activity_logs'];
            
            $sqlDump = "-- Manniththalai Sivan Kovil CMS — Database Backup\n";
            $sqlDump .= "-- Generated: " . date('Y-m-d H:i:s') . "\n\n";
            $sqlDump .= "SET FOREIGN_KEY_CHECKS = 0;\n\n";

            foreach ($tables as $table) {
                try {
                    $rows = Database::fetchAll("SELECT * FROM `{$table}`");
                    $sqlDump .= "-- --------------------------------------------------------\n";
                    $sqlDump .= "-- Table: `{$table}` (" . count($rows) . " rows)\n";
                    $sqlDump .= "-- --------------------------------------------------------\n";

                    foreach ($rows as $row) {
                        $keys = array_keys($row);
                        $escapedKeys = array_map(function($k) { return "`{$k}`"; }, $keys);
                        $escapedVals = array_map(function($val) {
                            if ($val === null) return 'NULL';
                            return Database::getConnection()->quote($val);
                        }, array_values($row));

                        $sqlDump .= "INSERT INTO `{$table}` (" . implode(', ', $escapedKeys) . ") VALUES (" . implode(', ', $escapedVals) . ");\n";
                    }
                    $sqlDump .= "\n";
                } catch (Exception $e) {
                    // Table may not exist or error
                }
            }

            $sqlDump .= "SET FOREIGN_KEY_CHECKS = 1;\n";

            Auth::logActivity($_SESSION['kovil_admin_id'], 'backup_sql', 'Downloaded SQL database dump');

            header('Content-Type: application/sql');
            header('Content-Disposition: attachment; filename="kovil_db_backup_' . date('Ymd_His') . '.sql"');
            header('Content-Length: ' . strlen($sqlDump));
            echo $sqlDump;
            exit;
        } elseif ($type === 'media') {
            // Media Uploads Zip
            if (!class_exists('ZipArchive')) {
                die('ZipArchive PHP extension is not enabled on this server.');
            }

            $zip = new ZipArchive();
            $zipFile = sys_get_temp_dir() . '/kovil_media_' . date('Ymd_His') . '.zip';

            if ($zip->open($zipFile, ZipArchive::CREATE | ZipArchive::OVERWRITE) === true) {
                $uploadsDir = UPLOADS_DIR;
                if (is_dir($uploadsDir)) {
                    $files = new RecursiveIteratorIterator(
                        new RecursiveDirectoryIterator($uploadsDir, RecursiveDirectoryIterator::SKIP_DOTS),
                        RecursiveIteratorIterator::LEAVES_ONLY
                    );

                    foreach ($files as $name => $file) {
                        if (!$file->isDir()) {
                            $filePath = $file->getRealPath();
                            $relativePath = substr($filePath, strlen($uploadsDir) + 1);
                            $zip->addFile($filePath, $relativePath);
                        }
                    }
                }
                $zip->close();

                Auth::logActivity($_SESSION['kovil_admin_id'], 'backup_media', 'Downloaded media zip archive');

                header('Content-Type: application/zip');
                header('Content-Disposition: attachment; filename="kovil_media_backup_' . date('Ymd_His') . '.zip"');
                header('Content-Length: ' . filesize($zipFile));
                readfile($zipFile);
                @unlink($zipFile);
                exit;
            }
        }
    }
}

// Handle SQL Restore Upload
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'restore_sql') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } elseif (!isset($_FILES['sql_file']) || $_FILES['sql_file']['error'] !== UPLOAD_ERR_OK) {
        $error = 'Please select a valid .sql backup file to restore.';
    } else {
        $fileContent = file_get_contents($_FILES['sql_file']['tmp_name']);
        if (empty($fileContent)) {
            $error = 'Uploaded file is empty.';
        } else {
            try {
                $pdo = Database::getConnection();
                $pdo->exec($fileContent);
                CacheBuilder::rebuild();
                Auth::logActivity($_SESSION['kovil_admin_id'], 'database_restored', 'Database restored from uploaded SQL dump');
                $message = 'Database restored successfully! Cache regenerated with restored data.';
            } catch (Exception $e) {
                $error = 'Database restore encountered an error: ' . $e->getMessage();
            }
        }
    }
}
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">1-Click Backups &amp; Disaster Recovery</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Safeguard temple data with instant database dumps and media archives.</p>
    </div>
</div>

<?php if (!empty($message)): ?>
    <div class="alert alert-success" style="margin-bottom: 20px;">
        <i data-lucide="check-circle"></i> <?= htmlspecialchars($message) ?>
    </div>
<?php endif; ?>

<?php if (!empty($error)): ?>
    <div class="alert alert-danger" style="margin-bottom: 20px;">
        <i data-lucide="alert-triangle"></i> <?= htmlspecialchars($error) ?>
    </div>
<?php endif; ?>

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
    <!-- Download Backups Card -->
    <div class="card">
        <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
            <i data-lucide="download"></i> Download Full Backups
        </h3>
        <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; margin-bottom: 20px;">
            Download complete snapshots of your temple website content anytime. Store them safely on your local computer or cloud drive.
        </p>

        <div style="display: flex; flex-direction: column; gap: 14px;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
                <div>
                    <strong style="color: #fff; font-size: 14px; display: block;">Database SQL Dump</strong>
                    <span style="font-size: 12px; color: var(--text-muted);">All translations, blog posts, events, albums &amp; settings</span>
                </div>
                <form method="POST" action="backup.php" style="margin: 0;">
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
                    <input type="hidden" name="action" value="download_sql">
                    <button type="submit" class="btn btn-primary" style="padding: 8px 16px;">
                        <i data-lucide="database"></i> Download .sql
                    </button>
                </form>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm);">
                <div>
                    <strong style="color: #fff; font-size: 14px; display: block;">Media Uploads Archive</strong>
                    <span style="font-size: 12px; color: var(--text-muted);">All uploaded photos, posters, and WebP media in a .zip</span>
                </div>
                <form method="POST" action="backup.php" style="margin: 0;">
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
                    <input type="hidden" name="action" value="download_media">
                    <button type="submit" class="btn btn-secondary" style="padding: 8px 16px;">
                        <i data-lucide="archive"></i> Download .zip
                    </button>
                </form>
            </div>
        </div>
    </div>

    <!-- Restore Database Card -->
    <div class="card">
        <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
            <i data-lucide="upload"></i> Restore Database Snapshot
        </h3>
        <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; margin-bottom: 20px;">
            Restore your database from a previously downloaded .sql dump file.
        </p>

        <form method="POST" action="backup.php" enctype="multipart/form-data" onsubmit="return confirm('WARNING: Restoring will overwrite existing database records with the backup file data. Continue?');">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
            <input type="hidden" name="action" value="restore_sql">

            <div class="form-group">
                <label class="form-label">Select .sql Backup File</label>
                <input type="file" name="sql_file" accept=".sql" class="form-control" required>
            </div>

            <div class="alert alert-danger" style="font-size: 12px; margin-bottom: 16px; background: rgba(239, 68, 68, 0.08); border-color: rgba(239, 68, 68, 0.2);">
                <i data-lucide="alert-circle" style="width: 16px; height: 16px; flex-shrink: 0;"></i>
                <span>Always download a fresh backup of your current database first before restoring.</span>
            </div>

            <button type="submit" class="btn btn-danger">
                <i data-lucide="refresh-cw"></i> Execute Database Restore
            </button>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>
