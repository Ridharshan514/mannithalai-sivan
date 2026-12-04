<?php
$pageTitle = 'Homepage Sections';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$message = '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $sections = $_POST['sections'] ?? [];

        foreach ($sections as $id => $s) {
            $isActive = !empty($s['is_active']) ? 1 : 0;
            $order = (int)($s['sort_order'] ?? 0);
            $labelEn = trim($s['label_en'] ?? '');
            $labelTa = trim($s['label_ta'] ?? '');

            Database::execute(
                "UPDATE page_sections SET is_active = ?, sort_order = ?, label_en = ?, label_ta = ? WHERE id = ?",
                [$isActive, $order, $labelEn, $labelTa, (int)$id]
            );
        }

        CacheBuilder::rebuild();
        Auth::logActivity($_SESSION['kovil_admin_id'], 'sections_updated', 'Homepage sections order and visibility updated');
        $message = 'Homepage sections updated successfully!';
    }
}

$sections = Database::fetchAll("SELECT * FROM page_sections ORDER BY sort_order ASC, id ASC");
$csrf = Auth::csrfToken();
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Homepage Section Management</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Toggle visibility and change the display order of sections on the homepage.</p>
    </div>
    <button type="button" class="btn btn-primary" onclick="document.getElementById('sectionsForm').submit()">
        <i data-lucide="save"></i> Save Changes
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

<form id="sectionsForm" method="POST" action="sections.php">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">

    <div class="card" style="padding: 0; overflow: hidden;">
        <div class="table-responsive">
            <table class="table" style="margin: 0;">
                <thead>
                    <tr style="background: rgba(0,0,0,0.2);">
                        <th style="width: 90px; text-align: center;">Order</th>
                        <th style="width: 140px;">Section ID</th>
                        <th>Title (English)</th>
                        <th>Title (Tamil தமிழ்)</th>
                        <th style="width: 120px; text-align: center;">Visibility</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($sections as $sec): ?>
                    <tr>
                        <td style="text-align: center;">
                            <input 
                                type="number" 
                                name="sections[<?= $sec['id'] ?>][sort_order]" 
                                value="<?= htmlspecialchars($sec['sort_order']) ?>" 
                                class="form-control" 
                                style="width: 70px; text-align: center; margin: 0 auto;"
                                min="0" 
                                max="99"
                            >
                        </td>
                        <td>
                            <code style="color: var(--gold-light); font-weight: 600;"><?= htmlspecialchars($sec['section_key']) ?></code>
                        </td>
                        <td>
                            <input 
                                type="text" 
                                name="sections[<?= $sec['id'] ?>][label_en]" 
                                value="<?= htmlspecialchars($sec['label_en'] ?? '') ?>" 
                                class="form-control"
                                placeholder="Section title..."
                            >
                        </td>
                        <td>
                            <input 
                                type="text" 
                                name="sections[<?= $sec['id'] ?>][label_ta]" 
                                value="<?= htmlspecialchars($sec['label_ta'] ?? '') ?>" 
                                class="form-control"
                                placeholder="பிரிவு தலைப்பு..."
                            >
                        </td>
                        <td style="text-align: center;">
                            <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; user-select: none;">
                                <input 
                                    type="checkbox" 
                                    name="sections[<?= $sec['id'] ?>][is_active]" 
                                    value="1" 
                                    <?= $sec['is_active'] ? 'checked' : '' ?>
                                    style="width: 18px; height: 18px; accent-color: var(--gold-primary);"
                                >
                                <span style="font-size: 13px; color: <?= $sec['is_active'] ? '#34d399' : '#f87171' ?>;">
                                    <?= $sec['is_active'] ? 'Active' : 'Hidden' ?>
                                </span>
                            </label>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </div>

    <div style="margin-top: 20px; display: flex; justify-content: flex-end;">
        <button type="submit" class="btn btn-primary" style="padding: 12px 24px;">
            <i data-lucide="save"></i> Save Changes
        </button>
    </div>
</form>

<?php require_once __DIR__ . '/footer.php'; ?>
