<?php
require_once '../back-end/config/db.php';

try {
    // Add category column to programs table if it doesn't exist
    $pdo->exec("ALTER TABLE programs ADD COLUMN IF NOT EXISTS category VARCHAR(50) DEFAULT 'Education' AFTER description");
    
    // Add status column to programs table if it doesn't exist
    $pdo->exec("ALTER TABLE programs ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'Active' AFTER category");
    
    echo "Database schema updated successfully.";
} catch (Exception $e) {
    echo "Error updating database: " . $e->getMessage();
}
?>
