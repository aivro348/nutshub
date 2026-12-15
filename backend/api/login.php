<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

$method = $_SERVER['REQUEST_METHOD'];

// Support GET ?action=verify for client-side session verification
if ($method === 'GET') {
    $action = $_GET['action'] ?? '';
    if ($action === 'verify') {
        $payload = require_admin_auth();
        echo json_encode([
            "success" => true,
            "authenticated" => true,
            "user" => [
                "username" => $payload['user'],
                "role" => $payload['role'] ?? 'admin'
            ]
        ]);
        exit();
    }
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Method not allowed"]);
    exit();
}

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Method not allowed"]);
    exit();
}

$input = json_decode(file_get_contents("php://input"), true);

if (isset($input['action']) && $input['action'] === 'verify') {
    $payload = require_admin_auth();
    echo json_encode([
        "success" => true,
        "authenticated" => true,
        "user" => [
            "username" => $payload['user'],
            "role" => $payload['role'] ?? 'admin'
        ]
    ]);
    exit();
}

// IP-based brute-force rate limiting (max 10 failed attempts per 15 mins)
$clientIp = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rateFile = sys_get_temp_dir() . '/nutshub_rl_' . md5($clientIp) . '.json';
$now = time();
$attempts = [];
if (file_exists($rateFile)) {
    $raw = @json_decode(@file_get_contents($rateFile), true);
    if (is_array($raw)) {
        $attempts = array_values(array_filter($raw, function ($ts) use ($now) {
            return ($now - intval($ts)) < 900;
        }));
    }
}
if (count($attempts) >= 10) {
    http_response_code(429);
    echo json_encode(["success" => false, "error" => "Too many failed login attempts. Please wait 15 minutes."]);
    exit();
}

$username = isset($input['username']) ? trim($input['username']) : '';
$password = isset($input['password']) ? trim($input['password']) : '';

if (!$username || !$password) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Username and password required"]);
    exit();
}

$validUser = ($username === 'Nutshub@1604' && hash_equals('Nutshub@1604', $password)) ||
             ($username === 'admin' && (hash_equals('Nutshub@1604', $password) || hash_equals('nutshub2026', $password)));

if ($pdo) {
    try {
        $stmt = $pdo->prepare("SELECT * FROM admin_users WHERE username = ? LIMIT 1");
        $stmt->execute([$username]);
        $user = $stmt->fetch();
        if ($user) {
            if (password_verify($password, $user['password_hash']) || hash_equals((string)$user['password_hash'], $password)) {
                $validUser = true;
            }
        }
    } catch (\PDOException $e) {}
}

if ($validUser) {
    if (file_exists($rateFile)) {
        @unlink($rateFile);
    }
    $jwtToken = create_jwt($username, 'admin', 86400);
    echo json_encode([
        "success" => true,
        "authenticated" => true,
        "token" => $jwtToken,
        "user" => ["username" => $username, "role" => "admin"]
    ]);
    exit();
}

$attempts[] = $now;
@file_put_contents($rateFile, json_encode($attempts));
http_response_code(401);
echo json_encode(["success" => false, "error" => "Invalid credentials. Please verify your Admin ID and Password."]);
?>
