<?php
/**
 * NewsDarshan - /api/notifications/subscribe Endpoint
 * Records push notification / reminder preferences
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

$city = $input['city'] ?? 'delhi';
$lang = $input['language'] ?? 'en';
$rashi = $input['selectedRashi'] ?? 'mesha';
$time = $input['scheduledTime'] ?? '06:00';
$endpoint = $input['endpoint'] ?? null;
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';

if (Database::isConnected()) {
    $sql = 'INSERT INTO subscribers (endpoint, city, language, selected_rashi, scheduled_time, preferences_json, ip_address, user_agent)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    Database::execute($sql, [
        $endpoint,
        $city,
        $lang,
        $rashi,
        $time,
        json_encode($input),
        $ip,
        $ua
    ]);
}

echo json_encode([
    'success' => true,
    'message' => 'Notification subscription recorded successfully.'
]);
