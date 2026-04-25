<?php
require_once 'back-end/config/db.php';

// 1. Seed Programs
$programs = [
    ['Islamic Education', 'Quran classes, Islamic studies, and educational programs for all ages to nurture knowledge and faith.', 'Education', 'Active'],
    ['Charity & Welfare', 'Zakat distribution, food drives, and financial support for those in need in our community.', 'Charity', 'Active'],
    ['Dawah & Outreach', 'Spreading the beautiful message of Islam through outreach, dialogue, and community engagement.', 'Dawah', 'Active'],
    ['Community Service', 'Youth programs, family counseling, and social events that strengthen community bonds.', 'Community Service', 'Active'],
    ['Ramadan Iftar Program', 'Community iftar gatherings every Saturday during the blessed month of Ramadan.', 'Community Service', 'Upcoming'],
    ['Quran Study Circle', 'Weekly study circles for in-depth Quran learning and Tafseer sessions.', 'Education', 'Active']
];

foreach ($programs as $p) {
    $stmt = $pdo->prepare("SELECT id FROM programs WHERE title = ?");
    $stmt->execute([$p[0]]);
    if (!$stmt->fetch()) {
        $stmt = $pdo->prepare("INSERT INTO programs (title, description, category, status) VALUES (?, ?, ?, ?)");
        $stmt->execute($p);
        echo "Seeded program: {$p[0]}\n";
    }
}

// 2. Seed Notices
$notices = [
    ['Eid-ul-Fitr Prayer Schedule', 'Eid prayer will be held in three shifts: 7:30 AM, 8:30 AM, and 9:30 AM.'],
    ['Zakat Al-Fitr Collection', 'We are now collecting Zakat Al-Fitr. The rate is $15 per person.'],
    ['Summer Youth Camp', 'Registration is open for our annual summer camp starting July 10th.']
];

foreach ($notices as $n) {
    $stmt = $pdo->prepare("SELECT id FROM notices WHERE title = ?");
    $stmt->execute([$n[0]]);
    if (!$stmt->fetch()) {
        $stmt = $pdo->prepare("INSERT INTO notices (title, content) VALUES (?, ?)");
        $stmt->execute($n);
        echo "Seeded notice: {$n[0]}\n";
    }
}

echo "Seeding complete!\n";
?>
