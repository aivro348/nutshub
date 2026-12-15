<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_helper.php';

$method = $_SERVER['REQUEST_METHOD'];

// Helper to normalize product arrays
function normalize_product($r) {
    return [
        "id" => $r['id'],
        "code" => $r['code'] ?? '1000',
        "name" => $r['name'],
        "category" => $r['category'] ?? 'almonds-nuts',
        "badge" => $r['badge'] ?? 'premium',
        "desc" => $r['description'] ?? ($r['desc'] ?? ''),
        "price" => (strpos($r['price'], '₹') === 0) ? $r['price'] : "₹" . $r['price'],
        "unit" => $r['unit'] ?? '250g',
        "priceKg" => isset($r['price_kg']) ? ((strpos($r['price_kg'], '₹') === 0) ? $r['price_kg'] : "₹" . $r['price_kg']) : ($r['priceKg'] ?? $r['price']),
        "image" => $r['image'] ?? '/images/almonds.png',
        "tags" => is_array($r['tags'] ?? null) ? $r['tags'] : json_decode($r['tags'] ?? '[]', true),
        "fullDesc" => $r['full_description'] ?? ($r['fullDesc'] ?? ''),
        "nutrition" => is_array($r['nutrition'] ?? null) ? $r['nutrition'] : json_decode($r['nutrition'] ?? '{}', true),
        "benefits" => is_array($r['benefits'] ?? null) ? $r['benefits'] : json_decode($r['benefits'] ?? '[]', true),
        "medicalUses" => $r['medical_uses'] ?? ($r['medicalUses'] ?? ''),
        "eatingAdvice" => $r['eating_advice'] ?? ($r['eatingAdvice'] ?? '')
    ];
}

// ─── GET ───
if ($method === 'GET') {
    $search = isset($_GET['search']) ? strtolower(trim($_GET['search'])) : '';
    $category = isset($_GET['category']) ? trim($_GET['category']) : '';
    $badge = isset($_GET['badge']) ? trim($_GET['badge']) : '';
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    $rawProducts = [];

    if ($pdo) {
        try {
            if ($id) {
                $stmt = $pdo->prepare("SELECT * FROM products WHERE id = ? AND is_active = 1 LIMIT 1");
                $stmt->execute([$id]);
                $r = $stmt->fetch();
                if ($r) {
                    echo json_encode(["success" => true, "data" => normalize_product($r)]);
                } else {
                    echo json_encode(["success" => false, "error" => "Product not found"]);
                }
                exit();
            }

            $stmt = $pdo->query("SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC");
            $rows = $stmt->fetchAll();
            foreach ($rows as $r) {
                $rawProducts[] = normalize_product($r);
            }
        } catch (\PDOException $e) {
            $rawProducts = get_json_products_store();
        }
    } else {
        $rawProducts = get_json_products_store();
    }

    $results = [];
    foreach ($rawProducts as $p) {
        if ($id && $p['id'] !== $id) continue;
        if ($search) {
            $matchName = strpos(strtolower($p['name']), $search) !== false;
            $matchDesc = strpos(strtolower($p['desc']), $search) !== false;
            if (!$matchName && !$matchDesc) continue;
        }
        if ($category && $category !== 'all' && $p['category'] !== $category) continue;
        if ($badge && $badge !== 'all' && $p['badge'] !== $badge) continue;

        $results[] = $p;
    }

    if ($id && count($results) > 0) {
        echo json_encode(["success" => true, "data" => $results[0]]);
    } else {
        echo json_encode(["success" => true, "count" => count($results), "data" => $results]);
    }
    exit();
}

// ─── POST (Create / Save) ───
if ($method === 'POST') {
    require_admin_auth();
    $input = json_decode(file_get_contents("php://input"), true);
    if (!$input || empty($input['name']) || empty($input['price'])) {
        echo json_encode(["success" => false, "error" => "Product name and price are required"]);
        exit();
    }

    $id = !empty($input['id']) ? $input['id'] : strtolower(preg_replace('/[^a-z0-9]+/i', '-', $input['name']));
    $code = !empty($input['code']) ? $input['code'] : strval(rand(1000, 9999));
    $price = (strpos($input['price'], '₹') === 0) ? $input['price'] : "₹" . $input['price'];
    $priceKg = !empty($input['priceKg']) ? ((strpos($input['priceKg'], '₹') === 0) ? $input['priceKg'] : "₹" . $input['priceKg']) : $price;
    $image = !empty($input['image']) ? $input['image'] : '/images/almonds.png';
    $category = !empty($input['category']) ? $input['category'] : 'almonds-nuts';
    $badge = !empty($input['badge']) ? $input['badge'] : 'premium';
    $desc = !empty($input['desc']) ? $input['desc'] : '';
    $fullDesc = !empty($input['fullDesc']) ? $input['fullDesc'] : $desc;
    $tags = isset($input['tags']) ? (is_array($input['tags']) ? $input['tags'] : explode(',', $input['tags'])) : ['NutsHub'];
    $nutrition = isset($input['nutrition']) ? $input['nutrition'] : [];
    $benefits = isset($input['benefits']) ? $input['benefits'] : [];
    $medicalUses = !empty($input['medicalUses']) ? $input['medicalUses'] : '';
    $eatingAdvice = !empty($input['eatingAdvice']) ? $input['eatingAdvice'] : '';

    if ($pdo) {
        try {
            $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
            if ($driver === 'sqlite') {
                $stmt = $pdo->prepare("INSERT INTO products (
                    id, code, name, category, badge, description, price, unit, price_kg, image, tags, full_description, nutrition, benefits, medical_uses, eating_advice, is_active
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
                ON CONFLICT(id) DO UPDATE SET 
                    name=excluded.name, category=excluded.category, badge=excluded.badge, description=excluded.description,
                    price=excluded.price, price_kg=excluded.price_kg, image=excluded.image, tags=excluded.tags,
                    full_description=excluded.full_description, nutrition=excluded.nutrition, benefits=excluded.benefits,
                    medical_uses=excluded.medical_uses, eating_advice=excluded.eating_advice, is_active=1");
            } else {
                $stmt = $pdo->prepare("INSERT INTO products (
                    id, code, name, category, badge, description, price, unit, price_kg, image, tags, full_description, nutrition, benefits, medical_uses, eating_advice, is_active
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
                ON DUPLICATE KEY UPDATE 
                    name=VALUES(name), category=VALUES(category), badge=VALUES(badge), description=VALUES(description),
                    price=VALUES(price), price_kg=VALUES(price_kg), image=VALUES(image), tags=VALUES(tags),
                    full_description=VALUES(full_description), nutrition=VALUES(nutrition), benefits=VALUES(benefits),
                    medical_uses=VALUES(medical_uses), eating_advice=VALUES(eating_advice), is_active=1");
            }

            $stmt->execute([
                $id, $code, $input['name'], $category, $badge, $desc, $price,
                isset($input['unit']) ? $input['unit'] : '250g', $priceKg, $image,
                json_encode($tags), $fullDesc, json_encode($nutrition), json_encode($benefits),
                $medicalUses, $eatingAdvice
            ]);
        } catch (\PDOException $e) {
            // Fallback to JSON store
            $all = get_json_products_store();
            $exists = false;
            foreach ($all as &$item) {
                if ($item['id'] === $id) {
                    $item = array_merge($item, [
                        'name' => $input['name'], 'category' => $category, 'badge' => $badge,
                        'desc' => $desc, 'price' => $price, 'priceKg' => $priceKg, 'image' => $image,
                        'fullDesc' => $fullDesc, 'tags' => $tags, 'nutrition' => $nutrition, 'benefits' => $benefits
                    ]);
                    $exists = true;
                    break;
                }
            }
            if (!$exists) {
                array_unshift($all, [
                    'id' => $id, 'code' => $code, 'name' => $input['name'], 'category' => $category,
                    'badge' => $badge, 'desc' => $desc, 'price' => $price, 'unit' => '250g',
                    'priceKg' => $priceKg, 'image' => $image, 'tags' => $tags, 'fullDesc' => $fullDesc,
                    'nutrition' => $nutrition, 'benefits' => $benefits, 'medicalUses' => $medicalUses, 'eatingAdvice' => $eatingAdvice
                ]);
            }
            save_json_products_store($all);
        }
    } else {
        $all = get_json_products_store();
        $exists = false;
        foreach ($all as &$item) {
            if ($item['id'] === $id) {
                $item = array_merge($item, [
                    'name' => $input['name'], 'category' => $category, 'badge' => $badge,
                    'desc' => $desc, 'price' => $price, 'priceKg' => $priceKg, 'image' => $image,
                    'fullDesc' => $fullDesc, 'tags' => $tags, 'nutrition' => $nutrition, 'benefits' => $benefits
                ]);
                $exists = true;
                break;
            }
        }
        if (!$exists) {
            array_unshift($all, [
                'id' => $id, 'code' => $code, 'name' => $input['name'], 'category' => $category,
                'badge' => $badge, 'desc' => $desc, 'price' => $price, 'unit' => '250g',
                'priceKg' => $priceKg, 'image' => $image, 'tags' => $tags, 'fullDesc' => $fullDesc,
                'nutrition' => $nutrition, 'benefits' => $benefits, 'medicalUses' => $medicalUses, 'eatingAdvice' => $eatingAdvice
            ]);
        }
        save_json_products_store($all);
    }

    echo json_encode(["success" => true, "message" => "Product saved successfully", "id" => $id]);
    exit();
}

// ─── PUT (Update) ───
if ($method === 'PUT') {
    require_admin_auth();
    $input = json_decode(file_get_contents("php://input"), true);
    $id = isset($_GET['id']) ? $_GET['id'] : (isset($input['id']) ? $input['id'] : '');

    if (!$id) {
        echo json_encode(["success" => false, "error" => "Product ID is required"]);
        exit();
    }

    if ($pdo) {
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
        } catch (\PDOException $e) {
            $all = get_json_products_store();
            foreach ($all as &$item) {
                if ($item['id'] === $id) {
                    $item = array_merge($item, array_filter($input));
                }
            }
            save_json_products_store($all);
        }
    } else {
        $all = get_json_products_store();
        foreach ($all as &$item) {
            if ($item['id'] === $id) {
                $item = array_merge($item, array_filter($input));
            }
        }
        save_json_products_store($all);
    }

    echo json_encode(["success" => true, "message" => "Product $id updated successfully"]);
    exit();
}

// ─── DELETE ───
if ($method === 'DELETE') {
    require_admin_auth();
    $id = isset($_GET['id']) ? $_GET['id'] : '';
    if (!$id) {
        echo json_encode(["success" => false, "error" => "Product ID required"]);
        exit();
    }
    if ($pdo) {
        try {
            $stmt = $pdo->prepare("UPDATE products SET is_active = 0 WHERE id = ?");
            $stmt->execute([$id]);
        } catch (\PDOException $e) {
            $all = get_json_products_store();
            $all = array_filter($all, function($p) use ($id) { return $p['id'] !== $id; });
            save_json_products_store(array_values($all));
        }
    } else {
        $all = get_json_products_store();
        $all = array_filter($all, function($p) use ($id) { return $p['id'] !== $id; });
        save_json_products_store(array_values($all));
    }

    echo json_encode(["success" => true, "message" => "Product $id deleted"]);
    exit();
}
?>
