<?php
/**
 * NewsDarshan - Core Application Configuration
 * Optimized for Hostinger Shared Hosting (Apache + PHP 7.4 / 8.0+)
 */

// Prevent direct execution outside of PHP include
if (!defined('NEWSDARSHAN_APP') && !defined('NEWSDARSHAN_INIT')) {
    define('NEWSDARSHAN_APP', true);
}

// 1. Production Canonical Domain (Enforces HTTPS + www)
define('SITE_URL', 'https://www.newsdarshan.in');
define('SITE_DOMAIN', 'www.newsdarshan.in');
define('SITE_NAME', 'NewsDarshan');
define('SITE_TAGLINE', 'Vedic Hindu Calendar 2027 & Panchang');
define('DEFAULT_LANG', 'en');
define('DEFAULT_CITY', 'delhi');

// 2. MySQL Database Credentials for Hostinger Shared Hosting
// On Hostinger, enter your MySQL Database details from hPanel -> Databases -> MySQL Databases:
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_NAME', getenv('DB_NAME') ?: 'u781481265_newsdarshan');
define('DB_USER', getenv('DB_USER') ?: 'u781481265_nduser');
define('DB_PASS', getenv('DB_PASS') ?: 'YourHostingerDBPassword123#');
define('DB_CHARSET', 'utf8mb4');

// 3. Security & Admin Configuration
define('ADMIN_SESSION_NAME', 'ND_ADMIN_SESS');
define('ADMIN_SESSION_LIFETIME', 86400 * 7); // 7 days
define('PASSWORD_SALT', 'nd_vedic_calendar_hostinger_secure_key_2027');

// 4. Default Administrator Emergency Passcodes (Fallback if MySQL is offline)
define('ADMIN_FALLBACK_USER', 'admin');
define('ADMIN_FALLBACK_PASSCODE', 'newsdarshan2027');

// 5. Error reporting (disable display_errors in production)
if (isset($_SERVER['HTTP_HOST']) && strpos($_SERVER['HTTP_HOST'], 'localhost') !== false) {
    ini_set('display_errors', '1');
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', '0');
    error_reporting(0);
}

// 6. Timezone Configuration (Indian Standard Time)
date_default_timezone_set('Asia/Kolkata');
