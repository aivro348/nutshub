import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { PRODUCTS as STATIC_PRODUCTS } from '@/data/products';

export const dynamic = 'force-static';



export async function GET(request) {

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search')?.toLowerCase() || '';
  const category = searchParams.get('category') || '';
  const badge = searchParams.get('badge') || '';

  try {
    // Attempt database query
    const rows = await query('SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC');
    if (rows && rows.length > 0) {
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

      // Apply filtering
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

      return NextResponse.json({ success: true, source: 'database', count: results.length, data: results });
    }
  } catch (error) {
    console.warn("DB query failed, falling back to static products data:", error.message);
  }

  // Fallback to static data
  let results = [...STATIC_PRODUCTS];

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

  return NextResponse.json({ success: true, source: 'static_fallback', count: results.length, data: results });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, category, badge, price, unit, priceKg, image, desc, fullDesc, nutrition, benefits, medicalUses, eatingAdvice, tags } = body;

    if (!name || !price) {
      return NextResponse.json({ success: false, error: 'Product name and price are required.' }, { status: 400 });
    }

    const id = body.id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const code = body.code || String(Math.floor(1000 + Math.random() * 9000));
    const formattedPrice = price.startsWith('₹') ? price : `₹${price}`;
    const formattedPriceKg = priceKg ? (priceKg.startsWith('₹') ? priceKg : `₹${priceKg}`) : formattedPrice;

    const newProduct = {
      id,
      code,
      name,
      category: category || 'almonds-nuts',
      badge: badge || 'premium',
      desc: desc || '',
      price: formattedPrice,
      unit: unit || '250g',
      priceKg: formattedPriceKg,
      image: image || '/images/almonds.png',
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : ['NutsHub', 'Fresh']),
      fullDesc: fullDesc || desc || '',
      nutrition: nutrition || { protein: '18g / 100g', calcium: '120mg / 100g', iron: '3.5mg / 100g' },
      benefits: Array.isArray(benefits) ? benefits : ['Energy Boost', 'Heart Health', 'Rich Nutrition'],
      medicalUses: medicalUses || 'Supports daily vitality and natural immunity.',
      eatingAdvice: eatingAdvice || 'Consume daily for optimal health benefits.'
    };

    try {
      await query(
        `INSERT INTO products (
          id, code, name, category, badge, description, price, unit, price_kg, image, tags, full_description, nutrition, benefits, medical_uses, eating_advice
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newProduct.id,
          newProduct.code,
          newProduct.name,
          newProduct.category,
          newProduct.badge,
          newProduct.desc,
          newProduct.price,
          newProduct.unit,
          newProduct.priceKg,
          newProduct.image,
          JSON.stringify(newProduct.tags),
          newProduct.fullDesc,
          JSON.stringify(newProduct.nutrition),
          JSON.stringify(newProduct.benefits),
          newProduct.medicalUses,
          newProduct.eatingAdvice
        ]
      );
    } catch (e) {
      console.warn("DB insert skipped/failed:", e.message);
    }

    return NextResponse.json({ success: true, message: 'Product created successfully', data: newProduct }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
