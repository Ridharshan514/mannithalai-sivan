<?php
$pageTitle = 'Festivals & Poojas';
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
        $action = $_POST['action'] ?? '';

        if ($action === 'save_event') {
            $eventId = (int)($_POST['event_id'] ?? 0);
            $titleEn = trim($_POST['title_en'] ?? '');
            $titleTa = trim($_POST['title_ta'] ?? '');
            $descEn = trim($_POST['description_en'] ?? '');
            $descTa = trim($_POST['description_ta'] ?? '');
            $eventDate = !empty($_POST['event_date']) ? $_POST['event_date'] : date('Y-m-d');
            $imageUrl = trim($_POST['image_url'] ?? '');
            $videoUrl = trim($_POST['video_url'] ?? '');
            $isActive = !empty($_POST['is_active']) ? 1 : 0;
            $order = (int)($_POST['sort_order'] ?? 0);
            $now = date('Y-m-d H:i:s');

            if (empty($titleEn)) {
                $error = 'Festival / Event title in English is required.';
            } else {
                if ($eventId > 0) {
                    Database::execute(
                        "UPDATE events SET 
                            title_en = ?, title_ta = ?, description_en = ?, description_ta = ?,
                            event_date = ?, image_url = ?, video_url = ?,
                            is_active = ?, sort_order = ?
                        WHERE id = ?",
                        [
                            $titleEn, $titleTa, $descEn, $descTa,
                            $eventDate, $imageUrl, $videoUrl,
                            $isActive, $order,
                            $eventId
                        ]
                    );
                    Auth::logActivity($_SESSION['kovil_admin_id'], 'event_updated', "Updated event: {$titleEn}");
                    $message = "Festival '{$titleEn}' updated successfully.";
                } else {
                    Database::execute(
                        "INSERT INTO events (
                            title_en, title_ta, description_en, description_ta,
                            event_date, image_url, video_url,
                            is_active, sort_order, created_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                        [
                            $titleEn, $titleTa, $descEn, $descTa,
                            $eventDate, $imageUrl, $videoUrl,
                            $isActive, $order, $now
                        ]
                    );
                    Auth::logActivity($_SESSION['kovil_admin_id'], 'event_created', "Created event: {$titleEn}");
                    $message = "Festival '{$titleEn}' added successfully.";
                }
                CacheBuilder::rebuild();
            }
        } elseif ($action === 'delete') {
            $eventId = (int)($_POST['id'] ?? 0);
            Database::execute("DELETE FROM events WHERE id = ?", [$eventId]);
            CacheBuilder::rebuild();
            Auth::logActivity($_SESSION['kovil_admin_id'], 'event_deleted', "Deleted event #{$eventId}");
            $message = "Event removed successfully.";
        }
    }
}

$events = Database::fetchAll("SELECT * FROM events ORDER BY is_active DESC, event_date ASC, sort_order ASC");
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Festivals &amp; Pooja Events</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Schedule temple festivals, pradosham, pooja timings, and annual celebrations.</p>
    </div>
    <button type="button" class="btn btn-primary" onclick="openEventModal()">
        <i data-lucide="plus"></i> Add Festival / Event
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

<!-- Events Table -->
<div class="card" style="padding: 0; overflow: hidden;">
    <div class="table-responsive">
        <table class="table" style="margin: 0;">
            <thead>
                <tr style="background: rgba(0,0,0,0.2);">
                    <th style="width: 70px;">Poster</th>
                    <th>Festival Name &amp; Tamil Name</th>
                    <th>Event Date</th>
                    <th>Status</th>
                    <th style="text-align: right; width: 140px;">Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if (empty($events)): ?>
                    <tr>
                        <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                            No events found. Click "Add Festival / Event" to publish one.
                        </td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($events as $ev): ?>
                    <tr>
                        <td>
                            <?php if (!empty($ev['image_url'])): ?>
                                <img src="<?= htmlspecialchars($ev['image_url']) ?>" alt="Poster" style="width: 44px; height: 44px; object-fit: cover; border-radius: 4px; border: 1px solid var(--border-color);">
                            <?php else: ?>
                                <div style="width: 44px; height: 44px; border-radius: 4px; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: var(--text-muted);">
                                    <i data-lucide="calendar" style="width: 16px; height: 16px;"></i>
                                </div>
                            <?php endif; ?>
                        </td>
                        <td>
                            <strong style="color: #fff; font-size: 14px; display: block;">
                                <?= htmlspecialchars($ev['title_en']) ?>
                            </strong>
                            <span style="color: var(--text-muted); font-size: 12px;">
                                <?= htmlspecialchars($ev['title_ta'] ?: 'No Tamil name') ?>
                            </span>
                        </td>
                        <td style="font-size: 13px;">
                            <?php if (!empty($ev['event_date'])): ?>
                                <div style="color: #fff; font-weight: 500;"><?= date('M d, Y', strtotime($ev['event_date'])) ?></div>
                            <?php endif; ?>
                        </td>
                        <td>
                            <span class="badge <?= $ev['is_active'] ? 'badge-success' : 'badge-danger' ?>">
                                <?= $ev['is_active'] ? 'Active' : 'Hidden' ?>
                            </span>
                        </td>
                        <td style="text-align: right;">
                            <div style="display: inline-flex; gap: 8px;">
                                <button type="button" class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px;" onclick='editEvent(<?= json_encode($ev) ?>)'>
                                    <i data-lucide="edit-2" style="width: 14px; height: 14px;"></i> Edit
                                </button>
                                <form method="POST" action="events.php" onsubmit="return confirm('Delete this event?');" style="margin: 0;">
                                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="id" value="<?= $ev['id'] ?>">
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

<!-- Add/Edit Event Modal -->
<div id="eventModal" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 9999; align-items: center; justify-content: center; padding: 20px; overflow-y: auto;">
    <div class="card" style="width: 100%; max-width: 620px; box-shadow: var(--shadow-xl); border-color: var(--border-gold); margin: auto;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 id="modalHeading" style="font-size: 18px; font-weight: 600; color: var(--gold-light);">Add Festival / Event</h3>
            <button type="button" onclick="document.getElementById('eventModal').style.display='none'" style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 20px;">&times;</button>
        </div>

        <form id="eventForm" method="POST" action="events.php">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
            <input type="hidden" name="action" value="save_event">
            <input type="hidden" id="event_id" name="event_id" value="0">

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div class="form-group">
                    <label class="form-label">Festival Title (English) <span style="color: #f87171;">*</span></label>
                    <input type="text" id="modal_title_en" name="title_en" class="form-control" required placeholder="e.g. Maha Shivaratri">
                </div>
                <div class="form-group">
                    <label class="form-label">Festival Title (Tamil தமிழ்)</label>
                    <input type="text" id="modal_title_ta" name="title_ta" class="form-control" placeholder="எ.கா. மகா சிவராத்திரி">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div class="form-group">
                    <label class="form-label">Event Date</label>
                    <input type="date" id="modal_event_date" name="event_date" class="form-control" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Display Order</label>
                    <input type="number" id="modal_sort_order" name="sort_order" class="form-control" value="0">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div class="form-group">
                    <label class="form-label">Description (English)</label>
                    <textarea id="modal_desc_en" name="description_en" class="form-control" rows="2" placeholder="Festival details..."></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Description (Tamil தமிழ்)</label>
                    <textarea id="modal_desc_ta" name="description_ta" class="form-control" rows="2" placeholder="திருவிழா விவரம்..."></textarea>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Poster Image URL</label>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="modal_image_url" name="image_url" class="form-control" placeholder="/uploads/festival.webp">
                    <label class="btn btn-secondary" style="cursor: pointer; white-space: nowrap;">
                        <i data-lucide="upload"></i> Upload
                        <input type="file" accept="image/*" style="display: none;" onchange="uploadEventPoster(this)">
                    </label>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Video URL (Optional YouTube / MP4)</label>
                <input type="text" id="modal_video_url" name="video_url" class="form-control" placeholder="https://youtube.com/watch?v=...">
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13px;">
                    <input type="checkbox" id="modal_is_active" name="is_active" value="1" checked style="width: 18px; height: 18px; accent-color: var(--gold-primary);">
                    <span style="color: #34d399;">Active (Visible on website)</span>
                </label>
                <div style="display: flex; gap: 10px;">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('eventModal').style.display='none'">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Festival</button>
                </div>
            </div>
        </form>
    </div>
</div>

<script>
function openEventModal() {
    document.getElementById('modalHeading').innerText = 'Add Festival / Event';
    document.getElementById('event_id').value = '0';
    document.getElementById('modal_title_en').value = '';
    document.getElementById('modal_title_ta').value = '';
    document.getElementById('modal_desc_en').value = '';
    document.getElementById('modal_desc_ta').value = '';
    document.getElementById('modal_event_date').value = '<?= date("Y-m-d") ?>';
    document.getElementById('modal_sort_order').value = '0';
    document.getElementById('modal_image_url').value = '';
    document.getElementById('modal_video_url').value = '';
    document.getElementById('modal_is_active').checked = true;
    document.getElementById('eventModal').style.display = 'flex';
}

function editEvent(ev) {
    document.getElementById('modalHeading').innerText = 'Edit Festival / Event';
    document.getElementById('event_id').value = ev.id;
    document.getElementById('modal_title_en').value = ev.title_en || '';
    document.getElementById('modal_title_ta').value = ev.title_ta || '';
    document.getElementById('modal_desc_en').value = ev.description_en || '';
    document.getElementById('modal_desc_ta').value = ev.description_ta || '';
    document.getElementById('modal_event_date').value = ev.event_date ? ev.event_date.substring(0, 10) : '';
    document.getElementById('modal_sort_order').value = ev.sort_order || 0;
    document.getElementById('modal_image_url').value = ev.image_url || '';
    document.getElementById('modal_video_url').value = ev.video_url || '';
    document.getElementById('modal_is_active').checked = ev.is_active == 1;
    document.getElementById('eventModal').style.display = 'flex';
}

function uploadEventPoster(input) {
    if (!input.files || !input.files[0]) return;
    var file = input.files[0];
    var formData = new FormData();
    formData.append('file', file);
    formData.append('csrf_token', '<?= $csrf ?>');

    fetch('upload.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            document.getElementById('modal_image_url').value = data.url;
            if (window.admin) window.admin.toast('Poster uploaded successfully!', 'success');
        } else {
            alert('Upload error: ' + (data.error || 'Unknown error'));
        }
    });
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
