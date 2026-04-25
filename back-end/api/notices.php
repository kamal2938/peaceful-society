<?php
/**
 * Notices API
 * CRUD operations for notices
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM notices ORDER BY created_at DESC");
        $notices = $stmt->fetchAll();
        sendResponse('success', $notices);
        break;

    case 'POST':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['title']) || empty($input['content'])) {
            sendResponse('error', 'Title and content are required');
        }
        
        $title = htmlspecialchars($input['title']);
        $content = htmlspecialchars($input['content']);
        
        $stmt = $pdo->prepare("INSERT INTO notices (title, content) VALUES (?, ?)");
        $stmt->execute([$title, $content]);
        sendResponse('success', 'Notice added successfully');
        break;

    case 'DELETE':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'Notice ID is required');
        }
        
        $id = (int)$input['id'];
        $stmt = $pdo->prepare("DELETE FROM notices WHERE id = ?");
        $stmt->execute([$id]);
        sendResponse('success', 'Notice deleted successfully');
        break;

    default:
        http_response_code(405);
        sendResponse('error', 'Method not allowed');
        break;
}
?>
