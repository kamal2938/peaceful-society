<?php
require_once '../back-end/config/db.php';

$stmt = $pdo->query("SELECT * FROM programs");
$programs = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo "Total Programs: " . count($programs) . "\n";
print_r($programs);
?>
