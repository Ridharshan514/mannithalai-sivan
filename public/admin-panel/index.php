<?php
$pageTitle = 'Dashboard';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

// Fetch summary metrics
$countTranslations = Database::fetchOne("SELECT COUNT(*) as c FROM translations")['c'] ?? 0;
$countSections = Database::fetchOne("SELECT COUNT(*) as c FROM page_sections WHERE is_active = 1")['c'] ?? 0;
$countPosts = Database::fetchOne("SELECT COUNT(*) as c FROM blog_posts")['c'] ?? 0;
$countPhotos = Database::fetchOne("SELECT COUNT(*) as c FROM gallery_items")['c'] ?? 0;
$countAlbums = Database::fetchOne("SELECT COUNT(*) as c FROM gallery_albums")['c'] ?? 0;
$countEvents = Database::fetchOne("SELECT COUNT(*) as c FROM events WHERE is_active = 1")['c'] ?? 0;

// Recent Activity Logs
$logs = Database::fetchAll("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 10");

// Cache file status
$cacheFile = CACHE_DIR . '/site-data.json';
$cacheExists = file_exists($cacheFile);
$cacheTime = $cacheExists ? date('M d, Y H:i:s', filemtime($cacheFile)) : 'Not built yet';
$cacheSize = $cacheExists ? round(filesize($cacheFile) / 1024, 1) . ' KB' : '0 KB';

// Uploads directory status
$uploadsDir = UPLOADS_DIR;
$uploadsWritable = is_writable($uploadsDir);
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Welcome back, <?= htmlspecialchars($currentUser['username']) ?>!</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Manniththalai Sivan Kovil CMS — Live Content Management System</p>
    </div>
    <div style="display: flex; gap: 10px;">
        <a href="translations.php" class="btn btn-primary">
            <i data-lucide="edit-3"></i> Edit Texts (EN/TA)
        </a>
        <a href="blog-edit.php" class="btn btn-secondary">
            <i data-lucide="plus"></i> New Blog Article
        </a>
    </div>
</div>

<!-- Stats Grid -->
<div class="stats-grid">
    <div class="stat-card">
        <div class="stat-label">Bilingual Strings</div>
        <div class="stat-value"><?= number_format($countTranslations) ?></div>
        <div class="stat-desc">English &amp; Tamil texts</div>
    </div>
    <div class="stat-card">
        <div class="stat-label">Homepage Sections</div>
        <div class="stat-value"><?= number_format($countSections) ?></div>
        <div class="stat-desc">Active dynamic sections</div>
    </div>
    <div class="stat-card">
        <div class="stat-label">Blog &amp; Articles</div>
        <div class="stat-value"><?= number_format($countPosts) ?></div>
        <div class="stat-desc">Announcements &amp; history</div>
    </div>
    <div class="stat-card">
        <div class="stat-label">Gallery Photos</div>
        <div class="stat-value"><?= number_format($countPhotos) ?></div>
        <div class="stat-desc">Across <?= $countAlbums ?> photo albums</div>
    </div>
    <div class="stat-card">
        <div class="stat-label">Upcoming Events</div>
        <div class="stat-value"><?= number_format($countEvents) ?></div>
        <div class="stat-desc">Festivals &amp; poojas</div>
    </div>
</div>

<!-- Quick Shortcuts -->
<div class="card" style="margin-bottom: 24px;">
    <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px; color: var(--gold-light); display: flex; align-items: center; gap: 8px;">
        <i data-lucide="zap"></i> Quick Management Hub
    </h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
        <a href="translations.php" style="display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm); text-decoration: none; color: inherit; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--gold-primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-primary); flex-shrink: 0;">
                <i data-lucide="languages"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 14px; color: #fff;">Edit Site Texts</strong>
                <span style="font-size: 12px; color: var(--text-muted);">Change headings, labels &amp; notices</span>
            </div>
        </a>

        <a href="sections.php" style="display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm); text-decoration: none; color: inherit; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--gold-primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-primary); flex-shrink: 0;">
                <i data-lucide="layers"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 14px; color: #fff;">Homepage Sections</strong>
                <span style="font-size: 12px; color: var(--text-muted);">Toggle or reorder home blocks</span>
            </div>
        </a>

        <a href="gallery.php" style="display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm); text-decoration: none; color: inherit; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--gold-primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-primary); flex-shrink: 0;">
                <i data-lucide="image"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 14px; color: #fff;">Photo Gallery</strong>
                <span style="font-size: 12px; color: var(--text-muted);">Upload &amp; manage temple albums</span>
            </div>
        </a>

        <a href="videos.php" style="display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm); text-decoration: none; color: inherit; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--gold-primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-primary); flex-shrink: 0;">
                <i data-lucide="video"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 14px; color: #fff;">Videos Hub</strong>
                <span style="font-size: 12px; color: var(--text-muted);">YouTube embeds &amp; Hero video</span>
            </div>
        </a>

        <a href="temple-info.php" style="display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm); text-decoration: none; color: inherit; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--gold-primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-primary); flex-shrink: 0;">
                <i data-lucide="clock"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 14px; color: #fff;">Pooja Times &amp; Contacts</strong>
                <span style="font-size: 12px; color: var(--text-muted);">Schedule, phone &amp; bank accounts</span>
            </div>
        </a>

        <a href="backup.php" style="display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: var(--radius-sm); text-decoration: none; color: inherit; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--gold-primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: var(--gold-primary); flex-shrink: 0;">
                <i data-lucide="database"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 14px; color: #fff;">1-Click Backups</strong>
                <span style="font-size: 12px; color: var(--text-muted);">Download database &amp; media archive</span>
            </div>
        </a>
    </div>
</div>

<div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
    <!-- Recent Activity Audit Log -->
    <div class="card">
        <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px; color: var(--gold-light); display: flex; align-items: center; gap: 8px;">
            <i data-lucide="history"></i> Recent Activity Logs
        </h3>
        <?php if (empty($logs)): ?>
            <p style="color: var(--text-muted); font-size: 13px;">No activity logs recorded yet.</p>
        <?php else: ?>
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Action</th>
                            <th>Details</th>
                            <th>IP</th>
                            <th>Timestamp</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($logs as $l): ?>
                        <tr>
                            <td>
                                <span class="badge badge-info"><?= htmlspecialchars($l['action']) ?></span>
                            </td>
                            <td style="font-size: 13px; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <?= htmlspecialchars($l['details']) ?>
                            </td>
                            <td style="font-size: 12px; color: var(--text-muted);"><?= htmlspecialchars($l['ip_address'] ?? '-') ?></td>
                            <td style="font-size: 12px; color: var(--text-muted);"><?= htmlspecialchars($l['created_at']) ?></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        <?php endif; ?>
    </div>

    <!-- System Status & Diagnostics -->
    <div class="card">
        <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px; color: var(--gold-light); display: flex; align-items: center; gap: 8px;">
            <i data-lucide="server"></i> System Status
        </h3>

        <div style="display: flex; flex-direction: column; gap: 14px; font-size: 13px;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">Database Engine</span>
                <span class="badge badge-success"><?= strtoupper(Database::getActiveDriver()) ?> (PDO)</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">PHP Version</span>
                <span style="color: #fff; font-weight: 500;"><?= PHP_VERSION ?></span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">High-Speed Cache</span>
                <span style="color: #fff;"><?= $cacheSize ?> (<?= $cacheTime ?>)</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">Uploads Folder</span>
                <span>
                    <?php if ($uploadsWritable): ?>
                        <span class="badge badge-success">Writable</span>
                    <?php else: ?>
                        <span class="badge badge-danger">Not Writable</span>
                    <?php endif; ?>
                </span>
            </div>
            <div style="display: flex; justify-content: space-between; padding-top: 4px;">
                <span style="color: var(--text-muted);">Secret URL</span>
                <code style="background: rgba(0,0,0,0.4); padding: 2px 6px; border-radius: 4px; color: var(--gold-primary); font-size: 11px;">/<?= htmlspecialchars(ADMIN_SLUG) ?>/</code>
            </div>
        </div>

        <form method="POST" action="rebuild-cache.php" style="margin-top: 20px;">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(Auth::csrfToken()) ?>">
            <button type="submit" class="btn btn-secondary" style="width: 100%; justify-content: center; font-size: 12px;">
                <i data-lucide="refresh-cw" style="width: 14px; height: 14px;"></i> Purge &amp; Rebuild Cache
            </button>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>
