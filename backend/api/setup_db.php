<?php
require_once __DIR__ . '/db.php';

if (!$pdo) {
    echo json_encode(["success" => false, "error" => "Database connection failed. Detail: " . ($db_error ?? 'Unknown error')]);
    exit();
}

try {
    // 1. PRODUCTS TABLE
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `products` (
          `id` VARCHAR(100) PRIMARY KEY,
          `code` VARCHAR(20) NOT NULL,
          `name` VARCHAR(255) NOT NULL,
          `category` VARCHAR(64) NOT NULL,
          `badge` VARCHAR(50) DEFAULT 'premium',
          `description` TEXT,
          `price` VARCHAR(50) NOT NULL,
          `unit` VARCHAR(50) DEFAULT '250g',
          `price_kg` VARCHAR(50),
          `image` VARCHAR(550) NOT NULL,
          `tags` JSON,
          `full_description` TEXT,
          `nutrition` JSON,
          `benefits` JSON,
          `medical_uses` TEXT,
          `eating_advice` TEXT,
          `stock_quantity` INT DEFAULT 100,
          `is_active` TINYINT(1) DEFAULT 1,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 2. ORDERS TABLE
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `orders` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `order_ref` VARCHAR(50) UNIQUE NOT NULL,
          `customer_name` VARCHAR(150),
          `customer_phone` VARCHAR(30),
          `address_line1` TEXT,
          `address_line2` TEXT,
          `area_pincode` VARCHAR(20),
          `preferred_branch` VARCHAR(100) DEFAULT 'Panathur',
          `notes` TEXT,
          `subtotal` DECIMAL(10, 2) NOT NULL,
          `delivery_fee` DECIMAL(10, 2) DEFAULT 0.00,
          `grand_total` DECIMAL(10, 2) NOT NULL,
          `status` ENUM('pending', 'confirmed', 'dispatched', 'delivered', 'cancelled') DEFAULT 'pending',
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 3. ORDER ITEMS TABLE
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `order_items` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `order_id` INT NOT NULL,
          `product_id` VARCHAR(100) NOT NULL,
          `product_name` VARCHAR(255) NOT NULL,
          `unit_price` DECIMAL(10, 2) NOT NULL,
          `quantity` INT NOT NULL,
          `line_total` DECIMAL(10, 2) NOT NULL,
          FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 4. CUSTOM GIFT BOXES TABLE
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `custom_gift_boxes` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `layout` VARCHAR(20) NOT NULL,
          `total_weight_kg` DECIMAL(4, 2) NOT NULL,
          `estimated_price` DECIMAL(10, 2) NOT NULL,
          `slot_assignments` JSON NOT NULL,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // 5. ADMIN USERS TABLE
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `admin_users` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `username` VARCHAR(50) UNIQUE NOT NULL,
          `password_hash` VARCHAR(255) NOT NULL,
          `role` VARCHAR(20) DEFAULT 'admin',
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    $stmtAdmin = $pdo->prepare("INSERT IGNORE INTO `admin_users` (`username`, `password_hash`, `role`) VALUES ('admin', 'nutshub2026', 'admin')");
    $stmtAdmin->execute();

    echo json_encode([
        "success" => true,
        "message" => "MySQL tables and admin credentials created successfully!"
    ]);
} catch (\PDOException $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>
