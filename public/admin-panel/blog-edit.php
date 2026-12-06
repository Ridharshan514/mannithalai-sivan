<?php
$postId = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$pageTitle = $postId ? 'Edit Article' : 'Write New Article';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$post = null;
if ($postId) {
    $post = Database::fetchOne("SELECT * FROM blog_posts WHERE id = ?", [$postId]);
    if (!$post) {
        echo "<div class='alert alert-danger'>Article not found.</div>";
        require_once __DIR__ . '/footer.php';
        exit;
    }
}

$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $titleEn = trim($_POST['title_en'] ?? '');
        $titleTa = trim($_POST['title_ta'] ?? '');
        $slug = trim($_POST['slug'] ?? '');
        $category = trim($_POST['category'] ?? 'Announcements');
        $status = $_POST['status'] ?? 'published';
        $excerptEn = trim($_POST['excerpt_en'] ?? '');
        $excerptTa = trim($_POST['excerpt_ta'] ?? '');
        $contentEn = $_POST['content_en'] ?? '';
        $contentTa = $_POST['content_ta'] ?? '';
        $coverImage = trim($_POST['cover_image'] ?? '');
        $publishedAt = !empty($_POST['published_at']) ? $_POST['published_at'] : date('Y-m-d H:i:s');
        $tags = trim($_POST['tags'] ?? '');
        $seoTitle = trim($_POST['seo_title'] ?? '');
        $seoDesc = trim($_POST['seo_description'] ?? '');

        if (empty($titleEn)) {
            $error = 'English Title is required.';
        } else {
            if (empty($slug)) {
                $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $titleEn), '-'));
            }

            $now = date('Y-m-d H:i:s');

            if ($postId) {
                // Update
                Database::execute(
                    "UPDATE blog_posts SET 
                        title_en = ?, title_ta = ?, slug = ?, category = ?, status = ?,
                        excerpt_en = ?, excerpt_ta = ?, content_en = ?, content_ta = ?,
                        featured_image = ?, tags = ?, meta_title = ?, meta_description = ?,
                        published_at = ?, updated_at = ?
                    WHERE id = ?",
                    [
                        $titleEn, $titleTa, $slug, $category, $status,
                        $excerptEn, $excerptTa, $contentEn, $contentTa,
                        $coverImage, $tags, $seoTitle, $seoDesc,
                        $publishedAt, $now, $postId
                    ]
                );
                Auth::logActivity($_SESSION['kovil_admin_id'], 'blog_updated', "Updated article #{$postId}: {$titleEn}");
                $success = 'Article updated successfully!';
                $post = Database::fetchOne("SELECT * FROM blog_posts WHERE id = ?", [$postId]);
            } else {
                // Insert
                Database::execute(
                    "INSERT INTO blog_posts (
                        slug, title_en, title_ta, category, status,
                        excerpt_en, excerpt_ta, content_en, content_ta,
                        featured_image, tags, meta_title, meta_description,
                        published_at, created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    [
                        $slug, $titleEn, $titleTa, $category, $status,
                        $excerptEn, $excerptTa, $contentEn, $contentTa,
                        $coverImage, $tags, $seoTitle, $seoDesc,
                        $publishedAt, $now, $now
                    ]
                );
                $newId = Database::lastInsertId();
                Auth::logActivity($_SESSION['kovil_admin_id'], 'blog_created', "Created article #{$newId}: {$titleEn}");
                CacheBuilder::rebuild();
                header("Location: blog.php?saved=1");
                exit;
            }

            CacheBuilder::rebuild();
        }
    }
}

$csrf = Auth::csrfToken();
?>

<!-- Include Quill Rich Text Editor stylesheets -->
<link href="https://cdn.quilljs.com/1.3.6/quill.snow.css" rel="stylesheet">
<style>
    .ql-toolbar {
        background: #1e1308 !important;
        border-color: var(--border-color) !important;
        border-radius: var(--radius-sm) var(--radius-sm) 0 0;
    }
    .ql-toolbar .ql-stroke {
        stroke: var(--text-muted) !important;
    }
    .ql-toolbar .ql-fill {
        fill: var(--text-muted) !important;
    }
    .ql-toolbar .ql-picker {
        color: var(--text-muted) !important;
    }
    .ql-toolbar button:hover .ql-stroke,
    .ql-toolbar button.ql-active .ql-stroke {
        stroke: var(--gold-primary) !important;
    }
    .ql-toolbar button:hover .ql-fill,
    .ql-toolbar button.ql-active .ql-fill {
        fill: var(--gold-primary) !important;
    }
    .ql-container {
        border-color: var(--border-color) !important;
        background: var(--bg-surface) !important;
        color: #f3f4f6 !important;
        font-family: inherit !important;
        font-size: 15px !important;
        min-height: 250px;
        border-radius: 0 0 var(--radius-sm) var(--radius-sm);
    }
</style>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
        <a href="blog.php" style="color: var(--gold-primary); font-size: 13px; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; margin-bottom: 4px;">
            <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back to Articles
        </a>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff;"><?= htmlspecialchars($pageTitle) ?></h2>
    </div>
    <button type="button" class="btn btn-primary" onclick="submitBlogForm()">
        <i data-lucide="save"></i> Save Article
    </button>
</div>

<?php if (!empty($success)): ?>
    <div class="alert alert-success" style="margin-bottom: 20px;">
        <i data-lucide="check-circle"></i> <?= htmlspecialchars($success) ?>
    </div>
<?php endif; ?>

<?php if (!empty($error)): ?>
    <div class="alert alert-danger" style="margin-bottom: 20px;">
        <i data-lucide="alert-triangle"></i> <?= htmlspecialchars($error) ?>
    </div>
<?php endif; ?>

<form id="blogForm" method="POST" action="blog-edit.php<?= $postId ? '?id=' . $postId : '' ?>">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
    <input type="hidden" id="content_en_hidden" name="content_en" value="<?= htmlspecialchars($post['content_en'] ?? '') ?>">
    <input type="hidden" id="content_ta_hidden" name="content_ta" value="<?= htmlspecialchars($post['content_ta'] ?? '') ?>">

    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
        <!-- Left: Main Content Editors -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
            <!-- Titles Card -->
            <div class="card">
                <div class="form-group">
                    <label class="form-label" for="title_en">Article Title (English) <span style="color: #f87171;">*</span></label>
                    <input 
                        type="text" 
                        id="title_en" 
                        name="title_en" 
                        class="form-control" 
                        value="<?= htmlspecialchars($post['title_en'] ?? '') ?>" 
                        required 
                        placeholder="e.g. Mahashivaratri Celebrations 2026 at Manniththalai Sivan Kovil"
                        oninput="autoGenerateSlug(this.value)"
                    >
                </div>

                <div class="form-group">
                    <label class="form-label" for="title_ta">Article Title (Tamil - தமிழ் தலைப்பு)</label>
                    <input 
                        type="text" 
                        id="title_ta" 
                        name="title_ta" 
                        class="form-control" 
                        value="<?= htmlspecialchars($post['title_ta'] ?? '') ?>" 
                        placeholder="எ.கா. 2026 மகா சிவராத்திரி பெருவிழா அறிவிப்பு"
                    >
                </div>

                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label" for="slug">URL Slug</label>
                    <div style="display: flex; gap: 10px;">
                        <input 
                            type="text" 
                            id="slug" 
                            name="slug" 
                            class="form-control" 
                            value="<?= htmlspecialchars($post['slug'] ?? '') ?>" 
                            placeholder="mahashivaratri-celebrations-2026"
                        >
                        <button type="button" class="btn btn-secondary" onclick="autoGenerateSlug(document.getElementById('title_en').value, true)">Auto</button>
                    </div>
                </div>
            </div>

            <!-- Excerpts Card -->
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 14px;">Short Summaries / Excerpts</h3>
                <div class="form-group">
                    <label class="form-label">Summary (English)</label>
                    <textarea name="excerpt_en" class="form-control" rows="2" placeholder="Brief 1-2 sentence overview shown in blog cards..."><?= htmlspecialchars($post['excerpt_en'] ?? '') ?></textarea>
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Summary (Tamil தமிழ் சுருக்கம்)</label>
                    <textarea name="excerpt_ta" class="form-control" rows="2" placeholder="வலைப்பதிவு அட்டைகளில் காட்டப்படும் சுருக்கம்..."><?= htmlspecialchars($post['excerpt_ta'] ?? '') ?></textarea>
                </div>
            </div>

            <!-- Rich Body English -->
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 14px;">Full Article Content (English)</h3>
                <div id="editor_en"></div>
            </div>

            <!-- Rich Body Tamil -->
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 14px;">Full Article Content (Tamil - முழு உரை)</h3>
                <div id="editor_ta"></div>
            </div>

            <!-- SEO & Metadata -->
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 14px;">Search Engine Optimization (SEO)</h3>
                <div class="form-group">
                    <label class="form-label">Custom Meta Title</label>
                    <input type="text" name="seo_title" class="form-control" value="<?= htmlspecialchars($post['meta_title'] ?? '') ?>" placeholder="Defaults to post title if blank">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Meta Description</label>
                    <textarea name="seo_description" class="form-control" rows="2" placeholder="Google search result summary..."><?= htmlspecialchars($post['meta_description'] ?? '') ?></textarea>
                </div>
            </div>
        </div>

        <!-- Right: Publishing Options & Cover Media -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
            <!-- Publish Status Card -->
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px;">Publishing Options</h3>
                
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select name="status" class="form-control">
                        <option value="published" <?= ($post['status'] ?? 'published') === 'published' ? 'selected' : '' ?>>Published (Live)</option>
                        <option value="draft" <?= ($post['status'] ?? '') === 'draft' ? 'selected' : '' ?>>Draft</option>
                        <option value="scheduled" <?= ($post['status'] ?? '') === 'scheduled' ? 'selected' : '' ?>>Scheduled</option>
                    </select>
                </div>

                <div class="form-group">
                    <label class="form-label">Category</label>
                    <select name="category" class="form-control">
                        <?php
                        $cats = ['Announcements', 'Temple History', 'Festivals & Poojas', 'Renovation Updates', 'Spiritual Insights', 'Community News'];
                        $currentCat = $post['category'] ?? 'Announcements';
                        foreach ($cats as $c):
                        ?>
                            <option value="<?= htmlspecialchars($c) ?>" <?= $currentCat === $c ? 'selected' : '' ?>><?= htmlspecialchars($c) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>

                <div class="form-group">
                    <label class="form-label">Publish Date &amp; Time</label>
                    <input 
                        type="datetime-local" 
                        name="published_at" 
                        class="form-control" 
                        value="<?= !empty($post['published_at']) ? date('Y-m-d\TH:i', strtotime($post['published_at'])) : date('Y-m-d\TH:i') ?>"
                    >
                </div>

                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Tags (comma separated)</label>
                    <input type="text" name="tags" class="form-control" value="<?= htmlspecialchars($post['tags'] ?? '') ?>" placeholder="shiva, festival, 2026">
                </div>

                <button type="button" class="btn btn-primary" onclick="submitBlogForm()" style="width: 100%; margin-top: 20px; justify-content: center;">
                    <i data-lucide="save"></i> <?= $postId ? 'Update Article' : 'Publish Article' ?>
                </button>
            </div>

            <!-- Featured Cover Image Card -->
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 14px;">Featured Cover Image</h3>
                
                <input type="hidden" id="cover_image" name="cover_image" value="<?= htmlspecialchars($post['featured_image'] ?? '') ?>">

                <div id="cover_preview_container" style="margin-bottom: 14px; text-align: center;">
                    <?php if (!empty($post['featured_image'])): ?>
                        <img id="cover_preview" src="<?= htmlspecialchars($post['featured_image']) ?>" style="width: 100%; height: 180px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color);">
                    <?php else: ?>
                        <img id="cover_preview" src="" style="width: 100%; height: 180px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color); display: none;">
                        <div id="no_cover_placeholder" style="width: 100%; height: 140px; border: 2px dashed var(--border-color); border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--text-muted); font-size: 13px;">
                            <i data-lucide="image" style="width: 32px; height: 32px; margin-bottom: 8px; opacity: 0.5;"></i>
                            <span>No cover image selected</span>
                        </div>
                    <?php endif; ?>
                </div>

                <div style="display: flex; gap: 8px;">
                    <label class="btn btn-secondary" style="flex: 1; justify-content: center; cursor: pointer;">
                        <i data-lucide="upload"></i> Upload Image
                        <input type="file" id="cover_file_input" accept="image/*" style="display: none;" onchange="uploadCoverImage(this)">
                    </label>
                    <button type="button" class="btn btn-danger" onclick="removeCoverImage()" title="Remove cover">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
                <small class="form-hint" style="margin-top: 8px;">Auto-compressed to modern WebP format for high-speed loading.</small>
            </div>
        </div>
    </div>
</form>

<script src="https://cdn.quilljs.com/1.3.6/quill.min.js"></script>
<script>
    // Initialize Quill Rich Text Editors
    var toolbarOptions = [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        ['blockquote', 'code-block'],
        ['link', 'image', 'video'],
        ['clean']
    ];

    var quillEn = new Quill('#editor_en', {
        theme: 'snow',
        placeholder: 'Compose your article in English...',
        modules: { toolbar: toolbarOptions }
    });

    var quillTa = new Quill('#editor_ta', {
        theme: 'snow',
        placeholder: 'தமிழில் கட்டுரையை எழுதுங்கள்...',
        modules: { toolbar: toolbarOptions }
    });

    // Hydrate saved HTML safely through Quill's Delta parser to prevent raw DOM XSS
    var initialContentEn = <?= json_encode($post['content_en'] ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
    var initialContentTa = <?= json_encode($post['content_ta'] ?? '', JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
    if (initialContentEn) quillEn.clipboard.dangerouslyPasteHTML(initialContentEn);
    if (initialContentTa) quillTa.clipboard.dangerouslyPasteHTML(initialContentTa);

    function submitBlogForm() {
        document.getElementById('content_en_hidden').value = quillEn.root.innerHTML;
        document.getElementById('content_ta_hidden').value = quillTa.root.innerHTML;
        document.getElementById('blogForm').submit();
    }

    function autoGenerateSlug(text, force = false) {
        var slugInput = document.getElementById('slug');
        if (slugInput.value && !force) return;
        var slug = text.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        slugInput.value = slug;
    }

    function uploadCoverImage(input) {
        if (!input.files || !input.files[0]) return;
        var file = input.files[0];
        var formData = new FormData();
        formData.append('file', file);
        formData.append('csrf_token', '<?= $csrf ?>');

        var btn = input.closest('label');
        var originalText = btn.innerHTML;
        btn.innerHTML = 'Uploading...';

        fetch('upload.php', {
            method: 'POST',
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            btn.innerHTML = originalText;
            if (data.success) {
                document.getElementById('cover_image').value = data.url;
                var preview = document.getElementById('cover_preview');
                preview.src = data.url;
                preview.style.display = 'block';
                var placeholder = document.getElementById('no_cover_placeholder');
                if (placeholder) placeholder.style.display = 'none';
                if (window.admin) window.admin.toast('Cover image uploaded successfully!', 'success');
            } else {
                alert('Upload failed: ' + (data.error || 'Unknown error'));
            }
        })
        .catch(err => {
            btn.innerHTML = originalText;
            alert('Upload error: ' + err.message);
        });
    }

    function removeCoverImage() {
        document.getElementById('cover_image').value = '';
        var preview = document.getElementById('cover_preview');
        preview.src = '';
        preview.style.display = 'none';
        var placeholder = document.getElementById('no_cover_placeholder');
        if (placeholder) placeholder.style.display = 'flex';
    }
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
