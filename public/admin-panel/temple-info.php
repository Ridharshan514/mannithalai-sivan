<?php
$pageTitle = 'Temple Info & Contacts';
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
        $settings = $_POST['settings'] ?? [];
        $now = date('Y-m-d H:i:s');

        foreach ($settings as $key => $val) {
            $key = trim($key);
            $val = trim($val);

            // Upsert setting
            $exists = Database::fetchOne("SELECT id FROM site_settings WHERE setting_key = ?", [$key]);
            if ($exists) {
                Database::execute("UPDATE site_settings SET setting_value = ?, updated_at = ? WHERE setting_key = ?", [$val, $now, $key]);
            } else {
                Database::execute("INSERT INTO site_settings (setting_key, setting_value, group_name, updated_at) VALUES (?, ?, 'general', ?)", [$key, $val, $now]);
            }
        }

        CacheBuilder::rebuild();
        Auth::logActivity($_SESSION['kovil_admin_id'], 'temple_info_updated', 'Updated temple contacts and pooja timings');
        $message = 'Temple info, pooja timings, and contact details updated successfully!';
    }
}

// Fetch all settings
$allSettings = [];
$rows = Database::fetchAll("SELECT setting_key, setting_value FROM site_settings");
foreach ($rows as $r) {
    $allSettings[$r['setting_key']] = $r['setting_value'];
}

function getVal($key, $default = '') {
    global $allSettings;
    return htmlspecialchars($allSettings[$key] ?? $default);
}
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Temple Information &amp; Contacts</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Edit temple name, pooja schedules, address, contact numbers, and bank donation details.</p>
    </div>
    <button type="button" class="btn btn-primary" onclick="document.getElementById('infoForm').submit()">
        <i data-lucide="save"></i> Save All Details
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

<form id="infoForm" method="POST" action="temple-info.php">
    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">

    <div style="display: flex; flex-direction: column; gap: 24px;">
        <!-- Temple Identity Card -->
        <div class="card">
            <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="landmark"></i> Temple Name &amp; Sacred Identity
            </h3>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group">
                    <label class="form-label">Temple Name (English)</label>
                    <input type="text" name="settings[temple_name_en]" class="form-control" value="<?= getVal('temple_name_en', 'Manniththalai Sivan Kovil') ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Temple Name (Tamil தமிழ்)</label>
                    <input type="text" name="settings[temple_name_ta]" class="form-control" value="<?= getVal('temple_name_ta', 'மண்ணித்தலை சிவன் கோவில்') ?>">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Tagline (English)</label>
                    <input type="text" name="settings[tagline_en]" class="form-control" value="<?= getVal('tagline_en') ?>">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Tagline (Tamil தமிழ்)</label>
                    <input type="text" name="settings[tagline_ta]" class="form-control" value="<?= getVal('tagline_ta') ?>">
                </div>
            </div>
        </div>

        <!-- Pooja Schedules & Hours -->
        <div class="card">
            <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="clock"></i> Daily Pooja Timings &amp; Darshan Hours
            </h3>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                <div class="form-group">
                    <label class="form-label">Darshan Hours (English)</label>
                    <input type="text" name="settings[hours_en]" class="form-control" value="<?= getVal('hours_en') ?>" placeholder="e.g. Morning: 6:00 AM – 12:30 PM | Evening: 4:30 PM – 8:30 PM">
                </div>
                <div class="form-group">
                    <label class="form-label">Darshan Hours (Tamil தமிழ்)</label>
                    <input type="text" name="settings[hours_ta]" class="form-control" value="<?= getVal('hours_ta') ?>" placeholder="காலை: 6:00 – 12:30 | மாலை: 4:30 – 8:30">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Daily 4 Kaalam Pooja Timings (English)</label>
                    <textarea name="settings[pooja_timings_en]" class="form-control" rows="3"><?= getVal('pooja_timings_en') ?></textarea>
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">தினசரி 4 கால பூசை நேரங்கள் (Tamil தமிழ்)</label>
                    <textarea name="settings[pooja_timings_ta]" class="form-control" rows="3"><?= getVal('pooja_timings_ta') ?></textarea>
                </div>
            </div>
        </div>

        <!-- Contact Numbers, Address & Map -->
        <div class="card">
            <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="phone"></i> Contact Details &amp; Geographic Location
            </h3>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                <div class="form-group">
                    <label class="form-label">Primary Phone / WhatsApp</label>
                    <input type="text" name="settings[phone_1]" class="form-control" value="<?= getVal('phone_1') ?>" placeholder="+94 77 123 4567">
                </div>
                <div class="form-group">
                    <label class="form-label">Secondary Contact Number</label>
                    <input type="text" name="settings[phone_2]" class="form-control" value="<?= getVal('phone_2') ?>" placeholder="+94 21 228 1234">
                </div>
                <div class="form-group">
                    <label class="form-label">Official Email</label>
                    <input type="email" name="settings[email]" class="form-control" value="<?= getVal('email') ?>" placeholder="contact@manniththalaisivan.com">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                <div class="form-group">
                    <label class="form-label">Address (English)</label>
                    <textarea name="settings[address_en]" class="form-control" rows="2"><?= getVal('address_en') ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Address (Tamil தமிழ் முகவரி)</label>
                    <textarea name="settings[address_ta]" class="form-control" rows="2"><?= getVal('address_ta') ?></textarea>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 16px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">GPS Latitude, Longitude</label>
                    <input type="text" name="settings[map_coordinates]" class="form-control" value="<?= getVal('map_coordinates', '9.5294,80.1256') ?>" placeholder="9.5294,80.1256">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Google Maps Embed URL</label>
                    <input type="text" name="settings[map_embed_url]" class="form-control" value="<?= getVal('map_embed_url') ?>">
                </div>
            </div>
        </div>

        <!-- Bank Details for Donations -->
        <div class="card">
            <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="heart-handshake"></i> Bank Details for Temple Trust &amp; Renovation Donations
            </h3>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                <div class="form-group">
                    <label class="form-label">Bank Name</label>
                    <input type="text" name="settings[donation_bank_name]" class="form-control" value="<?= getVal('donation_bank_name', 'Bank of Ceylon (BOC)') ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Account Name / Trust</label>
                    <input type="text" name="settings[donation_account_name]" class="form-control" value="<?= getVal('donation_account_name', 'Manniththalai Sivan Kovil Paripalana Sabhai') ?>">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Account Number</label>
                    <input type="text" name="settings[donation_account_no]" class="form-control" value="<?= getVal('donation_account_no') ?>" placeholder="e.g. 00012345678">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Branch</label>
                    <input type="text" name="settings[donation_branch]" class="form-control" value="<?= getVal('donation_branch', 'Poonakary Branch') ?>">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">SWIFT / IBAN Code</label>
                    <input type="text" name="settings[donation_swift]" class="form-control" value="<?= getVal('donation_swift') ?>" placeholder="BCEYLKLX">
                </div>
            </div>
        </div>

        <!-- Social Channels -->
        <div class="card">
            <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="share-2"></i> Social Media &amp; Messaging Links
            </h3>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">Facebook Page URL</label>
                    <input type="url" name="settings[social_facebook]" class="form-control" value="<?= getVal('social_facebook') ?>">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">YouTube Channel URL</label>
                    <input type="url" name="settings[social_youtube]" class="form-control" value="<?= getVal('social_youtube') ?>">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label class="form-label">WhatsApp Number / Group Link</label>
                    <input type="text" name="settings[social_whatsapp]" class="form-control" value="<?= getVal('social_whatsapp') ?>">
                </div>
            </div>
        </div>

        <div style="display: flex; justify-content: flex-end;">
            <button type="submit" class="btn btn-primary" style="padding: 12px 32px;">
                <i data-lucide="save"></i> Save All Details
            </button>
        </div>
    </div>
</form>

<?php require_once __DIR__ . '/footer.php'; ?>
