const { query } = require('../config/db');

// GET /api/products
async function getProducts(req, res) {
  const search = req.query.search?.toLowerCase() || '';
  const category = req.query.category || '';
  const badge = req.query.badge || '';

  try {
    const rows = await query('SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC');
    let results = rows.map((r) => ({
      id: r.id,
      code: r.code,
      name: r.name,
      category: r.category,
      badge: r.badge,
      desc: r.description,
      price: r.price,
      unit: r.unit,
      priceKg: r.price_kg,
      image: r.image,
      tags: typeof r.tags === 'string' ? JSON.parse(r.tags) : r.tags,
      fullDesc: r.full_description,
      nutrition: typeof r.nutrition === 'string' ? JSON.parse(r.nutrition) : r.nutrition,
      benefits: typeof r.benefits === 'string' ? JSON.parse(r.benefits) : r.benefits,
      medicalUses: r.medical_uses,
      eatingAdvice: r.eating_advice
    }));

    if (search) {
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          (p.desc && p.desc.toLowerCase().includes(search)) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(search)))
      );
    }
    if (category && category !== 'all') {
      results = results.filter((p) => p.category === category);
    }
    if (badge && badge !== 'all') {
      results = results.filter((p) => p.badge === badge);
    }

    return res.json({ success: true, count: results.length, data: results });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

// GET /api/products/:id
async function getProductById(req, res) {
  const { id } = req.params;
  try {
    const rows = await query('SELECT * FROM products WHERE id = ? AND is_active = 1 LIMIT 1', [id]);
    if (rows && rows.length > 0) {
      const r = rows[0];
      const product = {
        id: r.id,
        code: r.code,
        name: r.name,
        category: r.category,
        badge: r.badge,
        desc: r.description,
        price: r.price,
        unit: r.unit,
        priceKg: r.price_kg,
        image: r.image,
        tags: typeof r.tags === 'string' ? JSON.parse(r.tags) : r.tags,
        fullDesc: r.full_description,
        nutrition: typeof r.nutrition === 'string' ? JSON.parse(r.nutrition) : r.nutrition,
        benefits: typeof r.benefits === 'string' ? JSON.parse(r.benefits) : r.benefits,
        medicalUses: r.medical_uses,
        eatingAdvice: r.eating_advice
      };
      return res.json({ success: true, data: product });
    }
    return res.status(404).json({ success: false, error: 'Product not found' });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

// POST /api/products
async function createProduct(req, res) {
  const body = req.body;
  const { name, category, badge, price, unit, priceKg, image, desc, fullDesc, nutrition, benefits, medicalUses, eatingAdvice, tags } = body;

  if (!name || !price) {
    return res.status(400).json({ success: false, error: 'Product name and price are required.' });
  }

  const id = body.id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const code = body.code || String(Math.floor(1000 + Math.random() * 9000));
  const formattedPrice = price.startsWith('₹') ? price : `₹${price}`;
  const formattedPriceKg = priceKg ? (priceKg.startsWith('₹') ? priceKg : `₹${priceKg}`) : formattedPrice;

  const newProduct = {
    id, code, name, category: category || 'almonds-nuts', badge: badge || 'premium',
    desc: desc || '', price: formattedPrice, unit: unit || '250g', priceKg: formattedPriceKg,
    image: image || '/images/almonds.png',
    tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : ['NutsHub']),
    fullDesc: fullDesc || desc || '',
    nutrition: nutrition || { protein: '18g / 100g', calcium: '120mg / 100g', iron: '3.5mg / 100g' },
    benefits: Array.isArray(benefits) ? benefits : ['Energy Boost', 'Heart Health'],
    medicalUses: medicalUses || 'Supports daily vitality.',
    eatingAdvice: eatingAdvice || 'Consume daily for optimal health.'
  };

  try {
    await query(
      `INSERT INTO products (
        id, code, name, category, badge, description, price, unit, price_kg, image, tags, full_description, nutrition, benefits, medical_uses, eating_advice
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        newProduct.id, newProduct.code, newProduct.name, newProduct.category, newProduct.badge,
        newProduct.desc, newProduct.price, newProduct.unit, newProduct.priceKg, newProduct.image,
        JSON.stringify(newProduct.tags), newProduct.fullDesc, JSON.stringify(newProduct.nutrition),
        JSON.stringify(newProduct.benefits), newProduct.medicalUses, newProduct.eatingAdvice
      ]
    );
    return res.status(201).json({ success: true, message: 'Product created', data: newProduct });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

// PUT /api/products/:id
async function updateProduct(req, res) {
  const { id } = req.params;
  const body = req.body;
  const { name, category, badge, price, unit, priceKg, image, desc, fullDesc, medicalUses, eatingAdvice } = body;

  const formattedPrice = price ? (price.startsWith('₹') ? price : `₹${price}`) : undefined;
  const formattedPriceKg = priceKg ? (priceKg.startsWith('₹') ? priceKg : `₹${priceKg}`) : formattedPrice;

  try {
    await query(
      `UPDATE products SET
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
      WHERE id = ?`,
      [name, category, badge, desc, formattedPrice, unit, formattedPriceKg, image, fullDesc, medicalUses, eatingAdvice, id]
    );
    return res.json({ success: true, message: `Product ${id} updated`, data: body });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

// DELETE /api/products/:id
async function deleteProduct(req, res) {
  const { id } = req.params;
  try {
    await query('UPDATE products SET is_active = 0 WHERE id = ?', [id]);
    return res.json({ success: true, message: `Product ${id} deleted` });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
