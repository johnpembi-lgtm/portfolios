<?php
require '../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Incrément visiteur
$pdo->query("UPDATE stats SET visitors = visitors + 1 WHERE id = 1");

// Récup stats
$stmt = $pdo->query("SELECT * FROM stats LIMIT 1");
$stats = $stmt->fetch(PDO::FETCH_ASSOC);

apiResponse($stats ?: ['visitors' => 1, 'messages_count' => 0]);
?>

