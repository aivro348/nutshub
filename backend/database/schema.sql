-- ============================================================
-- NUTSHUB DATABASE SCHEMA FOR MYSQL
-- ============================================================

CREATE DATABASE IF NOT EXISTS `nutshub` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `nutshub`;

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS `categories` (
  `id` VARCHAR(64) PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) UNIQUE NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. PRODUCTS TABLE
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

-- 3. ORDERS TABLE (Logged Customer Purchases)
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

-- 4. ORDER ITEMS TABLE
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

-- 5. CUSTOM GIFT BOXES TABLE
CREATE TABLE IF NOT EXISTS `custom_gift_boxes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `layout` VARCHAR(20) NOT NULL, -- '2x2', '2x3', '3x3'
  `total_weight_kg` DECIMAL(4, 2) NOT NULL,
  `estimated_price` DECIMAL(10, 2) NOT NULL,
  `slot_assignments` JSON NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) UNIQUE NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` VARCHAR(20) DEFAULT 'admin',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin user if not exists
INSERT IGNORE INTO `admin_users` (`username`, `password_hash`, `role`)
VALUES ('admin', 'nutshub2026', 'admin');
