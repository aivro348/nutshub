const { query } = require('../config/db');

async function createOrder(req, res) {
  const { customer = {}, cart = [] } = req.body;

  if (!Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ success: false, error: 'Cart is empty.' });
  }

  const {
    name = 'Guest',
    phone = '',
    addressLine1 = '',
    addressLine2 = '',
    areaPincode = '',
    branch = 'Panathur',
    notes = ''
  } = customer;

  const subtotal = cart.reduce((sum, item) => {
    const priceNum = parseFloat((item.product?.price || '0').replace(/[^\d.]/g, '')) || 0;
    return sum + priceNum * item.qty;
  }, 0);

  const deliveryFee = subtotal >= 5000 || subtotal === 0 ? 0 : 100;
  const grandTotal = subtotal + deliveryFee;
  const orderRef = `NH-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

  let orderId = null;
  try {
    const result = await query(
      `INSERT INTO orders (
        order_ref, customer_name, customer_phone, address_line1, address_line2, area_pincode, preferred_branch, notes, subtotal, delivery_fee, grand_total
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [orderRef, name, phone, addressLine1, addressLine2, areaPincode, branch, notes, subtotal, deliveryFee, grandTotal]
    );
    if (result && result.insertId) {
      orderId = result.insertId;
      for (const item of cart) {
        const itemPrice = parseFloat((item.product?.price || '0').replace(/[^\d.]/g, '')) || 0;
        await query(
          `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [orderId, item.product.id, item.product.name, itemPrice, item.qty, itemPrice * item.qty]
        );
      }
    }
  } catch (e) {
    console.warn("DB logging for order skipped/failed:", e.message);
  }

  let msg = `🌿 NUTSHUB — OFFICIAL ORDER PLACEMENT 🌿\n`;
  msg += `───────────────────────────\n`;
  msg += `🧾 ORDER REF: #${orderRef}\n\n`;

  if (name || phone) {
    msg += `👤 CUSTOMER DETAILS\n`;
    if (name) msg += `• Name: ${name}\n`;
    if (phone) msg += `• Contact: ${phone}\n`;
    if (branch) msg += `• Preferred Store: ${branch}\n\n`;
  }

  if (addressLine1 || areaPincode) {
    msg += `📍 FULL DELIVERY ADDRESS\n`;
    if (addressLine1) msg += `${addressLine1}\n`;
    if (addressLine2) msg += `${addressLine2}\n`;
    if (areaPincode) msg += `Bangalore — ${areaPincode}\n`;
    else msg += `Bangalore, Karnataka\n`;
    if (notes) msg += `• Notes: ${notes}\n\n`;
  }

  msg += `───────────────────────────\n\n`;
  msg += `🛍️ ORDER ITEMS (${cart.reduce((s, i) => s + i.qty, 0)} Items)\n`;
  cart.forEach((item, i) => {
    const priceNum = parseFloat((item.product?.price || '0').replace(/[^\d.]/g, '')) || 0;
    const lineTotal = priceNum * item.qty;
    msg += `\n${i + 1}. ${item.product.name}\n`;
    msg += `   └ Qty: ${item.qty} × ${item.product.price} (${item.product.unit}) = ₹${lineTotal.toLocaleString("en-IN")}\n`;
  });

  msg += `\n───────────────────────────\n\n`;
  msg += `💰 BILLING SUMMARY\n`;
  msg += `• Items Subtotal: ₹${subtotal.toLocaleString("en-IN")}\n`;
  if (deliveryFee === 0) {
    msg += `• Delivery Fee: FREE (Order above ₹5,000)\n`;
    msg += `• GRAND TOTAL: ₹${grandTotal.toLocaleString("en-IN")}\n\n`;
  } else {
    msg += `• Delivery Fee: ₹${deliveryFee} (Standard Delivery)\n`;
    msg += `• GRAND TOTAL: ₹${grandTotal.toLocaleString("en-IN")}\n\n`;
  }

  msg += `───────────────────────────\n`;
  msg += `🙏 Thank you for choosing NutsHub!\n`;
  msg += `Please confirm item availability & delivery slot.`;

  const whatsappUrl = `https://wa.me/919480517939?text=${encodeURIComponent(msg)}`;

  return res.json({
    success: true,
    orderRef,
    orderId,
    subtotal,
    deliveryFee,
    grandTotal,
    whatsappUrl,
    message: msg
  });
}

async function getOrders(req, res) {
  try {
    const rows = await query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 50');
    return res.json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { createOrder, getOrders };
