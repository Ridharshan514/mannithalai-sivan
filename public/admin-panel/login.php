<?php
/**
 * Secure Admin Login — Manniththalai Sivan Kovil
 */

$backendDir = null;
if (file_exists(dirname(__DIR__, 1) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 1) . '/backend';
} elseif (file_exists(dirname(__DIR__, 2) . '/backend/config.php')) {
    $backendDir = dirname(__DIR__, 2) . '/backend';
} else {
    $backendDir = __DIR__ . '/../../backend';
}

require_once $backendDir . '/config.php';
require_once $backendDir . '/auth_helper.php';

// Prevent search indexing
header('X-Robots-Tag: noindex, nofollow, noarchive');

Auth::initSession();

// If already authenticated, redirect directly to dashboard
if (Auth::check()) {
    header('Location: index.php');
    exit;
}

$error = '';
$require2fa = false;
$username = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!Auth::verifyCsrf($token)) {
        $error = 'Security session expired. Please refresh and try again.';
    } else {
        $username = trim($_POST['username'] ?? '');
        $password = (string)($_POST['password'] ?? '');
        $totpCode = trim($_POST['totp_code'] ?? '');

        if (empty($username) || empty($password)) {
            $error = 'Please provide both username and password.';
        } else {
            $result = Auth::login($username, $password, $totpCode ?: null);
            if ($result['success']) {
                header('Location: index.php');
                exit;
            } else {
                $error = $result['error'] ?? 'Login failed.';
                if (!empty($result['require_2fa'])) {
                    $require2fa = true;
                }
            }
        }
    }
}

$csrf = Auth::csrfToken();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <title>Admin Login — Manniththalai Sivan Kovil</title>
    <link rel="stylesheet" href="assets/admin.css">
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        body {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: radial-gradient(circle at 50% 20%, #1e1308 0%, #0d0803 60%, #050301 100%);
            padding: 20px;
        }
        .login-card {
            width: 100%;
            max-width: 440px;
            background: var(--bg-card);
            border: 1px solid var(--border-gold);
            border-radius: var(--radius-lg);
            padding: 40px 32px;
            box-shadow: var(--shadow-xl);
            position: relative;
        }
        .login-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 10%;
            right: 10%;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--gold-primary), transparent);
        }
        .login-logo {
            text-align: center;
            margin-bottom: 28px;
        }
        .login-logo .om {
            font-size: 54px;
            color: var(--gold-light);
            text-shadow: 0 0 24px rgba(245, 158, 11, 0.4);
            line-height: 1;
            margin-bottom: 12px;
            display: inline-block;
        }
        .login-logo h1 {
            font-size: 20px;
            font-weight: 600;
            color: var(--gold-light);
            margin: 0;
        }
        .login-logo p {
            font-size: 13px;
            color: var(--text-muted);
            margin: 4px 0 0;
        }
    </style>
</head>
<body>

<div class="login-card">
    <div class="login-logo">
        <div class="om">ॐ</div>
        <h1>மண்ணித்தலை சிவன் கோவில்</h1>
        <p>Administrative Control Center</p>
    </div>

    <?php if (!empty($error)): ?>
        <div class="alert alert-danger" style="margin-bottom: 20px; font-size: 13px;">
            <i data-lucide="alert-triangle" style="width: 18px; height: 18px; flex-shrink: 0;"></i>
            <div><?= htmlspecialchars($error) ?></div>
        </div>
    <?php endif; ?>

    <form method="POST" action="login.php" autocomplete="off">
        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf) ?>">

        <div class="form-group">
            <label class="form-label" for="username">Username</label>
            <div style="position: relative;">
                <input 
                    type="text" 
                    id="username" 
                    name="username" 
                    class="form-control" 
                    value="<?= htmlspecialchars($username) ?>" 
                    required 
                    autofocus 
                    placeholder="Enter admin username"
                    style="padding-left: 38px;"
                >
                <i data-lucide="user" style="position: absolute; left: 12px; top: 11px; width: 16px; height: 16px; color: var(--text-muted);"></i>
            </div>
        </div>

        <div class="form-group">
            <label class="form-label" for="password">Password</label>
            <div style="position: relative;">
                <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    class="form-control" 
                    required 
                    placeholder="Enter your password"
                    style="padding-left: 38px;"
                >
                <i data-lucide="lock" style="position: absolute; left: 12px; top: 11px; width: 16px; height: 16px; color: var(--text-muted);"></i>
            </div>
        </div>

        <?php if ($require2fa): ?>
        <div class="form-group" style="background: rgba(245, 158, 11, 0.08); padding: 14px; border-radius: var(--radius-sm); border: 1px solid var(--border-gold);">
            <label class="form-label" for="totp_code" style="color: var(--gold-light);">
                <i data-lucide="shield" style="width: 14px; height: 14px; vertical-align: middle;"></i> 2-Factor Authentication Code
            </label>
            <input 
                type="text" 
                id="totp_code" 
                name="totp_code" 
                class="form-control" 
                inputmode="numeric" 
                pattern="[0-9]*" 
                maxlength="6" 
                placeholder="6-digit authenticator code" 
                required 
                autofocus
                style="letter-spacing: 4px; font-size: 16px; text-align: center;"
            >
            <small class="form-hint">Open your Google Authenticator or 2FA app to obtain the 6-digit code.</small>
        </div>
        <?php endif; ?>

        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 12px; padding: 12px;">
            <i data-lucide="log-in" style="width: 16px; height: 16px;"></i> Sign In to Kovil CMS
        </button>
    </form>

    <div style="margin-top: 24px; text-align: center; font-size: 12px; color: var(--text-muted);">
        <span>Protected by Rate-Limiting & Session Hardening</span>
    </div>
</div>

<script>
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
</script>
</body>
</html>
