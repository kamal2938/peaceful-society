<?php
require 'back-end/config/db.php';
$hash = password_hash('admin123', PASSWORD_BCRYPT);
$stmt = $pdo->prepare("UPDATE users SET password = ? WHERE email = ?");
$stmt->execute([$hash, 'admin@peaceful.org']);
echo "Update successful. New Hash: " . $hash . "\n";
?>
