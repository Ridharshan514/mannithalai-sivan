<?php
$pageTitle = 'Photo Gallery & Albums';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/cache_builder.php';

$message = '';
$error = '';
$csrf = Auth::csrfToken();

// Handle Album creation / modification
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $action = $_POST['action'] ?? '';

        if ($action === 'create_album') {
            $titleEn = trim($_POST['title_en'] ?? '');
            $titleTa = trim($_POST['title_ta'] ?? '');
            $slug = trim($_POST['slug'] ?? '');
            $descEn = trim($_POST['desc_en'] ?? '');
            $descTa = trim($_POST['desc_ta'] ?? '');
            $coverImg = trim($_POST['cover_image'] ?? '');

            if (empty($titleEn)) {
                $error = 'Album title in English is required.';
            } else {
                if (empty($slug)) {
                    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $titleEn), '-'));
                }
                $maxOrder = Database::fetchOne("SELECT MAX(sort_order) as m FROM gallery_albums")['m'] ?? 0;
                Database::execute(
                    "INSERT INTO gallery_albums (slug, title_en, title_ta, desc_en, desc_ta, cover_image, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)",
                    [$slug, $titleEn, $titleTa, $descEn, $descTa, $coverImg, $maxOrder + 1]
                );
                CacheBuilder::rebuild();
                Auth::logActivity($_SESSION['kovil_admin_id'], 'album_created', "Created album: {$titleEn}");
                $message = "Album '{$titleEn}' created successfully.";
            }
        } elseif ($action === 'save_photos') {
            $photos = $_POST['photos'] ?? [];
            $count = 0;
            foreach ($photos as $id => $p) {
                Database::execute(
                    "UPDATE gallery_items SET title_en = ?, title_ta = ?, alt_text = ?, sort_order = ? WHERE id = ?",
                    [
                        trim($p['title_en'] ?? ''),
                        trim($p['title_ta'] ?? ''),
                        trim($p['alt_text'] ?? ''),
                        (int)($p['sort_order'] ?? 0),
                        (int)$id
                    ]
                );
                $count++;
            }
            CacheBuilder::rebuild();
            Auth::logActivity($_SESSION['kovil_admin_id'], 'photos_updated', "Updated {$count} photos metadata");
            $message = "Saved {$count} photos successfully.";
        } elseif ($action === 'delete_photo') {
            $photoId = (int)($_POST['photo_id'] ?? 0);
            $photo = Database::fetchOne("SELECT * FROM gallery_items WHERE id = ?", [$photoId]);
            if ($photo) {
                Database::execute("DELETE FROM gallery_items WHERE id = ?", [$photoId]);
                CacheBuilder::rebuild();
                Auth::logActivity($_SESSION['kovil_admin_id'], 'photo_deleted', "Deleted photo #{$photoId}");
                $message = "Photo removed from gallery.";
            }
        } elseif ($action === 'add_single_photo') {
            $albumSlug = trim($_POST['album_slug'] ?? '');
            $filePath = trim($_POST['file_path'] ?? '');
            $titleEn = trim($_POST['title_en'] ?? '');
            $titleTa = trim($_POST['title_ta'] ?? '');
            $altText = trim($_POST['alt_text'] ?? '');

            if (!empty($filePath) && !empty($albumSlug)) {
                $maxSort = Database::fetchOne("SELECT MAX(sort_order) as m FROM gallery_items WHERE album_slug = ?", [$albumSlug])['m'] ?? 0;
                $now = date('Y-m-d H:i:s');
                Database::execute(
                    "INSERT INTO gallery_items (album_slug, file_path, thumb_path, title_en, title_ta, alt_text, aspect_ratio, is_featured, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?, 'landscape', 0, ?, ?)",
                    [$albumSlug, $filePath, $filePath, $titleEn, $titleTa, $altText, $maxSort + 1, $now]
                );
                CacheBuilder::rebuild();
                Auth::logActivity($_SESSION['kovil_admin_id'], 'photo_added', "Added photo to album {$albumSlug}");
                $message = "Photo added successfully.";
            }
        }
    }
}

// Fetch all albums
$albums = Database::fetchAll("SELECT * FROM gallery_albums ORDER BY sort_order ASC, id ASC");
$activeSlug = $_GET['album'] ?? ($albums[0]['slug'] ?? '');

// Fetch photos in active album
$photos = [];
$activeAlbum = null;
if (!empty($activeSlug)) {
    foreach ($albums as $a) {
        if ($a['slug'] === $activeSlug) {
            $activeAlbum = $a;
            break;
        }
    }
    $photos = Database::fetchAll("SELECT * FROM gallery_items WHERE album_slug = ? ORDER BY sort_order ASC, id DESC", [$activeSlug]);
}
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Photo Gallery &amp; Albums</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Upload temple photos, organize by albums, and manage bilingual captions &amp; alt texts.</p>
    </div>
    <div style="display: flex; gap: 10px;">
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('newAlbumModal').style.display='flex'">
            <i data-lucide="folder-plus"></i> New Album
        </button>
        <button type="button" class="btn btn-primary" onclick="document.getElementById('uploadPhotosTrigger').click()">
            <i data-lucide="upload"></i> Upload Photos
        </button>
        <input type="file" id="uploadPhotosTrigger" multiple accept="image/*" style="display: none;" onchange="handleBatchPhotoUpload(this)">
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

<!-- Album Selector Tabs -->
<div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 20px;">
    <?php foreach ($albums as $alb): ?>
        <a href="gallery.php?album=<?= urlencode($alb['slug']) ?>" class="btn <?= $alb['slug'] === $activeSlug ? 'btn-primary' : 'btn-secondary' ?>" style="white-space: nowrap; font-size: 13px;">
            <i data-lucide="image" style="width: 14px; height: 14px;"></i>
            <?= htmlspecialchars($alb['title_en']) ?>
            <?php if (!empty($alb['title_ta'])): ?>
                <span style="opacity: 0.8; font-size: 11px;">(<?= htmlspecialchars($alb['title_ta']) ?>)</span>
            <?php endif; ?>
        </a>
    <?php endforeach; ?>
</div>

<!-- Upload Progress Bar -->
<div id="uploadProgressBarCard" class="card" style="display: none; margin-bottom: 20px; padding: 14px;">
    <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
        <span id="uploadStatusText">Uploading photos...</span>
        <span id="uploadPercentText">0%</span>
    </div>
    <div style="width: 100%; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden;">
        <div id="uploadProgressBar" style="width: 0%; height: 100%; background: var(--gold-primary); transition: width 0.2s;"></div>
    </div>
</div>

<!-- Photos List & Captions -->
<?php if ($activeAlbum): ?>
<form id="photosForm" method="POST" action="gallery.php?album=<?= urlencode($activeSlug) ?>">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
    <input type="hidden" name="action" value="save_photos">

    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light);">
            Photos in "<?= htmlspecialchars($activeAlbum['title_en']) ?>" (<?= count($photos) ?> photos)
        </h3>
        <?php if (!empty($photos)): ?>
            <button type="submit" class="btn btn-primary">
                <i data-lucide="save"></i> Save Captions &amp; Order
            </button>
        <?php endif; ?>
    </div>

    <?php if (empty($photos)): ?>
        <div class="card" style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
            <i data-lucide="image" style="width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.4;"></i>
            <h4 style="font-size: 16px; color: #fff; margin-bottom: 6px;">No photos in this album yet</h4>
            <p style="font-size: 13px; margin-bottom: 16px;">Click the "Upload Photos" button above to add images to this album.</p>
            <button type="button" class="btn btn-secondary" onclick="document.getElementById('uploadPhotosTrigger').click()">
                <i data-lucide="upload"></i> Select Images to Upload
            </button>
        </div>
    <?php else: ?>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px;">
            <?php foreach ($photos as $p): ?>
            <div class="card" style="padding: 14px; display: flex; flex-direction: column; gap: 12px; position: relative;">
                <div style="position: relative; border-radius: 6px; overflow: hidden; height: 190px; background: #000;">
                    <img src="<?= htmlspecialchars($p['file_path']) ?>" alt="<?= htmlspecialchars($p['alt_text'] ?? '') ?>" style="width: 100%; height: 100%; object-fit: cover;">
                    <button type="button" onclick="deletePhoto(<?= $p['id'] ?>)" class="btn btn-danger" style="position: absolute; top: 8px; right: 8px; padding: 6px; border-radius: 6px;" title="Delete Photo">
                        <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                    </button>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                    <div>
                        <label class="form-label" style="font-size: 11px;">Title / Caption (EN)</label>
                        <input type="text" name="photos[<?= $p['id'] ?>][title_en]" value="<?= htmlspecialchars($p['title_en'] ?? '') ?>" class="form-control" style="font-size: 12px; padding: 6px 10px;" placeholder="Photo title...">
                    </div>
                    <div>
                        <label class="form-label" style="font-size: 11px;">Title / Caption (தமிழ்)</label>
                        <input type="text" name="photos[<?= $p['id'] ?>][title_ta]" value="<?= htmlspecialchars($p['title_ta'] ?? '') ?>" class="form-control" style="font-size: 12px; padding: 6px 10px;" placeholder="பட தலைப்பு...">
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 2fr 70px; gap: 8px;">
                    <div>
                        <label class="form-label" style="font-size: 11px;">Alt Text (SEO)</label>
                        <input type="text" name="photos[<?= $p['id'] ?>][alt_text]" value="<?= htmlspecialchars($p['alt_text'] ?? '') ?>" class="form-control" style="font-size: 12px; padding: 6px 10px;" placeholder="Alt text for Google">
                    </div>
                    <div>
                        <label class="form-label" style="font-size: 11px;">Order</label>
                        <input type="number" name="photos[<?= $p['id'] ?>][sort_order]" value="<?= htmlspecialchars($p['sort_order']) ?>" class="form-control" style="font-size: 12px; padding: 6px 4px; text-align: center;">
                    </div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

        <div style="margin-top: 24px; display: flex; justify-content: flex-end;">
            <button type="submit" class="btn btn-primary" style="padding: 12px 28px;">
                <i data-lucide="save"></i> Save Captions &amp; Order
            </button>
        </div>
    <?php endif; ?>
</form>

<!-- Hidden Delete Photo Form -->
<form id="deletePhotoForm" method="POST" action="gallery.php?album=<?= urlencode($activeSlug) ?>" style="display: none;">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
    <input type="hidden" name="action" value="delete_photo">
    <input type="hidden" id="deletePhotoId" name="photo_id" value="">
</form>
<?php endif; ?>

<!-- Create Album Modal -->
<div id="newAlbumModal" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center; padding: 20px;">
    <div class="card" style="width: 100%; max-width: 520px; box-shadow: var(--shadow-xl); border-color: var(--border-gold);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 style="font-size: 18px; font-weight: 600; color: var(--gold-light);">Create New Photo Album</h3>
            <button type="button" onclick="document.getElementById('newAlbumModal').style.display='none'" style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 20px;">&times;</button>
        </div>

        <form method="POST" action="gallery.php">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
            <input type="hidden" name="action" value="create_album">

            <div class="form-group">
                <label class="form-label">Album Title (English) <span style="color: #f87171;">*</span></label>
                <input type="text" name="title_en" class="form-control" required placeholder="e.g. Mahotsavam 2026">
            </div>

            <div class="form-group">
                <label class="form-label">Album Title (Tamil - தமிழ் தலைப்பு)</label>
                <input type="text" name="title_ta" class="form-control" placeholder="எ.கா. 2026 மகோற்சவம்">
            </div>

            <div class="form-group">
                <label class="form-label">URL Slug (e.g. mahotsavam-2026)</label>
                <input type="text" name="slug" class="form-control" placeholder="mahotsavam-2026">
            </div>

            <div class="form-group">
                <label class="form-label">Description (English)</label>
                <textarea name="desc_en" class="form-control" rows="2" placeholder="Brief album description..."></textarea>
            </div>

            <div class="form-group">
                <label class="form-label">Description (Tamil தமிழ் விவரம்)</label>
                <textarea name="desc_ta" class="form-control" rows="2" placeholder="ஆல்பம் பற்றிய விவரம்..."></textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('newAlbumModal').style.display='none'">Cancel</button>
                <button type="submit" class="btn btn-primary">Create Album</button>
            </div>
        </form>
    </div>
</div>

<script>
function deletePhoto(id) {
    if (confirm('Are you sure you want to remove this photo?')) {
        document.getElementById('deletePhotoId').value = id;
        document.getElementById('deletePhotoForm').submit();
    }
}

async function handleBatchPhotoUpload(input) {
    var files = input.files;
    if (!files || !files.length) return;

    var albumSlug = "<?= htmlspecialchars($activeSlug) ?>";
    if (!albumSlug) {
        alert('Please create an album first.');
        return;
    }

    var progressCard = document.getElementById('uploadProgressBarCard');
    var progressBar = document.getElementById('uploadProgressBar');
    var progressStatus = document.getElementById('uploadStatusText');
    var progressPercent = document.getElementById('uploadPercentText');

    progressCard.style.display = 'block';

    var total = files.length;
    var successCount = 0;

    for (var i = 0; i < total; i++) {
        var file = files[i];
        progressStatus.innerText = `Uploading photo ${i + 1} of ${total}: ${file.name}`;
        var percent = Math.round((i / total) * 100);
        progressBar.style.width = percent + '%';
        progressPercent.innerText = percent + '%';

        var formData = new FormData();
        formData.append('file', file);
        formData.append('csrf_token', '<?= $csrf ?>');

        try {
            var uploadRes = await fetch('upload.php', { method: 'POST', body: formData });
            var uploadData = await uploadRes.json();

            if (uploadData.success && uploadData.url) {
                var addPhotoData = new FormData();
                addPhotoData.append('csrf_token', '<?= $csrf ?>');
                addPhotoData.append('action', 'add_single_photo');
                addPhotoData.append('album_slug', albumSlug);
                addPhotoData.append('file_path', uploadData.url);
                addPhotoData.append('title_en', file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, ' '));
                addPhotoData.append('alt_text', file.name);

                await fetch('gallery.php?album=' + encodeURIComponent(albumSlug), { method: 'POST', body: addPhotoData });
                successCount++;
            }
        } catch (e) {
            console.error('Photo upload error:', e);
        }
    }

    progressBar.style.width = '100%';
    progressPercent.innerText = '100%';
    progressStatus.innerText = `Completed! ${successCount} photo(s) added. Reloading...`;

    setTimeout(function() {
        window.location.reload();
    }, 1000);
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
