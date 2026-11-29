<?php
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $search = isset($_GET['search']) ? strtolower(trim($_GET['search'])) : '';
    $category = isset($_GET['category']) ? trim($_GET['category']) : '';
    $badge = isset($_GET['badge']) ? trim($_GET['badge']) : '';
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    if (!$pdo) {
        // Return error if DB is unavailable
        echo json_encode(["success" => false, "error" => "Database connection unavailable"]);
        exit();
    }

    try {
        if ($id) {
            $stmt = $pdo->prepare("SELECT * FROM products WHERE id = ? AND is_active = 1 LIMIT 1");
            $stmt->execute([$id]);
            $r = $stmt->fetch();
            if ($r) {
                $p = [
                    "id" => $r['id'], "code" => $r['code'], "name" => $r['name'], "category" => $r['category'],
                    "badge" => $r['badge'], "desc" => $r['description'], "price" => $r['price'], "unit" => $r['unit'],
                    "priceKg" => $r['price_kg'], "image" => $r['image'],
                    "tags" => json_decode($r['tags']), "fullDesc" => $r['full_description'],
                    "nutrition" => json_decode($r['nutrition']), "benefits" => json_decode($r['benefits']),
                    "medicalUses" => $r['medical_uses'], "eatingAdvice" => $r['eating_advice']
                ];
                echo json_encode(["success" => true, "data" => $p]);
            } else {
                echo json_encode(["success" => false, "error" => "Product not found"]);
            }
            exit();
        }

        $stmt = $pdo->query("SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC");
        $rows = $stmt->fetchAll();
        $results = [];

        foreach ($rows as $r) {
            $p = [
                "id" => $r['id'], "code" => $r['code'], "name" => $r['name'], "category" => $r['category'],
                "badge" => $r['badge'], "desc" => $r['description'], "price" => $r['price'], "unit" => $r['unit'],
                "priceKg" => $r['price_kg'], "image" => $r['image'],
                "tags" => json_decode($r['tags'] ?: '[]'), "fullDesc" => $r['full_description'],
                "nutrition" => json_decode($r['nutrition'] ?: '{}'), "benefits" => json_decode($r['benefits'] ?: '[]'),
                "medicalUses" => $r['medical_uses'], "eatingAdvice" => $r['eating_advice']
            ];

            if ($search) {
                $matchName = strpos(strtolower($p['name']), $search) !== false;
                $matchDesc = strpos(strtolower($p['desc']), $search) !== false;
                if (!$matchName && !$matchDesc) continue;
            }
            if ($category && $category !== 'all' && $p['category'] !== $category) continue;
            if ($badge && $badge !== 'all' && $p['badge'] !== $badge) continue;

            $results[] = $p;
        }

        echo json_encode(["success" => true, "count" => count($results), "data" => $results]);
    } catch (\PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit();
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    if (!$input || empty($input['name']) || empty($input['price'])) {
        echo json_encode(["success" => false, "error" => "Product name and price are required"]);
        exit();
    }

    $id = isset($input['id']) ? $input['id'] : strtolower(preg_replace('/[^a-z0-9]+/i', '-', $input['name']));
    $code = isset($input['code']) ? $input['code'] : strval(rand(1000, 9999));
    $price = (strpos($input['price'], '₹') === 0) ? $input['price'] : "₹" . $input['price'];
    $priceKg = isset($input['priceKg']) ? ((strpos($input['priceKg'], '₹') === 0) ? $input['priceKg'] : "₹" . $input['priceKg']) : $price;

    try {
        $stmt = $pdo->prepare("INSERT INTO products (
            id, code, name, category, badge, description, price, unit, price_kg, image, tags, full_description, nutrition, benefits, medical_uses, eating_advice
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE name = VALUES(name), price = VALUES(price), price_kg = VALUES(price_kg), description = VALUES(description)");

        $stmt->execute([
            $id, $code, $input['name'], isset($input['category']) ? $input['category'] : 'almonds-nuts',
            isset($input['badge']) ? $input['badge'] : 'premium', isset($input['desc']) ? $input['desc'] : '',
            $price, isset($input['unit']) ? $input['unit'] : '250g', $priceKg,
            isset($input['image']) ? $input['image'] : '/images/almonds.png',
            json_encode(isset($input['tags']) ? $input['tags'] : ['NutsHub']),
            isset($input['fullDesc']) ? $input['fullDesc'] : '',
            json_encode(isset($input['nutrition']) ? $input['nutrition'] : []),
            json_encode(isset($input['benefits']) ? $input['benefits'] : []),
            isset($input['medicalUses']) ? $input['medicalUses'] : '',
            isset($input['eatingAdvice']) ? $input['eatingAdvice'] : ''
        ]);

        echo json_encode(["success" => true, "message" => "Product saved successfully", "id" => $id]);
    } catch (\PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit();
}

if ($method === 'PUT') {
    $input = json_decode(file_get_contents("php://input"), true);
    $id = isset($_GET['id']) ? $_GET['id'] : (isset($input['id']) ? $input['id'] : '');

    if (!$id) {
        echo json_encode(["success" => false, "error" => "Product ID is required"]);
        exit();
    }

    try {
        $stmt = $pdo->prepare("UPDATE products SET
            name = COALESCE(?, name),
            category = COALESCE(?, category),
            badge = COALESCE(?, badge),
            description = COALESCE(?, description),
            price = COALESCE(?, price),
            unit = COALESCE(?, unit),
            price_kg = COALESCE(?, price_kg),
            image = COALESCE(?, image),
            full_description = COALESCE(?, full_description),
            medical_uses = COALESCE(?, medical_uses),
            eating_advice = COALESCE(?, eating_advice)
        WHERE id = ?");

        $price = isset($input['price']) ? ((strpos($input['price'], '₹') === 0) ? $input['price'] : "₹" . $input['price']) : null;
        $priceKg = isset($input['priceKg']) ? ((strpos($input['priceKg'], '₹') === 0) ? $input['priceKg'] : "₹" . $input['priceKg']) : null;

        $stmt->execute([
            isset($input['name']) ? $input['name'] : null,
            isset($input['category']) ? $input['category'] : null,
            isset($input['badge']) ? $input['badge'] : null,
            isset($input['desc']) ? $input['desc'] : null,
            $price,
            isset($input['unit']) ? $input['unit'] : null,
            $priceKg,
            isset($input['image']) ? $input['image'] : null,
            isset($input['fullDesc']) ? $input['fullDesc'] : null,
            isset($input['medicalUses']) ? $input['medicalUses'] : null,
            isset($input['eatingAdvice']) ? $input['eatingAdvice'] : null,
            $id
        ]);

        echo json_encode(["success" => true, "message" => "Product $id updated successfully"]);
    } catch (\PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit();
}

if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? $_GET['id'] : '';
    if (!$id) {
        echo json_encode(["success" => false, "error" => "Product ID required"]);
        exit();
    }
    try {
        $stmt = $pdo->prepare("UPDATE products SET is_active = 0 WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(["success" => true, "message" => "Product $id deleted"]);
    } catch (\PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit();
}
?>
