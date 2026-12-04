<?php
$pageTitle = 'Blog & Articles';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$message = '';
$error = '';

// Handle Delete
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'delete') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $deleteId = (int)($_POST['id'] ?? 0);
        $post = Database::fetchOne("SELECT title_en FROM blog_posts WHERE id = ?", [$deleteId]);
        if ($post) {
            Database::execute("DELETE FROM blog_posts WHERE id = ?", [$deleteId]);
            CacheBuilder::rebuild();
            Auth::logActivity($_SESSION['kovil_admin_id'], 'blog_deleted', "Deleted blog post #{$deleteId}: {$post['title_en']}");
            $message = "Article '{$post['title_en']}' deleted successfully.";
        }
    }
}

// Search & Filter
$search = trim($_GET['q'] ?? '');
$statusFilter = $_GET['status'] ?? 'all';

$where = [];
$params = [];

if (!empty($search)) {
    $where[] = "(title_en LIKE ? OR title_ta LIKE ? OR category LIKE ?)";
    $like = "%{$search}%";
    $params[] = $like;
    $params[] = $like;
    $params[] = $like;
}

if ($statusFilter !== 'all' && in_array($statusFilter, ['published', 'draft', 'scheduled'])) {
    $where[] = "status = ?";
    $params[] = $statusFilter;
}

$sql = "SELECT * FROM blog_posts";
if (!empty($where)) {
    $sql .= " WHERE " . implode(" AND ", $where);
}
$sql .= " ORDER BY published_at DESC, id DESC";

$posts = Database::fetchAll($sql, $params);
$csrf = Auth::csrfToken();
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Blog &amp; Temple News</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Publish temple histories, announcements, spiritual articles and festival guides.</p>
    </div>
    <a href="blog-edit.php" class="btn btn-primary">
        <i data-lucide="plus"></i> Write New Article
    </a>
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

<!-- Filter bar -->
<div class="card" style="margin-bottom: 20px; padding: 16px;">
    <form method="GET" action="blog.php" style="display: flex; gap: 14px; flex-wrap: wrap; align-items: center;">
        <div style="flex: 1; min-width: 200px;">
            <input 
                type="text" 
                name="q" 
                class="form-control" 
                placeholder="Search by title or category..." 
                value="<?= htmlspecialchars($search) ?>"
            >
        </div>
        <div style="width: 180px;">
            <select name="status" class="form-control" onchange="this.form.submit()">
                <option value="all">All Statuses</option>
                <option value="published" <?= $statusFilter === 'published' ? 'selected' : '' ?>>Published</option>
                <option value="draft" <?= $statusFilter === 'draft' ? 'selected' : '' ?>>Draft</option>
                <option value="scheduled" <?= $statusFilter === 'scheduled' ? 'selected' : '' ?>>Scheduled</option>
            </select>
        </div>
        <button type="submit" class="btn btn-secondary">
            <i data-lucide="search"></i> Filter
        </button>
        <?php if (!empty($search) || $statusFilter !== 'all'): ?>
            <a href="blog.php" class="btn btn-secondary" style="color: var(--text-muted);">Reset</a>
        <?php endif; ?>
    </form>
</div>

<!-- Posts Table -->
<div class="card" style="padding: 0; overflow: hidden;">
    <div class="table-responsive">
        <table class="table" style="margin: 0;">
            <thead>
                <tr style="background: rgba(0,0,0,0.2);">
                    <th style="width: 70px;">Cover</th>
                    <th>Title &amp; Tamil Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Published Date</th>
                    <th style="text-align: right; width: 140px;">Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if (empty($posts)): ?>
                    <tr>
                        <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                            No articles found. Click "Write New Article" to create your first publication!
                        </td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($posts as $p): ?>
                    <tr>
                        <td>
                            <?php if (!empty($p['featured_image'])): ?>
                                <img src="<?= htmlspecialchars($p['featured_image']) ?>" alt="Cover" style="width: 48px; height: 36px; object-fit: cover; border-radius: 4px; border: 1px solid var(--border-color);">
                            <?php else: ?>
                                <div style="width: 48px; height: 36px; border-radius: 4px; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">
                                    <i data-lucide="image" style="width: 16px; height: 16px;"></i>
                                </div>
                            <?php endif; ?>
                        </td>
                        <td>
                            <strong style="color: #fff; font-size: 14px; display: block;">
                                <?= htmlspecialchars($p['title_en']) ?>
                            </strong>
                            <span style="color: var(--text-muted); font-size: 12px;">
                                <?= htmlspecialchars($p['title_ta'] ?: 'No Tamil title') ?>
                            </span>
                        </td>
                        <td>
                            <span class="badge badge-info"><?= htmlspecialchars($p['category']) ?></span>
                        </td>
                        <td>
                            <?php if ($p['status'] === 'published'): ?>
                                <span class="badge badge-success">Published</span>
                            <?php elseif ($p['status'] === 'draft'): ?>
                                <span class="badge badge-warning">Draft</span>
                            <?php else: ?>
                                <span class="badge badge-info">Scheduled</span>
                            <?php endif; ?>
                        </td>
                        <td style="font-size: 12px; color: var(--text-muted);">
                            <?= date('M d, Y', strtotime($p['published_at'] ?? $p['created_at'])) ?>
                        </td>
                        <td style="text-align: right;">
                            <div style="display: inline-flex; gap: 8px;">
                                <a href="blog-edit.php?id=<?= $p['id'] ?>" class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px;">
                                    <i data-lucide="edit-2" style="width: 14px; height: 14px;"></i> Edit
                                </a>
                                <form method="POST" action="blog.php" onsubmit="return confirm('Are you sure you want to delete this article?');" style="margin: 0;">
                                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="id" value="<?= $p['id'] ?>">
                                    <button type="submit" class="btn btn-danger" style="padding: 4px 8px; font-size: 12px;">
                                        <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>
