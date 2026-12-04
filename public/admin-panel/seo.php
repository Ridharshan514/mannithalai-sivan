<?php
$pageTitle = 'SEO & Meta Tags';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$message = '';
$error = '';
$csrf = Auth::csrfToken();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $seoList = $_POST['seo'] ?? [];
        $now = date('Y-m-d H:i:s');

        foreach ($seoList as $pageKey => $s) {
            Database::execute(
                "UPDATE seo_pages SET 
                    meta_title = ?,
                    meta_description = ?,
                    keywords = ?,
                    og_image = ?,
                    updated_at = ?
                WHERE page_key = ?",
                [
                    trim($s['title'] ?? ''),
                    trim($s['description'] ?? ''),
                    trim($s['keywords'] ?? ''),
                    trim($s['og_image'] ?? ''),
                    $now,
                    $pageKey
                ]
            );
        }

        CacheBuilder::rebuild();
        Auth::logActivity($_SESSION['kovil_admin_id'], 'seo_updated', 'Updated SEO metadata across pages');
        $message = 'SEO metadata updated successfully! Search crawler tags have been regenerated.';
    }
}

$pages = Database::fetchAll("SELECT * FROM seo_pages ORDER BY page_key ASC");
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Search Engine Optimization (SEO)</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Manage Google search titles, descriptions, keywords, and social share (OpenGraph) images per page.</p>
    </div>
    <button type="button" class="btn btn-primary" onclick="document.getElementById('seoForm').submit()">
        <i data-lucide="save"></i> Save SEO Settings
    </button>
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

<form id="seoForm" method="POST" action="seo.php">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">

    <div style="display: flex; flex-direction: column; gap: 24px;">
        <?php foreach ($pages as $p): ?>
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span class="badge badge-info" style="font-size: 13px; font-family: monospace; padding: 4px 10px;"><?= htmlspecialchars($p['page_key']) ?></span>
                    <strong style="color: #fff; font-size: 15px;">Page Route: /<?= htmlspecialchars($p['page_key'] === 'home' ? '' : $p['page_key']) ?></strong>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Meta Title (Google Browser Tab Title)</label>
                <input type="text" name="seo[<?= $p['page_key'] ?>][title]" class="form-control" value="<?= htmlspecialchars($p['meta_title'] ?? '') ?>">
            </div>

            <div class="form-group">
                <label class="form-label">Meta Description (Search result snippet)</label>
                <textarea name="seo[<?= $p['page_key'] ?>][description]" class="form-control" rows="2"><?= htmlspecialchars($p['meta_description'] ?? '') ?></textarea>
            </div>

            <div class="form-group">
                <label class="form-label">Keywords (Comma separated)</label>
                <input type="text" name="seo[<?= $p['page_key'] ?>][keywords]" class="form-control" value="<?= htmlspecialchars($p['keywords'] ?? '') ?>">
            </div>

            <div class="form-group" style="margin-top: 14px; margin-bottom: 0;">
                <label class="form-label">Social Share Image (OpenGraph / WhatsApp Preview)</label>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="og_image_<?= $p['page_key'] ?>" name="seo[<?= $p['page_key'] ?>][og_image]" class="form-control" value="<?= htmlspecialchars($p['og_image'] ?? '') ?>" placeholder="/assets/hero-temple.jpg">
                    <label class="btn btn-secondary" style="cursor: pointer; white-space: nowrap;">
                        <i data-lucide="upload"></i> Upload Image
                        <input type="file" accept="image/*" style="display: none;" onchange="uploadOgImage(this, 'og_image_<?= $p['page_key'] ?>')">
                    </label>
                </div>
            </div>
        </div>
        <?php endforeach; ?>

        <div style="display: flex; justify-content: flex-end;">
            <button type="submit" class="btn btn-primary" style="padding: 12px 32px;">
                <i data-lucide="save"></i> Save SEO Settings
            </button>
        </div>
    </div>
</form>

<script>
function uploadOgImage(input, targetInputId) {
    if (!input.files || !input.files[0]) return;
    var file = input.files[0];
    var formData = new FormData();
    formData.append('file', file);
    formData.append('csrf_token', '<?= $csrf ?>');

    fetch('upload.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            document.getElementById(targetInputId).value = data.url;
            if (window.admin) window.admin.toast('SEO preview image uploaded!', 'success');
        } else {
            alert('Upload error: ' + (data.error || 'Unknown error'));
        }
    });
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
