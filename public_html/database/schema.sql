-- ==============================================================
-- NewsDarshan Hindu Calendar & Vedic Panchang Database Schema
-- Production Schema for Hostinger Shared Hosting (MySQL 5.7+ / 8.0+)
-- Charset: utf8mb4 / Collation: utf8mb4_unicode_ci
-- ==============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------------------------
-- 1. Table: admin_users
-- Secure administrative credentials with BCRYPT password hashing
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `email` VARCHAR(120) NOT NULL DEFAULT 'newsdarshan.in@gmail.com',
  `role` VARCHAR(20) NOT NULL DEFAULT 'admin',
  `last_login` DATETIME NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_admin_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 2. Table: site_settings
-- Dynamic key-value configuration (AdSense IDs, branding, banner)
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `site_settings` (
  `setting_key` VARCHAR(100) NOT NULL PRIMARY KEY,
  `setting_value` LONGTEXT NOT NULL,
  `description` VARCHAR(255) NULL,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 3. Table: festivals
-- Custom festivals and administrator overrides
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `festivals` (
  `id` VARCHAR(100) NOT NULL PRIMARY KEY,
  `slug` VARCHAR(150) NOT NULL UNIQUE,
  `name` VARCHAR(180) NOT NULL,
  `name_hi` VARCHAR(180) NULL,
  `date_2027` DATE NULL,
  `day_of_week` VARCHAR(30) NULL,
  `category` ENUM('Major', 'Deity', 'Vrat', 'Purnima', 'Ekadashi', 'Amavasya', 'Sankranti') NOT NULL DEFAULT 'Major',
  `deity` VARCHAR(120) NULL,
  `tithi_text` VARCHAR(150) NULL,
  `hindu_month` VARCHAR(100) NULL,
  `summary` TEXT NULL,
  `significance` TEXT NULL,
  `puja_vidhi` TEXT NULL,
  `shubh_muhurat` VARCHAR(255) NULL,
  `regions_json` TEXT NULL,
  `is_custom` TINYINT(1) NOT NULL DEFAULT 1,
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_fest_date` (`date_2027`),
  INDEX `idx_fest_slug` (`slug`),
  INDEX `idx_fest_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 4. Table: articles
-- Spiritual, Vedic astrology, and trending articles
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `articles` (
  `id` VARCHAR(100) NOT NULL PRIMARY KEY,
  `slug` VARCHAR(180) NOT NULL UNIQUE,
  `title` VARCHAR(255) NOT NULL,
  `title_hi` VARCHAR(255) NULL,
  `category` VARCHAR(60) NOT NULL DEFAULT 'Panchang',
  `author` VARCHAR(100) NOT NULL DEFAULT 'NewsDarshan Vedic Astrologers',
  `excerpt` TEXT NULL,
  `content` LONGTEXT NOT NULL,
  `views_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_trending` TINYINT(1) NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `published_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_art_slug` (`slug`),
  INDEX `idx_art_cat` (`category`),
  INDEX `idx_art_trending` (`is_trending`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 5. Table: seo_overrides
-- Path-specific metadata, canonical URLs, OG tags, and schema
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `seo_overrides` (
  `id` VARCHAR(100) NOT NULL PRIMARY KEY,
  `path` VARCHAR(255) NOT NULL UNIQUE,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `canonical_url` VARCHAR(255) NOT NULL,
  `h1` VARCHAR(255) NULL,
  `og_title` VARCHAR(255) NULL,
  `og_description` TEXT NULL,
  `robots` VARCHAR(50) NOT NULL DEFAULT 'index, follow',
  `schema_type` VARCHAR(50) NULL DEFAULT 'WebPage',
  `faq_json` LONGTEXT NULL,
  `enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_seo_path` (`path`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 6. Table: redirect_rules
-- Permanent 301 and temporary 302 redirects managed by admin
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `redirect_rules` (
  `id` VARCHAR(100) NOT NULL PRIMARY KEY,
  `source_path` VARCHAR(255) NOT NULL,
  `destination_url` VARCHAR(255) NOT NULL,
  `status_code` SMALLINT UNSIGNED NOT NULL DEFAULT 301,
  `preserve_query` TINYINT(1) NOT NULL DEFAULT 1,
  `enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `hits` INT UNSIGNED NOT NULL DEFAULT 0,
  `last_hit_at` DATETIME NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_redirect_source` (`source_path`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 7. Table: subscribers
-- Browser notification preferences and subscribers
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `subscribers` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `endpoint` TEXT NULL,
  `city` VARCHAR(80) NOT NULL DEFAULT 'delhi',
  `language` VARCHAR(10) NOT NULL DEFAULT 'en',
  `selected_rashi` VARCHAR(30) NOT NULL DEFAULT 'mesha',
  `scheduled_time` VARCHAR(10) NOT NULL DEFAULT '06:00',
  `preferences_json` TEXT NULL,
  `ip_address` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_sub_city` (`city`),
  INDEX `idx_sub_lang` (`language`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------------
-- 8. Table: page_analytics
-- Real-time lightweight pageview analytics
-- --------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `page_analytics` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `path` VARCHAR(255) NOT NULL,
  `view_date` DATE NOT NULL,
  `views_count` INT UNSIGNED NOT NULL DEFAULT 1,
  `last_viewed_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_path_date` (`path`, `view_date`),
  INDEX `idx_analytic_date` (`view_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
