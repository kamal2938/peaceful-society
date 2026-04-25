<?php
require_once '../back-end/config/db.php';

try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS team (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        image_path VARCHAR(255) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");
    echo "Team table created successfully.\n";

    // Initial seeding
    $leaders = [
        ['Imam Abdullah', 'Chairman'],
        ['Dr. Fatima Rahman', 'Director of Education'],
        ['Brother Yusuf Ali', 'Charity Coordinator'],
        ['Sister Aisha Khan', 'Youth Program Lead']
    ];

    $stmt = $pdo->prepare("INSERT IGNORE INTO team (name, role) VALUES (?, ?)");
    foreach ($leaders as $l) {
        $stmt->execute($l);
    }
    echo "Initial team members seeded.";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
