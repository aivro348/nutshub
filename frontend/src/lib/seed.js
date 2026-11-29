import pool from './db.js';
import { PRODUCTS } from '../data/products.js';

export async function seedDatabase() {
  const connection = await pool.getConnection();
  try {
    console.log(`Starting database seed for ${PRODUCTS.length} products...`);
    
    // Ensure tables exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS \`products\` (
        \`id\` VARCHAR(100) PRIMARY KEY,
        \`code\` VARCHAR(20) NOT NULL,
        \`name\` VARCHAR(255) NOT NULL,
        \`category\` VARCHAR(64) NOT NULL,
        \`badge\` VARCHAR(50) DEFAULT 'premium',
        \`description\` TEXT,
        \`price\` VARCHAR(50) NOT NULL,
        \`unit\` VARCHAR(50) DEFAULT '250g',
        \`price_kg\` VARCHAR(50),
        \`image\` VARCHAR(550) NOT NULL,
        \`tags\` JSON,
        \`full_description\` TEXT,
        \`nutrition\` JSON,
        \`benefits\` JSON,
        \`medical_uses\` TEXT,
        \`eating_advice\` TEXT,
        \`stock_quantity\` INT DEFAULT 100,
        \`is_active\` TINYINT(1) DEFAULT 1,
        \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    let count = 0;
    for (const p of PRODUCTS) {
      await connection.query(
        `INSERT INTO \`products\` (
          \`id\`, \`code\`, \`name\`, \`category\`, \`badge\`, \`description\`,
          \`price\`, \`unit\`, \`price_kg\`, \`image\`, \`tags\`, \`full_description\`,
          \`nutrition\`, \`benefits\`, \`medical_uses\`, \`eating_advice\`
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          \`name\` = VALUES(\`name\`),
          \`price\` = VALUES(\`price\`),
          \`price_kg\` = VALUES(\`price_kg\`),
          \`description\` = VALUES(\`description\`),
          \`image\` = VALUES(\`image\`);`,
        [
          p.id,
          p.code || "1000",
          p.name,
          p.category || "almonds-nuts",
          p.badge || "premium",
          p.desc || "",
          p.price,
          p.unit || "250g",
          p.priceKg || p.price,
          p.image,
          JSON.stringify(p.tags || []),
          p.fullDesc || p.desc || "",
          JSON.stringify(p.nutrition || {}),
          JSON.stringify(p.benefits || []),
          p.medicalUses || "",
          p.eatingAdvice || ""
        ]
      );
      count++;
    }
    console.log(`Database seed completed successfully! (${count} products inserted/updated).`);
    return { success: true, count };
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  } finally {
    connection.release();
  }
}
