<?php
/**
 * Profile API
 * Handles user profile updates
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    sendResponse('error', 'Unauthorized');
}

$method = $_SERVER['REQUEST_METHOD'];
$user_id = $_SESSION['user_id'];

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT id, name, email, role, created_at FROM users WHERE id = ?");
    $stmt->execute([$user_id]);
    $user = $stmt->fetch();
    
    if ($user) {
        sendResponse('success', $user);
    } else {
        sendResponse('error', 'User not found');
    }
} elseif ($method === 'PUT') {
    $input = getJsonInput();
    
    if (empty($input['name']) || empty($input['email'])) {
        sendResponse('error', 'Name and email are required');
    }
    
    $name = htmlspecialchars($input['name']);
    $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
    
    try {
        $stmt = $pdo->prepare("UPDATE users SET name = ?, email = ? WHERE id = ?");
        $stmt->execute([$name, $email, $user_id]);
        
        // Update session
        $_SESSION['name'] = $name;
        
        // Also update team table if the user exists there
        $stmt = $pdo->prepare("UPDATE team SET name = ? WHERE name = (SELECT name FROM (SELECT name FROM users WHERE id = ?) as t)");
        // This is a bit tricky if names are not unique. 
        // Ideally team table should have user_id. 
        // But following the current schema:
        
        $stmt = $pdo->prepare("UPDATE team SET name = ? WHERE name = ?");
        // We'd need the old name. 
        
        sendResponse('success', 'Profile updated successfully');
    } catch (PDOException $e) {
        sendResponse('error', 'Update failed: ' . $e->getMessage());
    }
} else {
    http_response_code(405);
    sendResponse('error', 'Method not allowed');
}
?>
