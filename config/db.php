<?php
/**
 * NewsDarshan - Robust MySQL PDO Database Connection
 * Hostinger Shared Hosting Compatible
 */

require_once __DIR__ . '/config.php';

class Database {
    private static ?PDO $instance = null;
    private static bool $connectionFailed = false;
    private static string $lastError = '';

    /**
     * Get Singleton PDO connection
     */
    public static function getConnection(): ?PDO {
        if (self::$instance !== null) {
            return self::$instance;
        }

        if (self::$connectionFailed) {
            return null;
        }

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
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
            ];

            self::$instance = new PDO($dsn, DB_USER, DB_PASS, $options);
            return self::$instance;
        } catch (PDOException $e) {
            self::$connectionFailed = true;
            self::$lastError = $e->getMessage();
            error_log('NewsDarshan Database Connection Error: ' . $e->getMessage());
            return null;
        }
    }

    /**
     * Check if database connection is active
     */
    public static function isConnected(): bool {
        return self::getConnection() !== null;
    }

    /**
     * Get last connection error
     */
    public static function getLastError(): string {
        return self::$lastError;
    }

    /**
     * Helper: Execute a prepared SELECT query and fetch all rows
     */
    public static function fetchAll(string $sql, array $params = []): array {
        $pdo = self::getConnection();
        if (!$pdo) return [];

        try {
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log('Database query error in fetchAll: ' . $e->getMessage());
            return [];
        }
    }

    /**
     * Helper: Execute a prepared SELECT query and fetch single row
     */
    public static function fetchOne(string $sql, array $params = []): ?array {
        $pdo = self::getConnection();
        if (!$pdo) return null;

        try {
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $result = $stmt->fetch();
            return $result === false ? null : $result;
        } catch (PDOException $e) {
            error_log('Database query error in fetchOne: ' . $e->getMessage());
            return null;
        }
    }

    /**
     * Helper: Execute an INSERT, UPDATE, or DELETE statement
     */
    public static function execute(string $sql, array $params = []): bool {
        $pdo = self::getConnection();
        if (!$pdo) return false;

        try {
            $stmt = $pdo->prepare($sql);
            return $stmt->execute($params);
        } catch (PDOException $e) {
            error_log('Database query error in execute: ' . $e->getMessage());
            return false;
        }
    }

    /**
     * Get site setting from database (with fallback to default)
     */
    public static function getSetting(string $key, ?string $default = null): ?string {
        $row = self::fetchOne('SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1', [$key]);
        return $row ? $row['setting_value'] : $default;
    }

    /**
     * Save or update site setting in database
     */
    public static function setSetting(string $key, string $value, ?string $desc = null): bool {
        $sql = 'INSERT INTO site_settings (setting_key, setting_value, description) 
                VALUES (?, ?, ?) 
                ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value), description = VALUES(description)';
        return self::execute($sql, [$key, $value, $desc]);
    }
}
