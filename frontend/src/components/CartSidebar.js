"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  getCart,
  subscribeCart,
  updateQty,
  removeFromCart,
  clearCart,
  getCartCount,
  getCartTotal,
  FREE_DELIVERY_THRESHOLD,
  getWhatsAppOrderUrl,
  createBackendOrder,
} from "@/lib/cartStore";

const ADDRESS_STORAGE_KEY = "nutshub_customer_address_v1";

export default function CartSidebar({ isOpen, onClose }) {
  const [cart, setCart] = useState([]);
  const [step, setStep] = useState("cart"); // "cart" | "checkout"
  const [errors, setErrors] = useState({});
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  // Customer Delivery Form State
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    areaPincode: "",
    branch: "Panathur Store (Panathur Main Rd, Kadubeesanahalli)",
    notes: "",
  });

  // Load cart & saved customer address from localStorage
  useEffect(() => {
    setMounted(true);
    setCart(getCart());
    const unsub = subscribeCart((updated) => setCart(updated));

    if (typeof window !== "undefined") {
      try {
        const savedAddr = localStorage.getItem(ADDRESS_STORAGE_KEY);
        if (savedAddr) {
          const parsed = JSON.parse(savedAddr);
          if (parsed && typeof parsed === "object") {
            setCustomer((prev) => ({ ...prev, ...parsed }));
          }
        }
      } catch (e) {
        console.error("Error reading customer address:", e);
      }
    }

    return () => unsub();
  }, []);

  const subtotal = getCartTotal();
  const count = getCartCount();
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const neededForFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const handleInputChange = (field, value) => {
    let finalVal = value;
    if (field === "phone") {
      // Strictly only numbers, max 10 digits
      finalVal = value.replace(/\D/g, "").slice(0, 10);
    }

    setCustomer((prev) => {
      const updated = { ...prev, [field]: finalVal };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(ADDRESS_STORAGE_KEY, JSON.stringify(updated));
        } catch (e) {}
      }
      return updated;
    });

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validateCheckout = () => {
    const errs = {};
    if (!customer.name.trim()) errs.name = "Full Name is required";

    const cleanPhone = customer.phone.replace(/\D/g, "");
    if (!cleanPhone) {
      errs.phone = "Mobile number is required";
    } else if (cleanPhone.length !== 10) {
      errs.phone = "Mobile number must be exactly 10 digits";
    }

    if (!customer.addressLine1.trim()) errs.addressLine1 = "House/Flat & Building address is required";
    if (!customer.areaPincode.trim()) errs.areaPincode = "Area & Pincode is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendWhatsAppOrder = useCallback(
    (e) => {
      e.preventDefault();
      if (!validateCheckout()) return;

      const directUrl = getWhatsAppOrderUrl(customer);
      // Fire backend order logging asynchronously without blocking UI
      createBackendOrder(customer);

      // Direct location navigation opens WhatsApp natively on iOS/Android without popup blocking
      window.location.href = directUrl;
    },
    [customer]
  );


  const handleClearCart = () => {
    clearCart();
    setStep("cart");
  };

  const handleAddMoreProducts = () => {
    onClose();
    if (typeof window !== "undefined") {
      if (window.location.pathname === "/products") {
        const gridElem = document.getElementById("products");
        if (gridElem) {
          gridElem.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 400, behavior: "smooth" });
        }
      } else {
        router.push("/products#products");
      }
    }
  };

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setStep("cart"); // Reset step when closed
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`cart-sidebar ${isOpen ? "open" : ""}`}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="cart-header">
          <div className="cart-title-wrap">
            {step === "checkout" && (
              <button
                className="cart-back-btn"
                onClick={() => setStep("cart")}
                aria-label="Back to Cart"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
            )}
            <h2 className="cart-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span>{step === "cart" ? "Your Cart" : "Delivery Details"}</span>
              {count > 0 && <span className="cart-count-badge">{count}</span>}
            </h2>
          </div>

          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* STEP 1: CART ITEMS REVIEW */}
        {step === "cart" && (
          <div className="cart-body">
            {cart.length === 0 ? (
              <div className="cart-empty">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(223,183,108,0.3)" }}>
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <p className="cart-empty-title">Your cart is empty</p>
                <p className="cart-empty-sub">
                  Browse our gourmet dry fruits and nuts to build your order.
                </p>
                <button
                  className="add-more-btn"
                  onClick={handleAddMoreProducts}
                  style={{ marginTop: "12px" }}
                >
                  Browse Products Catalog 🛍️
                </button>
              </div>
            ) : (
              <>
                <div className="cart-actions-bar">
                  <span className="cart-items-count-text">
                    {count} {count === 1 ? "Item" : "Items"} selected
                  </span>
                  <button className="add-more-link" onClick={handleAddMoreProducts}>
                    ➕ Add More Products
                  </button>
                </div>

                <ul className="cart-items-list">
                  {cart.map((item) => {
                    const price = parseFloat(
                      (item.product.price || "0").replace(/[^\d.]/g, "")
                    );
                    const lineTotal = price * item.qty;

                    return (
                      <li key={item.product.id} className="cart-item">
                        <div className="cart-item-info">
                          <span className="cart-item-name">{item.product.name}</span>
                          <span className="cart-item-meta">
                            {item.product.price} / {item.product.unit}
                          </span>
                        </div>

                        <div className="cart-item-controls">
                          <div className="qty-stepper">
                            <button
                              className="qty-btn"
                              onClick={() => updateQty(item.product.id, item.qty - 1)}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="qty-value">{item.qty}</span>
                            <button
                              className="qty-btn"
                              onClick={() => updateQty(item.product.id, item.qty + 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <span className="cart-item-total">₹{lineTotal.toFixed(0)}</span>

                          <button
                            className="cart-item-remove"
                            onClick={() => removeFromCart(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
        )}

        {/* STEP 2: CUSTOMER DELIVERY DETAILS FORM */}
        {step === "checkout" && (
          <div className="cart-body checkout-form-wrapper">
            {/* Quick Summary Pill */}
            <div className="order-summary-mini">
              <div className="mini-summary-header">
                <span>ORDER SUMMARY</span>
                <button
                  type="button"
                  className="edit-cart-link"
                  onClick={() => setStep("cart")}
                >
                  ✏️ Edit Items ({count})
                </button>
              </div>
              <div className="mini-summary-items">
                {cart.map((item) => (
                  <div key={item.product.id} className="mini-item-row">
                    <span>{item.product.name} × {item.qty}</span>
                    <span>₹{(parseFloat(item.product.price.replace(/[^\d.]/g, '')) * item.qty).toFixed(0)}</span>
                  </div>
                ))}
              </div>
              <div className="mini-summary-line">
                <span>Items Subtotal:</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="mini-summary-line">
                <span>Delivery Charge:</span>
                {isFreeDelivery ? (
                  <span style={{ color: "#25d366", fontWeight: 700 }}>FREE</span>
                ) : (
                  <span style={{ fontSize: "0.76rem", color: "#dfb76c" }}>
                    To be confirmed (₹100–₹300)
                  </span>
                )}
              </div>
              <div className="mini-summary-total">
                <span>Items Total:</span>
                <span className="gold-text">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <form onSubmit={handleSendWhatsAppOrder} className="checkout-form">
              <h3 className="form-section-title">📍 Delivery Address &amp; Contact</h3>

              {/* Name */}
              <div className="form-group">
                <label htmlFor="cust-name">Full Name *</label>
                <input
                  id="cust-name"
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={customer.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={errors.name ? "error" : ""}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              {/* Phone (Strictly 10 Digits) */}
              <div className="form-group">
                <label htmlFor="cust-phone">Mobile Phone Number (10 Digits) *</label>
                <input
                  id="cust-phone"
                  type="tel"
                  placeholder="10-digit mobile number (e.g. 9876543210)"
                  maxLength={10}
                  value={customer.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className={errors.phone ? "error" : ""}
                />
                {errors.phone ? (
                  <span className="error-text">{errors.phone}</span>
                ) : (
                  <span className="helper-text">{customer.phone.length}/10 digits</span>
                )}
              </div>

              {/* Store Branch Selection */}
              <div className="form-group">
                <label htmlFor="cust-branch">Select Nearest Store Branch *</label>
                <select
                  id="cust-branch"
                  value={customer.branch}
                  onChange={(e) => handleInputChange("branch", e.target.value)}
                >
                  <option value="Panathur Store (Panathur Main Rd, Kadubeesanahalli)">📍 Panathur Store (Kadubeesanahalli / Panathur Main Rd)</option>
                  <option value="Koramangala Store (36/1 1st Main Rd, ST Bed, 4th Block)">📍 Koramangala Store (ST Bed, 4th Block)</option>
                  <option value="Auto-Assign Nearest Store (Fastest Delivery)">📍 Auto-Assign Nearest Store (Fastest Delivery)</option>
                </select>
              </div>

              {/* Address Line 1 */}
              <div className="form-group">
                <label htmlFor="cust-addr1">Flat / House No., Building Name *</label>
                <input
                  id="cust-addr1"
                  type="text"
                  placeholder="e.g. Flat 302, Vaswani Reserve"
                  value={customer.addressLine1}
                  onChange={(e) => handleInputChange("addressLine1", e.target.value)}
                  className={errors.addressLine1 ? "error" : ""}
                />
                {errors.addressLine1 && <span className="error-text">{errors.addressLine1}</span>}
              </div>

              {/* Address Line 2 */}
              <div className="form-group">
                <label htmlFor="cust-addr2">Street Name / Landmark (Optional)</label>
                <input
                  id="cust-addr2"
                  type="text"
                  placeholder="e.g. Panathur Main Road, Near Shell Petrol Pump"
                  value={customer.addressLine2}
                  onChange={(e) => handleInputChange("addressLine2", e.target.value)}
                />
              </div>

              {/* Area & Pincode */}
              <div className="form-group">
                <label htmlFor="cust-area">Area Name &amp; Pincode (Bangalore) *</label>
                <input
                  id="cust-area"
                  type="text"
                  placeholder="e.g. Kadubeesanahalli / Panathur, 560103"
                  value={customer.areaPincode}
                  onChange={(e) => handleInputChange("areaPincode", e.target.value)}
                  className={errors.areaPincode ? "error" : ""}
                />
                {errors.areaPincode && <span className="error-text">{errors.areaPincode}</span>}
              </div>

              {/* Delivery Notes */}
              <div className="form-group">
                <label htmlFor="cust-notes">Special Instructions (Optional)</label>
                <textarea
                  id="cust-notes"
                  rows={2}
                  placeholder="e.g. Call before arriving / Leave at security desk"
                  value={customer.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                />
              </div>
            </form>
          </div>
        )}

        {/* FOOTER */}
        {cart.length > 0 && (
          <div className="cart-footer">
            {step === "cart" ? (
              <>
                <div className="cart-summary">
                  {subtotal < FREE_DELIVERY_THRESHOLD ? (
                    <div className="free-delivery-banner">
                      <div className="free-delivery-header">
                        <span>🚚 Add <strong>₹{neededForFreeDelivery.toLocaleString("en-IN")}</strong> more for <strong>FREE Delivery</strong></span>
                        <span className="free-delivery-pct">{freeDeliveryProgress}%</span>
                      </div>
                      <div className="free-delivery-track">
                        <div className="free-delivery-bar" style={{ width: `${freeDeliveryProgress}%` }} />
                      </div>
                    </div>
                  ) : (
                    <div className="free-delivery-banner qualified">
                      <div className="free-delivery-header">
                        <span>🎉 Congrats! Your order qualifies for <strong>FREE Delivery</strong></span>
                        <span className="free-delivery-pct">100%</span>
                      </div>
                      <div className="free-delivery-track">
                        <div className="free-delivery-bar qualified" style={{ width: "100%" }} />
                      </div>
                    </div>
                  )}

                  <div className="cart-summary-row">
                    <span>Items Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="cart-summary-row">
                    <span>Delivery Charge</span>
                    {isFreeDelivery ? (
                      <span style={{ color: "#25d366", fontWeight: 700 }}>FREE</span>
                    ) : (
                      <span style={{ fontSize: "0.78rem", color: "#dfb76c" }}>
                        ₹100 – ₹300 (Location based)
                      </span>
                    )}
                  </div>
                  <div className="cart-summary-row cart-total-row">
                    <span>Items Total</span>
                    <span className="cart-grand-total">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  className="cart-order-btn"
                  onClick={() => setStep("checkout")}
                >
                  <span>Proceed to Delivery Details</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>

                <div className="cart-bottom-actions">
                  <button className="cart-clear-btn" onClick={handleClearCart}>
                    🗑️ Clear Cart
                  </button>
                  <button className="cart-add-more-footer" onClick={handleAddMoreProducts}>
                    ➕ Add More Products
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  className="cart-order-btn wa-confirm-btn"
                  onClick={handleSendWhatsAppOrder}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>Send Order on WhatsApp</span>
                </button>

                <div className="cart-bottom-actions">
                  <button className="cart-edit-btn" onClick={() => setStep("cart")}>
                    ✏️ Edit Items
                  </button>
                  <button className="cart-clear-btn" onClick={handleClearCart}>
                    🗑️ Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </aside>

      <style jsx>{`
        /* ── Overlay ── */
        .cart-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(5px);
          z-index: 99998;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .cart-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }

        /* ── Sidebar ── */
        .cart-sidebar {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 440px;
          max-width: 100vw;
          z-index: 99999;
          background: #FFFFFF;
          border-left: 1px solid rgba(200, 155, 60, 0.25);
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          visibility: hidden;
          pointer-events: none;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.35s ease;
          box-shadow: -20px 0 60px rgba(18, 26, 22, 0.15);
        }

        .cart-sidebar.open {
          transform: translateX(0);
          visibility: visible;
          pointer-events: auto;
        }

        /* ── Header ── */
        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid rgba(223, 183, 108, 0.08);
          flex-shrink: 0;
        }

        .cart-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cart-back-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(223, 183, 108, 0.2);
          background: rgba(223, 183, 108, 0.05);
          color: #dfb76c;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cart-back-btn:hover {
          background: rgba(223, 183, 108, 0.15);
          border-color: rgba(223, 183, 108, 0.4);
        }

        .cart-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.05rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
        }

        .cart-title svg {
          color: #dfb76c;
        }

        .cart-count-badge {
          background: linear-gradient(135deg, #b88d3b, #dfb76c);
          color: #0a0704;
          font-size: 0.7rem;
          font-weight: 800;
          min-width: 22px;
          height: 22px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0 6px;
        }

        .cart-close-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: rgba(255, 255, 255, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cart-close-btn:hover {
          border-color: rgba(223, 183, 108, 0.3);
          color: #dfb76c;
          background: rgba(223, 183, 108, 0.06);
        }

        /* ── Body ── */
        .cart-body {
          flex: 1;
          overflow-y: auto;
          padding: 0;
        }

        .cart-actions-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 24px;
          background: rgba(223, 183, 108, 0.03);
          border-bottom: 1px solid rgba(223, 183, 108, 0.08);
        }

        .cart-items-count-text {
          font-size: 0.78rem;
          color: rgba(255, 255, 255, 0.5);
          font-weight: 500;
        }

        .add-more-link {
          background: transparent;
          border: none;
          color: #dfb76c;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s ease;
        }

        .add-more-link:hover {
          color: #f0d78c;
          text-decoration: underline;
        }

        .add-more-btn {
          padding: 10px 20px;
          border-radius: 999px;
          background: linear-gradient(135deg, #b88d3b, #dfb76c);
          color: #0a0704;
          font-size: 0.85rem;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .add-more-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 14px rgba(223, 183, 108, 0.3);
        }

        /* Empty state */
        .cart-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 60px 32px;
          text-align: center;
        }

        .cart-empty-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.5);
          margin: 0;
        }

        .cart-empty-sub {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.3);
          margin: 0;
          max-width: 240px;
          line-height: 1.6;
        }

        /* ── Items List ── */
        .cart-items-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 16px 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          transition: background 0.2s ease;
        }

        .cart-item:hover {
          background: rgba(223, 183, 108, 0.03);
        }

        .cart-item-info {
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
          flex: 1;
        }

        .cart-item-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.85);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .cart-item-meta {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.35);
          font-weight: 400;
        }

        .cart-item-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        /* Quantity stepper */
        .qty-stepper {
          display: flex;
          align-items: center;
          gap: 0;
          border: 1px solid rgba(223, 183, 108, 0.15);
          border-radius: 8px;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.3);
        }

        .qty-btn {
          width: 30px;
          height: 30px;
          border: none;
          background: transparent;
          color: #dfb76c;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease;
        }

        .qty-btn:hover {
          background: rgba(223, 183, 108, 0.1);
        }

        .qty-value {
          width: 28px;
          text-align: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.9);
          border-left: 1px solid rgba(223, 183, 108, 0.1);
          border-right: 1px solid rgba(223, 183, 108, 0.1);
          line-height: 30px;
        }

        .cart-item-total {
          font-size: 0.88rem;
          font-weight: 700;
          color: #dfb76c;
          min-width: 56px;
          text-align: right;
        }

        .cart-item-remove {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          border: none;
          background: rgba(255, 80, 80, 0.08);
          color: rgba(255, 100, 100, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cart-item-remove:hover {
          background: rgba(255, 80, 80, 0.18);
          color: #ff6b6b;
        }

        /* ── Checkout Form ── */
        .checkout-form-wrapper {
          padding: 20px 24px;
        }

        .free-delivery-banner {
          background: rgba(223, 183, 108, 0.08);
          border: 1px solid rgba(223, 183, 108, 0.28);
          border-radius: 10px;
          padding: 10px 14px;
          margin-bottom: 12px;
        }

        .free-delivery-banner.qualified {
          background: rgba(37, 211, 102, 0.08);
          border: 1px solid rgba(37, 211, 102, 0.32);
        }

        .free-delivery-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 6px;
        }

        .free-delivery-pct {
          font-weight: 800;
          color: #dfb76c;
          font-size: 0.74rem;
        }

        .free-delivery-banner.qualified .free-delivery-pct {
          color: #25d366;
        }

        .free-delivery-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 99px;
          overflow: hidden;
        }

        .free-delivery-bar {
          height: 100%;
          background: linear-gradient(90deg, #c89b3c, #dfb76c);
          border-radius: 99px;
          transition: width 0.4s ease;
        }

        .free-delivery-bar.qualified {
          background: linear-gradient(90deg, #107c41, #25d366);
        }

        .free-delivery-banner strong {
          color: #dfb76c;
        }

        .free-delivery-banner.qualified strong {
          color: #25d366;
        }

        .order-summary-mini {
          background: rgba(223, 183, 108, 0.04);
          border: 1px solid rgba(223, 183, 108, 0.15);
          border-radius: 12px;
          padding: 14px 16px;
          margin-bottom: 24px;
        }

        .mini-summary-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 10px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(223, 183, 108, 0.1);
        }

        .edit-cart-link {
          background: transparent;
          border: none;
          color: #dfb76c;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
        }

        .edit-cart-link:hover {
          text-decoration: underline;
        }

        .mini-summary-line {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 4px;
        }

        .mini-summary-items {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 10px;
          max-height: 100px;
          overflow-y: auto;
        }

        .mini-item-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.75);
        }

        .mini-summary-total {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          font-weight: 700;
          color: #fff;
          padding-top: 8px;
          border-top: 1px solid rgba(223, 183, 108, 0.1);
        }

        .gold-text {
          color: #dfb76c;
        }

        .form-section-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.9);
          margin: 0 0 16px;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.78rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.6);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 10px 14px;
          border-radius: 8px;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(223, 183, 108, 0.15);
          color: #fff;
          font-size: 0.86rem;
          outline: none;
          transition: border-color 0.2s ease;
          font-family: inherit;
        }

        .form-group select {
          cursor: pointer;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: rgba(223, 183, 108, 0.6);
        }

        .form-group input.error,
        .form-group select.error {
          border-color: #ff5555;
        }

        .error-text {
          font-size: 0.72rem;
          color: #ff6b6b;
        }

        .helper-text {
          font-size: 0.7rem;
          color: rgba(255, 255, 255, 0.35);
          text-align: right;
        }

        /* ── Footer ── */
        .cart-footer {
          border-top: 1px solid rgba(223, 183, 108, 0.1);
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          flex-shrink: 0;
          background: rgba(14, 10, 5, 0.95);
        }

        .cart-summary {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cart-summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.4);
        }

        .cart-total-row {
          font-size: 1rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.85);
          padding-top: 8px;
          border-top: 1px solid rgba(223, 183, 108, 0.08);
        }

        .cart-grand-total {
          color: #dfb76c;
          font-size: 1.15rem;
        }

        .cart-order-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 24px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #b88d3b, #dfb76c);
          color: #0a0704;
          font-size: 0.92rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 4px 16px rgba(223, 183, 108, 0.2);
        }

        .cart-order-btn:hover {
          translate: 0 -2px;
          box-shadow: 0 8px 24px rgba(223, 183, 108, 0.3);
        }

        .wa-confirm-btn {
          background: linear-gradient(135deg, #25d366, #128c7e) !important;
          color: #fff !important;
          box-shadow: 0 4px 16px rgba(37, 211, 102, 0.25) !important;
        }

        .wa-confirm-btn:hover {
          box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4) !important;
        }

        .cart-bottom-actions {
          display: flex;
          gap: 10px;
        }

        .cart-clear-btn,
        .cart-edit-btn,
        .cart-add-more-footer {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
        }

        .cart-clear-btn:hover {
          color: rgba(255, 100, 100, 0.9);
          border-color: rgba(255, 100, 100, 0.25);
          background: rgba(255, 100, 100, 0.06);
        }

        .cart-edit-btn:hover,
        .cart-add-more-footer:hover {
          color: #dfb76c;
          border-color: rgba(223, 183, 108, 0.3);
          background: rgba(223, 183, 108, 0.06);
        }

        /* ── Responsive ── */
        @media (max-width: 480px) {
          .cart-sidebar {
            width: 100vw;
          }

          .cart-item {
            padding: 14px 16px;
          }

          .cart-header,
          .cart-footer,
          .checkout-form-wrapper {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
      `}</style>
    </>
  );
}
