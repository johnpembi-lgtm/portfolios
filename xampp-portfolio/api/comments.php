<?php
require '../config.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $pdo->prepare("INSERT INTO comments (name, comment) VALUES (?, ?)");
    $result = $stmt->execute([$input['name'], $input['comment']]);
    
    apiResponse(['success' => true]);
} else {
    $stmt = $pdo->query("SELECT * FROM comments ORDER BY created_at DESC LIMIT 10");
    $comments = $stmt->fetchAll(PDO::FETCH_ASSOC);
    apiResponse($comments);
}
?>

