"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getCatalog,
  addProduct,
  updateProduct,
  deleteProduct,
  resetCatalog,
  exportCatalogJson,
  subscribeCatalog
} from "@/lib/catalogStore";

/* ─── Helper function for product image URLs ─── */
function formatImageUrl(src) {
  if (!src) return "/images/almonds.png";
  if (src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  if (src.startsWith("/")) {
    return src;
  }
  return "/" + src;
}

/* ─── SVG Icon Components ─── */
const Icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  products: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  ),
  orders: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  visitors: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  plus: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  search: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  edit: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  trash: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  ),
  close: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  logout: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  download: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  refresh: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </svg>
  ),
  eye: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  ),
  grid: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  list: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  chevronDown: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  upload: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  store: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  check: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
};

/* ─── Category config ─── */
const CATEGORIES = [
  { id: "all", label: "All Categories", icon: "📦" },
  { id: "almonds-nuts", label: "Almonds & Nuts", icon: "🌰" },
  { id: "cashews", label: "Cashews", icon: "🥜" },
  { id: "pistachios-walnuts", label: "Pistachios & Walnuts", icon: "🫒" },
  { id: "raisins-dates", label: "Raisins & Dates", icon: "🍇" },
  { id: "dried-fruits-berries", label: "Dried Fruits & Berries", icon: "🍒" },
  { id: "seeds-mixes", label: "Seeds & Mixes", icon: "🌻" },
  { id: "spices-herbs", label: "Spices & Herbs", icon: "🌶️" },
  { id: "sugars-sweets-candies", label: "Sweets & Candies", icon: "🍬" },
];

const BADGE_OPTIONS = [
  { value: "premium", label: "Premium", color: "#dfb76c", bg: "rgba(223,183,108,0.12)" },
  { value: "bestseller", label: "Bestseller", color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  { value: "organic", label: "Organic", color: "#34d399", bg: "rgba(52,211,153,0.12)" },
  { value: "standard", label: "Standard", color: "#94a3b8", bg: "rgba(148,163,184,0.12)" },
];

const INITIAL_ORDERS = [];
const INITIAL_VISITORS = [];

const EMPTY_PRODUCT = {
  name: "", category: "almonds-nuts", badge: "premium",
  price: "", priceKg: "", desc: "", fullDesc: "", tags: "", image: ""
};

/* ════════════════════════════════════════════════════════════════════════
   ADMIN DASHBOARD COMPONENT
   ════════════════════════════════════════════════════════════════════════ */
export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "table"
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState("overview"); // "overview" | "products" | "orders" | "visitors" | "settings"

  // Modal & Live Stats states
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ ...EMPTY_PRODUCT });
  const [editingProduct, setEditingProduct] = useState(null);
  const [notice, setNotice] = useState(null);
  const [noticeType, setNoticeType] = useState("success"); // "success" | "error" | "info"
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Real orders & visitors state
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [visitorLogs, setVisitorLogs] = useState(INITIAL_VISITORS);
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [storeSettings, setStoreSettings] = useState({
    announcement: "🌿 Special Festive Discount: Get Extra 10% Off on Royal Gift Boxes!",
    whatsapp: "+91 94805 17939",
    freeDeliveryThreshold: "5000"
  });

  const [liveMetrics, setLiveMetrics] = useState({
    totalVisitors: "0",
    activeUsersToday: "0",
    completedOrders: "0",
    grossSalesRevenue: "₹0"
  });

  const router = useRouter();
  const searchInputRef = useRef(null);

  /* ── AUTH (SERVER-VERIFIED JWT) ── */
  const getAuthHeaders = () => {
    const token = typeof window !== "undefined" ? sessionStorage.getItem("nutshub_admin_token") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const clearSessionAndRedirect = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("nutshub_admin_auth");
      sessionStorage.removeItem("nutshub_admin_user");
      sessionStorage.removeItem("nutshub_admin_token");
    }
    router.push("/login");
  };

  useEffect(() => {
    const verifyAuth = async () => {
      if (typeof window === "undefined") return;
      const auth = sessionStorage.getItem("nutshub_admin_auth");
      const token = sessionStorage.getItem("nutshub_admin_token");
      if (auth !== "authenticated" || !token) {
        clearSessionAndRedirect();
        return;
      }
      try {
        const res = await fetch("/api/login.php?action=verify", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.authenticated) {
            setIsAuthenticated(true);
            return;
          }
        }
      } catch (e) {}
      clearSessionAndRedirect();
    };
    verifyAuth();
  }, [router]);

  /* ── CATALOG, ORDERS & METRICS SYNC ── */
  useEffect(() => {
    if (isAuthenticated) {
      // 1. Fetch live product catalog
      setProducts(getCatalog());
      const unsub = subscribeCatalog((updated) => setProducts(updated));

      // 2. Fetch backend stats & orders periodically (database only)
      const fetchMetricsAndOrders = async () => {
        try {
          const headers = getAuthHeaders();

          // Fetch stats
          const res = await fetch("/api/stats.php", { headers });
          if (res.status === 401) {
            clearSessionAndRedirect();
            return;
          }
          if (res.ok) {
            const json = await res.json();
            if (json.success && json.metrics) {
              setLiveMetrics((prev) => ({
                ...prev,
                ...json.metrics
              }));
              if (Array.isArray(json.metrics.recentVisitors)) {
                setVisitorLogs(json.metrics.recentVisitors);
              }
            }
          }

          // Fetch orders
          const resO = await fetch("/api/orders.php", { headers });
          if (resO.status === 401) {
            clearSessionAndRedirect();
            return;
          }
          if (resO.ok) {
            const jsonO = await resO.json();
            if (jsonO.success && Array.isArray(jsonO.data)) {
              setOrders(jsonO.data);
            }
          }
        } catch (e) {}
      };

      fetchMetricsAndOrders();
      const interval = setInterval(fetchMetricsAndOrders, 5000);

      return () => {
        unsub();
        clearInterval(interval);
      };
    }
  }, [isAuthenticated]);

  /* ── KEYBOARD SHORTCUT: Ctrl+K for search ── */
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* ── NOTIFICATIONS ── */
  const showNotification = (msg, type = "success") => {
    setNotice(msg);
    setNoticeType(type);
    setTimeout(() => setNotice(null), 4000);
  };

  /* ── HANDLERS ── */
  const handleLogout = () => {
    sessionStorage.removeItem("nutshub_admin_auth");
    sessionStorage.removeItem("nutshub_admin_user");
    router.push("/login");
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      showNotification("Product Name and Price (250g) are required.", "error");
      return;
    }
    setIsSubmitting(true);
    try {
      await addProduct({ ...newProduct, unit: "250g" });
      setShowAddModal(false);
      setNewProduct({ ...EMPTY_PRODUCT });
      showNotification("Product added and published live to database successfully!");
    } catch (e) {
      showNotification("Error saving product to server.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageFileUpload = (e, isEdit = false) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEdit) {
          setEditingProduct((prev) => ({ ...prev, image: reader.result }));
        } else {
          setNewProduct((prev) => ({ ...prev, image: reader.result }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQuickPriceUpdate = async (id, newPrice250g, newPriceKg) => {
    await updateProduct(id, { price: newPrice250g, priceKg: newPriceKg });
    showNotification("Price updated across storefront and database.", "info");
  };

  const handleSaveEditedProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    setIsSubmitting(true);
    try {
      await updateProduct(editingProduct.id, editingProduct);
      setEditingProduct(null);
      showNotification("Product details updated and saved live to database!");
    } catch (e) {
      showNotification("Error updating product on server.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    setIsSubmitting(true);
    try {
      await deleteProduct(id);
      setDeleteConfirm(null);
      showNotification(`"${name}" has been deleted from live database catalog.`, "info");
    } catch (e) {
      showNotification("Error deleting product.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetCatalog = () => {
    if (confirm("Reset to factory default products? Custom additions will be removed.")) {
      resetCatalog();
      showNotification("Catalog reset to original product set.", "info");
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
    setOrders(updated);
    try {
      const res = await fetch(`/api/orders.php?id=${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ id: orderId, status: newStatus })
      });
      if (res.status === 401) {
        clearSessionAndRedirect();
        return;
      }
    } catch (e) {}
    showNotification(`Order status updated to ${newStatus.toUpperCase()}`);
  };

  const handleDeleteOrder = async (orderId) => {
    const updated = orders.filter((o) => o.id !== orderId);
    setOrders(updated);
    try {
      const res = await fetch(`/api/orders.php?id=${orderId}`, {
        method: "DELETE",
        headers: getAuthHeaders()
      });
      if (res.status === 401) {
        clearSessionAndRedirect();
        return;
      }
    } catch (e) {}
    showNotification("Order record removed from database", "info");
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    showNotification("Storefront settings updated successfully!");
  };

  /* ── FILTERING ── */
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.desc && p.desc.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesText =
        (o.order_ref && o.order_ref.toLowerCase().includes(orderSearch.toLowerCase())) ||
        (o.customer_name && o.customer_name.toLowerCase().includes(orderSearch.toLowerCase())) ||
        (o.customer_phone && o.customer_phone.includes(orderSearch));
      const matchesStatus = orderStatusFilter === "all" || o.status === orderStatusFilter;
      return matchesText && matchesStatus;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  /* ── STATS COMPUTATION ── */
  const stats = useMemo(() => {
    const totalRev = orders.reduce((sum, o) => sum + (o.status === "completed" ? (parseFloat(o.grand_total) || 0) : 0), 0);
    return {
      totalProducts: products.length,
      categories: new Set(products.map((p) => p.category)).size,
      bestsellers: products.filter((p) => p.badge === "bestseller").length,
      premium: products.filter((p) => p.badge === "premium").length,
      organic: products.filter((p) => p.badge === "organic").length,
      ordersCount: orders.length,
      totalRevenueFormatted: "₹" + totalRev.toLocaleString("en-IN")
    };
  }, [products, orders]);

  /* ── LOADING ── */
  if (!isAuthenticated) {
    return (
      <div className="adm-loading">
        <div className="adm-loading-spinner" />
        <span>Verifying administrator access…</span>
        <style jsx>{`
          .adm-loading {
            min-height: 100vh; background: #060d09; display: flex; flex-direction: column;
            align-items: center; justify-content: center; gap: 20px; color: #f5d078;
            font-size: 0.9rem; letter-spacing: 0.05em;
          }
          .adm-loading-spinner {
            width: 36px; height: 36px; border: 3px solid rgba(223,183,108,0.15);
            border-top-color: #c89b3c; border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  const adminUser = typeof window !== "undefined" ? sessionStorage.getItem("nutshub_admin_user") || "admin" : "admin";

  /* ════════════════════════ RENDER ════════════════════════ */
  return (
    <div className="adm">
      {/* ═══ SIDEBAR ═══ */}
      <aside className={`adm-sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
        <div className="sidebar-top">
          <Link href="/" className="sidebar-brand">
            <img src="/images/nutshub.jpg" alt="NutsHub" className="sidebar-logo" />
            {sidebarOpen && <span className="sidebar-brand-text">Nuts<span className="g">Hub</span></span>}
          </Link>
          {sidebarOpen && <span className="sidebar-badge">Admin Panel</span>}
        </div>

        <nav className="sidebar-nav">
          <button className={`sidebar-nav-item ${activeView === "overview" ? "active" : ""}`} onClick={() => setActiveView("overview")}>
            {Icons.dashboard}
            {sidebarOpen && <span>Overview</span>}
          </button>
          <button className={`sidebar-nav-item ${activeView === "products" ? "active" : ""}`} onClick={() => setActiveView("products")}>
            {Icons.products}
            {sidebarOpen && <span>Products</span>}
          </button>
          <button className={`sidebar-nav-item ${activeView === "orders" ? "active" : ""}`} onClick={() => setActiveView("orders")}>
            {Icons.orders}
            {sidebarOpen && <span>Orders ({orders.length})</span>}
          </button>
          <button className={`sidebar-nav-item ${activeView === "visitors" ? "active" : ""}`} onClick={() => setActiveView("visitors")}>
            {Icons.visitors}
            {sidebarOpen && <span>Visitors & Log</span>}
          </button>
          <button className={`sidebar-nav-item ${activeView === "settings" ? "active" : ""}`} onClick={() => setActiveView("settings")}>
            {Icons.settings}
            {sidebarOpen && <span>Store Settings</span>}
          </button>

          {sidebarOpen && <div className="sidebar-divider" />}

          {sidebarOpen && <div className="sidebar-section-label">Quick Actions</div>}
          <button className="sidebar-nav-item accent" onClick={() => { setActiveView("products"); setShowAddModal(true); }}>
            {Icons.plus}
            {sidebarOpen && <span>Add Product</span>}
          </button>

          <Link href="/" target="_blank" className="sidebar-nav-item">
            {Icons.store}
            {sidebarOpen && <span>View Storefront</span>}
          </Link>
        </nav>

        <div className="sidebar-bottom">
          {sidebarOpen && (
            <div className="sidebar-user">
              <div className="sidebar-avatar">{adminUser.charAt(0).toUpperCase()}</div>
              <div className="sidebar-user-info">
                <span className="sidebar-username">{adminUser}</span>
                <span className="sidebar-role">Store Manager</span>
              </div>
            </div>
          )}
          <button className="sidebar-nav-item logout" onClick={handleLogout}>
            {Icons.logout}
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="adm-main">
        {/* ── TOP BAR ── */}
        <header className="adm-topbar">
          <div className="topbar-left">
            <button className="topbar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="15" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div className="topbar-breadcrumb">
              <span className="bc-dim">NutsHub</span>
              <span className="bc-sep">/</span>
              <span className="bc-current">
                {activeView === "overview" && "Dashboard Overview"}
                {activeView === "products" && "Product Catalog"}
                {activeView === "orders" && "Customer Orders"}
                {activeView === "visitors" && "Traffic & Visitors"}
                {activeView === "settings" && "Store Settings"}
              </span>
            </div>
          </div>

          <div className="topbar-right">
            <div className="topbar-live-badge">
              <span className="live-dot" />
              Live Database Connected
            </div>
            <div className="topbar-search-wrap">
              <span className="topbar-search-icon">{Icons.search}</span>
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search products or orders…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="topbar-search"
              />
              <kbd className="search-kbd">⌘K</kbd>
            </div>
          </div>
        </header>

        {/* ── TOAST NOTIFICATION ── */}
        {notice && (
          <div className={`adm-toast ${noticeType}`}>
            <span className="toast-icon">
              {noticeType === "success" ? "✓" : noticeType === "error" ? "✕" : "ℹ"}
            </span>
            <span>{notice}</span>
          </div>
        )}

        {/* ═══ OVERVIEW VIEW ═══ */}
        {activeView === "overview" && (
          <div className="adm-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Dashboard Overview</h1>
                <p className="page-subtitle">Real-time store metrics, visitors, catalog status, and order performance.</p>
              </div>
              <div className="page-actions">
                <button className="btn-primary-action" onClick={() => { setActiveView("products"); setShowAddModal(true); }}>
                  {Icons.plus}
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            <div className="overview-stats-grid">
              <div className="overview-stat-card primary">
                <div className="osc-icon-wrap"><span className="osc-icon">👁️</span></div>
                <div className="osc-info">
                  <span className="osc-value">{liveMetrics.totalVisitors}</span>
                  <span className="osc-label">Total Store Visitors</span>
                </div>
                <div className="osc-accent-line" />
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap green"><span className="osc-icon">👥</span></div>
                <div className="osc-info">
                  <span className="osc-value">{liveMetrics.activeUsersToday}</span>
                  <span className="osc-label">Active Visitors Today</span>
                </div>
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap orange"><span className="osc-icon">🛍️</span></div>
                <div className="osc-info">
                  <span className="osc-value">{orders.length}</span>
                  <span className="osc-label">Total Store Orders</span>
                </div>
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap gold"><span className="osc-icon">💰</span></div>
                <div className="osc-info">
                  <span className="osc-value">{stats.totalRevenueFormatted}</span>
                  <span className="osc-label">Gross Sales Revenue</span>
                </div>
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap"><span className="osc-icon">📦</span></div>
                <div className="osc-info">
                  <span className="osc-value">{products.length}</span>
                  <span className="osc-label">Live Active Products</span>
                </div>
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap gold"><span className="osc-icon">⭐</span></div>
                <div className="osc-info">
                  <span className="osc-value">{stats.premium}</span>
                  <span className="osc-label">Royal Premium Items</span>
                </div>
              </div>
            </div>

            {/* Recent Orders Preview */}
            <div className="overview-section">
              <div className="section-header-flex">
                <h3 className="section-title">Recent Customer Orders</h3>
                <button className="btn-text-gold" onClick={() => setActiveView("orders")}>View All Orders →</button>
              </div>
              <div className="recent-orders-card">
                <table className="ptv-table">
                  <thead>
                    <tr>
                      <th>Ref Number</th>
                      <th>Customer Name</th>
                      <th>Contact</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 4).map((o) => (
                      <tr key={o.id}>
                        <td><strong style={{ color: "#f5d078" }}>#{o.order_ref}</strong></td>
                        <td>{o.customer_name}</td>
                        <td>{o.customer_phone}</td>
                        <td><strong>₹{parseFloat(o.grand_total).toLocaleString("en-IN")}</strong></td>
                        <td>
                          <span className={`status-pill ${o.status}`}>{o.status}</span>
                        </td>
                        <td style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem" }}>{o.created_at}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category breakdown */}
            <div className="overview-section">
              <h3 className="section-title">Category Breakdown</h3>
              <div className="category-breakdown-grid">
                {CATEGORIES.filter(c => c.id !== "all").map((cat) => {
                  const count = products.filter(p => p.category === cat.id).length;
                  const pct = products.length > 0 ? Math.round((count / products.length) * 100) : 0;
                  return (
                    <div key={cat.id} className="cat-breakdown-card" onClick={() => { setActiveView("products"); setSelectedCategory(cat.id); }}>
                      <div className="cbc-top">
                        <span className="cbc-icon">{cat.icon}</span>
                        <span className="cbc-count">{count}</span>
                      </div>
                      <span className="cbc-name">{cat.label}</span>
                      <div className="cbc-bar">
                        <div className="cbc-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="cbc-pct">{pct}% of catalog</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick actions */}
            <div className="overview-section">
              <h3 className="section-title">Quick Actions</h3>
              <div className="quick-actions-grid">
                <button className="quick-action-card" onClick={() => { setActiveView("products"); setShowAddModal(true); }}>
                  <span className="qa-icon">{Icons.plus}</span>
                  <span className="qa-label">Add New Product</span>
                </button>
                <button className="quick-action-card" onClick={exportCatalogJson}>
                  <span className="qa-icon">{Icons.download}</span>
                  <span className="qa-label">Export Catalog</span>
                </button>
                <button className="quick-action-card" onClick={handleResetCatalog}>
                  <span className="qa-icon">{Icons.refresh}</span>
                  <span className="qa-label">Reset to Default</span>
                </button>
                <Link href="/" target="_blank" className="quick-action-card">
                  <span className="qa-icon">{Icons.eye}</span>
                  <span className="qa-label">Preview Store</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ═══ PRODUCTS VIEW ═══ */}
        {activeView === "products" && (
          <div className="adm-page">
            {/* Page header with actions */}
            <div className="page-header">
              <div>
                <h1 className="page-title">Product Management</h1>
                <p className="page-subtitle">
                  Showing <strong>{filteredProducts.length}</strong> of {products.length} products
                  {selectedCategory !== "all" && <> in <strong>{CATEGORIES.find(c => c.id === selectedCategory)?.label}</strong></>}
                </p>
              </div>
              <div className="page-actions">
                <button className="btn-icon-action" onClick={exportCatalogJson} title="Export JSON">
                  {Icons.download}
                </button>
                <button className="btn-icon-action" onClick={handleResetCatalog} title="Reset catalog">
                  {Icons.refresh}
                </button>
                <div className="view-toggle">
                  <button className={`vt-btn ${viewMode === "grid" ? "active" : ""}`} onClick={() => setViewMode("grid")} title="Grid view">
                    {Icons.grid}
                  </button>
                  <button className={`vt-btn ${viewMode === "table" ? "active" : ""}`} onClick={() => setViewMode("table")} title="List view">
                    {Icons.list}
                  </button>
                </div>
                <button className="btn-primary-action" onClick={() => setShowAddModal(true)}>
                  {Icons.plus}
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            {/* Category filter chips */}
            <div className="category-chips">
              {CATEGORIES.map((cat) => {
                const count = cat.id === "all" ? products.length : products.filter(p => p.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    className={`cat-chip ${selectedCategory === cat.id ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    <span className="chip-icon">{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span className="chip-count">{count}</span>
                  </button>
                );
              })}
            </div>

            {/* ── GRID VIEW ── */}
            {viewMode === "grid" && (
              <div className="products-grid-view">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <div key={p.id} className="pgv-card">
                      <div className="pgv-img-wrap">
                        <img
                          src={formatImageUrl(p.image)}
                          alt={p.name}
                          className="pgv-img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "/images/almonds.png";
                          }}
                        />
                        <span className={`pgv-badge ${p.badge}`}>
                          {BADGE_OPTIONS.find(b => b.value === p.badge)?.label || "Standard"}
                        </span>
                      </div>
                      <div className="pgv-body">
                        <h4 className="pgv-name">{p.name}</h4>
                        <span className="pgv-cat">
                          {CATEGORIES.find(c => c.id === p.category)?.icon} {CATEGORIES.find(c => c.id === p.category)?.label || p.category}
                        </span>
                        <div className="pgv-prices">
                          <div className="pgv-price-item">
                            <span className="pgv-price-label">250g</span>
                            <span className="pgv-price-value">{p.price}</span>
                          </div>
                          {p.priceKg && (
                            <div className="pgv-price-item">
                              <span className="pgv-price-label">1 Kg</span>
                              <span className="pgv-price-value">{p.priceKg}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="pgv-footer">
                        <button className="pgv-btn edit" onClick={() => setEditingProduct(p)}>
                          {Icons.edit} <span>Edit</span>
                        </button>
                        <button className="pgv-btn delete" onClick={() => setDeleteConfirm(p)}>
                          {Icons.trash}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <span className="empty-icon">🔍</span>
                    <p>No products match your search criteria.</p>
                    <button className="btn-text" onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}>Clear filters</button>
                  </div>
                )}
              </div>
            )}

            {/* ── TABLE VIEW ── */}
            {viewMode === "table" && (
              <div className="products-table-view">
                <table className="ptv-table">
                  <thead>
                    <tr>
                      <th className="th-img">Image</th>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Badge</th>
                      <th>Price (250g)</th>
                      <th>Price (1Kg)</th>
                      <th className="th-actions">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <img
                              src={formatImageUrl(p.image)}
                              alt={p.name}
                              className="ptv-thumb"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/images/almonds.png";
                              }}
                            />
                          </td>
                          <td>
                            <div className="ptv-product-name">{p.name}</div>
                            <div className="ptv-product-meta">ID: {p.id} · #{p.code}</div>
                          </td>
                          <td>
                            <span className="ptv-cat-tag">
                              {CATEGORIES.find(c => c.id === p.category)?.icon} {CATEGORIES.find(c => c.id === p.category)?.label || p.category}
                            </span>
                          </td>
                          <td>
                            <span
                              className="ptv-badge-pill"
                              style={{
                                color: BADGE_OPTIONS.find(b => b.value === p.badge)?.color,
                                background: BADGE_OPTIONS.find(b => b.value === p.badge)?.bg,
                                borderColor: BADGE_OPTIONS.find(b => b.value === p.badge)?.color + "33",
                              }}
                            >
                              {BADGE_OPTIONS.find(b => b.value === p.badge)?.label || "Standard"}
                            </span>
                          </td>
                          <td>
                            <input
                              type="text"
                              defaultValue={p.price}
                              onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                              onBlur={(e) => handleQuickPriceUpdate(p.id, e.target.value, p.priceKg)}
                              className="ptv-price-input"
                              title="Click to edit 250g price"
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              defaultValue={p.priceKg}
                              onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                              onBlur={(e) => handleQuickPriceUpdate(p.id, p.price, e.target.value)}
                              className="ptv-price-input"
                              title="Click to edit 1Kg price"
                            />
                          </td>
                          <td>
                            <div className="ptv-actions">
                              <button className="ptv-action-btn edit" onClick={() => setEditingProduct(p)} title="Edit product">
                                {Icons.edit}
                              </button>
                              <button className="ptv-action-btn delete" onClick={() => setDeleteConfirm(p)} title="Delete product">
                                {Icons.trash}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="ptv-empty">No products match your search criteria.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ═══ ORDERS VIEW ═══ */}
        {activeView === "orders" && (
          <div className="adm-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Order Management</h1>
                <p className="page-subtitle">Track customer purchases, update order status, and view sales details.</p>
              </div>
              <div className="page-actions">
                <input
                  type="text"
                  placeholder="Search by ref or customer…"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="topbar-search"
                  style={{ width: "240px" }}
                />
              </div>
            </div>

            {/* Filter pills */}
            <div className="category-chips">
              {["all", "completed", "pending", "shipped", "cancelled"].map((st) => (
                <button
                  key={st}
                  className={`cat-chip ${orderStatusFilter === st ? "active" : ""}`}
                  onClick={() => setOrderStatusFilter(st)}
                >
                  <span style={{ textTransform: "capitalize" }}>{st} Orders</span>
                </button>
              ))}
            </div>

            <div className="products-table-view">
              <table className="ptv-table">
                <thead>
                  <tr>
                    <th>Ref Number</th>
                    <th>Customer Name</th>
                    <th>Phone / Contact</th>
                    <th>Grand Total</th>
                    <th>Status</th>
                    <th>Order Date</th>
                    <th className="th-actions">Manage Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((o) => (
                      <tr key={o.id}>
                        <td><strong style={{ color: "#f5d078" }}>#{o.order_ref}</strong></td>
                        <td>{o.customer_name}</td>
                        <td>{o.customer_phone}</td>
                        <td><strong>₹{parseFloat(o.grand_total).toLocaleString("en-IN")}</strong></td>
                        <td>
                          <span className={`status-pill ${o.status}`}>{o.status}</span>
                        </td>
                        <td style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem" }}>{o.created_at}</td>
                        <td>
                          <div className="ptv-actions">
                            <button
                              className="status-change-btn success"
                              onClick={() => handleUpdateOrderStatus(o.id, "completed")}
                              title="Mark Completed"
                            >
                              ✓
                            </button>
                            <button
                              className="status-change-btn info"
                              onClick={() => handleUpdateOrderStatus(o.id, "shipped")}
                              title="Mark Shipped"
                            >
                              🚚
                            </button>
                            <button
                              className="status-change-btn danger"
                              onClick={() => handleDeleteOrder(o.id)}
                              title="Remove Order"
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="ptv-empty">No orders found matching your search.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ═══ VISITORS & LOG VIEW ═══ */}
        {activeView === "visitors" && (
          <div className="adm-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Visitors & Real-Time Traffic</h1>
                <p className="page-subtitle">Track live site visitors, IP addresses, and user browser telemetry.</p>
              </div>
              <div className="page-actions">
                <button
                  className="btn-primary-action"
                  onClick={async () => {
                    try {
                      const res = await fetch("/api/stats.php", { headers: getAuthHeaders() });
                      if (res.status === 401) {
                        clearSessionAndRedirect();
                        return;
                      }
                      if (res.ok) {
                        const json = await res.json();
                        if (json.success && json.metrics) {
                          setLiveMetrics((prev) => ({ ...prev, ...json.metrics }));
                          if (Array.isArray(json.metrics.recentVisitors)) {
                            setVisitorLogs(json.metrics.recentVisitors);
                          }
                        }
                      }
                      showNotification("Refreshed live visitor telemetry from database!", "info");
                    } catch (e) {
                      showNotification("Failed to refresh telemetry.", "error");
                    }
                  }}
                >
                  {Icons.refresh} <span>Refresh Telemetry</span>
                </button>
              </div>
            </div>

            <div className="overview-stats-grid">
              <div className="overview-stat-card primary">
                <div className="osc-icon-wrap"><span className="osc-icon">👁️</span></div>
                <div className="osc-info">
                  <span className="osc-value">{liveMetrics.totalVisitors}</span>
                  <span className="osc-label">All-Time Visitors</span>
                </div>
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap green"><span className="osc-icon">🔥</span></div>
                <div className="osc-info">
                  <span className="osc-value">{liveMetrics.activeUsersToday}</span>
                  <span className="osc-label">Active Users Today</span>
                </div>
              </div>
              <div className="overview-stat-card">
                <div className="osc-icon-wrap gold"><span className="osc-icon">⚡</span></div>
                <div className="osc-info">
                  <span className="osc-value">{liveMetrics.todayPageviews || "0"}</span>
                  <span className="osc-label">Today&apos;s Pageviews</span>
                </div>
              </div>
            </div>

            <div className="products-table-view">
              <table className="ptv-table">
                <thead>
                  <tr>
                    <th>Log ID</th>
                    <th>IP Address</th>
                    <th>Location / City</th>
                    <th>User Agent / Browser</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {visitorLogs.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: "center", padding: "2rem", color: "rgba(255,255,255,0.6)" }}>
                        No visitor logs recorded in the database yet.
                      </td>
                    </tr>
                  ) : (
                    visitorLogs.map((v) => (
                      <tr key={v.id}>
                        <td><span style={{ color: "#c89b3c", fontWeight: "800" }}>#{v.id}</span></td>
                        <td><code className="ip-code">{v.ip_address}</code></td>
                        <td>{v.location && v.location !== "Unknown" ? v.location : "Direct / Unresolved"}</td>
                        <td style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.8)" }}>
                          {v.page_url ? <span style={{ color: "#34d399", marginRight: "8px", fontWeight: 600 }}>{v.page_url}</span> : null}
                          {v.user_agent}
                        </td>
                        <td style={{ color: "#f5d078", fontSize: "0.82rem" }}>{v.visited_at}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ═══ STORE SETTINGS VIEW ═══ */}
        {activeView === "settings" && (
          <div className="adm-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Store Configuration</h1>
                <p className="page-subtitle">Configure announcement banner, contact phone numbers, and delivery thresholds.</p>
              </div>
            </div>

            <div className="settings-panel">
              <form onSubmit={handleSaveSettings} className="mp-form" style={{ padding: 0 }}>
                <div className="mp-form-grid">
                  <div className="mp-field full">
                    <label className="mp-label">Storefront Announcement Bar Text</label>
                    <input
                      type="text"
                      value={storeSettings.announcement}
                      onChange={(e) => setStoreSettings({ ...storeSettings, announcement: e.target.value })}
                      className="mp-input"
                    />
                  </div>
                  <div className="mp-field">
                    <label className="mp-label">Official WhatsApp Order Phone</label>
                    <input
                      type="text"
                      value={storeSettings.whatsapp}
                      onChange={(e) => setStoreSettings({ ...storeSettings, whatsapp: e.target.value })}
                      className="mp-input"
                    />
                  </div>
                  <div className="mp-field">
                    <label className="mp-label">Free Delivery Threshold (₹)</label>
                    <input
                      type="text"
                      value={storeSettings.freeDeliveryThreshold}
                      onChange={(e) => setStoreSettings({ ...storeSettings, freeDeliveryThreshold: e.target.value })}
                      className="mp-input"
                    />
                  </div>
                </div>
                <div className="mp-footer" style={{ marginTop: "20px" }}>
                  <button type="submit" className="mp-btn save">Save Settings →</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* ═══ DELETE CONFIRMATION DIALOG ═══ */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="delete-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="dd-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h3 className="dd-title">Delete Product</h3>
            <p className="dd-desc">
              Are you sure you want to remove <strong>&ldquo;{deleteConfirm.name}&rdquo;</strong> from your catalog? This action cannot be undone.
            </p>
            <div className="dd-actions">
              <button className="dd-btn cancel" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="dd-btn confirm" onClick={() => handleDelete(deleteConfirm.id, deleteConfirm.name)}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ ADD PRODUCT MODAL ═══ */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mp-header">
              <div>
                <h2 className="mp-title">Add New Product</h2>
                <p className="mp-subtitle">This product will appear on the live storefront immediately.</p>
              </div>
              <button className="mp-close" onClick={() => setShowAddModal(false)}>{Icons.close}</button>
            </div>

            <form onSubmit={handleCreateProduct} className="mp-form">
              <div className="mp-form-grid">
                <div className="mp-field">
                  <label className="mp-label">Product Name <span className="req">*</span></label>
                  <input type="text" required placeholder="e.g. Kashmiri Mamra Almonds" value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field">
                  <label className="mp-label">Category</label>
                  <div className="mp-select-wrap">
                    <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="mp-select">
                      {CATEGORIES.filter(c => c.id !== "all").map((c) => (
                        <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                      ))}
                    </select>
                    <span className="mp-select-arrow">{Icons.chevronDown}</span>
                  </div>
                </div>
                <div className="mp-field">
                  <label className="mp-label">Price (250g) <span className="req">*</span></label>
                  <input type="text" required placeholder="₹350" value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field">
                  <label className="mp-label">Price (1 Kg)</label>
                  <input type="text" placeholder="₹1400" value={newProduct.priceKg}
                    onChange={(e) => setNewProduct({ ...newProduct, priceKg: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field">
                  <label className="mp-label">Badge</label>
                  <div className="mp-badge-options">
                    {BADGE_OPTIONS.map((b) => (
                      <label key={b.value} className={`mp-badge-opt ${newProduct.badge === b.value ? "selected" : ""}`}
                        style={{ "--bc": b.color, "--bg": b.bg }}>
                        <input type="radio" name="badge" value={b.value} checked={newProduct.badge === b.value}
                          onChange={(e) => setNewProduct({ ...newProduct, badge: e.target.value })} />
                        <span>{b.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mp-field full">
                  <label className="mp-label">Short Description</label>
                  <input type="text" placeholder="Handpicked sun-dried premium nuts…" value={newProduct.desc}
                    onChange={(e) => setNewProduct({ ...newProduct, desc: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field full">
                  <label className="mp-label">Product Image</label>
                  <div className="mp-image-upload">
                    <label className="mp-upload-area">
                      {Icons.upload}
                      <span>Click to upload or drag an image</span>
                      <input type="file" accept="image/*" onChange={(e) => handleImageFileUpload(e, false)} style={{ display: "none" }} />
                    </label>
                    <div className="mp-or">or</div>
                    <input type="text" placeholder="Paste image URL or path…" value={newProduct.image}
                      onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} className="mp-input" />
                  </div>
                  {newProduct.image && (
                    <div className="mp-img-preview">
                      <img
                        src={formatImageUrl(newProduct.image)}
                        alt="Preview"
                        onError={(e) => { e.target.onerror = null; e.target.src = "/images/almonds.png"; }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="mp-footer">
                <button type="button" className="mp-btn cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="mp-btn save">Publish to Storefront →</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══ EDIT PRODUCT MODAL ═══ */}
      {editingProduct && (
        <div className="modal-overlay" onClick={() => setEditingProduct(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mp-header">
              <div>
                <h2 className="mp-title">Edit Product</h2>
                <p className="mp-subtitle">Changes will be applied to the live store immediately.</p>
              </div>
              <button className="mp-close" onClick={() => setEditingProduct(null)}>{Icons.close}</button>
            </div>

            <form onSubmit={handleSaveEditedProduct} className="mp-form">
              <div className="mp-form-grid">
                <div className="mp-field">
                  <label className="mp-label">Product Name <span className="req">*</span></label>
                  <input type="text" required value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field">
                  <label className="mp-label">Category</label>
                  <div className="mp-select-wrap">
                    <select value={editingProduct.category} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })} className="mp-select">
                      {CATEGORIES.filter(c => c.id !== "all").map((c) => (
                        <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                      ))}
                    </select>
                    <span className="mp-select-arrow">{Icons.chevronDown}</span>
                  </div>
                </div>
                <div className="mp-field">
                  <label className="mp-label">Price (250g) <span className="req">*</span></label>
                  <input type="text" required value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field">
                  <label className="mp-label">Price (1 Kg)</label>
                  <input type="text" value={editingProduct.priceKg || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, priceKg: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field">
                  <label className="mp-label">Badge</label>
                  <div className="mp-badge-options">
                    {BADGE_OPTIONS.map((b) => (
                      <label key={b.value} className={`mp-badge-opt ${editingProduct.badge === b.value ? "selected" : ""}`}
                        style={{ "--bc": b.color, "--bg": b.bg }}>
                        <input type="radio" name="edit-badge" value={b.value} checked={editingProduct.badge === b.value}
                          onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })} />
                        <span>{b.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mp-field full">
                  <label className="mp-label">Short Description</label>
                  <input type="text" value={editingProduct.desc || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, desc: e.target.value })} className="mp-input" />
                </div>
                <div className="mp-field full">
                  <label className="mp-label">Product Image</label>
                  <div className="mp-image-upload">
                    <label className="mp-upload-area">
                      {Icons.upload}
                      <span>Click to upload or drag an image</span>
                      <input type="file" accept="image/*" onChange={(e) => handleImageFileUpload(e, true)} style={{ display: "none" }} />
                    </label>
                    <div className="mp-or">or</div>
                    <input type="text" value={editingProduct.image || ""}
                      onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })} className="mp-input" />
                  </div>
                  {editingProduct.image && (
                    <div className="mp-img-preview">
                      <img
                        src={formatImageUrl(editingProduct.image)}
                        alt="Preview"
                        onError={(e) => { e.target.onerror = null; e.target.src = "/images/almonds.png"; }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="mp-footer">
                <button type="button" className="mp-btn cancel" onClick={() => setEditingProduct(null)}>Cancel</button>
                <button type="submit" className="mp-btn save">Save Changes →</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          ADMIN DASHBOARD STYLES
         ════════════════════════════════════════════════════════════════ */}
      <style jsx>{`
        /* ─── LAYOUT & DARK LUXURY BASE ─── */
        .adm {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(180deg, #060d09 0%, #0b1a12 40%, #08150e 100%);
          color: #e8ede9;
          font-family: var(--font-body);
        }

        /* ─── SIDEBAR ─── */
        .adm-sidebar {
          width: 270px;
          min-height: 100vh;
          background: rgba(6, 17, 12, 0.95);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border-right: 1px solid rgba(200, 155, 60, 0.25);
          display: flex;
          flex-direction: column;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
          z-index: 50;
          box-shadow: 6px 0 30px rgba(0, 0, 0, 0.4);
        }
        .adm-sidebar.collapsed { width: 76px; }

        .sidebar-top {
          padding: 24px 20px 20px;
          border-bottom: 1px solid rgba(200, 155, 60, 0.2);
        }
        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }
        .sidebar-logo {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid #c89b3c;
          object-fit: cover;
          box-shadow: 0 0 15px rgba(200, 155, 60, 0.4);
        }
        .sidebar-brand-text {
          font-size: 1.4rem;
          font-weight: 900;
          color: #ffffff;
          letter-spacing: 0.5px;
        }
        .sidebar-brand-text .g {
          color: #f5d078;
          font-weight: 700;
        }
        .sidebar-badge {
          display: inline-block;
          margin-top: 10px;
          font-size: 0.68rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #f5d078;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.35);
          padding: 3px 10px;
          border-radius: 6px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 20px 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .sidebar-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 16px;
          border-radius: 12px;
          border: 1px solid transparent;
          background: none;
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.92rem;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
          width: 100%;
          text-align: left;
        }
        .sidebar-nav-item:hover {
          color: #ffffff;
          background: rgba(200, 155, 60, 0.12);
          border-color: rgba(200, 155, 60, 0.25);
        }
        .sidebar-nav-item.active {
          color: #ffffff;
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          font-weight: 800;
          border-color: rgba(255, 255, 255, 0.3);
          box-shadow: 0 6px 20px rgba(200, 155, 60, 0.35);
        }
        .sidebar-nav-item.accent {
          color: #f5d078;
        }
        .sidebar-nav-item.accent:hover {
          background: rgba(200, 155, 60, 0.18);
        }
        .sidebar-nav-item.logout {
          color: #fca5a5;
        }
        .sidebar-nav-item.logout:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.15);
          border-color: rgba(239, 68, 68, 0.3);
        }

        .sidebar-divider {
          height: 1px;
          background: rgba(200, 155, 60, 0.2);
          margin: 12px 0;
        }
        .sidebar-section-label {
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.8px;
          color: #f5d078;
          padding: 8px 14px 4px;
        }

        .sidebar-bottom {
          padding: 16px 12px;
          border-top: 1px solid rgba(200, 155, 60, 0.2);
        }
        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 8px;
          margin-bottom: 8px;
        }
        .sidebar-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c89b3c, #a67c24);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 0.9rem;
          box-shadow: 0 4px 12px rgba(200, 155, 60, 0.3);
        }
        .sidebar-username {
          font-size: 0.9rem;
          font-weight: 800;
          color: #ffffff;
          display: block;
        }
        .sidebar-role {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.6);
          display: block;
        }

        /* ─── MAIN ─── */
        .adm-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        /* ─── TOPBAR ─── */
        .adm-topbar {
          height: 70px;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(200, 155, 60, 0.25);
          background: rgba(6, 17, 12, 0.92);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          position: sticky;
          top: 0;
          z-index: 40;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        .topbar-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .topbar-toggle {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(200, 155, 60, 0.25);
          color: #ffffff;
          cursor: pointer;
          padding: 8px;
          border-radius: 10px;
          transition: all 0.2s;
        }
        .topbar-toggle:hover {
          color: #f5d078;
          background: rgba(200, 155, 60, 0.15);
        }
        .topbar-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
        }
        .bc-dim {
          color: rgba(255, 255, 255, 0.5);
        }
        .bc-sep {
          color: #c89b3c;
        }
        .bc-current {
          color: #ffffff;
          font-weight: 800;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .topbar-live-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 800;
          color: #34d399;
          background: rgba(52, 211, 153, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.3);
          padding: 5px 14px;
          border-radius: 999px;
        }
        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #34d399;
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
        }

        .topbar-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .topbar-search-icon {
          position: absolute;
          left: 14px;
          color: #c89b3c;
          pointer-events: none;
          display: flex;
        }
        .topbar-search {
          width: 260px;
          padding: 9px 14px 9px 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.88rem;
          outline: none;
          transition: all 0.3s ease;
        }
        .topbar-search:focus {
          border-color: #f5d078;
          background: rgba(11, 26, 18, 0.9);
          width: 330px;
          box-shadow: 0 0 20px rgba(200, 155, 60, 0.3);
        }
        .topbar-search::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }
        .search-kbd {
          position: absolute;
          right: 12px;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 6px;
          padding: 2px 7px;
          font-size: 0.72rem;
          color: #f5d078;
          font-family: inherit;
          pointer-events: none;
        }

        /* ─── TOAST ─── */
        .adm-toast {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 22px;
          border-radius: 14px;
          font-size: 0.9rem;
          font-weight: 700;
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.6);
          animation: toast-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .adm-toast.success {
          background: #061f12;
          border: 1px solid rgba(52, 211, 153, 0.4);
          color: #34d399;
        }
        .adm-toast.error {
          background: #2b0b0b;
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
        }
        .adm-toast.info {
          background: #091a2b;
          border: 1px solid rgba(96, 165, 250, 0.4);
          color: #93c5fd;
        }
        .toast-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 900;
        }
        .adm-toast.success .toast-icon { background: rgba(52, 211, 153, 0.2); }
        .adm-toast.error .toast-icon { background: rgba(239, 68, 68, 0.2); }
        .adm-toast.info .toast-icon { background: rgba(96, 165, 250, 0.2); }
        @keyframes toast-in {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* ─── PAGE CONTENT ─── */
        .adm-page {
          padding: 32px 36px 60px;
        }
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 28px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .page-title {
          font-size: 2rem;
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 6px;
          letter-spacing: -0.02em;
        }
        .page-subtitle {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }
        .page-subtitle strong {
          color: #f5d078;
          font-weight: 800;
        }

        .page-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .btn-icon-action {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          border: 1px solid rgba(200, 155, 60, 0.3);
          background: rgba(255, 255, 255, 0.04);
          color: rgba(255, 255, 255, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .btn-icon-action:hover {
          color: #ffffff;
          border-color: #c89b3c;
          background: rgba(200, 155, 60, 0.2);
          transform: translateY(-2px);
        }

        .view-toggle {
          display: flex;
          border-radius: 12px;
          border: 1px solid rgba(200, 155, 60, 0.3);
          overflow: hidden;
          background: rgba(0, 0, 0, 0.3);
        }
        .vt-btn {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .vt-btn.active {
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          color: #ffffff;
        }
        .vt-btn:hover:not(.active) {
          color: #ffffff;
        }

        .btn-primary-action {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 12px;
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.25);
          font-size: 0.88rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.35);
        }
        .btn-primary-action:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.55);
        }
        .btn-text-gold {
          background: none;
          border: none;
          color: #f5d078;
          font-weight: 800;
          font-size: 0.9rem;
          cursor: pointer;
        }
        .btn-text-gold:hover { text-decoration: underline; }

        /* ─── CATEGORY CHIPS ─── */
        .category-chips {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .cat-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 100px;
          border: 1px solid rgba(200, 155, 60, 0.25);
          background: rgba(11, 26, 18, 0.6);
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .cat-chip:hover {
          border-color: #c89b3c;
          color: #ffffff;
          background: rgba(200, 155, 60, 0.15);
        }
        .cat-chip.active {
          background: linear-gradient(135deg, rgba(200, 155, 60, 0.25) 0%, rgba(166, 124, 36, 0.25) 100%);
          border-color: #c89b3c;
          color: #f5d078;
          font-weight: 800;
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.2);
        }
        .chip-icon { font-size: 0.9rem; }
        .chip-count {
          font-size: 0.75rem;
          font-weight: 800;
          background: rgba(0, 0, 0, 0.3);
          padding: 2px 8px;
          border-radius: 100px;
          color: rgba(255, 255, 255, 0.6);
        }
        .cat-chip.active .chip-count {
          background: #c89b3c;
          color: #ffffff;
        }

        /* ─── GRID VIEW ─── */
        .products-grid-view {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 22px;
        }
        .pgv-card {
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .pgv-card:hover {
          border-color: #c89b3c;
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 15px 40px rgba(200, 155, 60, 0.25);
        }
        .pgv-img-wrap {
          position: relative;
          height: 185px;
          background: radial-gradient(circle at 50% 50%, rgba(200, 155, 60, 0.1) 0%, rgba(11, 26, 18, 0.9) 100%);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .pgv-img {
          max-height: 150px;
          object-fit: contain;
          transition: transform 0.4s ease;
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4));
        }
        .pgv-card:hover .pgv-img {
          transform: scale(1.08) rotate(1deg);
        }
        .pgv-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 4px 10px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        .pgv-badge.premium { background: #c89b3c; color: #ffffff; }
        .pgv-badge.bestseller { background: #f59e0b; color: #ffffff; }
        .pgv-badge.organic { background: #107c41; color: #ffffff; }
        .pgv-badge.standard { background: rgba(255, 255, 255, 0.2); color: #ffffff; }

        .pgv-body {
          padding: 18px 20px 14px;
          flex: 1;
        }
        .pgv-name {
          font-size: 1.1rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 6px;
          line-height: 1.25;
        }
        .pgv-cat {
          font-size: 0.8rem;
          color: #f5d078;
          display: block;
          margin-bottom: 14px;
          font-weight: 700;
        }
        .pgv-prices {
          display: flex;
          gap: 20px;
        }
        .pgv-price-item {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .pgv-price-label {
          font-size: 0.7rem;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .pgv-price-value {
          font-size: 1.1rem;
          font-weight: 900;
          color: #ffffff;
        }

        .pgv-footer {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(0, 0, 0, 0.2);
        }
        .pgv-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 10px;
          border: none;
          font-size: 0.82rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .pgv-btn.edit {
          flex: 1;
          background: rgba(200, 155, 60, 0.18);
          border: 1px solid rgba(200, 155, 60, 0.35);
          color: #f5d078;
          justify-content: center;
        }
        .pgv-btn.edit:hover {
          background: #c89b3c;
          color: #ffffff;
        }
        .pgv-btn.delete {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
          padding: 8px 12px;
        }
        .pgv-btn.delete:hover {
          background: #ef4444;
          color: #ffffff;
        }

        .empty-state {
          grid-column: 1 / -1;
          text-align: center;
          padding: 70px 20px;
          color: rgba(255, 255, 255, 0.7);
        }
        .empty-icon { font-size: 3.5rem; display: block; margin-bottom: 14px; }
        .btn-text {
          background: none;
          border: none;
          color: #f5d078;
          cursor: pointer;
          font-weight: 800;
          font-size: 0.95rem;
          text-decoration: underline;
        }

        /* ─── TABLE VIEW ─── */
        .products-table-view {
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        }
        .ptv-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .ptv-table th {
          padding: 16px 20px;
          font-size: 0.78rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: #f5d078;
          background: rgba(6, 17, 12, 0.9);
          border-bottom: 1px solid rgba(200, 155, 60, 0.3);
        }
        .th-img { width: 64px; }
        .th-actions { width: 120px; text-align: center; }
        .ptv-table td {
          padding: 14px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          vertical-align: middle;
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.9);
        }
        .ptv-table tr:hover td {
          background: rgba(200, 155, 60, 0.08);
        }
        .ptv-thumb {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          object-fit: contain;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(200, 155, 60, 0.3);
          padding: 4px;
        }
        .ptv-product-name {
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 3px;
        }
        .ptv-product-meta {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
        }
        .ptv-cat-tag {
          font-size: 0.85rem;
          color: #f5d078;
          font-weight: 700;
        }
        .ptv-badge-pill {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid;
        }
        .ptv-price-input {
          width: 95px;
          padding: 7px 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 8px;
          color: #ffffff;
          font-weight: 800;
          font-size: 0.9rem;
          outline: none;
          transition: all 0.2s;
        }
        .ptv-price-input:focus {
          border-color: #f5d078;
          background: rgba(11, 26, 18, 0.95);
          box-shadow: 0 0 10px rgba(200, 155, 60, 0.3);
        }
        .ptv-actions {
          display: flex;
          gap: 8px;
          justify-content: center;
        }
        .ptv-action-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          border: 1px solid transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .ptv-action-btn.edit {
          background: rgba(200, 155, 60, 0.18);
          border-color: rgba(200, 155, 60, 0.3);
          color: #f5d078;
        }
        .ptv-action-btn.edit:hover {
          background: #c89b3c;
          color: #ffffff;
        }
        .ptv-action-btn.delete {
          background: rgba(239, 68, 68, 0.15);
          border-color: rgba(239, 68, 68, 0.3);
          color: #fca5a5;
        }
        .ptv-action-btn.delete:hover {
          background: #ef4444;
          color: #ffffff;
        }
        .ptv-empty {
          text-align: center;
          padding: 50px;
          color: rgba(255, 255, 255, 0.7);
        }

        .status-pill {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .status-pill.completed { background: rgba(52, 211, 153, 0.18); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.4); }
        .status-pill.shipped { background: rgba(96, 165, 250, 0.18); color: #93c5fd; border: 1px solid rgba(96, 165, 250, 0.4); }
        .status-pill.pending { background: rgba(251, 191, 36, 0.18); color: #fbbf24; border: 1px solid rgba(251, 191, 36, 0.4); }
        .status-pill.cancelled { background: rgba(239, 68, 68, 0.18); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.4); }

        .status-change-btn {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: none;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
        }
        .status-change-btn.success { background: rgba(52, 211, 153, 0.2); color: #34d399; }
        .status-change-btn.success:hover { background: #34d399; color: #000; }
        .status-change-btn.info { background: rgba(96, 165, 250, 0.2); color: #93c5fd; }
        .status-change-btn.info:hover { background: #60a5fa; color: #000; }
        .status-change-btn.danger { background: rgba(239, 68, 68, 0.2); color: #fca5a5; }
        .status-change-btn.danger:hover { background: #ef4444; color: #fff; }

        .ip-code {
          background: rgba(0, 0, 0, 0.4);
          padding: 3px 8px;
          border-radius: 6px;
          font-family: monospace;
          color: #34d399;
          font-size: 0.85rem;
        }

        .settings-panel {
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 20px;
          padding: 32px;
        }

        /* ─── OVERVIEW PAGE ─── */
        .section-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .recent-orders-card {
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 20px;
          overflow: hidden;
        }

        .overview-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }
        .overview-stat-card {
          position: relative;
          padding: 24px 22px;
          border-radius: 20px;
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.25);
          display: flex;
          align-items: center;
          gap: 18px;
          overflow: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .overview-stat-card:hover {
          border-color: #c89b3c;
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(200, 155, 60, 0.2);
        }
        .osc-accent-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #c89b3c, #a67c24);
        }
        .osc-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .osc-icon { font-size: 1.5rem; }
        .osc-value {
          font-size: 1.8rem;
          font-weight: 900;
          color: #ffffff;
          display: block;
          line-height: 1.1;
        }
        .osc-label {
          font-size: 0.78rem;
          color: #f5d078;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          font-weight: 800;
        }

        .overview-section { margin-bottom: 40px; }
        .section-title {
          font-size: 1.25rem;
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 20px;
          letter-spacing: -0.01em;
        }

        .category-breakdown-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
        }
        .cat-breakdown-card {
          padding: 20px;
          border-radius: 18px;
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.22);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .cat-breakdown-card:hover {
          border-color: #c89b3c;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(200, 155, 60, 0.2);
        }
        .cbc-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .cbc-icon { font-size: 1.4rem; }
        .cbc-count {
          font-size: 1.4rem;
          font-weight: 900;
          color: #ffffff;
        }
        .cbc-name {
          font-size: 0.9rem;
          color: #f5d078;
          display: block;
          margin-bottom: 12px;
          font-weight: 700;
        }
        .cbc-bar {
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 100px;
          overflow: hidden;
          margin-bottom: 8px;
        }
        .cbc-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #c89b3c, #a67c24);
          border-radius: 100px;
          transition: width 0.5s ease;
        }
        .cbc-pct {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
        }

        .quick-actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        .quick-action-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          padding: 32px 24px;
          border-radius: 18px;
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.25);
          color: rgba(255, 255, 255, 0.85);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .quick-action-card:hover {
          border-color: #c89b3c;
          color: #ffffff;
          background: rgba(200, 155, 60, 0.15);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(200, 155, 60, 0.25);
        }
        .qa-icon { color: #f5d078; }
        .qa-label { font-size: 0.92rem; font-weight: 800; }

        /* ─── DELETE DIALOG & MODALS ─── */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(4, 12, 8, 0.82);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }
        .delete-dialog {
          width: 100%;
          max-width: 440px;
          background: #0d1f15;
          border: 1px solid rgba(239, 68, 68, 0.35);
          border-radius: 24px;
          padding: 36px;
          text-align: center;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.7);
        }
        .dd-icon { margin-bottom: 18px; }
        .dd-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 10px;
        }
        .dd-desc {
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.7);
          margin: 0 0 28px;
          line-height: 1.6;
        }
        .dd-desc strong { color: #fca5a5; }
        .dd-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
        }
        .dd-btn {
          padding: 12px 24px;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 800;
          cursor: pointer;
          border: none;
          transition: all 0.25s ease;
        }
        .dd-btn.cancel {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .dd-btn.cancel:hover { background: rgba(255, 255, 255, 0.2); }
        .dd-btn.confirm {
          background: #ef4444;
          color: #ffffff;
        }
        .dd-btn.confirm:hover {
          background: #dc2626;
          box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
        }

        /* ─── MODAL PANEL (Add / Edit) ─── */
        .modal-panel {
          width: 100%;
          max-width: 680px;
          background: #0d1f15;
          border: 1px solid rgba(200, 155, 60, 0.35);
          border-radius: 24px;
          max-height: 92vh;
          overflow-y: auto;
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.8);
        }
        .mp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 30px 32px 24px;
          border-bottom: 1px solid rgba(200, 155, 60, 0.2);
        }
        .mp-title {
          font-size: 1.4rem;
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 4px;
        }
        .mp-subtitle {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
        }
        .mp-close {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          padding: 8px;
          border-radius: 10px;
          transition: all 0.2s;
        }
        .mp-close:hover {
          color: #ffffff;
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.4);
        }

        .mp-form { padding: 28px 32px 32px; }
        .mp-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .mp-field { display: flex; flex-direction: column; gap: 8px; }
        .mp-field.full { grid-column: span 2; }
        .mp-label {
          font-size: 0.78rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #f5d078;
        }
        .mp-label .req { color: #ef4444; }
        .mp-input {
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: all 0.25s ease;
          width: 100%;
        }
        .mp-input:focus {
          border-color: #f5d078;
          background: rgba(200, 155, 60, 0.1);
          box-shadow: 0 0 15px rgba(200, 155, 60, 0.25);
        }
        .mp-input::placeholder { color: rgba(255, 255, 255, 0.35); }

        .mp-select-wrap { position: relative; }
        .mp-select {
          width: 100%;
          padding: 12px 16px;
          appearance: none;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          cursor: pointer;
        }
        .mp-select option {
          background: #0d1f15;
          color: #ffffff;
        }
        .mp-select:focus { border-color: #f5d078; }
        .mp-select-arrow {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #c89b3c;
          pointer-events: none;
          display: flex;
        }

        .mp-badge-options { display: flex; gap: 10px; flex-wrap: wrap; }
        .mp-badge-opt {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.04);
          cursor: pointer;
          transition: all 0.25s ease;
          font-size: 0.85rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.7);
        }
        .mp-badge-opt input { display: none; }
        .mp-badge-opt.selected {
          border-color: var(--bc);
          color: var(--bc);
          background: var(--bg);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .mp-image-upload { display: flex; align-items: center; gap: 14px; }
        .mp-upload-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 20px 24px;
          border: 1.5px dashed rgba(200, 155, 60, 0.4);
          border-radius: 14px;
          color: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          transition: all 0.25s ease;
          font-size: 0.85rem;
          text-align: center;
          min-width: 180px;
          background: rgba(255, 255, 255, 0.02);
        }
        .mp-upload-area:hover {
          border-color: #f5d078;
          color: #f5d078;
          background: rgba(200, 155, 60, 0.1);
        }
        .mp-or { font-size: 0.8rem; color: rgba(255, 255, 255, 0.4); font-weight: 700; }
        .mp-img-preview { margin-top: 12px; }
        .mp-img-preview img {
          width: 72px;
          height: 72px;
          border-radius: 14px;
          object-fit: contain;
          border: 1.5px solid #c89b3c;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px;
        }

        .mp-footer {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 28px;
          padding-top: 24px;
          border-top: 1px solid rgba(200, 155, 60, 0.2);
        }
        .mp-btn {
          padding: 12px 26px;
          border-radius: 12px;
          font-size: 0.92rem;
          font-weight: 800;
          cursor: pointer;
          border: none;
          transition: all 0.25s ease;
        }
        .mp-btn.cancel {
          background: rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.8);
        }
        .mp-btn.cancel:hover {
          background: rgba(255, 255, 255, 0.18);
          color: #ffffff;
        }
        .mp-btn.save {
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.35);
        }
        .mp-btn.save:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.55);
        }

        /* ─── MOBILE RESPONSIVE ─── */
        @media (max-width: 900px) {
          .adm-sidebar { position: fixed; left: 0; top: 0; bottom: 0; transform: translateX(-100%); z-index: 60; }
          .adm-sidebar.open { transform: translateX(0); }
          .adm-sidebar.collapsed { transform: translateX(-100%); }
          .topbar-search { width: 180px; }
          .topbar-search:focus { width: 220px; }
          .search-kbd { display: none; }
          .page-header { flex-direction: column; }
          .page-actions { flex-wrap: wrap; }
          .mp-form-grid { grid-template-columns: 1fr; }
          .mp-field.full { grid-column: span 1; }
          .mp-image-upload { flex-direction: column; }
        }
        @media (max-width: 600px) {
          .adm-page { padding: 20px 16px 40px; }
          .topbar-search-wrap { display: none; }
          .products-grid-view { grid-template-columns: 1fr; }
          .overview-stats-grid { grid-template-columns: 1fr 1fr; }
          .category-breakdown-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
}
