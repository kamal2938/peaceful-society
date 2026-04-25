<?php
/**
 * Auth API
 * Handles login and session management
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $input = getJsonInput();
    
    if (!isset($input['email']) || !isset($input['password'])) {
        sendResponse('error', 'Email and password are required');
    }
    
    $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
    $password = $input['password'];
    
    $logFile = __DIR__ . '/../../debug.log';
    file_put_contents($logFile, "[" . date('Y-m-d H:i:s') . "] Login attempt for: $email\n", FILE_APPEND);
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if ($user) {
        file_put_contents($logFile, "[" . date('Y-m-d H:i:s') . "] User found. Hash: " . $user['password'] . "\n", FILE_APPEND);
        $verify = password_verify($password, $user['password']);
        file_put_contents($logFile, "[" . date('Y-m-d H:i:s') . "] Verify result: " . ($verify ? 'true' : 'false') . "\n", FILE_APPEND);
        
        if ($verify) {
            // Start session
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['name'] = $user['name'];
            $_SESSION['role'] = $user['role'];
            
            sendResponse('success', [
                "id" => $user['id'],
                "name" => $user['name'],
                "email" => $user['email'],
                "role" => $user['role']
            ]);
        } else {
            sendResponse('error', 'Invalid email or password');
        }
    } else {
        error_log("User NOT found in database.");
        sendResponse('error', 'Invalid email or password');
    }
} elseif ($method === 'GET') {
    // Check current status
    if (isset($_SESSION['user_id'])) {
        sendResponse('success', [
            "id" => $_SESSION['user_id'],
            "name" => $_SESSION['name'],
            "role" => $_SESSION['role']
        ]);
    } else {
        sendResponse('error', 'Not logged in');
    }
} elseif ($method === 'DELETE') {
    // Logout
    session_destroy();
    sendResponse('success', 'Logged out successfully');
} else {
    http_response_code(405);
    sendResponse('error', 'Method not allowed');
}
?>
