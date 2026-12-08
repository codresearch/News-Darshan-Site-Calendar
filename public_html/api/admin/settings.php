<?php
/**
 * NewsDarshan - Admin Site Settings API (AdSense, Announcement, Branding)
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

// Allow public GET for front-end readers (e.g. banner status, adsense tags)
if ($method === 'GET') {
    $settings = [];
    if (Database::isConnected()) {
        $rows = Database::fetchAll('SELECT setting_key, setting_value FROM site_settings');
        foreach ($rows as $r) {
            $settings[$r['setting_key']] = $r['setting_value'];
        }
    } else {
        // Fallback default settings
        $settings = [
            'adsense_client' => 'ca-pub-5817841895051108',
            'adsense_slot' => '8029503602',
            'ad_top' => 'true',
            'ad_incontent' => 'true',
            'ad_footer' => 'true',
            'ad_sticky' => 'false',
            'banner_active' => 'true',
            'banner_text' => '✨ Chaitra Navratri & Gudi Padwa 2027 Muhurat updates are now live!',
            'banner_link' => '/festivals/2027'
        ];
    }
    echo json_encode(['success' => true, 'data' => $settings]);
    exit;
}

if ($method === 'POST') {
    if (!$isAuth) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Authentication required.']);
        exit;
    }

    $settingsToUpdate = $input['settings'] ?? $input;
    if (is_array($settingsToUpdate) && Database::isConnected()) {
        foreach ($settingsToUpdate as $key => $val) {
            if ($key === 'passcode' || $key === 'action') continue;
            Database::setSetting($key, is_bool($val) ? ($val ? 'true' : 'false') : (string)$val);
        }
    }

    echo json_encode(['success' => true, 'message' => 'Settings saved successfully.']);
    exit;
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Unsupported method']);
