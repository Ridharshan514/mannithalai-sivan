<?php
$pageTitle = 'Videos Hub & Hero Video';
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
        $videoType = $_POST['hero_video_type'] ?? 'upload';
        $videoUrl = trim($_POST['hero_video_url'] ?? '');
        $videoEmbed = trim($_POST['hero_video_embed'] ?? '');
        $heroImage = trim($_POST['hero_image_url'] ?? '');

        // If user provided a YouTube/Vimeo URL in embed field, convert to clean embed URL
        if (!empty($videoEmbed)) {
            // YouTube detection
            if (preg_match('/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i', $videoEmbed, $matches)) {
                $youtubeId = $matches[1];
                $videoEmbed = "https://www.youtube-nocookie.com/embed/{$youtubeId}?autoplay=1&mute=1&loop=1&playlist={$youtubeId}&controls=0&showinfo=0&rel=0";
            } elseif (preg_match('/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|)(\d+)/i', $videoEmbed, $matches)) {
                $vimeoId = $matches[3];
                $videoEmbed = "https://player.vimeo.com/video/{$vimeoId}?autoplay=1&loop=1&muted=1&background=1";
            }
        }

        $now = date('Y-m-d H:i:s');
        $settingsToUpdate = [
            'hero_video_type'  => $videoType,
            'hero_video_url'   => $videoUrl,
            'hero_video_embed' => $videoEmbed,
            'hero_image_url'   => $heroImage,
        ];

        foreach ($settingsToUpdate as $k => $v) {
            Database::execute(
                "UPDATE site_settings SET setting_value = ?, updated_at = ? WHERE setting_key = ?",
                [$v, $now, $k]
            );
        }

        CacheBuilder::rebuild();
        Auth::logActivity($_SESSION['kovil_admin_id'], 'hero_video_updated', "Updated hero video ({$videoType})");
        $message = 'Video settings updated successfully! Live website cache regenerated.';
    }
}

// Fetch current values
$currentType = Database::fetchOne("SELECT setting_value FROM site_settings WHERE setting_key = 'hero_video_type'")['setting_value'] ?? 'upload';
$currentUrl = Database::fetchOne("SELECT setting_value FROM site_settings WHERE setting_key = 'hero_video_url'")['setting_value'] ?? '/videos/hero-30s.mp4';
$currentEmbed = Database::fetchOne("SELECT setting_value FROM site_settings WHERE setting_key = 'hero_video_embed'")['setting_value'] ?? '';
$currentImage = Database::fetchOne("SELECT setting_value FROM site_settings WHERE setting_key = 'hero_image_url'")['setting_value'] ?? '/images/hero-temple.jpg';
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Videos Hub &amp; Hero Background Video</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Configure the main background drone video, upload MP4s, or embed YouTube/Vimeo clips.</p>
    </div>
    <button type="button" class="btn btn-primary" onclick="document.getElementById('videoForm').submit()">
        <i data-lucide="save"></i> Save Video Settings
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

<form id="videoForm" method="POST" action="videos.php">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">

    <div style="display: grid; grid-template-columns: 3fr 2fr; gap: 24px;">
        <!-- Left: Configuration Form -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
            <div class="card">
                <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                    <i data-lucide="film"></i> Hero Section Video Configuration
                </h3>

                <div class="form-group">
                    <label class="form-label">Video Playback Source</label>
                    <div style="display: flex; gap: 16px;">
                        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                            <input type="radio" name="hero_video_type" value="upload" <?= $currentType === 'upload' ? 'checked' : '' ?> onchange="toggleSourceFields()">
                            <span>Direct Video File (MP4)</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                            <input type="radio" name="hero_video_type" value="embed" <?= $currentType === 'embed' ? 'checked' : '' ?> onchange="toggleSourceFields()">
                            <span>YouTube / Vimeo Embed URL</span>
                        </label>
                    </div>
                </div>

                <!-- MP4 Direct File Section -->
                <div id="mp4Section" style="display: <?= $currentType === 'upload' ? 'block' : 'none' ?>; background: rgba(255,255,255,0.02); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 16px;">
                    <div class="form-group">
                        <label class="form-label">Direct MP4 Video Path / URL</label>
                        <input type="text" id="hero_video_url" name="hero_video_url" class="form-control" value="<?= htmlspecialchars($currentUrl) ?>" placeholder="/videos/hero-30s.mp4">
                        <small class="form-hint">Path relative to public root or full HTTPS URL.</small>
                    </div>

                    <div style="display: flex; gap: 10px; align-items: center; margin-top: 10px;">
                        <label class="btn btn-secondary" style="cursor: pointer;">
                            <i data-lucide="upload"></i> Upload New MP4 Video
                            <input type="file" id="video_file_input" accept="video/mp4,video/webm" style="display: none;" onchange="uploadVideoFile(this)">
                        </label>
                        <span id="video_upload_status" style="font-size: 12px; color: var(--text-muted);">Max <?= MAX_VIDEO_SIZE_MB ?>MB supported.</span>
                    </div>
                </div>

                <!-- Embed Section -->
                <div id="embedSection" style="display: <?= $currentType === 'embed' ? 'block' : 'none' ?>; background: rgba(255,255,255,0.02); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 16px;">
                    <div class="form-group" style="margin-bottom: 0;">
                        <label class="form-label">YouTube or Vimeo Video Link</label>
                        <input type="text" id="hero_video_embed" name="hero_video_embed" class="form-control" value="<?= htmlspecialchars($currentEmbed) ?>" placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/...">
                        <small class="form-hint">Paste any standard YouTube or Vimeo watch link. It will automatically be converted into a seamless looping background video.</small>
                    </div>
                </div>

                <!-- Fallback / Poster Image -->
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Fallback Poster Image (shown while video loads or on low-power mobile devices)</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="text" id="hero_image_url" name="hero_image_url" class="form-control" value="<?= htmlspecialchars($currentImage) ?>" placeholder="/images/hero-temple.jpg">
                        <label class="btn btn-secondary" style="cursor: pointer; white-space: nowrap;">
                            <i data-lucide="upload"></i> Upload Poster
                            <input type="file" accept="image/*" style="display: none;" onchange="uploadPosterImage(this)">
                        </label>
                    </div>
                </div>
            </div>

            <!-- Video Optimization Best Practices -->
            <div class="card" style="border-left: 3px solid var(--gold-primary);">
                <h4 style="font-size: 14px; font-weight: 600; color: var(--gold-light); margin-bottom: 8px;">
                    <i data-lucide="info" style="width: 14px; height: 14px; vertical-align: middle;"></i> Recommendation for Namecheap Shared Hosting:
                </h4>
                <p style="font-size: 13px; color: var(--text-muted); line-height: 1.5; margin: 0;">
                    For fastest mobile load times across Sri Lanka and worldwide diaspora, keep MP4 drone clips compressed (under 15MB at 1080p, 24-30 fps, no audio track). Alternatively, paste an unlisted YouTube video link for zero server bandwidth usage.
                </p>
            </div>
        </div>

        <!-- Right: Live Video Preview -->
        <div>
            <div class="card">
                <h3 style="font-size: 15px; font-weight: 600; color: var(--gold-light); margin-bottom: 14px;">Live Preview</h3>
                <div style="background: #000; border-radius: 6px; overflow: hidden; height: 260px; display: flex; align-items: center; justify-content: center; position: relative;">
                    <?php if ($currentType === 'embed' && !empty($currentEmbed)): ?>
                        <iframe src="<?= htmlspecialchars($currentEmbed) ?>" style="width: 100%; height: 100%; border: none;" allow="autoplay"></iframe>
                    <?php elseif (!empty($currentUrl)): ?>
                        <video src="<?= htmlspecialchars($currentUrl) ?>" autoplay loop muted playsinline style="width: 100%; height: 100%; object-fit: cover;"></video>
                    <?php else: ?>
                        <span style="color: var(--text-muted); font-size: 13px;">No video configured</span>
                    <?php endif; ?>
                </div>
                <div style="margin-top: 12px; font-size: 12px; color: var(--text-muted); text-align: center;">
                    Autoplays muted in background matching live website behavior.
                </div>
            </div>
        </div>
    </div>
</form>

<script>
function toggleSourceFields() {
    var type = document.querySelector('input[name="hero_video_type"]:checked').value;
    document.getElementById('mp4Section').style.display = (type === 'upload') ? 'block' : 'none';
    document.getElementById('embedSection').style.display = (type === 'embed') ? 'block' : 'none';
}

function uploadVideoFile(input) {
    if (!input.files || !input.files[0]) return;
    var file = input.files[0];
    var status = document.getElementById('video_upload_status');
    status.innerText = 'Uploading video... please wait.';

    var formData = new FormData();
    formData.append('file', file);
    formData.append('csrf_token', '<?= $csrf ?>');

    fetch('upload.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            document.getElementById('hero_video_url').value = data.url;
            status.innerText = 'Uploaded: ' + data.filename;
            if (window.admin) window.admin.toast('Video uploaded successfully!', 'success');
        } else {
            status.innerText = 'Upload failed: ' + (data.error || 'Unknown error');
            alert('Upload error: ' + (data.error || 'Unknown error'));
        }
    })
    .catch(err => {
        status.innerText = 'Error: ' + err.message;
    });
}

function uploadPosterImage(input) {
    if (!input.files || !input.files[0]) return;
    var file = input.files[0];
    var formData = new FormData();
    formData.append('file', file);
    formData.append('csrf_token', '<?= $csrf ?>');

    fetch('upload.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            document.getElementById('hero_image_url').value = data.url;
            if (window.admin) window.admin.toast('Poster uploaded successfully!', 'success');
        } else {
            alert('Upload error: ' + (data.error || 'Unknown error'));
        }
    });
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
