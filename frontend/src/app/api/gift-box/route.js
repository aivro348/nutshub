import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-static';

export async function POST(request) {

  try {
    const body = await request.json();
    const { layout = '2x2', slots = [] } = body;

    const filledCount = slots.filter(Boolean).length;
    const totalWeightKg = parseFloat((filledCount * 0.25).toFixed(2));
    const estimatedPrice = slots.reduce((acc, p) => {
      if (!p) return acc;
      const num = parseInt((p.price || '0').replace(/[^\d]/g, ''), 10) || 0;
      return acc + Math.round(num);
    }, 150); // Base packaging fee ₹150

    try {
      await query(
        `INSERT INTO custom_gift_boxes (layout, total_weight_kg, estimated_price, slot_assignments)
         VALUES (?, ?, ?, ?)`,
        [layout, totalWeightKg, estimatedPrice, JSON.stringify(slots)]
      );
    } catch (e) {
      console.warn("DB logging for gift box skipped:", e.message);
    }

    const filledItems = slots
      .map((s, idx) => s ? `Slot ${idx + 1}: ${s.name} (250g)` : null)
      .filter(Boolean);

    const whatsappMsg = encodeURIComponent(
      `Hello NutsHub! I built a Custom Gift Box on your website:\n` +
      `📦 Layout: ${layout} Grid Box\n` +
      `🌰 Contents:\n${filledItems.join("\n")}\n` +
      `⚖️ Total Weight: ${totalWeightKg} kg\n` +
      `💰 Estimated Price: ₹${estimatedPrice}\n` +
      `Please confirm my custom gift box order.`
    );

    return NextResponse.json({
      success: true,
      layout,
      totalWeightKg,
      estimatedPrice,
      slots,
      whatsappUrl: `https://wa.me/919480517939?text=${whatsappMsg}`
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
