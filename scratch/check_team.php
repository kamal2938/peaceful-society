<?php
require_once '../back-end/config/db.php';
$stmt = $pdo->query("SELECT * FROM team");
echo json_encode($stmt->fetchAll());
?>
