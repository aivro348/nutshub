<?php
require_once __DIR__ . '/db.php';

$input = json_decode(file_get_contents("php://input"), true);
$layout = isset($input['layout']) ? $input['layout'] : '2x2';
$slots = isset($input['slots']) ? $input['slots'] : [];

$filledCount = 0;
$totalPrice = 150; // Packaging base fee ₹150

foreach ($slots as $s) {
    if (!empty($s)) {
        $filledCount++;
        $p = isset($s['price']) ? (int) preg_replace('/[^\d]/', '', $s['price']) : 0;
        $totalPrice += $p;
    }
}

$totalWeightKg = round($filledCount * 0.25, 2);

if ($pdo) {
    try {
        $stmt = $pdo->prepare("INSERT INTO custom_gift_boxes (layout, total_weight_kg, estimated_price, slot_assignments) VALUES (?, ?, ?, ?)");
        $stmt->execute([$layout, $totalWeightKg, $totalPrice, json_encode($slots)]);
    } catch (\PDOException $e) {
        // Skip DB error log
    }
}

$filledItems = [];
foreach ($slots as $idx => $s) {
    if (!empty($s)) {
        $filledItems[] = "Slot " . ($idx + 1) . ": " . $s['name'] . " (250g)";
    }
}

$waMsg = "Hello NutsHub! I built a Custom Gift Box on your website:\n" .
    "📦 Layout: $layout Grid Box\n" .
    "🌰 Contents:\n" . implode("\n", $filledItems) . "\n" .
    "⚖️ Total Weight: $totalWeightKg kg\n" .
    "💰 Estimated Price: ₹$totalPrice\n" .
    "Please confirm my custom gift box order.";

$waUrl = "https://wa.me/919480517939?text=" . urlencode($waMsg);

echo json_encode([
    "success" => true,
    "layout" => $layout,
    "totalWeightKg" => $totalWeightKg,
    "estimatedPrice" => $totalPrice,
    "whatsappUrl" => $waUrl
]);
?>
