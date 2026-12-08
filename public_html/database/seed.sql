-- ==============================================================
-- NewsDarshan Default Seed Data
-- ==============================================================

SET NAMES utf8mb4;

-- Initial Administrator:
-- Default Username: admin
-- Default Password: newsdarshan2027
-- Hash generated using standard PHP password_hash('newsdarshan2027', PASSWORD_BCRYPT)
INSERT INTO `admin_users` (`id`, `username`, `password_hash`, `email`, `role`, `created_at`)
VALUES (1, 'admin', '$2y$10$V08m7wW6qK4e0O4rZ9zBGe9mP5Y9tE0i2oW8a6uV3mQ5xL2yA7e6G', 'newsdarshan.in@gmail.com', 'admin', NOW())
ON DUPLICATE KEY UPDATE `username` = VALUES(`username`);

-- Initial Site Settings: AdSense, Announcements, Branding
INSERT INTO `site_settings` (`setting_key`, `setting_value`, `description`) VALUES
('adsense_client', 'ca-pub-5817841895051108', 'Google AdSense Publisher Client ID'),
('adsense_slot', '8029503602', 'Google AdSense Default Ad Unit Slot ID'),
('ad_top', 'true', 'Enable Top Header Leaderboard Ad'),
('ad_incontent', 'true', 'Enable In-Content Responsive Ad'),
('ad_footer', 'true', 'Enable Footer Multiplex Ad'),
('ad_sticky', 'false', 'Enable Sticky Bottom Anchor Ad'),
('banner_active', 'true', 'Global Announcement Top Banner Active'),
('banner_text', '✨ Chaitra Navratri & Gudi Padwa 2027 Muhurat updates are now live!', 'Announcement Message Text'),
('banner_link', '/festivals/2027', 'Announcement Target Link'),
('brand_name', 'NewsDarshan', 'Site Brand Title'),
('brand_tagline', 'Vedic Hindu Calendar & Panchang', 'Site Tagline'),
('contact_email', 'newsdarshan.in@gmail.com', 'Public Contact Email'),
('google_tag_id', 'G-G061QQTE9T', 'Google Analytics GA4 Measurement ID')
ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`);

-- Initial Canonical SEO Overrides
INSERT INTO `seo_overrides` (`id`, `path`, `title`, `description`, `canonical_url`, `h1`, `robots`) VALUES
('seo-home', '/', 'Hindu Calendar 2027 – Festivals, Tithi, Vrat & Panchang | NewsDarshan', 'Explore the complete Hindu Calendar 2027 with daily Panchang, accurate Tithi, Nakshatra, Choghadiya, Regional Calendars (Marathi, Gujarati, Telugu, Tamil, Bengali), Festivals, and Muhurat.', 'https://www.newsdarshan.in/', 'Hindu Calendar 2027 & Daily Panchang', 'index, follow'),
('seo-today', '/today', 'Today Panchang – Tithi, Nakshatra, Choghadiya & Muhurat | NewsDarshan', 'Check today real-time Hindu date, Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Rahu Kaal, Abhijit Muhurat, and Shubh Choghadiya for your city.', 'https://www.newsdarshan.in/today/', 'Today''s Panchang & Hindu Calendar', 'index, follow'),
('seo-calendar-2027', '/hindu-calendar-2027', 'Hindu Calendar 2027 – Complete 12 Months, Festivals, Vrat & Tithi', 'Comprehensive 2027 Hindu Calendar featuring all 12 months (January to December 2027), Hindu festivals, Ekadashi, Purnima, Amavasya, Sankranti, and Shubh Muhurat.', 'https://www.newsdarshan.in/hindu-calendar-2027/', 'Hindu Calendar 2027 (हिन्दू पंचांग २०२७)', 'index, follow'),
('seo-choghadiya', '/choghadiya', 'Today''s Choghadiya – Day & Night Auspicious Timings | NewsDarshan', 'Real-time Day and Night Choghadiya calculator for today and tomorrow. Check Shubh, Labh, Amrit, Chal, Rog, Kaal, and Udveg muhurats adjusted for local sunrise.', 'https://www.newsdarshan.in/choghadiya/', 'Today''s Choghadiya Muhurat (चौघड़िया)', 'index, follow')
ON DUPLICATE KEY UPDATE `title` = VALUES(`title`);
