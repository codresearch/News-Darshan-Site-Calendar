<?php
/**
 * NewsDarshan - Analytics API
 * Records real-time page hits and fetches aggregate traffic reports
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;
    $path = trim($input['path'] ?? '/', '/');
    $path = '/' . $path;
    $today = date('Y-m-d');

    if (Database::isConnected()) {
        $sql = 'INSERT INTO page_analytics (path, view_date, views_count)
                VALUES (?, ?, 1)
                ON DUPLICATE KEY UPDATE views_count = views_count + 1';
        Database::execute($sql, [$path, $today]);
    }

    echo json_encode(['success' => true]);
    exit;
}

if ($method === 'GET') {
    $todayViews = 0;
    $totalViews = 0;
    $topPages = [];

    if (Database::isConnected()) {
        $todayRow = Database::fetchOne('SELECT SUM(views_count) as total FROM page_analytics WHERE view_date = CURDATE()');
        $todayViews = (int)($todayRow['total'] ?? 0);

        $totalRow = Database::fetchOne('SELECT SUM(views_count) as total FROM page_analytics');
        $totalViews = (int)($totalRow['total'] ?? 0);

        $topPages = Database::fetchAll(
            'SELECT path, SUM(views_count) as views FROM page_analytics GROUP BY path ORDER BY views DESC LIMIT 20'
        );
    }

    echo json_encode([
        'success' => true,
        'todayViews' => $todayViews,
        'totalViews' => $totalViews,
        'topPages' => $topPages
    ]);
    exit;
}
