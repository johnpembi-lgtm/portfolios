<?php
require '../config.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $pdo->prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    $result = $stmt->execute([$input['name'], $input['email'], $input['message']]);
    
    if ($result) {
        // Update stats
        $pdo->query("UPDATE stats SET messages_count = messages_count + 1 WHERE id = 1");
        apiResponse(['success' => true, 'message' => 'Message sauvé']);
    } else {
        apiResponse(['error' => 'Erreur save'], 500);
    }
} else {
    // GET all messages
    $stmt = $pdo->query("SELECT * FROM messages ORDER BY created_at DESC LIMIT 20");
    $messages = $stmt->fetchAll(PDO::FETCH_ASSOC);
    apiResponse($messages);
}
?>

