<?php
session_start();
require 'config.php';

if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== 'admin123') {
    if ($_POST['pass'] ?? '' === 'admin123') {
        $_SESSION['admin'] = 'admin123';
    } else {
        $login = true;
        include 'header-admin.php'; // Simple
        echo '<h1>Admin Portfolio</h1><form method="POST"><input name="pass" type="password" placeholder="admin123"><button>Login</button></form>';
        exit;
    }
}

// Handle POST
if ($_POST) {
    if (isset($_POST['add_project'])) {
        $stmt = $pdo->prepare("INSERT INTO projects (title, description, tech, github) VALUES (?, ?, ?, ?)");
        $stmt->execute([$_POST['title'], $_POST['desc'], $_POST['tech'], $_POST['github']]);
    }
    // Add message simu, etc.
}

// Fetch data
$projects = $pdo->query("SELECT * FROM projects")->fetchAll();
$messages = $pdo->query("SELECT COUNT(*) as count FROM messages")->fetch();
$stats = $pdo->query("SELECT * FROM stats")->fetch();
?>

<!DOCTYPE html>
<html>
<head>
<title>Admin</title>
<style>
body { font-family: Arial; background: #222; color: #0f0; padding: 20px; }
form { background: #333; padding: 20px; margin: 20px 0; border: 1px solid #0f0; }
input, textarea { width: 100%; margin: 5px 0; padding: 10px; background: #111; color: #0f0; border: 1px solid #0f0; }
button { background: #0f0; color: #000; padding: 10px 20px; border: none; cursor: pointer; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #0f0; padding: 10px; text-align: left; }
</style>
</head>
<body>
<h1>🚀 Admin Portfolio XAMPP</h1>
<a href="../">← Frontend</a> | <a href="?logout=1">Logout</a>

<h2>📊 Stats</h2>
<p>Visiteurs: <strong><?php echo $stats['visitors'] ?? 0; ?></strong> | Messages: <strong><?php echo $messages['count']; ?></strong></p>

<h2>➕ Ajouter Projet</h2>
<form method="POST">
    <input name="title" placeholder="Titre projet" required>
    <textarea name="desc" placeholder="Description"></textarea>
    <input name="tech" placeholder="Tech (HTML,PHP)">
    <input name="github" placeholder="https://github.com/...">
    <input type="hidden" name="add_project" value="1">
    <button>Ajouter Projet</button>
</form>

<h2>📋 Projets (<?php echo count($projects); ?>)</h2>
<table>
<tr><th>ID</th><th>Titre</th><th>Tech</th><th>Date</th></tr>
<?php foreach($projects as $p): ?>
<tr>
    <td><?php echo $p['id']; ?></td>
    <td><?php echo htmlspecialchars($p['title']); ?></td>
    <td><?php echo htmlspecialchars($p['tech']); ?></td>
    <td><?php echo $p['created_at']; ?></td>
</tr>
<?php endforeach; ?>
</table>

<h2>📨 Messages récents</h2>
<?php 
$stmt = $pdo->query("SELECT * FROM messages ORDER BY created_at DESC LIMIT 10");
$msgs = $stmt->fetchAll();
foreach($msgs as $m): ?>
<div style="background:#444; padding:15px; margin:10px 0; border-left:3px solid #0f0;">
    <strong><?php echo htmlspecialchars($m['name']); ?> </strong> (<?php echo $m['email']; ?>) 
    <br><?php echo nl2br(htmlspecialchars($m['message'])); ?>
    <small><?php echo $m['created_at']; ?></small>
</div>
<?php endforeach; ?>

</body>
</html>

