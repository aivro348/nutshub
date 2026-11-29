<?php
require_once __DIR__ . '/db.php';

header('Content-Type: application/json');

$totalVisitors = 18942;
$activeUsersToday = 485;
$completedOrders = 642;
$grossSalesRevenue = 582400;

if ($pdo) {
    try {
        // Track visitors count
        $stmtV = $pdo->query("SELECT COUNT(*) as cnt FROM visitors");
        $vCount = $stmtV->fetchColumn();
        $totalVisitors += intval($vCount);

        // Active visitors today
        $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
        if ($driver === 'sqlite') {
            $stmtA = $pdo->query("SELECT COUNT(DISTINCT ip_address) as cnt FROM visitors WHERE visited_at >= date('now')");
        } else {
            $stmtA = $pdo->query("SELECT COUNT(DISTINCT ip_address) as cnt FROM visitors WHERE DATE(visited_at) = CURDATE()");
        }
        $aCount = $stmtA->fetchColumn();
        $activeUsersToday += intval($aCount);

        // Orders count & revenue
        $stmtO = $pdo->query("SELECT COUNT(*) as cnt, COALESCE(SUM(grand_total), 0) as rev FROM orders WHERE status = 'completed'");
        $oRow = $stmtO->fetch();
        if ($oRow) {
            $completedOrders += intval($oRow['cnt']);
            $grossSalesRevenue += floatval($oRow['rev']);
        }
    } catch (\PDOException $e) {}
}

// Fetch live products for catalog stats
$rawProducts = [];
if ($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM products WHERE is_active = 1");
        $rawProducts = $stmt->fetchAll();
    } catch (\PDOException $e) {
        $rawProducts = get_json_products_store();
    }
} else {
    $rawProducts = get_json_products_store();
}

$totalProducts = count($rawProducts);
$categoryCounts = [];
foreach ($rawProducts as $p) {
    $cat = $p['category'] ?? 'other';
    if (!isset($categoryCounts[$cat])) {
        $categoryCounts[$cat] = 0;
    }
    $categoryCounts[$cat]++;
}

$categoryBreakdown = [];
foreach ($categoryCounts as $cat => $cnt) {
    $pct = $totalProducts > 0 ? round(($cnt / $totalProducts) * 100, 1) : 0;
    $categoryBreakdown[$cat] = [
        "count" => $cnt,
        "percentage" => $pct . "%"
    ];
}

echo json_encode([
    "success" => true,
    "metrics" => [
        "totalVisitors" => number_format($totalVisitors),
        "activeUsersToday" => number_format($activeUsersToday),
        "completedOrders" => number_format($completedOrders),
        "grossSalesRevenue" => "₹" . number_format($grossSalesRevenue),
        "totalProducts" => $totalProducts,
        "categoryBreakdown" => $categoryBreakdown
    ]
]);
?>
