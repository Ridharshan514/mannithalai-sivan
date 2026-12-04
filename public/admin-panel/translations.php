<?php
$pageTitle = 'Texts & Translations (EN / TA)';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$message = '';
$error = '';

// Handle Single or Batch Update via POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $action = $_POST['action'] ?? 'save_all';

        if ($action === 'add_key') {
            $keyName = trim($_POST['new_key_name'] ?? '');
            $category = trim($_POST['new_category'] ?? 'general');
            $enVal = trim($_POST['new_text_en'] ?? '');
            $taVal = trim($_POST['new_text_ta'] ?? '');

            if (empty($keyName)) {
                $error = 'Translation key name is required.';
            } else {
                $exists = Database::fetchOne("SELECT id FROM translations WHERE key_name = ?", [$keyName]);
                if ($exists) {
                    $error = "Translation key '{$keyName}' already exists.";
                } else {
                    $now = date('Y-m-d H:i:s');
                    Database::execute(
                        "INSERT INTO translations (key_name, category, text_en, text_ta, updated_at) VALUES (?, ?, ?, ?, ?)",
                        [$keyName, $category, $enVal, $taVal, $now]
                    );
                    CacheBuilder::rebuild();
                    Auth::logActivity($_SESSION['kovil_admin_id'], 'translation_added', "Added key {$keyName}");
                    $message = "Translation key '{$keyName}' added successfully.";
                }
            }
        } elseif ($action === 'save_all') {
            $entries = $_POST['translations'] ?? [];
            $now = date('Y-m-d H:i:s');
            $updatedCount = 0;

            foreach ($entries as $id => $vals) {
                $enVal = $vals['en'] ?? '';
                $taVal = $vals['ta'] ?? '';
                Database::execute(
                    "UPDATE translations SET text_en = ?, text_ta = ?, updated_at = ? WHERE id = ?",
                    [$enVal, $taVal, $now, (int)$id]
                );
                $updatedCount++;
            }

            CacheBuilder::rebuild();
            Auth::logActivity($_SESSION['kovil_admin_id'], 'translations_updated', "Updated {$updatedCount} translation strings");
            $message = "Saved {$updatedCount} translations successfully and updated the live site!";
        }
    }
}

// Filters & Query
$selectedCategory = $_GET['category'] ?? 'all';
$search = trim($_GET['q'] ?? '');

// Get distinct category groups
$categories = Database::fetchAll("SELECT DISTINCT category FROM translations ORDER BY category ASC");

// Build query
$where = [];
$params = [];

if ($selectedCategory !== 'all' && !empty($selectedCategory)) {
    $where[] = "category = ?";
    $params[] = $selectedCategory;
}

if (!empty($search)) {
    $where[] = "(key_name LIKE ? OR text_en LIKE ? OR text_ta LIKE ?)";
    $like = "%{$search}%";
    $params[] = $like;
    $params[] = $like;
    $params[] = $like;
}

$sql = "SELECT * FROM translations";
if (!empty($where)) {
    $sql .= " WHERE " . implode(" AND ", $where);
}
$sql .= " ORDER BY category ASC, key_name ASC";

$translations = Database::fetchAll($sql, $params);
$csrf = Auth::csrfToken();
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Website Texts &amp; Bilingual Content</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Edit all English and Tamil texts side-by-side. Changes reflect instantly on the live site.</p>
    </div>
    <div style="display: flex; gap: 10px;">
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('addKeyModal').style.display='flex'">
            <i data-lucide="plus"></i> Add New Key
        </button>
        <button type="button" class="btn btn-primary" onclick="document.getElementById('translationsForm').submit()">
            <i data-lucide="save"></i> Save All Changes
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

<!-- Filter & Search Bar -->
<div class="card" style="margin-bottom: 20px; padding: 16px;">
    <form method="GET" action="translations.php" style="display: flex; gap: 14px; flex-wrap: wrap; align-items: center;">
        <div style="flex: 1; min-width: 200px;">
            <input 
                type="text" 
                name="q" 
                class="form-control" 
                placeholder="Search text or key name..." 
                value="<?= htmlspecialchars($search) ?>"
            >
        </div>
        <div style="width: 200px;">
            <select name="category" class="form-control" onchange="this.form.submit()">
                <option value="all">All Categories (<?= count($categories) ?>)</option>
                <?php foreach ($categories as $c): ?>
                    <option value="<?= htmlspecialchars($c['category']) ?>" <?= $selectedCategory === $c['category'] ? 'selected' : '' ?>>
                        <?= htmlspecialchars(ucfirst($c['category'])) ?>
                    </option>
                <?php endforeach; ?>
            </select>
        </div>
        <button type="submit" class="btn btn-secondary">
            <i data-lucide="search"></i> Filter
        </button>
        <?php if (!empty($search) || $selectedCategory !== 'all'): ?>
            <a href="translations.php" class="btn btn-secondary" style="color: var(--text-muted);">Reset</a>
        <?php endif; ?>
    </form>
</div>

<!-- Translations Table Form -->
<form id="translationsForm" method="POST" action="translations.php?category=<?= urlencode($selectedCategory) ?>&q=<?= urlencode($search) ?>">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
    <input type="hidden" name="action" value="save_all">

    <div class="card" style="padding: 0; overflow: hidden;">
        <div class="table-responsive">
            <table class="table" style="margin: 0;">
                <thead>
                    <tr style="background: rgba(0,0,0,0.2);">
                        <th style="width: 220px;">Key &amp; Category</th>
                        <th>English Content</th>
                        <th>Tamil Content (தமிழ்)</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($translations)): ?>
                        <tr>
                            <td colspan="3" style="text-align: center; padding: 40px; color: var(--text-muted);">
                                No translation keys found matching your criteria.
                            </td>
                        </tr>
                    <?php else: ?>
                        <?php foreach ($translations as $t): ?>
                        <?php 
                            $isLong = strlen($t['text_en']) > 80 || strlen($t['text_ta']) > 80 || strpos($t['text_en'], "\n") !== false;
                        ?>
                        <tr>
                            <td style="vertical-align: top; padding-top: 16px;">
                                <strong style="display: block; font-family: monospace; font-size: 13px; color: var(--gold-light);">
                                    <?= htmlspecialchars($t['key_name']) ?>
                                </strong>
                                <span class="badge badge-info" style="margin-top: 6px; font-size: 11px;">
                                    <?= htmlspecialchars($t['category']) ?>
                                </span>
                            </td>
                            <td style="vertical-align: top;">
                                <?php if ($isLong): ?>
                                    <textarea 
                                        name="translations[<?= $t['id'] ?>][en]" 
                                        class="form-control" 
                                        rows="3" 
                                        placeholder="English text..."
                                        style="font-size: 13px; line-height: 1.5;"
                                    ><?= htmlspecialchars($t['text_en']) ?></textarea>
                                <?php else: ?>
                                    <input 
                                        type="text" 
                                        name="translations[<?= $t['id'] ?>][en]" 
                                        class="form-control" 
                                        value="<?= htmlspecialchars($t['text_en']) ?>"
                                        placeholder="English text..."
                                        style="font-size: 13px;"
                                    >
                                <?php endif; ?>
                            </td>
                            <td style="vertical-align: top;">
                                <?php if ($isLong): ?>
                                    <textarea 
                                        name="translations[<?= $t['id'] ?>][ta]" 
                                        class="form-control" 
                                        rows="3" 
                                        placeholder="தமிழ் உரை..."
                                        style="font-size: 13px; line-height: 1.5;"
                                    ><?= htmlspecialchars($t['text_ta']) ?></textarea>
                                <?php else: ?>
                                    <input 
                                        type="text" 
                                        name="translations[<?= $t['id'] ?>][ta]" 
                                        class="form-control" 
                                        value="<?= htmlspecialchars($t['text_ta']) ?>"
                                        placeholder="தமிழ் உரை..."
                                        style="font-size: 13px;"
                                    >
                                <?php endif; ?>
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
            <i data-lucide="save"></i> Save All Changes
        </button>
    </div>
</form>

<!-- Add Key Modal -->
<div id="addKeyModal" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center; padding: 20px;">
    <div class="card" style="width: 100%; max-width: 520px; box-shadow: var(--shadow-xl); border-color: var(--border-gold);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 style="font-size: 18px; font-weight: 600; color: var(--gold-light);">Add New Translation Key</h3>
            <button type="button" onclick="document.getElementById('addKeyModal').style.display='none'" style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 20px;">&times;</button>
        </div>

        <form method="POST" action="translations.php">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
            <input type="hidden" name="action" value="add_key">

            <div class="form-group">
                <label class="form-label">Key Name (e.g. hero_subtitle_2)</label>
                <input type="text" name="new_key_name" class="form-control" required placeholder="identifier_name">
            </div>

            <div class="form-group">
                <label class="form-label">Category</label>
                <input type="text" name="new_category" class="form-control" value="general" placeholder="general, hero, footer...">
            </div>

            <div class="form-group">
                <label class="form-label">English Value</label>
                <textarea name="new_text_en" class="form-control" rows="2" placeholder="English text..."></textarea>
            </div>

            <div class="form-group">
                <label class="form-label">Tamil Value (தமிழ் உரை)</label>
                <textarea name="new_text_ta" class="form-control" rows="2" placeholder="தமிழ் உரை..."></textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('addKeyModal').style.display='none'">Cancel</button>
                <button type="submit" class="btn btn-primary">Add Translation</button>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>
