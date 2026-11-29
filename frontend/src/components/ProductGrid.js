"use client";

import { useState, useEffect, useTransition, useMemo } from "react";
import ProductCard from "./ProductCard";
import { getCatalog, subscribeCatalog } from "@/lib/catalogStore";

const CATEGORY_TABS = [
  { id: "all", label: "✨ All", fullName: "All Reserves" },
  { id: "almonds-nuts", label: "👑 Almonds", fullName: "Almonds & Kernels" },
  { id: "cashews", label: "🧈 Cashews", fullName: "Golden Cashews" },
  { id: "pistachios-walnuts", label: "🥜 Pistachios", fullName: "Pistachios & Walnuts" },
  { id: "raisins-dates", label: "🍇 Raisins", fullName: "Raisins & Dates" },
  { id: "dried-fruits-berries", label: "🫐 Fruits", fullName: "Exotic Fruits & Berries" },
  { id: "seeds-mixes", label: "🌱 Seeds", fullName: "Seeds & Energy Mixes" },
  { id: "spices-herbs", label: "🌿 Spices", fullName: "Spices & Saffron" },
  { id: "sugars-sweets-candies", label: "🍫 Sweets", fullName: "Sweets & Paan" },
];

export default function ProductGrid({
  products: initialProducts,
  selectedCategory: propCategory,
  setSelectedCategory: propSetCategory,
}) {
  const [liveProducts, setLiveProducts] = useState(initialProducts || []);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeBadge, setActiveBadge] = useState("all");
  const [localCategory, setLocalCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [isPending, startTransition] = useTransition();

  const selectedCategory = propCategory !== undefined ? propCategory : localCategory;
  const setSelectedCategory = propSetCategory || setLocalCategory;

  useEffect(() => {
    setLiveProducts(getCatalog());
    const unsubscribe = subscribeCatalog((updated) => {
      setLiveProducts(updated);
    });
    return () => unsubscribe();
  }, []);

  const BADGE_FILTERS = [
    { id: "all", label: "ALL ITEMS" },
    { id: "premium", label: "ROYAL PREMIUM" },
    { id: "bestseller", label: "BESTSELLERS" },
    { id: "organic", label: "ORGANIC SUN-DRIED" },
  ];

  const filteredProducts = useMemo(() => {
    return (liveProducts || []).filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.desc && p.desc.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));

      const matchesBadge = activeBadge === "all" || p.badge === activeBadge;

      const matchesCat =
        selectedCategory === "all" || p.category === selectedCategory;

      return matchesSearch && matchesBadge && matchesCat;
    });
  }, [liveProducts, searchTerm, activeBadge, selectedCategory]);

  const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 12);

  const activeCategoryObj = CATEGORY_TABS.find((c) => c.id === selectedCategory);

  return (
    <section id="products-section" className="grid-white-section">
      <div className="grid-container">
        {/* Section Header */}
        <div className="section-head">
          <div className="head-badge">
            <span>✦ THE MASTER PANTRY</span>
          </div>
          <h2 className="section-title">
            Explore The <span className="serif-title">Royal Reserve</span>
          </h2>
          <p className="section-subtitle">
            Sourced direct, small-batch nitrogen packed, delivered live across Bangalore.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="controls-row">
          <div className="search-box">
            <input
              type="search"
              placeholder="Search Mamra, W180 Cashews, Kishmish, Saffron..."
              value={searchTerm}
              onChange={(e) => {
                const val = e.target.value;
                startTransition(() => setSearchTerm(val));
              }}
              className="atelier-search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          {/* Category Filter Chips Bar */}
          <div className="category-chips-bar">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat.id}
                onClick={() => startTransition(() => setSelectedCategory(cat.id))}
                className={`cat-chip-btn ${selectedCategory === cat.id ? "active" : ""}`}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Badge Filter Sub-Tabs */}
          <div className="badge-tabs">
            {BADGE_FILTERS.map((b) => (
              <button
                key={b.id}
                onClick={() => startTransition(() => setActiveBadge(b.id))}
                className={`tab-btn ${activeBadge === b.id ? "active" : ""}`}
              >
                <span>{b.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Count Bar */}
        <div className="count-bar">
          <span className="count-text">
            Showing <strong className="gold">{displayedProducts.length}</strong> of <strong>{filteredProducts.length}</strong> Products
            {selectedCategory !== "all" && activeCategoryObj && (
              <span className="cat-filter-indicator">
                {" "}in <strong>{activeCategoryObj.fullName}</strong>
                <button
                  className="clear-cat-btn"
                  onClick={() => setSelectedCategory("all")}
                  title="Show All Categories"
                >
                  ✕ Clear
                </button>
              </span>
            )}
          </span>
          {searchTerm && (
            <span className="search-query-tag">Search query: "{searchTerm}"</span>
          )}
        </div>

        {/* Product Cards Grid */}
        <div className="products-grid">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Show More / Show Less CTA */}
        {filteredProducts.length > 12 && (
          <div className="load-more-row">
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn-toggle-products"
            >
              <span>{showAll ? "SHOW FEWER PRODUCTS ↑" : `LOAD ALL ${filteredProducts.length} PRODUCTS ↓`}</span>
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .grid-white-section {
          padding: 6rem 2rem;
          background: #fafaf7;
          color: #121a16;
          position: relative;
        }

        .grid-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .section-head {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 3rem auto;
        }

        .head-badge {
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.75rem;
          letter-spacing: 2px;
          color: #9e7724;
          margin-bottom: 0.75rem;
          font-weight: 800;
        }

        .section-title {
          font-family: var(--font-display, serif);
          font-size: clamp(2.2rem, 4vw, 3.4rem);
          font-weight: 400;
          line-height: 1.15;
          margin-bottom: 1rem;
          color: #121a16;
        }

        .serif-title {
          font-family: var(--font-display);
          font-style: italic;
          color: #b8860b;
        }

        .section-subtitle {
          font-family: var(--font-body, sans-serif);
          font-size: 1.05rem;
          color: #526059;
          line-height: 1.6;
        }

        .controls-row {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          align-items: center;
          margin-bottom: 2.5rem;
        }

        .search-box {
          position: relative;
          width: 100%;
          max-width: 600px;
        }

        .atelier-search-input {
          width: 100%;
          padding: 1.15rem 1.5rem 1.15rem 3.4rem;
          background: #ffffff;
          border: 1.5px solid rgba(200, 155, 60, 0.35);
          border-radius: 100px;
          color: #121a16;
          font-family: var(--font-body, sans-serif);
          font-size: 0.98rem;
          outline: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .atelier-search-input:focus {
          border-color: #c89b3c;
          box-shadow: 0 0 25px rgba(200, 155, 60, 0.3);
          transform: translateY(-1px);
        }

        .search-icon {
          position: absolute;
          left: 1.35rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.1rem;
          opacity: 0.55;
        }

        .badge-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
        }

        .tab-btn {
          padding: 0.7rem 1.5rem;
          background: #ffffff;
          border: 1.5px solid rgba(200, 155, 60, 0.25);
          border-radius: 8px;
          color: #526059;
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.75rem;
          letter-spacing: 1.2px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
        }

        .tab-btn:hover {
          border-color: #c89b3c;
          color: #8b6508;
          transform: translateY(-1px);
        }

        .tab-btn.active {
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          border-color: #a67c24;
          color: #ffffff;
          font-weight: 800;
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.3);
        }

        .category-chips-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          justify-content: center;
          margin: 0.5rem 0;
          max-width: 900px;
        }

        .cat-chip-btn {
          padding: 0.6rem 1.15rem;
          background: #ffffff;
          border: 1.5px solid rgba(200, 155, 60, 0.3);
          border-radius: 100px;
          color: #121a16;
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
          white-space: nowrap;
        }

        .cat-chip-btn:hover {
          border-color: #c89b3c;
          color: #8b6508;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.15);
        }

        .cat-chip-btn.active {
          background: linear-gradient(135deg, #0b2b1d 0%, #164e37 100%);
          border-color: #c89b3c;
          color: #ffffff;
          font-weight: 800;
          box-shadow: 0 4px 16px rgba(11, 43, 29, 0.25);
        }

        .cat-filter-indicator {
          margin-left: 0.5rem;
          color: #0b2b1d;
        }

        .clear-cat-btn {
          margin-left: 0.6rem;
          padding: 0.2rem 0.6rem;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid #c89b3c;
          border-radius: 50px;
          color: #8b6508;
          font-size: 0.72rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s;
        }

        .clear-cat-btn:hover {
          background: #c89b3c;
          color: #ffffff;
        }

        .count-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid rgba(200, 155, 60, 0.2);
          font-size: 0.88rem;
          color: #5a6b63;
        }

        .gold {
          color: #8b6508;
          font-weight: 800;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }

        .load-more-row {
          text-align: center;
          margin-top: 3.5rem;
        }

        .btn-toggle-products {
          padding: 1.15rem 2.6rem;
          background: #ffffff;
          border: 1.5px solid #c89b3c;
          color: #8b6508;
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 1.5px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 18px rgba(200, 155, 60, 0.15);
        }

        .btn-toggle-products:hover {
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          border-color: #a67c24;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.35);
        }

        @media (max-width: 768px) {
          .category-chips-bar {
            flex-wrap: nowrap;
            justify-content: flex-start;
            overflow-x: auto;
            padding-bottom: 0.5rem;
            width: 100%;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }
          .category-chips-bar::-webkit-scrollbar { display: none; }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.85rem;
          }
          .grid-white-section {
            padding: 3.5rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
}
