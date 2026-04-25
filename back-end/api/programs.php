<?php
/**
 * Programs API
 * CRUD operations for programs
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM programs ORDER BY created_at DESC");
        $programs = $stmt->fetchAll();
        sendResponse('success', $programs);
        break;

    case 'POST':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['title']) || empty($input['description'])) {
            sendResponse('error', 'Title and description are required');
        }
        
        $title = htmlspecialchars($input['title']);
        $description = htmlspecialchars($input['description']);
        $category = htmlspecialchars($input['category'] ?? 'Education');
        $status = htmlspecialchars($input['status'] ?? 'Active');
        $image_path = $input['image_path'] ?? null;
        
        $stmt = $pdo->prepare("INSERT INTO programs (title, description, category, status, image_path) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$title, $description, $category, $status, $image_path]);
        sendResponse('success', 'Program added successfully');
        break;

    case 'PUT':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id']) || empty($input['title']) || empty($input['description'])) {
            sendResponse('error', 'ID, title and description are required');
        }
        
        $id = (int)$input['id'];
        $title = htmlspecialchars($input['title']);
        $description = htmlspecialchars($input['description']);
        $category = htmlspecialchars($input['category'] ?? 'Education');
        $status = htmlspecialchars($input['status'] ?? 'Active');
        $image_path = $input['image_path'] ?? null;
        
        $stmt = $pdo->prepare("UPDATE programs SET title = ?, description = ?, category = ?, status = ?, image_path = ? WHERE id = ?");
        $stmt->execute([$title, $description, $category, $status, $image_path, $id]);
        sendResponse('success', 'Program updated successfully');
        break;

    case 'DELETE':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'Program ID is required');
        }
        
        $id = (int)$input['id'];
        $stmt = $pdo->prepare("DELETE FROM programs WHERE id = ?");
        $stmt->execute([$id]);
        sendResponse('success', 'Program deleted successfully');
        break;

    default:
        http_response_code(405);
        sendResponse('error', 'Method not allowed');
        break;
}
?>
