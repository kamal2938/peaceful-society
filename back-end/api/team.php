<?php
/**
 * Team API
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM team ORDER BY id ASC");
        $team = $stmt->fetchAll();
        sendResponse('success', $team);
        break;

    case 'POST':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['name']) || empty($input['role'])) {
            sendResponse('error', 'Name and role are required');
        }
        
        $name = htmlspecialchars($input['name']);
        $role = htmlspecialchars($input['role']);
        $image_path = $input['image_path'] ?? null;
        
        $stmt = $pdo->prepare("INSERT INTO team (name, role, image_path) VALUES (?, ?, ?)");
        $stmt->execute([$name, $role, $image_path]);
        sendResponse('success', 'Team member added successfully');
        break;

    case 'PUT':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id']) || empty($input['name']) || empty($input['role'])) {
            sendResponse('error', 'ID, name and role are required');
        }
        
        $id = (int)$input['id'];
        $name = htmlspecialchars($input['name']);
        $role = htmlspecialchars($input['role']);
        $image_path = $input['image_path'] ?? null;
        
        $stmt = $pdo->prepare("UPDATE team SET name = ?, role = ?, image_path = ? WHERE id = ?");
        $stmt->execute([$name, $role, $image_path, $id]);
        sendResponse('success', 'Team member updated successfully');
        break;

    case 'DELETE':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'ID is required');
        }
        
        $id = (int)$input['id'];
        $stmt = $pdo->prepare("DELETE FROM team WHERE id = ?");
        $stmt->execute([$id]);
        sendResponse('success', 'Team member removed successfully');
        break;

    default:
        http_response_code(405);
        sendResponse('error', 'Method not allowed');
        break;
}
?>
