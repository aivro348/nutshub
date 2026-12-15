<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    $customer = isset($input['customer']) ? $input['customer'] : [];
    $cart = isset($input['cart']) ? $input['cart'] : [];

    if (empty($cart)) {
        echo json_encode(["success" => false, "error" => "Cart is empty"]);
        exit();
    }

    $name = isset($customer['name']) ? $customer['name'] : 'Guest';
    $phone = isset($customer['phone']) ? $customer['phone'] : '';
    $addr1 = isset($customer['addressLine1']) ? $customer['addressLine1'] : '';
    $addr2 = isset($customer['addressLine2']) ? $customer['addressLine2'] : '';
    $pincode = isset($customer['areaPincode']) ? $customer['areaPincode'] : '';
    $branch = isset($customer['branch']) ? $customer['branch'] : 'Panathur';
    $notes = isset($customer['notes']) ? $customer['notes'] : '';

    $subtotal = 0;
    foreach ($cart as $item) {
        $priceStr = isset($item['product']['price']) ? $item['product']['price'] : '0';
        $price = (float) preg_replace('/[^\d.]/', '', $priceStr);
        $qty = isset($item['qty']) ? (int) $item['qty'] : 1;
        $subtotal += ($price * $qty);
    }

    $deliveryFee = ($subtotal >= 5000 || $subtotal == 0) ? 0 : 100;
    $grandTotal = $subtotal + $deliveryFee;
    $orderRef = "NH-" . substr(strval(time()), -6) . "-" . rand(100, 999);

    $orderId = null;
    if ($pdo) {
        try {
            $stmt = $pdo->prepare("INSERT INTO orders (order_ref, customer_name, customer_phone, address_line1, address_line2, area_pincode, preferred_branch, notes, subtotal, delivery_fee, grand_total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$orderRef, $name, $phone, $addr1, $addr2, $pincode, $branch, $notes, $subtotal, $deliveryFee, $grandTotal]);
            $orderId = $pdo->lastInsertId();

            $stmtItem = $pdo->prepare("INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total) VALUES (?, ?, ?, ?, ?, ?)");
            foreach ($cart as $item) {
                $priceStr = isset($item['product']['price']) ? $item['product']['price'] : '0';
                $price = (float) preg_replace('/[^\d.]/', '', $priceStr);
                $qty = isset($item['qty']) ? (int) $item['qty'] : 1;
                $stmtItem->execute([$orderId, $item['product']['id'], $item['product']['name'], $price, $qty, $price * $qty]);
            }
        } catch (\PDOException $e) {
            // Log warning
        }
    }

    $msg = "🌿 NUTSHUB — OFFICIAL ORDER PLACEMENT 🌿\n";
    $msg .= "───────────────────────────\n";
    $msg .= "🧾 ORDER REF: #$orderRef\n\n";

    if ($name || $phone) {
        $msg .= "👤 CUSTOMER DETAILS\n";
        if ($name) $msg .= "• Name: $name\n";
        if ($phone) $msg .= "• Contact: $phone\n";
        if ($branch) $msg .= "• Preferred Store: $branch\n\n";
    }

    if ($addr1 || $pincode) {
        $msg .= "📍 FULL DELIVERY ADDRESS\n";
        if ($addr1) $msg .= "$addr1\n";
        if ($addr2) $msg .= "$addr2\n";
        if ($pincode) $msg .= "Bangalore — $pincode\n";
        else $msg .= "Bangalore, Karnataka\n";
        if ($notes) $msg .= "• Notes: $notes\n\n";
    }

    $msg .= "───────────────────────────\n\n";
    $msg .= "🛍️ ORDER ITEMS (" . count($cart) . " Items)\n";

    $i = 1;
    foreach ($cart as $item) {
        $priceStr = isset($item['product']['price']) ? $item['product']['price'] : '0';
        $price = (float) preg_replace('/[^\d.]/', '', $priceStr);
        $qty = isset($item['qty']) ? (int) $item['qty'] : 1;
        $lineTotal = $price * $qty;
        $msg .= "\n$i. " . $item['product']['name'] . "\n";
        $msg .= "   └ Qty: $qty × " . $item['product']['price'] . " (" . $item['product']['unit'] . ") = ₹" . number_format($lineTotal) . "\n";
        $i++;
    }

    $msg .= "\n───────────────────────────\n\n";
    $msg .= "💰 BILLING SUMMARY\n";
    $msg .= "• Items Subtotal: ₹" . number_format($subtotal) . "\n";
    if ($deliveryFee == 0) {
        $msg .= "• Delivery Fee: FREE (Order above ₹5,000)\n";
        $msg .= "• GRAND TOTAL: ₹" . number_format($grandTotal) . "\n\n";
    } else {
        $msg .= "• Delivery Fee: ₹" . number_format($deliveryFee) . " (Standard Delivery)\n";
        $msg .= "• GRAND TOTAL: ₹" . number_format($grandTotal) . "\n\n";
    }

    $msg .= "───────────────────────────\n";
    $msg .= "🙏 Thank you for choosing NutsHub!\n";
    $msg .= "Please confirm item availability & delivery slot.";

    $waUrl = "https://wa.me/919480517939?text=" . urlencode($msg);

    echo json_encode([
        "success" => true,
        "orderRef" => $orderRef,
        "subtotal" => $subtotal,
        "deliveryFee" => $deliveryFee,
        "grandTotal" => $grandTotal,
        "whatsappUrl" => $waUrl
    ]);
    exit();
}

if ($method === 'GET') {
    require_admin_auth();
    if (!$pdo) {
        echo json_encode(["success" => false, "data" => []]);
        exit();
    }
    try {
        $stmt = $pdo->query("SELECT * FROM orders ORDER BY created_at DESC LIMIT 50");
        echo json_encode(["success" => true, "data" => $stmt->fetchAll()]);
    } catch (\PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit();
}
if ($method === 'PUT') {
    require_admin_auth();
    $input = json_decode(file_get_contents("php://input"), true);
    $id = isset($_GET['id']) ? intval($_GET['id']) : (isset($input['id']) ? intval($input['id']) : 0);
    $status = isset($input['status']) ? trim($input['status']) : '';
    if (!$id || !$status) {
        echo json_encode(["success" => false, "error" => "Order ID and status are required"]);
        exit();
    }
    if ($pdo) {
        try {
            $stmt = $pdo->prepare("UPDATE orders SET status = ? WHERE id = ?");
            $stmt->execute([$status, $id]);
            echo json_encode(["success" => true, "message" => "Order status updated"]);
        } catch (\PDOException $e) {
            echo json_encode(["success" => false, "error" => $e->getMessage()]);
        }
    } else {
        echo json_encode(["success" => false, "error" => "Database unavailable"]);
    }
    exit();
}

if ($method === 'DELETE') {
    require_admin_auth();
    $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
    if (!$id) {
        echo json_encode(["success" => false, "error" => "Order ID required"]);
        exit();
    }
    if ($pdo) {
        try {
            $stmt = $pdo->prepare("DELETE FROM orders WHERE id = ?");
            $stmt->execute([$id]);
            echo json_encode(["success" => true, "message" => "Order deleted"]);
        } catch (\PDOException $e) {
            echo json_encode(["success" => false, "error" => $e->getMessage()]);
        }
    } else {
        echo json_encode(["success" => false, "error" => "Database unavailable"]);
    }
    exit();
}
?>
