<?php
require_once __DIR__ . '/db.php';

header('Content-Type: application/json');

$ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$agent = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';

if ($pdo) {
    try {
        $stmt = $pdo->prepare("INSERT INTO visitors (ip_address, user_agent) VALUES (?, ?)");
        $stmt->execute([$ip, substr($agent, 0, 255)]);
    } catch (\PDOException $e) {}
}

echo json_encode(["success" => true, "tracked" => true]);
?>
