<?php
/**
 * Gallery API
 * CRUD operations and image uploads for the gallery
 */

require_once '../config/db.php';
require_once '../middleware/auth_check.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM gallery ORDER BY uploaded_at DESC");
        $gallery = $stmt->fetchAll();
        sendResponse('success', $gallery);
        break;

    case 'POST':
        checkAdmin();
        
        // Handle file upload
        if (!isset($_FILES['image'])) {
            sendResponse('error', 'No image file uploaded');
        }

        $caption = htmlspecialchars($_POST['caption'] ?? '');
        $file = $_FILES['image'];
        $uploadDir = '../uploads/';
        
        // Ensure directory exists
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $fileName = time() . '_' . basename($file['name']);
        $targetPath = $uploadDir . $fileName;
        $fileType = strtolower(pathinfo($targetPath, PATHINFO_EXTENSION));

        // Validate image
        $allowedTypes = ['jpg', 'jpeg', 'png', 'gif'];
        if (!in_array($fileType, $allowedTypes)) {
            sendResponse('error', 'Only JPG, JPEG, PNG, & GIF files are allowed.');
        }

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {
            $imagePath = 'back-end/uploads/' . $fileName; // Path relative to project root
            $stmt = $pdo->prepare("INSERT INTO gallery (image_path, caption) VALUES (?, ?)");
            $stmt->execute([$imagePath, $caption]);
            sendResponse('success', ['id' => $pdo->lastInsertId(), 'path' => $imagePath]);
        } else {
            sendResponse('error', 'Failed to move uploaded file');
        }
        break;

    case 'DELETE':
        checkAdmin();
        $input = getJsonInput();
        if (empty($input['id'])) {
            sendResponse('error', 'Image ID is required');
        }
        
        $id = (int)$input['id'];
        
        // Get path to delete file from disk
        $stmt = $pdo->prepare("SELECT image_path FROM gallery WHERE id = ?");
        $stmt->execute([$id]);
        $image = $stmt->fetch();
        
        if ($image) {
            $fullPath = '../../' . $image['image_path']; // Adjust path to reach file from api/ folder
            if (file_exists($fullPath)) {
                unlink($fullPath);
            }
            
            $stmt = $pdo->prepare("DELETE FROM gallery WHERE id = ?");
            $stmt->execute([$id]);
            sendResponse('success', 'Image deleted successfully');
        } else {
            sendResponse('error', 'Image not found');
        }
        break;

    default:
        http_response_code(405);
        sendResponse('error', 'Method not allowed');
        break;
}
?>
