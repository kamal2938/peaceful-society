<?php
/**
 * Register API
 * Handles public user registration and adds to team
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $input = getJsonInput();
    
    if (empty($input['name']) || empty($input['email']) || empty($input['password'])) {
        sendResponse('error', 'All fields are required');
    }
    
    $name = htmlspecialchars($input['name']);
    $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
    $password = password_hash($input['password'], PASSWORD_BCRYPT);
    $role = 'user'; // Default role for registration
    
    try {
        // Check if email already exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            sendResponse('error', 'Email already registered');
        }

        $pdo->beginTransaction();

        // 1. Insert into users table
        $stmt = $pdo->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
        $stmt->execute([$name, $email, $password, $role]);
        $user_id = $pdo->lastInsertId();

        // 2. Add to team table
        // We'll use "Community Member" as the default role for new signups in the team section
        $stmt = $pdo->prepare("INSERT INTO team (name, role, image_path) VALUES (?, ?, ?)");
        $stmt->execute([$name, 'Community Member', null]);

        $pdo->commit();

        // Start session after successful registration
        $_SESSION['user_id'] = $user_id;
        $_SESSION['name'] = $name;
        $_SESSION['role'] = $role;

        sendResponse('success', [
            "id" => $user_id,
            "name" => $name,
            "email" => $email,
            "role" => $role
        ]);
    } catch (PDOException $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        sendResponse('error', 'Registration failed: ' . $e->getMessage());
    }
} else {
    http_response_code(405);
    sendResponse('error', 'Method not allowed');
}
?>
