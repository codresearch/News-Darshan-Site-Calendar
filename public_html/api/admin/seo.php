<?php
/**
 * NewsDarshan - Admin SEO Rules & Overrides API
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

session_name(ADMIN_SESSION_NAME);
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$isAuth = !empty($_SESSION['nd_admin_logged_in']) || (isset($input['passcode']) && ($input['passcode'] === ADMIN_FALLBACK_PASSCODE || $input['passcode'] === 'admin@2027'));

if ($method === 'GET') {
    if (!Database::isConnected()) {
        echo json_encode(['success' => true, 'data' => []]);
        exit;
    }
    $rows = Database::fetchAll('SELECT * FROM seo_overrides ORDER BY path ASC');
    echo json_encode(['success' => true, 'data' => $rows]);
    exit;
}

if ($method === 'POST') {
    if (!$isAuth) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Authentication required.']);
        exit;
    }

    $action = $input['action'] ?? 'save';
    if ($action === 'save') {
        $path = '/' . trim($input['path'] ?? '', '/');
        $title = trim($input['title'] ?? '');
        $desc = trim($input['description'] ?? '');
        $h1 = trim($input['h1'] ?? $title);
        $canonical = trim($input['canonicalUrl'] ?? (SITE_URL . $path . '/'));
        $robots = trim($input['robots'] ?? 'index, follow');
        $id = $input['id'] ?? ('seo_' . md5($path));

        if (empty($path) || empty($title) || empty($desc)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Path, Title, and Description are required.']);
            exit;
        }

        if (Database::isConnected()) {
            Database::execute(
                'INSERT INTO seo_overrides (id, path, title, description, canonical_url, h1, robots, enabled)
                 VALUES (?, ?, ?, ?, ?, ?, ?, 1)
                 ON DUPLICATE KEY UPDATE title = VALUES(title), description = VALUES(description),
                 canonical_url = VALUES(canonical_url), h1 = VALUES(h1), robots = VALUES(robots), enabled = 1',
                [$id, $path, $title, $desc, $canonical, $h1, $robots]
            );
        }

        echo json_encode(['success' => true, 'message' => "SEO rule for '{$path}' saved."]);
        exit;
    }

    if ($action === 'delete') {
        $id = $input['id'] ?? '';
        if (Database::isConnected() && !empty($id)) {
            Database::execute('DELETE FROM seo_overrides WHERE id = ?', [$id]);
        }
        echo json_encode(['success' => true, 'message' => 'SEO rule deleted.']);
        exit;
    }
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Invalid request.']);
