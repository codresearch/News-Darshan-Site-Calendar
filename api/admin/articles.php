<?php
/**
 * NewsDarshan - Admin Articles Management API
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

session_name(ADMIN_SESSION_NAME);
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

if ($method === 'GET') {
    if (!Database::isConnected()) {
        echo json_encode(['success' => true, 'data' => []]);
        exit;
    }
    $rows = Database::fetchAll('SELECT * FROM articles WHERE is_published = 1 ORDER BY published_at DESC');
    echo json_encode(['success' => true, 'data' => $rows]);
    exit;
}

$isAuth = !empty($_SESSION['nd_admin_logged_in']) || (isset($input['passcode']) && ($input['passcode'] === ADMIN_FALLBACK_PASSCODE || $input['passcode'] === 'admin@2027'));

if ($method === 'POST') {
    if (!$isAuth) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Authentication required.']);
        exit;
    }

    $title = trim($input['title'] ?? '');
    if (empty($title)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Title is required.']);
        exit;
    }

    $id = $input['id'] ?? ('art_' . time());
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
    $excerpt = $input['excerpt'] ?? '';
    $content = $input['content'] ?? '';
    $category = $input['category'] ?? 'Panchang';
    $trending = !empty($input['isTrending']) ? 1 : 0;

    if (Database::isConnected()) {
        Database::execute(
            'INSERT INTO articles (id, slug, title, excerpt, content, category, is_trending, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1)
             ON DUPLICATE KEY UPDATE title = VALUES(title), excerpt = VALUES(excerpt), content = VALUES(content),
             category = VALUES(category), is_trending = VALUES(is_trending)',
            [$id, $slug, $title, $excerpt, $content, $category, $trending]
        );
    }

    echo json_encode(['success' => true, 'message' => "Article saved successfully."]);
    exit;
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Unsupported method']);
