<?php
/**
 * Users API
 * CRUD operations for users
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

// Protect all user management routes
checkAdmin();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT id, name, email, role, created_at FROM users");
        $users = $stmt->fetchAll();
        sendResponse('success', $users);
        break;

    case 'POST':
        $input = getJsonInput();
        if (empty($input['name']) || empty($input['email']) || empty($input['password'])) {
            sendResponse('error', 'Missing required fields');
        }
        
        $name = htmlspecialchars($input['name']);
        $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
        $password = password_hash($input['password'], PASSWORD_BCRYPT);
        $role = $input['role'] ?? 'user';
        
        try {
            $stmt = $pdo->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
            $stmt->execute([$name, $email, $password, $role]);
            sendResponse('success', 'User created successfully');
        } catch (PDOException $e) {
            sendResponse('error', 'User creation failed: ' . $e->getMessage());
        }
        break;

    case 'PUT':
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'User ID is required');
        }
        
        $id = (int)$input['id'];
        $name = htmlspecialchars($input['name']);
        $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
        $role = $input['role'] ?? 'user';
        
        try {
            $stmt = $pdo->prepare("UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?");
            $stmt->execute([$name, $email, $role, $id]);
            sendResponse('success', 'User updated successfully');
        } catch (PDOException $e) {
            sendResponse('error', 'User update failed: ' . $e->getMessage());
        }
        break;

    case 'DELETE':
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'User ID is required');
        }
        
        $id = (int)$input['id'];
        $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
        $stmt->execute([$id]);
        sendResponse('success', 'User deleted successfully');
        break;

    default:
        http_response_code(405);
        sendResponse('error', 'Method not allowed');
        break;
}
?>
