<?php
require_once '../back-end/config/db.php';

try {
    echo "Starting seeding process...\n";

    // 1. Seed Programs
    $programs = [
        ['Islamic Education', 'Quran classes, Islamic studies, and educational programs for all ages to nurture knowledge and faith.', 'Education'],
        ['Charity & Welfare', 'Zakat distribution, food drives, and financial support for those in need in our community.', 'Charity'],
        ['Dawah', 'Spreading the beautiful message of Islam through outreach, dialogue, and community engagement.', 'Dawah'],
        ['Community Service', 'Youth programs, family counseling, and social events that strengthen community bonds.', 'Community']
    ];

    $stmt = $pdo->prepare("INSERT IGNORE INTO programs (title, description, category) VALUES (?, ?, ?)");
    foreach ($programs as $p) {
        $stmt->execute($p);
    }
    echo "Programs seeded.\n";

    // 2. Seed Notices
    $notices = [
        ['Ramadan Iftar Program 2024', 'Community iftar gathering every Saturday during Ramadan. Volunteers needed for food preparation.'],
        ['Quran Study Circle - New Batch', 'Enrollment open for the new Quran study circle starting this month. Classes for both kids and adults.'],
        ['Zakat Distribution Drive', 'Annual zakat collection and distribution for underprivileged families. Please submit your contributions.']
    ];

    $stmt = $pdo->prepare("INSERT IGNORE INTO notices (title, content) VALUES (?, ?)");
    foreach ($notices as $n) {
        $stmt->execute($n);
    }
    echo "Notices seeded.\n";

    // 3. Seed Gallery
    $gallery = [
        ['back-end/uploads/demo1.jpg', 'Community Prayer'],
        ['back-end/uploads/demo2.jpg', 'Charity Event'],
        ['back-end/uploads/demo3.jpg', 'Islamic Education']
    ];
    // Note: Files might not exist but DB will have entries
    $stmt = $pdo->prepare("INSERT IGNORE INTO gallery (image_path, caption) VALUES (?, ?)");
    foreach ($gallery as $g) {
        $stmt->execute($g);
    }
    echo "Gallery seeded.\n";

    echo "Seeding completed successfully.";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
