<?php
/**
 * Authentication Middleware
 * Checks if a valid session exists for admin routes
 */

// Start session
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// CORS Headers - Dynamic to allow credentials
$origin = $_SERVER['HTTP_ORIGIN'] ?? '*';
header("Access-Control-Allow-Origin: $origin");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

function checkAdmin() {
    if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
        header('Content-Type: application/json');
        http_response_code(401);
        echo json_encode([
            "status" => "error",
            "message" => "Unauthorized access. Admin privileges required."
        ]);
        exit;
    }
}

/**
 * Helper to get JSON input
 */
function getJsonInput() {
    return json_decode(file_get_contents('php://input'), true);
}

/**
 * Helper to send JSON response
 */
function sendResponse($status, $dataOrMessage) {
    header('Content-Type: application/json');
    $response = ["status" => $status];
    
    if ($status === 'success') {
        $response['data'] = $dataOrMessage;
    } else {
        $response['message'] = $dataOrMessage;
    }
    
    echo json_encode($response);
    exit;
}
?>
