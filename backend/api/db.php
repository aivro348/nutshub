<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$pdo = null;
$db_error = null;
$use_json_fallback = false;

$dbDir = __DIR__ . '/../database';
if (!file_exists($dbDir)) {
    @mkdir($dbDir, 0777, true);
}
$jsonFile = $dbDir . '/products.json';
$seedFile = $dbDir . '/seed_products.json';

// 1. Try MySQL Connection
$hosts = [
    getenv('MYSQL_HOST') ?: (getenv('DB_HOST') ?: 'localhost'),
    '127.0.0.1',
    'srv1329.hstgr.io'
];
$db   = getenv('MYSQL_DATABASE') ?: (getenv('DB_NAME') ?: 'u110415653_nutshub');
$user = getenv('MYSQL_USER') ?: (getenv('DB_USER') ?: 'u110415653_nutshub_user');
$pass = getenv('MYSQL_PASSWORD') ?: (getenv('DB_PASS') ?: 'NutsHub2026!Secure');

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

foreach ($hosts as $h) {
    if (!$h) continue;
    try {
        $dsn = "mysql:host=$h;dbname=$db;charset=utf8mb4";
        $pdo = new PDO($dsn, $user, $pass, $options);
        if ($pdo) break;
    } catch (\PDOException $e) {
        $db_error = $e->getMessage();
    }
}

// 2. Fallback to SQLite Database if MySQL is unconfigured
if (!$pdo && extension_loaded('pdo_sqlite')) {
    try {
        $sqliteFile = $dbDir . '/nutshub.sqlite';
        $pdo = new PDO("sqlite:" . $sqliteFile, null, null, $options);
    } catch (\PDOException $e) {
        $db_error = $e->getMessage();
        $pdo = null;
    }
}

if (!$pdo) {
    $use_json_fallback = true;
}

// 3. Initialize PDO tables and seed data
if ($pdo) {
    try {
        $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
        if ($driver === 'sqlite') {
            $pdo->exec("CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                code TEXT,
                name TEXT NOT NULL,
                category TEXT,
                badge TEXT,
                description TEXT,
                price TEXT NOT NULL,
                unit TEXT,
                price_kg TEXT,
                image TEXT,
                tags TEXT,
                full_description TEXT,
                nutrition TEXT,
                benefits TEXT,
                medical_uses TEXT,
                eating_advice TEXT,
                is_active INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )");
            $pdo->exec("CREATE TABLE IF NOT EXISTS visitors (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ip_address TEXT,
                user_agent TEXT,
                visited_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )");
            $pdo->exec("CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_ref TEXT UNIQUE,
                customer_name TEXT,
                grand_total REAL,
                status TEXT DEFAULT 'completed',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )");
        } else {
            $pdo->exec("CREATE TABLE IF NOT EXISTS products (
                id VARCHAR(100) PRIMARY KEY,
                code VARCHAR(20),
                name VARCHAR(255) NOT NULL,
                category VARCHAR(100),
                badge VARCHAR(50),
                description TEXT,
                price VARCHAR(50) NOT NULL,
                unit VARCHAR(20),
                price_kg VARCHAR(50),
                image TEXT,
                tags JSON,
                full_description TEXT,
                nutrition JSON,
                benefits JSON,
                medical_uses TEXT,
                eating_advice TEXT,
                is_active TINYINT(1) DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
            $pdo->exec("CREATE TABLE IF NOT EXISTS visitors (
                id INT AUTO_INCREMENT PRIMARY KEY,
                ip_address VARCHAR(45),
                user_agent TEXT,
                visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
            $pdo->exec("CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_ref VARCHAR(50) UNIQUE,
                customer_name VARCHAR(100),
                grand_total DECIMAL(10, 2),
                status VARCHAR(50) DEFAULT 'completed',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
        }

        // Seed products if table is empty
        $stmtCount = $pdo->query("SELECT COUNT(*) as cnt FROM products");
        $cnt = $stmtCount->fetchColumn();
        if ($cnt == 0 && file_exists($seedFile)) {
            $initialProducts = json_decode(file_get_contents($seedFile), true);
            if (is_array($initialProducts)) {
                $stmtIns = $pdo->prepare("INSERT INTO products (
                    id, code, name, category, badge, description, price, unit, price_kg, image, tags, full_description, nutrition, benefits, medical_uses, eating_advice, is_active
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)");
                foreach ($initialProducts as $p) {
                    $stmtIns->execute([
                        $p['id'],
                        $p['code'] ?? '1000',
                        $p['name'],
                        $p['category'] ?? 'almonds-nuts',
                        $p['badge'] ?? 'premium',
                        $p['desc'] ?? '',
                        $p['price'],
                        $p['unit'] ?? '250g',
                        $p['priceKg'] ?? $p['price'],
                        $p['image'] ?? '/images/almonds.png',
                        json_encode($p['tags'] ?? []),
                        $p['fullDesc'] ?? '',
                        json_encode($p['nutrition'] ?? []),
                        json_encode($p['benefits'] ?? []),
                        $p['medicalUses'] ?? '',
                        $p['eatingAdvice'] ?? ''
                    ]);
                }
            }
        }
    } catch (\PDOException $e) {
        $db_error = $e->getMessage();
    }
}

// 4. JSON Storage Helpers if PDO is unavailable
function get_json_products_store() {
    global $jsonFile, $seedFile;
    if (file_exists($jsonFile)) {
        $content = file_get_contents($jsonFile);
        $data = json_decode($content, true);
        if (is_array($data)) return $data;
    }
    if (file_exists($seedFile)) {
        $content = file_get_contents($seedFile);
        $data = json_decode($content, true);
        if (is_array($data)) {
            file_put_contents($jsonFile, json_encode($data, JSON_PRETTY_PRINT));
            return $data;
        }
    }
    return [];
}

function save_json_products_store($products) {
    global $jsonFile;
    file_put_contents($jsonFile, json_encode($products, JSON_PRETTY_PRINT));
}
?>
