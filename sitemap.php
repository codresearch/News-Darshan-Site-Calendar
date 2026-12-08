<?php
/**
 * NewsDarshan - Dynamic Sitemap Generator for Hostinger
 * Pulls canonical URLs + custom festivals and articles from MySQL
 */

header('Content-Type: application/xml; charset=utf-8');

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/includes/seo_engine.php';

$type = $_GET['type'] ?? 'index';

if ($type === 'index') {
    echo '<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>' . SITE_URL . '/sitemap-calendar.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-cities.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-festivals.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-panchang.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-regional.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-muhurat.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-rashifal.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
  <sitemap><loc>' . SITE_URL . '/sitemap-pages.xml</loc><lastmod>' . date('Y-m-d') . '</lastmod></sitemap>
</sitemapindex>';
    exit;
}

$allowedTypes = ['calendar', 'cities', 'festivals', 'panchang', 'regional', 'muhurat', 'rashifal', 'pages'];
if (in_array($type, $allowedTypes, true)) {
    $staticFile = __DIR__ . '/sitemap-' . $type . '.xml';
    if (file_exists($staticFile)) {
        readfile($staticFile);
        exit;
    }
}

echo '<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>' . SITE_URL . '/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
</urlset>';
