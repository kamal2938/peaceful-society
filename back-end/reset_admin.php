<?php
require_once 'config/db.php';

$password = 'admin123';
$hash = password_hash($password, PASSWORD_BCRYPT);
$email = 'admin@peaceful.org';

try {
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE email = ?");
    $stmt->execute([$hash, $email]);
    
    if ($stmt->rowCount() > 0) {
        echo "Admin password updated successfully to: $password";
    } else {
        // Maybe user doesn't exist?
        $stmt = $pdo->prepare("INSERT INTO users (name, email, password, role) VALUES ('Admin', ?, ?, 'admin')");
        $stmt->execute([$email, $hash]);
        echo "Admin user created successfully with password: $password";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
