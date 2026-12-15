"use client";

import { useState, useEffect, useTransition, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { addToCart } from "@/lib/cartStore";
import ProductVisual from "./ProductVisual";
import { getCatalog, subscribeCatalog } from "@/lib/catalogStore";

const CATEGORIES = [
  { id: "all", label: "All Products", icon: "✨", desc: "Full catalog of raw, roasted, and exotic reserves" },
  { id: "almonds-nuts", label: "Almonds & Exotic Nuts", icon: "🌰", desc: "Mamra, Jambo, USA, Brazilian & Hazelnuts" },
  { id: "cashews", label: "Cashew Nuts", icon: "🥜", desc: "King W180, W240, W320, Roasted & Chilly" },
  { id: "pistachios-walnuts", label: "Pistachios & Walnuts", icon: "🟢", desc: "Iranian, USA Pista & Kashmiri Walnut Giri" },
  { id: "raisins-dates", label: "Raisins & Dates", icon: "🍇", desc: "Kishmish, Munaka, Ajwa, Medjool & Dry Dates" },
  { id: "spices-herbs", label: "Spices & Herbs", icon: "🌿", desc: "Organic Moringa, Kashmiri Saffron, Spices" },
  { id: "seeds-superfoods", label: "Seeds & Superfoods", icon: "🌱", desc: "Chia, Flax, Pumpkin, Sunflower & Quinoa" },
  { id: "sugars-sweets-candies", label: "Sweets & Gift Boxes", icon: "🎁", desc: "Gift Boxes, Candies, Jaggery & Dry Fruit Sweets" },
];

const BADGES = [
  { id: "all", label: "All Grades" },
  { id: "bestseller", label: "Bestsellers 🔥" },
  { id: "premium", label: "Royal Grade 👑" },
  { id: "organic", label: "100% Organic 🌱" },
];

export default function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams ? (searchParams.get("category") || "all") : "all";

  const [products, setProducts] = useState(getCatalog());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBadge, setSelectedBadge] = useState("all");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid"); // "grid", "grouped", "list"
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [addedItems, setAddedItems] = useState({});
  const [visibleCount, setVisibleCount] = useState(20);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setVisibleCount(20);
  }, [searchTerm, selectedCategory, selectedBadge, maxPrice, minRating, sortBy]);

  // Subscribe to live catalog update (cross-tab & admin changes)
  useEffect(() => {
    const unsubscribe = subscribeCatalog((updatedProducts) => {
      setProducts(updatedProducts);
    });
    return () => unsubscribe();
  }, []);

  // Update selectedCategory if searchParams change
  useEffect(() => {
    const cat = searchParams?.get("category");
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Utility to parse price string "₹262.5" -> 262.5
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const num = parseFloat(String(priceStr).replace(/[^0-9.]/g, ""));
    return isNaN(num) ? 0 : num;
  };

  // Mock static MRP and ratings for Amazon/Flipkart aesthetic
  const getProductMeta = (prod) => {
    const priceNum = parsePrice(prod.price);
    const mrp = Math.round(priceNum * 1.25);
    const discountPercent = Math.round(((mrp - priceNum) / mrp) * 100);
    const rating = 4.5 + ((prod.name || "").length % 5) * 0.1;
    const reviewsCount = 45 + ((prod.name || "").length * 7) % 350;
    return {
      priceNum,
      mrp: `₹${mrp}`,
      discountPercent: discountPercent > 0 ? discountPercent : 15,
      rating: rating > 5 ? 4.9 : rating.toFixed(1),
      reviewsCount,
    };
  };

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    products.forEach((p) => {
      const cat = p.category || "other";
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Active applied filters count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== "all") count++;
    if (selectedBadge !== "all") count++;
    if (maxPrice < 2000) count++;
    if (minRating > 0) count++;
    if (searchTerm.trim() !== "") count++;
    return count;
  }, [selectedCategory, selectedBadge, maxPrice, minRating, searchTerm]);

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search term
        if (searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          const nameMatch = (p.name || "").toLowerCase().includes(term);
          const descMatch = (p.desc || "").toLowerCase().includes(term);
          const tagMatch = Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(term));
          if (!nameMatch && !descMatch && !tagMatch) return false;
        }

        // Category filter
        if (selectedCategory !== "all" && p.category !== selectedCategory) {
          return false;
        }

        // Badge filter
        if (selectedBadge !== "all" && p.badge !== selectedBadge) {
          return false;
        }

        // Price filter
        const priceNum = parsePrice(p.price);
        if (priceNum > maxPrice) {
          return false;
        }

        // Rating filter
        const meta = getProductMeta(p);
        if (parseFloat(meta.rating) < minRating) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = parsePrice(a.price);
        const priceB = parsePrice(b.price);
        if (sortBy === "price-low") return priceA - priceB;
        if (sortBy === "price-high") return priceB - priceA;
        if (sortBy === "rating") return getProductMeta(b).rating - getProductMeta(a).rating;
        return 0; // featured default
      });
  }, [products, searchTerm, selectedCategory, selectedBadge, maxPrice, minRating, sortBy]);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const handleBuyNowWhatsApp = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    const message = encodeURIComponent(
      `Hi NutsHub! I want to order ${product.name} (${product.price} / ${product.unit}). Please confirm Bangalore delivery!`
    );
    window.location.href = `https://wa.me/919480517939?text=${message}`;
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedBadge("all");
    setMaxPrice(2000);
    setMinRating(0);
    setSortBy("featured");
  };

  return (
    <div className="amazon-catalog-wrapper">
      {/* 🏷️ CATEGORY NAVIGATION BAR PILLS */}
      <div className="category-pills-bar">
        {CATEGORIES.map((cat) => {
          const count = categoryCounts[cat.id] || 0;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`cat-pill-btn ${selectedCategory === cat.id ? "active" : ""}`}
            >
              <span className="pill-icon">{cat.icon}</span>
              <span className="pill-label">{cat.label}</span>
              <span className="pill-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* 📍 TOP SEARCH BAR & TOOLBAR */}
      <div className="top-toolbar">
        <div className="search-bar-box">
          <span className="search-icon-symbol">🔍</span>
          <input
            type="search"
            placeholder="Search Mamra Almonds, W180 Cashews, Kishmish, Saffron, Chia Seeds..."
            value={searchTerm}
            onChange={(e) => {
              const val = e.target.value;
              startTransition(() => setSearchTerm(val));
            }}
            className="amazon-search-input"
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm("")}>✕</button>
          )}
        </div>

        <div className="toolbar-controls">
          <div className="sort-dropdown-wrap">
            <label htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured Reserves</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>

          <div className="view-mode-buttons">
            <button
              className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grid View"
            >
              ⊞ Grid
            </button>
            <button
              className={`view-btn ${viewMode === "grouped" ? "active" : ""}`}
              onClick={() => setViewMode("grouped")}
              title="Grouped by Product Type"
            >
              📂 By Type
            </button>
            <button
              className={`view-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
              title="List View"
            >
              ☰ List
            </button>
          </div>
        </div>
      </div>

      {/* 📱 MOBILE FILTER TRIGGER BAR */}
      <div className="mobile-filter-bar">
        <button
          className="btn-trigger-mobile-filter"
          onClick={() => setShowMobileFilters(true)}
        >
          <span className="filter-icon">⚙️</span>
          <span>Filter & Refine</span>
          {activeFilterCount > 0 && <span className="active-filter-badge">{activeFilterCount}</span>}
        </button>

        <div className="mobile-results-count">
          Showing <strong>{filteredProducts.length}</strong> Products
        </div>
      </div>

      {/* 🛒 MAIN 2-COLUMN E-COMMERCE LAYOUT */}
      <div className="catalog-body-grid">
        {/* ── LEFT SIDEBAR FILTERS ── */}
        <aside className={`filters-sidebar ${showMobileFilters ? "open-mobile" : ""}`}>
          <div className="sidebar-header">
            <div className="header-title-box">
              <h3>Filters</h3>
              {activeFilterCount > 0 && <span className="sidebar-active-tag">{activeFilterCount} Active</span>}
            </div>
            <div className="header-actions">
              {activeFilterCount > 0 && (
                <button onClick={resetFilters} className="btn-reset-filters">Clear All</button>
              )}
              <button
                className="btn-close-mobile-sidebar"
                onClick={() => setShowMobileFilters(false)}
                title="Close Filters"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <h4 className="group-title">Product Types</h4>
            <div className="filter-options-list">
              {CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.id] || 0;
                return (
                  <label key={cat.id} className="filter-checkbox-row">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat.id}
                      onChange={() => setSelectedCategory(cat.id)}
                    />
                    <span className="radio-label-text">
                      {cat.icon} {cat.label}
                    </span>
                    <span className="cat-badge-count">({count})</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Badge Filter */}
          <div className="filter-group">
            <h4 className="group-title">Special Grade</h4>
            <div className="filter-options-list">
              {BADGES.map((b) => (
                <label key={b.id} className="filter-checkbox-row">
                  <input
                    type="radio"
                    name="badge"
                    checked={selectedBadge === b.id}
                    onChange={() => setSelectedBadge(b.id)}
                  />
                  <span className="radio-label-text">{b.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="filter-group">
            <h4 className="group-title">Price Range</h4>
            <div className="price-slider-box">
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-range-input"
              />
              <div className="price-values-row">
                <span>Under ₹{maxPrice}</span>
                <span className="max-tag">Max ₹2,000</span>
              </div>
            </div>
          </div>

          {/* Express Banner Card */}
          <div className="express-banner-card">
            <span className="lightning-icon">⚡</span>
            <div>
              <strong>Instant Bangalore Delivery</strong>
              <p>Freshly packed & delivered in 30–45 minutes.</p>
            </div>
          </div>
        </aside>

        {/* ── RIGHT MAIN CATALOG DISPLAY ── */}
        <main className="catalog-main-content">
          <div className="results-status-bar">
            Showing <strong>{filteredProducts.length}</strong> of {products.length} fresh products
            {selectedCategory !== "all" && (
              <span className="active-cat-tag"> in &quot;{CATEGORIES.find((c) => c.id === selectedCategory)?.label}&quot;</span>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-catalog-state">
              <span className="empty-icon">🔍</span>
              <h3>No matching products found</h3>
              <p>Try adjusting your search criteria or price filter.</p>
              <button onClick={resetFilters} className="btn-reset-empty">Clear All Filters</button>
            </div>
          ) : viewMode === "grouped" ? (
            <div className="grouped-category-sections">
              {CATEGORIES.filter((c) => c.id !== "all").map((catGroup) => {
                const groupProducts = filteredProducts.filter((p) => p.category === catGroup.id);
                if (groupProducts.length === 0) return null;

                return (
                  <section key={catGroup.id} className="category-section-block">
                    <div className="category-section-header">
                      <div className="header-left">
                        <span className="cat-section-icon">{catGroup.icon}</span>
                        <div>
                          <h2 className="cat-section-title">{catGroup.label}</h2>
                          <p className="cat-section-desc">{catGroup.desc}</p>
                        </div>
                      </div>
                      <span className="cat-section-count">{groupProducts.length} ITEMS</span>
                    </div>

                    <div className="catalog-grid-grid">
                      {groupProducts.map((product) => {
                        const meta = getProductMeta(product);
                        const isAdded = addedItems[product.id];

                        return (
                          <div key={product.id} className="ecom-product-card">
                            <Link href={`/products/${product.id}`} className="card-media-link">
                              <div className="media-stage">
                                <ProductVisual product={product} />
                                <span className="discount-badge">{meta.discountPercent}% OFF</span>
                                {product.badge === "bestseller" && (
                                  <span className="badge-tag bestseller">BESTSELLER</span>
                                )}
                                {product.badge === "premium" && (
                                  <span className="badge-tag premium">ROYAL GRADE</span>
                                )}
                              </div>
                            </Link>

                            <div className="card-info-content">
                              <div className="category-origin-tag">
                                <span>{catGroup.label}</span>
                              </div>

                              <Link href={`/products/${product.id}`} className="title-link">
                                <h3 className="ecom-product-name">{product.name}</h3>
                              </Link>

                              <p className="ecom-product-desc">{product.desc}</p>

                              <div className="rating-row">
                                <span className="star-rating">{meta.rating} ★</span>
                                <span className="reviews-count">({meta.reviewsCount} reviews)</span>
                              </div>

                              <div className="pricing-row">
                                <span className="main-price">{product.price}</span>
                                <span className="mrp-price">{meta.mrp}</span>
                                <span className="unit-tag">/ {product.unit}</span>
                              </div>

                              <div className="delivery-tag-row">
                                <span className="express-tag">⚡ 30-Min Delivery</span>
                                <span className="stock-tag">✓ In Stock</span>
                              </div>

                              <div className="card-actions-grid">
                                <button
                                  onClick={(e) => handleAddToCart(e, product)}
                                  className={`btn-add-cart ${isAdded ? "added" : ""}`}
                                >
                                  {isAdded ? "ADDED ✓" : "ADD TO BASKET 🛒"}
                                </button>
                                <button
                                  onClick={(e) => handleBuyNowWhatsApp(e, product)}
                                  className="btn-buy-now"
                                >
                                  BUY NOW ⚡
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            /* STANDARD GRID OR LIST VIEW */
            <>
              <div className={`catalog-${viewMode}-grid`}>
                {filteredProducts.slice(0, visibleCount).map((product, idx) => {
                  const meta = getProductMeta(product);
                  const isAdded = addedItems[product.id];

                  return (
                    <div key={product.id} className="ecom-product-card">
                      <Link href={`/products/${product.id}`} className="card-media-link">
                        <div className="media-stage">
                          <ProductVisual product={product} priority={idx < 8} />
                        <span className="discount-badge">{meta.discountPercent}% OFF</span>
                        {product.badge === "bestseller" && (
                          <span className="badge-tag bestseller">BESTSELLER</span>
                        )}
                        {product.badge === "premium" && (
                          <span className="badge-tag premium">ROYAL GRADE</span>
                        )}
                      </div>
                    </Link>

                    <div className="card-info-content">
                      <div className="category-origin-tag">
                        <span>{product.category?.replace("-", " ") || "Dry Fruits"}</span>
                      </div>

                      <Link href={`/products/${product.id}`} className="title-link">
                        <h3 className="ecom-product-name">{product.name}</h3>
                      </Link>

                      <p className="ecom-product-desc">{product.desc}</p>

                      <div className="rating-row">
                        <span className="star-rating">{meta.rating} ★</span>
                        <span className="reviews-count">({meta.reviewsCount} reviews)</span>
                      </div>

                      <div className="pricing-row">
                        <span className="main-price">{product.price}</span>
                        <span className="mrp-price">{meta.mrp}</span>
                        <span className="unit-tag">/ {product.unit}</span>
                      </div>

                      <div className="delivery-tag-row">
                        <span className="express-tag">⚡ 30-Min Delivery</span>
                        <span className="stock-tag">✓ In Stock</span>
                      </div>

                      <div className="card-actions-grid">
                        <button
                          onClick={(e) => handleAddToCart(e, product)}
                          className={`btn-add-cart ${isAdded ? "added" : ""}`}
                        >
                          {isAdded ? "ADDED ✓" : "ADD TO BASKET 🛒"}
                        </button>
                        <button
                          onClick={(e) => handleBuyNowWhatsApp(e, product)}
                          className="btn-buy-now"
                        >
                          BUY NOW ⚡
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
              {visibleCount < filteredProducts.length && (
                <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 20)}
                    style={{
                      padding: "0.85rem 2rem",
                      borderRadius: "999px",
                      border: "1px solid #c89b3c",
                      background: "#121a16",
                      color: "#dfb76c",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      cursor: "pointer",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                    }}
                  >
                    Load More Products ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <style jsx>{`
        .amazon-catalog-wrapper {
          max-width: 1360px;
          margin: 0 auto;
          padding: 0.25rem 1.5rem 3rem;
          color: #121a16;
        }

        /* Category Navigation Pills Bar */
        .category-pills-bar {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          overflow-x: auto;
          padding-bottom: 0.4rem;
          margin-bottom: 0.85rem;
          scrollbar-width: thin;
        }

        .category-pills-bar::-webkit-scrollbar {
          height: 4px;
        }

        .category-pills-bar::-webkit-scrollbar-thumb {
          background: rgba(200, 155, 60, 0.3);
          border-radius: 4px;
        }

        .cat-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.25rem;
          background: #ffffff;
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 100px;
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 700;
          color: #121a16;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.02);
        }

        .cat-pill-btn:hover {
          border-color: #c89b3c;
          color: #8b6508;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.15);
        }

        .cat-pill-btn.active {
          background: linear-gradient(135deg, #0b2b1d 0%, #164e37 100%);
          border-color: #c89b3c;
          color: #ffffff;
          box-shadow: 0 6px 20px rgba(11, 43, 29, 0.25);
        }

        .cat-pill-btn.active .pill-count {
          background: #c89b3c;
          color: #ffffff;
        }

        .pill-icon {
          font-size: 1rem;
        }

        .pill-label {
          font-weight: 700;
        }

        .pill-count {
          font-size: 0.72rem;
          font-weight: 800;
          background: rgba(200, 155, 60, 0.15);
          color: #8b6508;
          padding: 0.15rem 0.5rem;
          border-radius: 50px;
        }

        /* Sidebar Category Count */
        .cat-badge-count {
          font-size: 0.78rem;
          color: #8b6508;
          font-weight: 700;
          margin-left: auto;
        }

        /* Grouped Category Sections */
        .grouped-category-sections {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
        }

        .category-section-block {
          background: #ffffff;
          border: 1px solid rgba(200, 155, 60, 0.2);
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.03);
        }

        .category-section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1.25rem;
          border-bottom: 2px solid rgba(200, 155, 60, 0.2);
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .cat-section-icon {
          font-size: 2rem;
          background: rgba(200, 155, 60, 0.1);
          width: 54px;
          height: 54px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(200, 155, 60, 0.3);
        }

        .cat-section-title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          color: #0b2b1d;
          margin: 0 0 0.2rem 0;
        }

        .cat-section-desc {
          font-size: 0.85rem;
          color: #526059;
          margin: 0;
        }

        .cat-section-count {
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: #ffffff;
          background: #0b2b1d;
          padding: 0.4rem 0.9rem;
          border-radius: 100px;
          border: 1px solid #c89b3c;
        }

        /* Toolbar */
        .top-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          background: #ffffff;
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 12px;
          padding: 0.75rem 1.25rem;
          margin-bottom: 1.25rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
          flex-wrap: wrap;
        }

        .search-bar-box {
          position: relative;
          flex: 1;
          min-width: 280px;
        }

        .search-icon-symbol {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          opacity: 0.6;
        }

        .amazon-search-input {
          width: 100%;
          padding: 0.85rem 2.5rem 0.85rem 2.8rem;
          background: #fafaf7;
          border: 1.5px solid rgba(200, 155, 60, 0.3);
          border-radius: 100px;
          font-size: 0.92rem;
          color: #121a16;
          outline: none;
          transition: all 0.3s ease;
        }

        .amazon-search-input:focus {
          border-color: #c89b3c;
          box-shadow: 0 0 18px rgba(200, 155, 60, 0.2);
          background: #ffffff;
        }

        .clear-search-btn {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
          font-size: 0.85rem;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .toolbar-controls {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .sort-dropdown-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: #526059;
          font-weight: 600;
        }

        .sort-select {
          padding: 0.6rem 1rem;
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 8px;
          background: #ffffff;
          color: #121a16;
          font-size: 0.85rem;
          outline: none;
          cursor: pointer;
        }

        .view-mode-buttons {
          display: flex;
          gap: 0.25rem;
          background: #fafaf7;
          padding: 0.2rem;
          border-radius: 8px;
          border: 1px solid rgba(200, 155, 60, 0.2);
        }

        .view-btn {
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #61736a;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }

        .view-btn.active {
          background: #c89b3c;
          color: #ffffff;
        }

        /* Mobile Filter Bar */
        .mobile-filter-bar {
          display: none;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .btn-trigger-mobile-filter {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.2rem;
          background: #0b2b1d;
          color: #ffffff;
          border: 1px solid #c89b3c;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
        }

        .active-filter-badge {
          background: #c89b3c;
          color: #ffffff;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.72rem;
        }

        .mobile-results-count {
          font-size: 0.85rem;
          color: #526059;
        }

        /* Catalog Body Layout */
        .catalog-body-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2rem;
          align-items: start;
        }

        /* Sidebar */
        .filters-sidebar {
          background: #ffffff;
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.03);
          height: fit-content;
          position: sticky;
          top: 96px;
          max-height: calc(100vh - 112px);
          overflow-y: auto;
          scrollbar-width: thin;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1.5px solid rgba(200, 155, 60, 0.2);
          margin-bottom: 1.5rem;
        }

        .header-title-box {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .sidebar-header h3 {
          font-size: 1.1rem;
          font-weight: 800;
          color: #121a16;
          margin: 0;
        }

        .sidebar-active-tag {
          font-size: 0.7rem;
          font-weight: 800;
          background: rgba(200, 155, 60, 0.15);
          color: #8b6508;
          padding: 0.15rem 0.5rem;
          border-radius: 50px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-reset-filters {
          font-size: 0.75rem;
          color: #c89b3c;
          font-weight: 700;
          text-decoration: underline;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .btn-close-mobile-sidebar {
          display: none;
          background: transparent;
          border: none;
          font-size: 1.2rem;
          color: #666;
          cursor: pointer;
        }

        .filter-group {
          margin-bottom: 1.8rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px dashed rgba(200, 155, 60, 0.2);
        }

        .filter-group:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        .group-title {
          font-size: 0.88rem;
          font-weight: 800;
          color: #121a16;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .filter-options-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .filter-checkbox-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.85rem;
          color: #4a5852;
          cursor: pointer;
          transition: color 0.2s;
        }

        .filter-checkbox-row:hover {
          color: #c89b3c;
        }

        .radio-label-text {
          font-weight: 600;
        }

        .price-slider-box {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .price-range-input {
          accent-color: #c89b3c;
          cursor: pointer;
        }

        .price-values-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          font-weight: 700;
          color: #9e7724;
        }

        .express-banner-card {
          background: linear-gradient(135deg, rgba(200, 155, 60, 0.12) 0%, rgba(16, 124, 65, 0.08) 100%);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 12px;
          padding: 1rem;
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .lightning-icon {
          font-size: 1.6rem;
        }

        .express-banner-card strong {
          font-size: 0.82rem;
          color: #121a16;
          display: block;
        }

        .express-banner-card p {
          font-size: 0.72rem;
          color: #526059;
          margin: 0;
        }

        /* Products Display Area */
        .results-status-bar {
          margin-bottom: 1.25rem;
          font-size: 0.88rem;
          color: #526059;
        }

        .active-cat-tag {
          color: #c89b3c;
          font-weight: 700;
        }

        .empty-catalog-state {
          text-align: center;
          padding: 4rem 2rem;
          background: #ffffff;
          border: 1px dashed rgba(200, 155, 60, 0.4);
          border-radius: 16px;
        }

        .empty-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: 1rem;
        }

        .empty-catalog-state h3 {
          font-size: 1.3rem;
          color: #121a16;
          margin-bottom: 0.5rem;
        }

        .empty-catalog-state p {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 1.5rem;
        }

        .btn-reset-empty {
          padding: 0.75rem 1.5rem;
          background: #0b2b1d;
          color: #ffffff;
          border: 1px solid #c89b3c;
          border-radius: 100px;
          font-weight: 700;
          cursor: pointer;
        }

        /* Grid Layout */
        .catalog-grid-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 1.5rem;
        }

        /* List Layout */
        .catalog-list-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .catalog-list-grid .ecom-product-card {
          display: grid;
          grid-template-columns: 220px 1fr;
        }

        /* E-commerce Card Styling */
        .ecom-product-card {
          background: #ffffff;
          border: 1px solid rgba(200, 155, 60, 0.2);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .ecom-product-card:hover {
          transform: translateY(-4px);
          border-color: #c89b3c;
          box-shadow: 0 12px 35px rgba(200, 155, 60, 0.15);
        }

        .card-media-link {
          text-decoration: none;
          display: block;
        }

        .media-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 5 / 4;
          background: #fafaf7;
          overflow: hidden;
        }

        .discount-badge {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          background: #e63946;
          color: #ffffff;
          font-size: 0.7rem;
          font-weight: 800;
          padding: 0.25rem 0.6rem;
          border-radius: 100px;
          box-shadow: 0 4px 10px rgba(230, 57, 70, 0.3);
          z-index: 2;
        }

        .badge-tag {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          font-size: 0.65rem;
          font-weight: 800;
          padding: 0.25rem 0.6rem;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          z-index: 2;
        }

        .badge-tag.bestseller {
          background: #ff9900;
          color: #ffffff;
        }

        .badge-tag.premium {
          background: #0b2b1d;
          color: #e5c158;
          border: 1px solid #c89b3c;
        }

        .card-info-content {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .category-origin-tag {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #8b6508;
          letter-spacing: 0.5px;
          margin-bottom: 0.35rem;
        }

        .title-link {
          text-decoration: none;
        }

        .ecom-product-name {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 800;
          color: #121a16;
          margin: 0 0 0.4rem 0;
          line-height: 1.3;
          transition: color 0.2s;
        }

        .title-link:hover .ecom-product-name {
          color: #c89b3c;
        }

        .ecom-product-desc {
          font-size: 0.82rem;
          color: #526059;
          margin: 0 0 0.85rem 0;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .rating-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
        }

        .star-rating {
          background: #388e3c;
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
        }

        .reviews-count {
          font-size: 0.75rem;
          color: #777;
        }

        .pricing-row {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          margin-bottom: 0.85rem;
        }

        .main-price {
          font-size: 1.35rem;
          font-weight: 900;
          color: #0b2b1d;
        }

        .mrp-price {
          font-size: 0.85rem;
          color: #999;
          text-decoration: line-through;
        }

        .unit-tag {
          font-size: 0.78rem;
          color: #526059;
          font-weight: 600;
        }

        .delivery-tag-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.4rem 0;
          border-top: 1px dashed rgba(200, 155, 60, 0.2);
          border-bottom: 1px dashed rgba(200, 155, 60, 0.2);
          margin-bottom: 1rem;
        }

        .express-tag {
          color: #d97706;
        }

        .stock-tag {
          color: #16a34a;
        }

        .card-actions-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          margin-top: auto;
        }

        .btn-add-cart {
          padding: 0.65rem 0.5rem;
          background: #ffffff;
          border: 1.5px solid #0b2b1d;
          color: #0b2b1d;
          border-radius: 8px;
          font-size: 0.72rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-add-cart:hover {
          background: #0b2b1d;
          color: #ffffff;
        }

        .btn-add-cart.added {
          background: #16a34a;
          border-color: #16a34a;
          color: #ffffff;
        }

        .btn-buy-now {
          padding: 0.65rem 0.5rem;
          background: linear-gradient(135deg, #c89b3c 0%, #9e7724 100%);
          border: none;
          color: #ffffff;
          border-radius: 8px;
          font-size: 0.72rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(200, 155, 60, 0.25);
          transition: all 0.2s;
        }

        .btn-buy-now:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(200, 155, 60, 0.35);
        }

        /* Responsive Breakpoints */
        @media (max-width: 992px) {
          .catalog-body-grid {
            grid-template-columns: 1fr;
          }

          .filters-sidebar {
            display: none;
          }

          .filters-sidebar.open-mobile {
            display: block;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 1000;
            border-radius: 0;
            overflow-y: auto;
          }

          .btn-close-mobile-sidebar {
            display: block;
          }

          .mobile-filter-bar {
            display: flex;
          }
        }
      `}</style>
    </div>
  );
}
