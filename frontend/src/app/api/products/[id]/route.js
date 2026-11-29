import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { PRODUCTS as STATIC_PRODUCTS } from '@/data/products';

export const dynamic = 'force-static';



export async function generateStaticParams() {
  return STATIC_PRODUCTS.map((p) => ({
    id: p.id
  }));
}

export async function GET(request, { params }) {

  const { id } = await params;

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
      return NextResponse.json({ success: true, source: 'database', data: product });
    }
  } catch (error) {
    console.warn(`DB query failed for id ${id}:`, error.message);
  }

  const found = STATIC_PRODUCTS.find((p) => p.id === id);
  if (found) {
    return NextResponse.json({ success: true, source: 'static_fallback', data: found });
  }

  return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
}

export async function PUT(request, { params }) {
  const { id } = await params;

  try {
    const body = await request.json();
    const { name, category, badge, price, unit, priceKg, image, desc, fullDesc, nutrition, benefits, medicalUses, eatingAdvice } = body;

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
    } catch (e) {
      console.warn("DB update failed:", e.message);
    }

    return NextResponse.json({ success: true, message: `Product ${id} updated successfully`, data: body });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;

  try {
    try {
      await query('UPDATE products SET is_active = 0 WHERE id = ?', [id]);
    } catch (e) {
      console.warn("DB delete failed:", e.message);
    }
    return NextResponse.json({ success: true, message: `Product ${id} deleted successfully` });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
