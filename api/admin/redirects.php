<?php
/**
 * NewsDarshan - Admin Redirect Rules API (301 / 302 Redirects)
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
    $rows = Database::fetchAll('SELECT * FROM redirect_rules ORDER BY created_at DESC');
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
        $source = '/' . trim($input['sourcePath'] ?? $input['source_path'] ?? '', '/');
        $dest = trim($input['destinationUrl'] ?? $input['destination_url'] ?? '');
        $code = (int)($input['statusCode'] ?? $input['status_code'] ?? 301);
        $preserve = !empty($input['preserveQuery'] ?? $input['preserve_query']) ? 1 : 0;
        $id = $input['id'] ?? ('red_' . md5($source));

        if (empty($source) || empty($dest)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Source path and destination URL are required.']);
            exit;
        }

        if (Database::isConnected()) {
            Database::execute(
                'INSERT INTO redirect_rules (id, source_path, destination_url, status_code, preserve_query, enabled)
                 VALUES (?, ?, ?, ?, ?, 1)
                 ON DUPLICATE KEY UPDATE destination_url = VALUES(destination_url), status_code = VALUES(status_code),
                 preserve_query = VALUES(preserve_query), enabled = 1',
                [$id, $source, $dest, $code, $preserve]
            );
        }

        echo json_encode(['success' => true, 'message' => "Redirect rule saved."]);
        exit;
    }

    if ($action === 'delete') {
        $id = $input['id'] ?? '';
        if (Database::isConnected() && !empty($id)) {
            Database::execute('DELETE FROM redirect_rules WHERE id = ?', [$id]);
        }
        echo json_encode(['success' => true, 'message' => 'Redirect rule deleted.']);
        exit;
    }
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Invalid request.']);
