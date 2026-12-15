<?php
require_once __DIR__ . '/db.php';

header('Content-Type: application/json');

$ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $parts = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
    $candidate = trim($parts[0]);
    if (filter_var($candidate, FILTER_VALIDATE_IP)) {
        $ip = $candidate;
    }
} elseif (!empty($_SERVER['HTTP_X_REAL_IP']) && filter_var($_SERVER['HTTP_X_REAL_IP'], FILTER_VALIDATE_IP)) {
    $ip = $_SERVER['HTTP_X_REAL_IP'];
}

$agent = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';
$page = isset($_GET['page']) ? substr(trim($_GET['page']), 0, 255) : '/';

// Skip automated bots / Hostinger screenshot crawler so only real user visits are logged
if (preg_match('/HostingerSelfie|bot|crawl|spider|slurp|curl|wget|headless/i', $agent)) {
    echo json_encode(["success" => true, "tracked" => false, "reason" => "bot_filtered"]);
    exit();
}

// Resolve City, Country with local temp cache (1s timeout)
$location = 'Unknown';
if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
    $geoCacheFile = sys_get_temp_dir() . '/nutshub_geo_' . md5($ip) . '.txt';
    if (file_exists($geoCacheFile) && (time() - filemtime($geoCacheFile)) < 86400) {
        $location = trim(@file_get_contents($geoCacheFile)) ?: 'Unknown';
    } else {
        $ctx = stream_context_create(['http' => ['timeout' => 1.0]]);
        $geoRaw = @file_get_contents("http://ip-api.com/json/" . urlencode($ip) . "?fields=status,city,countryCode", false, $ctx);
        if ($geoRaw) {
            $geo = @json_decode($geoRaw, true);
            if (is_array($geo) && ($geo['status'] ?? '') === 'success') {
                $city = trim($geo['city'] ?? '');
                $cc = trim($geo['countryCode'] ?? '');
                $location = $city && $cc ? "$city, $cc" : ($cc ?: 'Unknown');
                @file_put_contents($geoCacheFile, $location);
            }
        }
    }
} else {
    $location = 'Local Network';
}

if ($pdo) {
    // Ensure location and page_url columns exist (safe idempotent migration)
    try { $pdo->exec("ALTER TABLE visitors ADD COLUMN location VARCHAR(120) DEFAULT NULL"); } catch (\PDOException $e) {}
    try { $pdo->exec("ALTER TABLE visitors ADD COLUMN page_url VARCHAR(255) DEFAULT '/'"); } catch (\PDOException $e) {}

    try {
        $stmt = $pdo->prepare("INSERT INTO visitors (ip_address, location, page_url, user_agent) VALUES (?, ?, ?, ?)");
        $stmt->execute([$ip, substr($location, 0, 120), $page, substr($agent, 0, 255)]);
    } catch (\PDOException $e) {
        try {
            $stmt = $pdo->prepare("INSERT INTO visitors (ip_address, user_agent) VALUES (?, ?)");
            $stmt->execute([$ip, substr($agent, 0, 255)]);
        } catch (\PDOException $e2) {}
    }
}

echo json_encode(["success" => true, "tracked" => true, "location" => $location]);
?>
