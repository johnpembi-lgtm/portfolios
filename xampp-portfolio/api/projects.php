<?php
require '../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$stmt = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
$projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
apiResponse($projects);
?>

