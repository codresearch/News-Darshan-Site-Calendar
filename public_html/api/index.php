<?php
/**
 * NewsDarshan - API Front Controller Router
 * Handles all /api/* requests on Hostinger shared hosting
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db.php';

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = trim(str_replace('/api', '', $uri), '/');

switch ($path) {
    case 'panchang':
        require_once __DIR__ . '/panchang.php';
        break;
    case 'festivals':
        require_once __DIR__ . '/festivals.php';
        break;
    case 'notifications/subscribe':
    case 'notifications':
        require_once __DIR__ . '/notifications/subscribe.php';
        break;
    case 'admin/auth':
        require_once __DIR__ . '/admin/auth.php';
        break;
    case 'admin/festivals':
        require_once __DIR__ . '/admin/festivals.php';
        break;
    case 'admin/settings':
        require_once __DIR__ . '/admin/settings.php';
        break;
    case 'admin/seo':
        require_once __DIR__ . '/admin/seo.php';
        break;
    case 'admin/redirects':
        require_once __DIR__ . '/admin/redirects.php';
        break;
    case 'admin/articles':
        require_once __DIR__ . '/admin/articles.php';
        break;
    case 'admin/analytics':
        require_once __DIR__ . '/admin/analytics.php';
        break;
    default:
        http_response_code(404);
        echo json_encode(['success' => false, 'error' => 'API endpoint not found: /api/' . $path]);
        break;
}
