<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$hosts = [
    getenv('MYSQL_HOST') ?: (getenv('DB_HOST') ?: 'localhost'),
    '127.0.0.1',
    'srv1329.hstgr.io'
];
$db   = getenv('MYSQL_DATABASE') ?: (getenv('DB_NAME') ?: 'u110415653_nutshub');
$user = getenv('MYSQL_USER') ?: (getenv('DB_USER') ?: 'u110415653_nutshub_user');
$pass = getenv('MYSQL_PASSWORD') ?: (getenv('DB_PASS') ?: 'NutsHub2026!Secure');
$charset = 'utf8mb4';

$pdo = null;
$db_error = null;

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

foreach ($hosts as $h) {
    if (!$h) continue;
    try {
        $dsn = "mysql:host=$h;dbname=$db;charset=$charset";
        $pdo = new PDO($dsn, $user, $pass, $options);
        if ($pdo) break;
    } catch (\PDOException $e) {
        $db_error = $e->getMessage();
        try {
            $dsnNoDb = "mysql:host=$h;charset=$charset";
            $pdo = new PDO($dsnNoDb, $user, $pass, $options);
            $pdo->exec("CREATE DATABASE IF NOT EXISTS `$db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;");
            $pdo->exec("USE `$db`;");
            if ($pdo) break;
        } catch (\PDOException $e2) {
            $db_error = $e2->getMessage();
            $pdo = null;
        }
    }
}
?>
