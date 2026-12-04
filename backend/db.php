<?php
/**
 * Database Layer — Manniththalai Sivan Kovil CMS
 * Supports PDO MySQL (production cPanel) and SQLite fallback.
 */

require_once __DIR__ . '/config.php';

class Database {
    private static ?PDO $instance = null;
    private static string $activeDriver = 'mysql';

    public static function getConnection(): PDO {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $driver = DB_DRIVER;

        if ($driver === 'mysql') {
            try {
                $dsn = sprintf(
                    'mysql:host=%s;dbname=%s;charset=%s',
                    DB_HOST,
                    DB_NAME,
                    DB_CHARSET
                );
                $options = [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                    PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES " . DB_CHARSET . " COLLATE utf8mb4_unicode_ci"
                ];
                self::$instance = new PDO($dsn, DB_USER, DB_PASS, $options);
                self::$activeDriver = 'mysql';
                self::ensureSchema(self::$instance, 'mysql');
                return self::$instance;
            } catch (PDOException $e) {
                // If MySQL fails on local development/staging, fallback gracefully to SQLite
                error_log('MySQL connection failed, falling back to SQLite: ' . $e->getMessage());
                return self::connectSqlite();
            }
        } else {
            return self::connectSqlite();
        }
    }

    private static function connectSqlite(): PDO {
        $dbFile = SQLITE_FILE;
        $dsn = 'sqlite:' . $dbFile;
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        self::$instance = new PDO($dsn, null, null, $options);
        self::$instance->exec('PRAGMA foreign_keys = ON;');
        self::$activeDriver = 'sqlite';
        self::ensureSchema(self::$instance, 'sqlite');
        return self::$instance;
    }

    private static function ensureSchema(PDO $pdo, string $driver): void {
        static $checked = false;
        if ($checked) return;
        $checked = true;

        try {
            if ($driver === 'mysql') {
                $stmt = $pdo->query("SHOW TABLES LIKE 'admin_users'");
                $hasTable = (bool)$stmt->fetch();
            } else {
                $stmt = $pdo->query("SELECT name FROM sqlite_master WHERE type='table' AND name='admin_users'");
                $hasTable = (bool)$stmt->fetch();
            }

            if (!$hasTable) {
                $seedFile = __DIR__ . '/seed.php';
                if (file_exists($seedFile)) {
                    require_once $seedFile;
                }
            }
        } catch (Throwable $e) {
            error_log('Database ensureSchema check failed: ' . $e->getMessage());
        }
    }

    public static function getActiveDriver(): string {
        return self::$activeDriver;
    }

    public static function fetchOne(string $sql, array $params = []): ?array {
        try {
            $stmt = self::getConnection()->prepare($sql);
            $stmt->execute($params);
            $result = $stmt->fetch();
            return $result ?: null;
        } catch (Throwable $e) {
            error_log("Database::fetchOne error: " . $e->getMessage() . " | SQL: " . $sql);
            return null;
        }
    }

    public static function fetchAll(string $sql, array $params = []): array {
        try {
            $stmt = self::getConnection()->prepare($sql);
            $stmt->execute($params);
            return $stmt->fetchAll();
        } catch (Throwable $e) {
            error_log("Database::fetchAll error: " . $e->getMessage() . " | SQL: " . $sql);
            return [];
        }
    }

    public static function execute(string $sql, array $params = []): bool {
        try {
            $stmt = self::getConnection()->prepare($sql);
            return $stmt->execute($params);
        } catch (Throwable $e) {
            error_log("Database::execute error: " . $e->getMessage() . " | SQL: " . $sql);
            return false;
        }
    }

    public static function lastInsertId(): string {
        return self::getConnection()->lastInsertId();
    }

    /**
     * Purges the static JSON cache so all changes go live immediately
     */
    public static function purgeCache(): void {
        $cacheFile = CACHE_DIR . '/site-data.json';
        if (file_exists($cacheFile)) {
            @unlink($cacheFile);
        }
    }
}
