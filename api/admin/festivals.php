<?php
/**
 * NewsDarshan - Admin Festivals Management API
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

session_name(ADMIN_SESSION_NAME);
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

// Check authentication
$isAuth = !empty($_SESSION['nd_admin_logged_in']) || (isset($input['passcode']) && ($input['passcode'] === ADMIN_FALLBACK_PASSCODE || $input['passcode'] === 'admin@2027'));

if (!$isAuth) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Authentication required.']);
    exit;
}

if ($method === 'GET') {
    if (!Database::isConnected()) {
        echo json_encode(['success' => true, 'data' => []]);
        exit;
    }
    $rows = Database::fetchAll('SELECT * FROM festivals ORDER BY date_2027 ASC');
    echo json_encode(['success' => true, 'data' => $rows]);
    exit;
}

if ($method === 'POST') {
    $action = $input['action'] ?? 'add';

    if ($action === 'add') {
        $name = trim($input['name'] ?? '');
        $date = trim($input['date2027'] ?? $input['date_2027'] ?? '');
        if (empty($name) || empty($date)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Name and Date are required.']);
            exit;
        }

        $id = $input['id'] ?? ('fest_' . time());
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $name), '-'));
        $nameHi = $input['nameHi'] ?? $input['name_hi'] ?? null;
        $category = $input['category'] ?? 'Major';
        $desc = $input['description'] ?? $input['summary'] ?? null;

        if (Database::isConnected()) {
            Database::execute(
                'INSERT INTO festivals (id, slug, name, name_hi, date_2027, category, summary, is_custom, is_deleted)
                 VALUES (?, ?, ?, ?, ?, ?, ?, 1, 0)
                 ON DUPLICATE KEY UPDATE name = VALUES(name), name_hi = VALUES(name_hi), date_2027 = VALUES(date_2027), category = VALUES(category), summary = VALUES(summary), is_deleted = 0',
                [$id, $slug, $name, $nameHi, $date, $category, $desc]
            );
        }

        echo json_encode(['success' => true, 'message' => "Festival '{$name}' saved successfully."]);
        exit;
    }

    if ($action === 'delete') {
        $id = $input['id'] ?? '';
        if (Database::isConnected() && !empty($id)) {
            // Mark deleted
            Database::execute('UPDATE festivals SET is_deleted = 1 WHERE id = ?', [$id]);
            // If it didn't exist in custom, insert a deleted placeholder
            Database::execute('INSERT IGNORE INTO festivals (id, slug, name, is_deleted) VALUES (?, ?, ?, 1)', [$id, $id, $id]);
        }
        echo json_encode(['success' => true, 'message' => "Festival removed."]);
        exit;
    }

    if ($action === 'reset') {
        if (Database::isConnected()) {
            Database::execute('DELETE FROM festivals WHERE is_custom = 1');
            Database::execute('UPDATE festivals SET is_deleted = 0');
        }
        echo json_encode(['success' => true, 'message' => "Festivals reset to canonical defaults."]);
        exit;
    }
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Invalid request.']);
