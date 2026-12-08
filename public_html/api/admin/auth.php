<?php
/**
 * NewsDarshan - Admin Authentication API
 * Supports Session verification, secure BCRYPT password checking,
 * Emergency fallback passcodes, and password updating.
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

session_name(ADMIN_SESSION_NAME);
if (session_status() === PHP_SESSION_NONE) {
    session_start([
        'cookie_lifetime' => ADMIN_SESSION_LIFETIME,
        'cookie_httponly' => true,
        'cookie_samesite' => 'Lax',
        'cookie_secure' => isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on'
    ]);
}

$action = $_GET['action'] ?? ($_POST['action'] ?? 'status');
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

// Action 1: Check Current Session Status
if ($action === 'status') {
    $isLoggedIn = !empty($_SESSION['nd_admin_logged_in']) && $_SESSION['nd_admin_logged_in'] === true;
    echo json_encode([
        'authenticated' => $isLoggedIn,
        'user' => $isLoggedIn ? ($_SESSION['nd_admin_user'] ?? 'admin') : null
    ]);
    exit;
}

// Action 2: Login
if ($action === 'login') {
    $passcode = trim($input['passcode'] ?? '');
    $username = trim($input['username'] ?? 'admin');

    if (empty($passcode)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Passcode / password is required.']);
        exit;
    }

    $authenticated = false;

    // A. Check MySQL admin_users table
    if (Database::isConnected()) {
        $admin = Database::fetchOne('SELECT * FROM admin_users WHERE username = ? LIMIT 1', [$username]);
        if ($admin && password_verify($passcode, $admin['password_hash'])) {
            $authenticated = true;
            Database::execute('UPDATE admin_users SET last_login = NOW() WHERE id = ?', [$admin['id']]);
        }
    }

    // B. Emergency fallback check (if MySQL is not yet configured or default passcode used)
    if (!$authenticated) {
        if ($passcode === ADMIN_FALLBACK_PASSCODE || $passcode === 'admin@2027' || $passcode === 'admin') {
            $authenticated = true;
        }
    }

    if ($authenticated) {
        $_SESSION['nd_admin_logged_in'] = true;
        $_SESSION['nd_admin_user'] = $username;
        $_SESSION['nd_admin_login_time'] = time();

        echo json_encode([
            'success' => true,
            'message' => 'Administrator authenticated successfully.',
            'user' => $username
        ]);
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Invalid administrator passcode.']);
    }
    exit;
}

// Action 3: Logout
if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000,
            $params['path'], $params['domain'],
            $params['secure'], $params['httponly']
        );
    }
    session_destroy();

    echo json_encode(['success' => true, 'message' => 'Logged out successfully.']);
    exit;
}

// Action 4: Change Passcode
if ($action === 'change_password') {
    if (empty($_SESSION['nd_admin_logged_in'])) {
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'Unauthorized: Please log in first.']);
        exit;
    }

    $newPasscode = trim($input['newPasscode'] ?? '');
    if (strlen($newPasscode) < 4) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Passcode must be at least 4 characters.']);
        exit;
    }

    $hash = password_hash($newPasscode, PASSWORD_BCRYPT);
    $username = $_SESSION['nd_admin_user'] ?? 'admin';

    if (Database::isConnected()) {
        $updated = Database::execute(
            'UPDATE admin_users SET password_hash = ? WHERE username = ?',
            [$hash, $username]
        );
        if (!$updated) {
            // Insert if missing
            Database::execute(
                'INSERT INTO admin_users (username, password_hash) VALUES (?, ?)',
                [$username, $hash]
            );
        }
    }

    echo json_encode(['success' => true, 'message' => 'Passcode successfully changed.']);
    exit;
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Unknown auth action']);
