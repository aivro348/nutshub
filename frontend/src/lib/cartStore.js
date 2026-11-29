"use client";

/**
 * Lightweight cart store with pub/sub pattern.
 * Persists to sessionStorage so cart survives navigation but clears on tab close.
 */

const STORAGE_KEY = "nutshub_cart_v1";
const LISTENERS = new Set();

function notify() {
  const cart = getCart();
  LISTENERS.forEach((cb) => cb(cart));
}

function persist(cart) {
  if (typeof window !== "undefined") {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Error saving cart:", e);
    }
  }
  notify();
}

/**
 * Get current cart: Array of { product, qty }
 */
export function getCart() {
  if (typeof window === "undefined") return [];
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error("Error reading cart:", e);
  }
  return [];
}

/**
 * Add a product to the cart (or increment qty if already present)
 */
export function addToCart(product) {
  const cart = getCart();
  const idx = cart.findIndex((item) => item.product.id === product.id);
  if (idx >= 0) {
    cart[idx].qty += 1;
  } else {
    cart.push({ product, qty: 1 });
  }
  persist(cart);
}

/**
 * Remove a product from the cart entirely
 */
export function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.product.id !== productId);
  persist(cart);
}

/**
 * Update the quantity for a specific product
 */
export function updateQty(productId, qty) {
  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }
  const cart = getCart();
  const idx = cart.findIndex((item) => item.product.id === productId);
  if (idx >= 0) {
    cart[idx].qty = qty;
    persist(cart);
  }
}

/**
 * Clear entire cart
 */
export function clearCart() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(STORAGE_KEY);
  }
  notify();
}

/**
 * Get total number of items in cart
 */
export function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

/**
 * Get grand total price
 */
export function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const price = parseFloat((item.product.price || "0").replace(/[^\d.]/g, ""));
    return sum + price * item.qty;
  }, 0);
}

export const FREE_DELIVERY_THRESHOLD = 5000;
export const STANDARD_DELIVERY_FEE = 100;

/**
 * Calculate delivery fee based on subtotal. Free for orders >= ₹5,000, else ₹100.
 */
export function getDeliveryFee(subtotal = getCartTotal()) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
}

/**
 * Get grand total including delivery fee
 */
export function getCartGrandTotal() {
  const subtotal = getCartTotal();
  const fee = getDeliveryFee(subtotal);
  return subtotal + fee;
}

/**
 * Subscribe to cart updates. Returns unsubscribe function.
 */
export function subscribeCart(callback) {
  LISTENERS.add(callback);
  return () => LISTENERS.delete(callback);
}

/**
 * Build a highly professional, formatted WhatsApp invoice/order message with complete customer details
 */
export function buildWhatsAppMessage(customer = {}) {
  const cart = getCart();
  if (cart.length === 0) return "";

  const {
    name = "",
    phone = "",
    addressLine1 = "",
    addressLine2 = "",
    areaPincode = "",
    branch = "Auto-Assign Nearest Store",
    notes = "",
  } = customer;

  let msg = `🌿 NUTSHUB — OFFICIAL ORDER PLACEMENT 🌿\n`;
  msg += `───────────────────────────\n\n`;

  // Customer & Delivery Info
  if (name || phone) {
    msg += `👤 CUSTOMER DETAILS\n`;
    if (name) msg += `• Name: ${name}\n`;
    if (phone) msg += `• Contact: ${phone}\n`;
    if (branch) msg += `• Preferred Store: ${branch}\n`;
    msg += `\n`;
  }

  // Delivery Address
  if (addressLine1 || areaPincode) {
    msg += `📍 FULL DELIVERY ADDRESS\n`;
    if (addressLine1) msg += `${addressLine1}\n`;
    if (addressLine2) msg += `${addressLine2}\n`;
    if (areaPincode) msg += `Bangalore — ${areaPincode}\n`;
    else msg += `Bangalore, Karnataka\n`;
    if (notes) msg += `• Notes: ${notes}\n`;
    msg += `\n`;
  }

  msg += `───────────────────────────\n\n`;

  // Itemized List
  msg += `🛍️ ORDER ITEMS (${cart.reduce((s, i) => s + i.qty, 0)} Items)\n`;
  cart.forEach((item, i) => {
    const price = parseFloat((item.product.price || "0").replace(/[^\d.]/g, ""));
    const lineTotal = price * item.qty;
    msg += `\n${i + 1}. ${item.product.name}\n`;
    msg += `   └ Qty: ${item.qty} × ${item.product.price} (${item.product.unit}) = ₹${lineTotal.toLocaleString("en-IN")}\n`;
  });

  const subtotal = getCartTotal();
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;

  msg += `\n───────────────────────────\n\n`;
  msg += `💰 BILLING SUMMARY\n`;
  msg += `• Items Subtotal: ₹${subtotal.toLocaleString("en-IN")}\n`;
  if (isFreeDelivery) {
    msg += `• Delivery Fee: FREE (Order above ₹5,000)\n`;
    msg += `• GRAND TOTAL: ₹${subtotal.toLocaleString("en-IN")}\n\n`;
  } else {
    msg += `• Delivery Fee: To be confirmed on WhatsApp (Approx. ₹100 – ₹300 based on exact location)\n`;
    msg += `• Items Total: ₹${subtotal.toLocaleString("en-IN")} (+ Delivery Fee to be added)\n\n`;
  }

  msg += `───────────────────────────\n`;
  msg += `🙏 Thank you for choosing NutsHub!\n`;
  msg += `Please confirm item availability & delivery slot.`;

  return msg;
}

/**
 * Post order payload to backend REST API (/api/orders.php) and retrieve logged order ref & WhatsApp link
 */
export async function createBackendOrder(customer = {}) {
  const cart = getCart();
  if (cart.length === 0) return null;

  try {
    const res = await fetch("/api/orders.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer, cart })
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (e) {
    console.warn("Backend order creation error, falling back to local URL generator:", e);
  }



  // Fallback to client-side WhatsApp link
  return {
    success: true,
    whatsappUrl: getWhatsAppOrderUrl(customer)
  };
}

/**
 * Get WhatsApp URL with the compiled professional order message
 */
export function getWhatsAppOrderUrl(customer = {}) {
  const msg = buildWhatsAppMessage(customer);
  return `https://wa.me/919480517939?text=${encodeURIComponent(msg)}`;
}




