<?php
$pageTitle = 'Navigation Menu';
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
        $action = $_POST['action'] ?? 'save_all';

        if ($action === 'add_item') {
            $nameKey = trim($_POST['name_key'] ?? '');
            $labelEn = trim($_POST['label_en'] ?? '');
            $labelTa = trim($_POST['label_ta'] ?? '');
            $href = trim($_POST['href'] ?? '');
            $order = (int)($_POST['sort_order'] ?? 0);

            if (empty($nameKey)) {
                $nameKey = strtolower(preg_replace('/[^a-zA-Z0-9_-]/', '', $labelEn));
            }

            if (empty($labelEn) || empty($href)) {
                $error = 'Navigation label (EN) and Link (href) are required.';
            } else {
                Database::execute(
                    "INSERT INTO navigation_menu (name_key, label_en, label_ta, href, sort_order, is_visible) VALUES (?, ?, ?, ?, ?, 1)",
                    [$nameKey, $labelEn, $labelTa, $href, $order]
                );
                CacheBuilder::rebuild();
                Auth::logActivity($_SESSION['kovil_admin_id'], 'nav_item_added', "Added nav link: {$labelEn}");
                $message = "Navigation link '{$labelEn}' added.";
            }
        } elseif ($action === 'save_all') {
            $items = $_POST['nav'] ?? [];
            foreach ($items as $id => $item) {
                Database::execute(
                    "UPDATE navigation_menu SET label_en = ?, label_ta = ?, href = ?, sort_order = ?, is_visible = ? WHERE id = ?",
                    [
                        trim($item['label_en'] ?? ''),
                        trim($item['label_ta'] ?? ''),
                        trim($item['href'] ?? ''),
                        (int)($item['sort_order'] ?? 0),
                        !empty($item['is_visible']) ? 1 : 0,
                        (int)$id
                    ]
                );
            }
            CacheBuilder::rebuild();
            Auth::logActivity($_SESSION['kovil_admin_id'], 'nav_updated', 'Updated navigation menu items');
            $message = 'Navigation menu updated successfully!';
        } elseif ($action === 'delete') {
            $delId = (int)($_POST['id'] ?? 0);
            Database::execute("DELETE FROM navigation_menu WHERE id = ?", [$delId]);
            CacheBuilder::rebuild();
            Auth::logActivity($_SESSION['kovil_admin_id'], 'nav_deleted', "Deleted nav item #{$delId}");
            $message = 'Navigation item removed.';
        }
    }
}

$navItems = Database::fetchAll("SELECT * FROM navigation_menu ORDER BY sort_order ASC, id ASC");
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Website Navigation Menu</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Manage header and mobile menu links, bilingual labels, and target URLs.</p>
    </div>
    <div style="display: flex; gap: 10px;">
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('addNavModal').style.display='flex'">
            <i data-lucide="plus"></i> Add Link
        </button>
        <button type="button" class="btn btn-primary" onclick="document.getElementById('navForm').submit()">
            <i data-lucide="save"></i> Save Changes
        </button>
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

<form id="navForm" method="POST" action="navigation.php">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
    <input type="hidden" name="action" value="save_all">

    <div class="card" style="padding: 0; overflow: hidden;">
        <div class="table-responsive">
            <table class="table" style="margin: 0;">
                <thead>
                    <tr style="background: rgba(0,0,0,0.2);">
                        <th style="width: 70px; text-align: center;">Order</th>
                        <th>Identifier Key</th>
                        <th>Label (English)</th>
                        <th>Label (Tamil தமிழ்)</th>
                        <th>Target Link / Anchor</th>
                        <th style="width: 90px; text-align: center;">Visible</th>
                        <th style="width: 60px; text-align: center;">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($navItems)): ?>
                        <tr>
                            <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                                No navigation links configured. Click "Add Link" to create one.
                            </td>
                        </tr>
                    <?php else: ?>
                        <?php foreach ($navItems as $item): ?>
                        <tr>
                            <td style="text-align: center;">
                                <input type="number" name="nav[<?= $item['id'] ?>][sort_order]" value="<?= htmlspecialchars($item['sort_order']) ?>" class="form-control" style="width: 55px; text-align: center; margin: 0 auto; padding: 4px;">
                            </td>
                            <td>
                                <code style="color: var(--gold-light);"><?= htmlspecialchars($item['name_key']) ?></code>
                            </td>
                            <td>
                                <input type="text" name="nav[<?= $item['id'] ?>][label_en]" value="<?= htmlspecialchars($item['label_en']) ?>" class="form-control">
                            </td>
                            <td>
                                <input type="text" name="nav[<?= $item['id'] ?>][label_ta]" value="<?= htmlspecialchars($item['label_ta'] ?? '') ?>" class="form-control">
                            </td>
                            <td>
                                <input type="text" name="nav[<?= $item['id'] ?>][href]" value="<?= htmlspecialchars($item['href']) ?>" class="form-control" placeholder="/#about or /blog">
                            </td>
                            <td style="text-align: center;">
                                <input type="checkbox" name="nav[<?= $item['id'] ?>][is_visible]" value="1" <?= $item['is_visible'] ? 'checked' : '' ?> style="width: 18px; height: 18px; accent-color: var(--gold-primary);">
                            </td>
                            <td style="text-align: center;">
                                <button type="button" class="btn btn-danger" style="padding: 6px;" onclick="deleteNavItem(<?= $item['id'] ?>)">
                                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                                </button>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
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

<!-- Add Link Modal -->
<div id="addNavModal" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center; padding: 20px;">
    <div class="card" style="width: 100%; max-width: 480px; box-shadow: var(--shadow-xl); border-color: var(--border-gold);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 style="font-size: 18px; font-weight: 600; color: var(--gold-light);">Add Navigation Link</h3>
            <button type="button" onclick="document.getElementById('addNavModal').style.display='none'" style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 20px;">&times;</button>
        </div>

        <form method="POST" action="navigation.php">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
            <input type="hidden" name="action" value="add_item">

            <div class="form-group">
                <label class="form-label">Key Identifier (e.g. gallery)</label>
                <input type="text" name="name_key" class="form-control" placeholder="gallery">
            </div>

            <div class="form-group">
                <label class="form-label">Label (English) <span style="color: #f87171;">*</span></label>
                <input type="text" name="label_en" class="form-control" required placeholder="e.g. Gallery">
            </div>

            <div class="form-group">
                <label class="form-label">Label (Tamil தமிழ்)</label>
                <input type="text" name="label_ta" class="form-control" placeholder="எ.கா. படங்கள்">
            </div>

            <div class="form-group">
                <label class="form-label">Link (href) <span style="color: #f87171;">*</span></label>
                <input type="text" name="href" class="form-control" required placeholder="/#gallery or /blog">
            </div>

            <div class="form-group">
                <label class="form-label">Display Order</label>
                <input type="number" name="sort_order" class="form-control" value="0">
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('addNavModal').style.display='none'">Cancel</button>
                <button type="submit" class="btn btn-primary">Add Link</button>
            </div>
        </form>
    </div>
</div>

<!-- Delete Form -->
<form id="deleteNavForm" method="POST" action="navigation.php" style="display: none;">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
    <input type="hidden" name="action" value="delete">
    <input type="hidden" id="deleteNavId" name="id" value="">
</form>

<script>
function deleteNavItem(id) {
    if (confirm('Are you sure you want to remove this navigation link?')) {
        document.getElementById('deleteNavId').value = id;
        document.getElementById('deleteNavForm').submit();
    }
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
