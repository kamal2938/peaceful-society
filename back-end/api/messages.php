<?php
/**
 * Messages API
 * Contact form submission and admin viewing
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'POST':
        // Public contact form submission
        $input = getJsonInput();
        if (empty($input['name']) || empty($input['email']) || empty($input['message'])) {
            sendResponse('error', 'All fields are required');
        }
        
        $name = htmlspecialchars($input['name']);
        $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
        $message = htmlspecialchars($input['message']);
        
        try {
            $stmt = $pdo->prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
            $stmt->execute([$name, $email, $message]);
            sendResponse('success', 'Message sent successfully');
        } catch (PDOException $e) {
            sendResponse('error', 'Failed to send message: ' . $e->getMessage());
        }
        break;

    case 'GET':
        // Admin viewing messages
        checkAdmin();
        $stmt = $pdo->query("SELECT * FROM messages ORDER BY created_at DESC");
        $messages = $stmt->fetchAll();
        sendResponse('success', $messages);
        break;

    case 'DELETE':
        // Admin deleting messages
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'Message ID is required');
        }
        
        $id = (int)$input['id'];
        $stmt = $pdo->prepare("DELETE FROM messages WHERE id = ?");
        $stmt->execute([$id]);
        sendResponse('success', 'Message deleted successfully');
        break;

    default:
        http_response_code(405);
        sendResponse('error', 'Method not allowed');
        break;
}
?>
