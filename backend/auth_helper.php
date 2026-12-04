<?php
/**
 * Authentication & Security Helper — Manniththalai Sivan Kovil CMS
 * Handles rate limiting, password verification, TOTP 2FA, CSRF, and activity audit logging.
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/totp.php';

class Auth {

    public static function initSession(): void {
        if (session_status() === PHP_SESSION_NONE) {
            $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443);
            
            session_set_cookie_params([
                'lifetime' => SESSION_LIFETIME,
                'path'     => '/',
                'domain'   => '',
                'secure'   => $isHttps,
                'httponly' => true,
                'samesite' => 'Strict'
            ]);
            
            session_name(SESSION_NAME);
            session_start();

            // Check session timeout
            if (isset($_SESSION['last_activity']) && (time() - $_SESSION['last_activity'] > SESSION_LIFETIME)) {
                self::logout();
            }
            $_SESSION['last_activity'] = time();
        }
    }

    public static function check(): bool {
        self::initSession();
        return !empty($_SESSION['kovil_admin_id']) && !empty($_SESSION['kovil_admin_user']);
    }

    public static function requireAuth(): void {
        if (!self::check()) {
            $script = basename($_SERVER['PHP_SELF'] ?? '');
            if ($script !== 'login.php') {
                header("Location: login.php");
                exit;
            }
        }
    }

    public static function user(): ?array {
        if (!self::check()) return null;
        return [
            'id'       => $_SESSION['kovil_admin_id'],
            'username' => $_SESSION['kovil_admin_user']
        ];
    }

    /**
     * Authenticate user with rate limiting and optional/enforced TOTP 2FA
     */
    public static function login(string $username, string $password, ?string $totpCode = null): array {
        self::initSession();
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';

        // Check rate limiting / lockout
        $user = Database::fetchOne("SELECT * FROM admin_users WHERE username = ?", [$username]);
        if ($user) {
            if (!empty($user['locked_until']) && strtotime($user['locked_until']) > time()) {
                $waitMinutes = ceil((strtotime($user['locked_until']) - time()) / 60);
                self::logActivity(null, 'login_locked', "Locked attempt for user {$username}. Wait {$waitMinutes}m");
                return [
                    'success' => false,
                    'error'   => "Too many failed attempts. Account locked. Please wait {$waitMinutes} minute(s)."
                ];
            }
        }

        // Verify user and password using PHP's constant-time password_verify
        $isPassValid = $user ? password_verify($password, $user['password_hash']) : false;

        if (!$user || !$isPassValid) {
            if ($user) {
                $attempts = (int)$user['failed_attempts'] + 1;
                $lockSql = "";
                $params = [$attempts];
                if ($attempts >= MAX_LOGIN_ATTEMPTS) {
                    $lockedUntil = date('Y-m-d H:i:s', time() + LOCKOUT_TIME_SECONDS);
                    Database::execute("UPDATE admin_users SET failed_attempts = ?, locked_until = ? WHERE id = ?", [$attempts, $lockedUntil, $user['id']]);
                } else {
                    Database::execute("UPDATE admin_users SET failed_attempts = ? WHERE id = ?", [$attempts, $user['id']]);
                }
            }
            self::logActivity(null, 'login_failed', "Invalid credentials for {$username} from {$ip}");
            return ['success' => false, 'error' => 'Invalid username or password.'];
        }

        // Check 2FA if enabled
        if (!empty($user['totp_enabled']) && !empty($user['totp_secret'])) {
            if (empty($totpCode)) {
                return ['success' => false, 'require_2fa' => true, 'error' => 'Please enter your 6-digit 2FA code.'];
            }
            if (!TOTP::verifyCode($user['totp_secret'], $totpCode)) {
                self::logActivity($user['id'], '2fa_failed', "Invalid 2FA code from {$ip}");
                return ['success' => false, 'require_2fa' => true, 'error' => 'Invalid 2FA authentication code.'];
            }
        }

        // Success: Reset rate limits, regenerate session ID
        session_regenerate_id(true);
        $_SESSION['kovil_admin_id'] = $user['id'];
        $_SESSION['kovil_admin_user'] = $user['username'];
        $_SESSION['last_activity'] = time();

        $now = date('Y-m-d H:i:s');
        Database::execute(
            "UPDATE admin_users SET failed_attempts = 0, locked_until = NULL, last_login = ? WHERE id = ?",
            [$now, $user['id']]
        );

        self::logActivity($user['id'], 'login_success', "Admin login from {$ip}");
        return ['success' => true];
    }

    public static function logout(): void {
        self::initSession();
        if (!empty($_SESSION['kovil_admin_id'])) {
            self::logActivity($_SESSION['kovil_admin_id'], 'logout', 'Admin logged out');
        }
        $_SESSION = [];
        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000,
                $params["path"], $params["domain"],
                $params["secure"], $params["httponly"]
            );
        }
        @session_destroy();
    }

    // CSRF Protection
    public static function csrfToken(): string {
        self::initSession();
        if (empty($_SESSION[CSRF_TOKEN_NAME])) {
            $_SESSION[CSRF_TOKEN_NAME] = bin2hex(random_bytes(32));
        }
        return $_SESSION[CSRF_TOKEN_NAME];
    }

    public static function verifyCsrf(?string $token): bool {
        self::initSession();
        if (empty($token) || empty($_SESSION[CSRF_TOKEN_NAME])) {
            return false;
        }
        return hash_equals($_SESSION[CSRF_TOKEN_NAME], $token);
    }

    // Activity Logging
    public static function logActivity(?int $userId, string $action, string $details = ''): void {
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        $now = date('Y-m-d H:i:s');
        try {
            Database::execute(
                "INSERT INTO activity_logs (user_id, action, details, ip_address, created_at) VALUES (?, ?, ?, ?, ?)",
                [$userId, $action, $details, $ip, $now]
            );
        } catch (Exception $e) {
            // Silently ignore log errors to avoid halting operations
        }
    }
}
