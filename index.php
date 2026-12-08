<?php
/**
 * NewsDarshan - Hostinger Production SSR & Router Entry Point
 * Renders crawlable SEO metadata, Open Graph/Twitter cards, JSON-LD,
 * and pre-rendered semantic HTML while serving the React SPA bundle for hydration.
 */

define('NEWSDARSHAN_INIT', true);

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/includes/seo_engine.php';

// 1. Resolve requested path
$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($requestUri, PHP_URL_PATH) ?? '/';
$cleanPath = ($path === '/' || $path === '') ? '/' : '/' . trim($path, '/');

// 2. Single-hop canonical redirects for legacy / alias slugs (fallback if not caught by .htaccess)
$staticRedirects = [
    '/festivals/diwali-lakshmi-puja-2027' => '/festivals/diwali-deepavali-2027',
    '/festivals/2027/diwali-lakshmi-puja-2027' => '/festivals/diwali-deepavali-2027',
    '/festivals/dhanteras-2027' => '/festivals/diwali-deepavali-2027',
    '/festivals/2027/dhanteras-2027' => '/festivals/diwali-deepavali-2027',
    '/festivals/bhai-dooj-2027' => '/festivals/diwali-deepavali-2027',
    '/festivals/2027/bhai-dooj-2027' => '/festivals/diwali-deepavali-2027',
    '/festivals/vijayadashami-dussehra-2027' => '/festivals/dussehra-vijayadashami-2027',
    '/festivals/2027/vijayadashami-dussehra-2027' => '/festivals/dussehra-vijayadashami-2027',
    '/festivals/diwali' => '/festivals/diwali-deepavali-2027',
    '/diwali-2027' => '/festivals/diwali-deepavali-2027',
    '/vivah-muhurat-2027' => '/marriage-muhurat-2027',
    '/mundan-muhurat-2027' => '/namkaran-muhurat-2027',
    '/city-directory' => '/cities',
    '/today-panchang' => '/today',
    '/panchang-today' => '/today',
    '/old-panchang' => '/today',
    '/hindu-calendar' => '/hindu-calendar-2027',
    '/calendar' => '/hindu-calendar-2027',
    '/calendar-2027' => '/hindu-calendar-2027',
    '/2027' => '/hindu-calendar-2027',
    '/hindu-calendar-2027/delhi' => '/panchang/delhi',
    '/hindu-calendar-2027/mumbai' => '/panchang/mumbai',
    '/holidays' => '/holidays/2027',
    '/bank-holidays' => '/bank-holidays/2027',
    '/festivals' => '/festivals/2027',
    '/ekadashi' => '/ekadashi/2027',
    '/purnima' => '/purnima/2027',
    '/amavasya' => '/amavasya/2027',
    '/vrat/2027' => '/vrat',
    '/vrat-calendar' => '/vrat',
    '/vrat/pradosh-vrat' => '/vrat/pradosham-dates',
    '/pradosh-vrat' => '/vrat/pradosham-dates',
    '/vrat/masik-shivaratri' => '/vrat/masik-shivaratri-sawan-somwar',
    '/masik-shivaratri' => '/vrat/masik-shivaratri-sawan-somwar',
    '/vrat/skanda-shashthi' => '/vrat/skanda-sashti-karthigai',
    '/skanda-shashthi' => '/vrat/skanda-sashti-karthigai',
    '/vrat/kalashtami' => '/vrat/kalashtami-days',
    '/kalashtami' => '/vrat/kalashtami-days',
    '/vrat/masik-durgashtami' => '/vrat/durgashtami-days',
    '/masik-durgashtami' => '/vrat/durgashtami-days',
    '/horoscope' => '/rashifal',
    '/rashifal/daily' => '/rashifal',
    '/daily-choghadiya' => '/choghadiya',
    '/kundali-matching' => '/kundli-milan',
    '/kundali-milan' => '/kundli-milan',
    '/guna-milan' => '/kundli-milan',
    '/tools/kundli-milan' => '/kundli-milan',
    '/shani-sadesati' => '/sade-sati',
    '/shani-sade-sati' => '/sade-sati',
    '/tools/sade-sati' => '/sade-sati',
    '/tools/shani-sade-sati' => '/sade-sati',
    '/kuja-dosha' => '/manglik-dosha',
    '/tools/manglik-dosha' => '/manglik-dosha',
    '/tools/kuja-dosha' => '/manglik-dosha',
    '/tithi-converter' => '/date-converter',
    '/hindu-date-converter' => '/date-converter',
    '/tools/date-converter' => '/date-converter',
    '/tools/tithi-converter' => '/date-converter',
    '/tools/hindu-date-converter' => '/date-converter',
    '/vedic-age' => '/vedic-age-calculator',
    '/tools/vedic-age-calculator' => '/vedic-age-calculator',
    '/tools/vedic-age' => '/vedic-age-calculator',
    '/chandra-darshan' => '/moon-phase',
    '/solar-arc' => '/sun-visualization'
];

if (isset($staticRedirects[$cleanPath])) {
    $dest = SITE_URL . $staticRedirects[$cleanPath];
    header("Location: {$dest}", true, 301);
    exit;
}

if (preg_match('#^/festivals/2027/([a-z0-9-]+)$#i', $cleanPath, $fm)) {
    header('Location: ' . SITE_URL . '/festivals/' . strtolower($fm[1]), true, 301);
    exit;
}

if (preg_match('#^/rashifal/(mesha|vrishabha|mithuna|karka|simha|kanya|tula|vrishchika|dhanu|makara|kumbha|meena)$#i', $cleanPath, $rm)) {
    header('Location: ' . SITE_URL . '/rashifal/' . strtolower($rm[1]) . '-rashi', true, 301);
    exit;
}

// 2b. Check Admin Redirect Rules in MySQL (301 / 302)
if (Database::isConnected()) {
    $redirect = Database::fetchOne(
        'SELECT * FROM redirect_rules WHERE (source_path = ? OR source_path = ?) AND enabled = 1 LIMIT 1',
        [$cleanPath, $cleanPath . '/']
    );

    if ($redirect) {
        Database::execute('UPDATE redirect_rules SET hits = hits + 1, last_hit_at = NOW() WHERE id = ?', [$redirect['id']]);
        $dest = $redirect['destination_url'];
        if (!empty($redirect['preserve_query']) && !empty($_SERVER['QUERY_STRING'])) {
            $dest .= (strpos($dest, '?') !== false ? '&' : '?') . $_SERVER['QUERY_STRING'];
        }
        $code = (int)($redirect['status_code'] ?? 301);
        header("Location: {$dest}", true, $code);
        exit;
    }
}

// 3. Obtain path-specific SEO metadata, JSON-LD, and crawlable SSR HTML with defensive error handling
try {
    $meta = SEOEngine::getMetadata($cleanPath);
} catch (\Throwable $e) {
    $meta = [
        'title' => 'Hindu Calendar 2027 & Daily Panchang | NewsDarshan',
        'description' => 'Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, and Shubh Muhurat.',
        'h1' => 'Hindu Calendar 2027 & Daily Panchang',
        'canonicalUrl' => SITE_URL . ($cleanPath === '/' ? '/' : $cleanPath),
        'robots' => 'index, follow',
        'breadcrumbs' => [['name' => 'Home', 'url' => '/']],
        'schemaType' => 'WebPage',
        'faq' => []
    ];
}

if (!empty($meta['isNotFound'])) {
    http_response_code(404);
}

try {
    $schemaJson = SEOEngine::generateSchemaLD($meta);
} catch (\Throwable $e) {
    $schemaJson = '[]';
}

try {
    $ssrContent = SEOEngine::generatePreRenderedContent($meta, $cleanPath);
} catch (\Throwable $e) {
    $safeH1 = htmlspecialchars((string)($meta['h1'] ?? 'Hindu Calendar 2027'), ENT_QUOTES, 'UTF-8');
    $safeDesc = htmlspecialchars((string)($meta['description'] ?? ''), ENT_QUOTES, 'UTF-8');
    $ssrContent = '<main class="max-w-7xl mx-auto px-4 py-8"><h1 class="text-3xl font-bold font-serif">' . $safeH1 . '</h1><p class="mt-2 text-stone-600">' . $safeDesc . '</p></main>';
}

// 4. Locate the HTML template (dist/index.html or root index.html)
$templatePath = __DIR__ . '/dist/index.html';
if (!file_exists($templatePath)) {
    $templatePath = __DIR__ . '/index.html';
}

if (!file_exists($templatePath)) {
    header('Content-Type: text/html; charset=utf-8');
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>' . htmlspecialchars((string)($meta['title'] ?? 'NewsDarshan'), ENT_QUOTES, 'UTF-8') . '</title></head><body><div id="root">' . $ssrContent . '</div></body></html>';
    exit;
}

$html = file_get_contents($templatePath);

// 5. Strip existing SEO/OG/Twitter/Canonical/Robots/JSON-LD tags cleanly (supports both `>` and `/>` from Vite build)
$stripPatterns = [
    '/<title>.*?<\/title>/is',
    '/<meta\s+name="(?:description|robots|twitter:[^"]+)"\s+content="[^"]*"\s*\/?>/is',
    '/<meta\s+property="og:[^"]+"\s+content="[^"]*"\s*\/?>/is',
    '/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/is',
    '/<script[^>]*id="nd-schema-jsonld"[^>]*>.*?<\/script>/is'
];
$html = preg_replace($stripPatterns, '', $html);

$e = function (mixed $val): string {
    if (is_array($val)) {
        $val = implode(', ', array_map('strval', $val));
    }
    return htmlspecialchars((string)($val ?? ''), ENT_QUOTES, 'UTF-8');
};

$title = $meta['title'] ?? 'Hindu Calendar 2027 & Daily Panchang | NewsDarshan';
$desc = $meta['description'] ?? 'Explore Hindu Calendar 2027 with Daily Panchang, Tithi, Nakshatra, Choghadiya, Regional Calendars, Festivals, Vrat dates, and Shubh Muhurat.';
$canonical = $meta['canonicalUrl'] ?? (SITE_URL . '/');
$ogTitle = $meta['ogTitle'] ?? $title;
$ogDesc = $meta['ogDescription'] ?? $desc;
$ogImage = $meta['ogImage'] ?? (SITE_URL . '/og-image.jpg');
$ogType = $meta['ogType'] ?? (($meta['schemaType'] ?? '') === 'Article' ? 'article' : 'website');
$ogAlt = $meta['h1'] ?? $title;
$robots = $meta['robots'] ?? 'index, follow';
if (!empty($_SERVER['QUERY_STRING']) && empty($meta['isNotFound'])) {
    $robots = 'noindex, follow';
}

$seoHeadBlock = implode("\n    ", [
    '<title>' . $e($title) . '</title>',
    '<meta name="description" content="' . $e($desc) . '" />',
    '<meta name="robots" content="' . $e($robots) . '" />',
    '<link rel="canonical" href="' . $e($canonical) . '" />',
    '<meta property="og:type" content="' . $e($ogType) . '" />',
    '<meta property="og:title" content="' . $e($ogTitle) . '" />',
    '<meta property="og:description" content="' . $e($ogDesc) . '" />',
    '<meta property="og:url" content="' . $e($canonical) . '" />',
    '<meta property="og:site_name" content="NewsDarshan" />',
    '<meta property="og:locale" content="en_IN" />',
    '<meta property="og:image" content="' . $e($ogImage) . '" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:alt" content="' . $e($ogAlt) . '" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:site" content="@newsdarshan" />',
    '<meta name="twitter:title" content="' . $e($ogTitle) . '" />',
    '<meta name="twitter:description" content="' . $e($ogDesc) . '" />',
    '<meta name="twitter:image" content="' . $e($ogImage) . '" />',
    '<script type="application/ld+json" id="nd-schema-jsonld">' . $schemaJson . '</script>'
]);

$html = preg_replace('/<\/head>/i', "    {$seoHeadBlock}\n  </head>", $html, 1);

// 6. Inject Pre-rendered crawlable semantic HTML into <div id="root">
if (strpos($html, '<div id="root"></div>') !== false) {
    $html = str_replace('<div id="root"></div>', '<div id="root">' . $ssrContent . '</div>', $html);
} else {
    $html = preg_replace('/<div\s+id="root"[^>]*>[\s\S]*?<\/div>(?=\s*<script)/is', '<div id="root">' . $ssrContent . '</div>', $html, 1);
}

// 7. Send response
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: public, max-age=3600, s-maxage=86400');
echo $html;
