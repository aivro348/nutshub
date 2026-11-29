const { query } = require('../config/db');

async function buildGiftBox(req, res) {
  const { layout = '2x2', slots = [] } = req.body;

  const filledCount = slots.filter(Boolean).length;
  const totalWeightKg = parseFloat((filledCount * 0.25).toFixed(2));
  const estimatedPrice = slots.reduce((acc, p) => {
    if (!p) return acc;
    const num = parseInt((p.price || '0').replace(/[^\d]/g, ''), 10) || 0;
    return acc + Math.round(num);
  }, 150);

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

  return res.json({
    success: true,
    layout,
    totalWeightKg,
    estimatedPrice,
    slots,
    whatsappUrl: `https://wa.me/919480517939?text=${whatsappMsg}`
  });
}

module.exports = { buildGiftBox };
