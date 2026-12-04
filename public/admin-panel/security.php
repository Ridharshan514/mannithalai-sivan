<?php
$pageTitle = 'Security & Two-Factor Auth';
require_once __DIR__ . '/header.php';
require_once BACKEND_DIR . '/totp.php';

$message = '';
$error = '';
$csrf = Auth::csrfToken();
$userId = $_SESSION['kovil_admin_id'];
$user = Database::fetchOne("SELECT * FROM admin_users WHERE id = ?", [$userId]);

// Handle form submissions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please reload and try again.';
    } else {
        $action = $_POST['action'] ?? '';

        if ($action === 'change_password') {
            $currentPass = (string)($_POST['current_password'] ?? '');
            $newPass = (string)($_POST['new_password'] ?? '');
            $confirmPass = (string)($_POST['confirm_password'] ?? '');

            if (!password_verify($currentPass, $user['password_hash'])) {
                $error = 'Current password is incorrect.';
            } elseif (strlen($newPass) < 10) {
                $error = 'New password must be at least 10 characters long.';
            } elseif ($newPass !== $confirmPass) {
                $error = 'New passwords do not match.';
            } else {
                $newHash = password_hash($newPass, PASSWORD_DEFAULT);
                $now = date('Y-m-d H:i:s');
                Database::execute("UPDATE admin_users SET password_hash = ?, updated_at = ? WHERE id = ?", [$newHash, $now, $userId]);
                Auth::logActivity($userId, 'password_changed', 'Admin password changed successfully');
                $message = 'Password changed successfully!';
                $user = Database::fetchOne("SELECT * FROM admin_users WHERE id = ?", [$userId]);
            }
        } elseif ($action === 'enable_2fa') {
            $tempSecret = trim($_POST['temp_secret'] ?? '');
            $totpCode = trim($_POST['totp_code'] ?? '');

            if (empty($tempSecret) || empty($totpCode)) {
                $error = 'Please enter the 6-digit code from your authenticator app.';
            } elseif (!TOTP::verifyCode($tempSecret, $totpCode)) {
                $error = 'Invalid 6-digit verification code. Please make sure your device clock is accurate and try again.';
            } else {
                $now = date('Y-m-d H:i:s');
                Database::execute("UPDATE admin_users SET totp_secret = ?, totp_enabled = 1, updated_at = ? WHERE id = ?", [$tempSecret, $now, $userId]);
                Auth::logActivity($userId, '2fa_enabled', 'Two-factor authentication enabled');
                $message = 'Two-Factor Authentication (2FA) is now active! Your account is protected.';
                $user = Database::fetchOne("SELECT * FROM admin_users WHERE id = ?", [$userId]);
            }
        } elseif ($action === 'disable_2fa') {
            $passConfirm = (string)($_POST['disable_password'] ?? '');
            if (!password_verify($passConfirm, $user['password_hash'])) {
                $error = 'Password verification failed. 2FA was not disabled.';
            } else {
                $now = date('Y-m-d H:i:s');
                Database::execute("UPDATE admin_users SET totp_secret = NULL, totp_enabled = 0, updated_at = ? WHERE id = ?", [$now, $userId]);
                Auth::logActivity($userId, '2fa_disabled', 'Two-factor authentication disabled');
                $message = 'Two-Factor Authentication disabled.';
                $user = Database::fetchOne("SELECT * FROM admin_users WHERE id = ?", [$userId]);
            }
        }
    }
}

// Generate new TOTP setup parameters if 2FA is not yet active
$has2fa = !empty($user['totp_enabled']) && !empty($user['totp_secret']);
$freshSecret = '';
$qrUrl = '';

if (!$has2fa) {
    $freshSecret = TOTP::generateSecret();
    $qrUrl = TOTP::getQRCodeUrl($user['username'], $freshSecret);
}

// Recent security activity logs
$securityLogs = Database::fetchAll("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 20");
?>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
        <h2 style="font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 4px;">Security &amp; Account Protection</h2>
        <p style="color: var(--text-muted); font-size: 14px;">Manage your admin password, Google Authenticator 2FA, and review access logs.</p>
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

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
    <!-- Two Factor Authentication Card -->
    <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); display: flex; align-items: center; gap: 8px;">
                <i data-lucide="shield-check"></i> Two-Factor Authentication (TOTP)
            </h3>
            <span class="badge <?= $has2fa ? 'badge-success' : 'badge-warning' ?>">
                <?= $has2fa ? '2FA Active' : '2FA Disabled' ?>
            </span>
        </div>

        <?php if ($has2fa): ?>
            <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.2); padding: 16px; border-radius: var(--radius-sm); margin-bottom: 20px;">
                <p style="font-size: 14px; color: #34d399; margin: 0 0 8px; font-weight: 500;">
                    ✓ Your account is securely locked with Google Authenticator / 2FA.
                </p>
                <p style="font-size: 12px; color: var(--text-muted); margin: 0;">
                    A 6-digit dynamic code is required every time you sign in to this admin portal.
                </p>
            </div>

            <form method="POST" action="security.php" onsubmit="return confirm('Are you sure you want to disable Two-Factor Authentication?');">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
                <input type="hidden" name="action" value="disable_2fa">

                <div class="form-group">
                    <label class="form-label">Confirm Password to Disable</label>
                    <input type="password" name="disable_password" class="form-control" required placeholder="Enter your password">
                </div>

                <button type="submit" class="btn btn-danger">
                    <i data-lucide="shield-off"></i> Disable Two-Factor Authentication
                </button>
            </form>
        <?php else: ?>
            <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">
                Protect the Kovil control panel from brute-force attacks and unauthorized access by pairing with Google Authenticator or Microsoft Authenticator.
            </p>

            <div style="display: flex; gap: 20px; align-items: center; background: rgba(0,0,0,0.3); padding: 16px; border-radius: var(--radius-sm); margin-bottom: 20px;">
                <img src="<?= htmlspecialchars($qrUrl) ?>" alt="2FA QR Code" style="width: 140px; height: 140px; border-radius: 8px; background: #fff; padding: 6px; flex-shrink: 0;">
                <div>
                    <strong style="display: block; font-size: 13px; color: #fff; margin-bottom: 6px;">1. Scan QR Code</strong>
                    <span style="font-size: 12px; color: var(--text-muted); display: block; margin-bottom: 10px;">
                        Open Google Authenticator on your phone, tap "+", and scan this QR code.
                    </span>
                    <strong style="display: block; font-size: 11px; color: var(--text-muted);">Or enter key manually:</strong>
                    <code style="display: block; background: #000; padding: 4px 8px; border-radius: 4px; color: var(--gold-light); font-size: 12px; word-break: break-all; margin-top: 4px;">
                        <?= htmlspecialchars($freshSecret) ?>
                    </code>
                </div>
            </div>

            <form method="POST" action="security.php">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
                <input type="hidden" name="action" value="enable_2fa">
                <input type="hidden" name="temp_secret" value="<?= htmlspecialchars($freshSecret) ?>">

                <div class="form-group">
                    <label class="form-label">2. Enter 6-Digit Code from App to Confirm</label>
                    <input 
                        type="text" 
                        name="totp_code" 
                        class="form-control" 
                        inputmode="numeric" 
                        maxlength="6" 
                        placeholder="123456" 
                        required
                        style="letter-spacing: 4px; font-size: 16px; max-width: 200px; text-align: center;"
                    >
                </div>

                <button type="submit" class="btn btn-primary">
                    <i data-lucide="shield-check"></i> Verify &amp; Activate 2FA
                </button>
            </form>
        <?php endif; ?>
    </div>

    <!-- Change Password Card -->
    <div class="card">
        <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
            <i data-lucide="key"></i> Change Admin Password
        </h3>

        <form method="POST" action="security.php">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">
            <input type="hidden" name="action" value="change_password">

            <div class="form-group">
                <label class="form-label">Current Password</label>
                <input type="password" name="current_password" class="form-control" required placeholder="Enter current password">
            </div>

            <div class="form-group">
                <label class="form-label">New Password (minimum 10 characters)</label>
                <input type="password" name="new_password" class="form-control" required minlength="10" placeholder="Enter new strong password">
            </div>

            <div class="form-group">
                <label class="form-label">Confirm New Password</label>
                <input type="password" name="confirm_password" class="form-control" required minlength="10" placeholder="Repeat new password">
            </div>

            <button type="submit" class="btn btn-primary" style="margin-top: 10px;">
                <i data-lucide="lock"></i> Update Password
            </button>
        </form>
    </div>
</div>

<!-- Security Audit Log -->
<div class="card">
    <h3 style="font-size: 16px; font-weight: 600; color: var(--gold-light); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
        <i data-lucide="file-text"></i> Security &amp; Activity Audit Trail (Latest 20)
    </h3>
    
    <div class="table-responsive">
        <table class="table" style="margin: 0;">
            <thead>
                <tr style="background: rgba(0,0,0,0.2);">
                    <th>Timestamp</th>
                    <th>Action</th>
                    <th>Details</th>
                    <th>IP Address</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($securityLogs as $sl): ?>
                <tr>
                    <td style="font-size: 12px; color: var(--text-muted);"><?= htmlspecialchars($sl['created_at']) ?></td>
                    <td><span class="badge badge-info"><?= htmlspecialchars($sl['action']) ?></span></td>
                    <td style="font-size: 13px;"><?= htmlspecialchars($sl['details']) ?></td>
                    <td style="font-size: 12px; color: var(--text-muted); font-family: monospace;"><?= htmlspecialchars($sl['ip_address'] ?? '127.0.0.1') ?></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>
