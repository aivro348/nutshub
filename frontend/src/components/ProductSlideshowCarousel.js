"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { addToCart } from "@/lib/cartStore";
import { getCatalog, subscribeCatalog } from "@/lib/catalogStore";
import { PRODUCTS as INITIAL_PRODUCTS } from "@/data/products";

export default function ProductSlideshowCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [addedItem, setAddedItem] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [catalog, setCatalog] = useState([]);

  useEffect(() => {
    setCatalog(getCatalog());
    const unsub = subscribeCatalog((updated) => setCatalog(updated));
    return () => unsub();
  }, []);

  const SLIDES = useMemo(() => {
    const list = (catalog && catalog.length > 0) ? catalog : INITIAL_PRODUCTS;
    const byId = new Map(list.map((p) => [p.id, p]));
    
    // Curated flagship items representing ALL distinct product types
    const flagshipIds = [
      "almond-mamra",
      "cashew-180",
      "pista-iran",
      "walnut-giri",
      "medjool-dates",
      "afgan-kishmish",
      "blueberry",
      "mixed-seed",
      "moringa-powder",
      "gift-box"
    ];

    const curatedList = [];
    for (const id of flagshipIds) {
      if (byId.has(id)) curatedList.push(byId.get(id));
    }
    // Fallback fill up to 10 if needed
    for (const p of list) {
      if (curatedList.length >= 10) break;
      if (!curatedList.some((item) => item.id === p.id)) {
        curatedList.push(p);
      }
    }

    return curatedList.map((p) => {
      const priceNum = parseFloat(String(p.price).replace(/[^0-9.]/g, "")) || 0;
      const mrp = Math.round(priceNum * 1.25);
      const bgGradient = p.category === "almonds-nuts"
        ? "linear-gradient(135deg, #0b2b1d 0%, #164e37 60%, #081d13 100%)"
        : p.category === "cashews"
        ? "linear-gradient(135deg, #1c2e24 0%, #2b4537 60%, #0d1a13 100%)"
        : "linear-gradient(135deg, #0b2b1d 0%, #1c4a34 60%, #071911 100%)";

      const formattedImg = p.image
        ? (p.image.startsWith("/") ? p.image : `/${p.image}`)
        : "/images/almonds.png";

      return {
        id: p.id,
        title: p.name,
        category: p.category ? p.category.toUpperCase().replace("-", " ") : "GOURMET RESERVE",
        badge: p.badge ? `👑 ${p.badge.toUpperCase()}` : "✨ PREMIUM",
        desc: p.desc || p.fullDesc || "Authentic harvest packed fresh with nitrogen seal.",
        price: p.price.startsWith("₹") ? p.price : `₹${p.price}`,
        mrp: `₹${mrp}`,
        unit: p.unit || "250g",
        image: formattedImg,
        bgGradient,
        tags: Array.isArray(p.tags) ? p.tags : ["100% Sun-Dried", "Grade-A1", "Pure Oil"],
        catId: p.category || "all"
      };
    });
  }, [catalog]);

  const current = SLIDES[currentSlide] || SLIDES[0] || {};

  const nextSlide = () => {
    if (SLIDES.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    if (SLIDES.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!current?.id) return;
    addToCart({
      id: current.id,
      name: current.title,
      price: current.price,
      unit: current.unit,
      image: current.image
    });
    setAddedItem(true);
    setTimeout(() => setAddedItem(false), 1500);
  };

  const handleBuyNowWhatsApp = (e) => {
    e.preventDefault();
    if (!current?.title) return;
    const message = encodeURIComponent(
      `Hi NutsHub! I want to order ${current.title} (${current.price} / ${current.unit}). Please confirm Bangalore delivery!`
    );
    window.location.href = `https://wa.me/919480517939?text=${message}`;
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, SLIDES.length]);

  return (
    <section 
      className="product-slideshow-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="section-head-bar">
        <div className="badge-pill">
          <span>✦ ALL PRODUCT TYPES SHOWCASE</span>
        </div>
        <h2 className="section-heading">
          Explore Our <span className="serif-title">Curated Reserves</span>
        </h2>
      </div>

      <div className="slideshow-stage" style={{ background: current.bgGradient }}>
        {/* Ambient Gold Overlay */}
        <div className="slide-ambient-glow" />

        {/* Carousel Prev/Next Navigation Controls */}
        <button className="carousel-arrow prev" onClick={prevSlide} title="Previous Product">‹</button>
        <button className="carousel-arrow next" onClick={nextSlide} title="Next Product">›</button>

        {/* Slide Content Grid */}
        <div className="slide-content-grid" key={current.id}>
          {/* Left: Product Media Stage */}
          <div className="slide-media-box">
            <span className="slide-badge-tag">{current.badge}</span>
            <img src={current.image} alt={current.title} className="slide-hero-image" loading="lazy" decoding="async" />
          </div>

          {/* Right: Product Narrative Info Card */}
          <div className="slide-info-card">
            <span className="slide-cat-subtitle">{current.category || current.subtitle}</span>
            <h3 className="slide-title">{current.title}</h3>
            <p className="slide-desc">{current.desc}</p>

            {/* Feature Tags */}
            <div className="slide-tags-row">
              {(current?.tags || []).map((t, idx) => (
                <span key={idx} className="slide-tag">✦ {t}</span>
              ))}
            </div>

            {/* Price & Action Footer */}
            <div className="slide-action-row">
              <div className="price-box">
                <span className="current-price">{current.price}</span>
                <span className="mrp-price">{current.mrp}</span>
                <span className="unit-label">/ {current.unit}</span>
              </div>

              <div className="slide-btn-group">
                <button 
                  onClick={handleAddToCart} 
                  className={`btn-slide-cart ${addedItem ? "added" : ""}`}
                >
                  {addedItem ? "ADDED ✓" : "ADD TO BASKET 🛒"}
                </button>
                <button onClick={handleBuyNowWhatsApp} className="btn-slide-buy">
                  BUY NOW ⚡
                </button>
                <Link href={`/products?category=${current.catId}`} className="btn-slide-explore">
                  EXPLORE ALL ➔
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Carousel Navigation Dots & Indicators */}
        <div className="slideshow-pagination-bar">
          <span className="pagination-count">{currentSlide + 1} / {SLIDES.length}</span>
          <div className="pagination-dots">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                className={`dot ${index === currentSlide ? "active" : ""}`}
                title={slide.title}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .product-slideshow-section {
          padding: 4rem 1.5rem;
          max-width: 1360px;
          margin: 0 auto;
        }

        .section-head-bar {
          text-align: center;
          margin-bottom: 2rem;
        }

        .badge-pill {
          display: inline-block;
          font-family: var(--font-body);
          font-size: 0.75rem;
          letter-spacing: 2px;
          color: #9e7724;
          margin-bottom: 0.5rem;
          font-weight: 800;
        }

        .section-heading {
          font-family: var(--font-display, serif);
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          color: #121a16;
          margin: 0;
        }

        .serif-title {
          font-family: var(--font-display);
          font-style: italic;
          color: #b8860b;
        }

        .slideshow-stage {
          position: relative;
          border-radius: 24px;
          padding: 3.5rem 3rem 2.5rem;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.2);
          overflow: hidden;
          transition: background 0.6s ease;
        }

        .slide-ambient-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 50%, rgba(200, 155, 60, 0.18) 0%, transparent 60%);
          pointer-events: none;
        }

        .carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(200, 155, 60, 0.4);
          color: #ffffff;
          font-size: 1.8rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 15;
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
        }

        .carousel-arrow.prev { left: 1.5rem; }
        .carousel-arrow.next { right: 1.5rem; }

        .carousel-arrow:hover {
          background: #c89b3c;
          border-color: #c89b3c;
          color: #ffffff;
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.4);
        }

        .slide-content-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3.5rem;
          align-items: center;
          position: relative;
          z-index: 5;
          animation: slideInFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes slideInFade {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .slide-media-box {
          position: relative;
          height: 280px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 20px;
          padding: 2rem;
          backdrop-filter: blur(6px);
        }

        .slide-badge-tag {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #c89b3c;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 1.2px;
          padding: 0.3rem 0.75rem;
          border-radius: 6px;
        }

        .slide-hero-image {
          max-height: 230px;
          object-fit: contain;
          filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.35));
          transition: transform 0.4s ease;
        }

        .slide-media-box:hover .slide-hero-image {
          transform: scale(1.08) rotate(1deg);
        }

        .slide-info-card {
          color: #ffffff;
        }

        .slide-cat-subtitle {
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: #d4af37;
          display: block;
          margin-bottom: 0.4rem;
        }

        .slide-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.5vw, 2.6rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 0.8rem 0;
          line-height: 1.15;
        }

        .slide-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.82);
          margin-bottom: 1.5rem;
          max-width: 540px;
        }

        .slide-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 2rem;
        }

        .slide-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: #d4af37;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.35);
          padding: 0.3rem 0.75rem;
          border-radius: 6px;
        }

        .slide-action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .price-box {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
        }

        .current-price {
          font-family: var(--font-display);
          font-size: 1.8rem;
          font-weight: 900;
          color: #ffffff;
        }

        .mrp-price {
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.45);
          text-decoration: line-through;
        }

        .unit-label {
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .slide-btn-group {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .btn-slide-cart {
          padding: 0.8rem 1.2rem;
          background: rgba(255, 255, 255, 0.12);
          border: 1.5px solid #c89b3c;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-slide-cart:hover {
          background: #c89b3c;
          color: #ffffff;
        }

        .btn-slide-cart.added {
          background: #107c41;
          border-color: #107c41;
          color: #ffffff;
        }

        .btn-slide-buy {
          padding: 0.8rem 1.2rem;
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          border: none;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(200, 155, 60, 0.3);
        }

        .btn-slide-buy:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.45);
        }

        .btn-slide-explore {
          padding: 0.8rem 1.2rem;
          background: #ffffff;
          border: 1px solid #ffffff;
          color: #0b2b1d;
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-slide-explore:hover {
          background: #fafaf7;
          transform: translateY(-2px);
        }

        .slideshow-pagination-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 2rem;
          position: relative;
          z-index: 10;
        }

        .pagination-count {
          font-size: 0.78rem;
          font-weight: 800;
          color: #d4af37;
          letter-spacing: 1px;
        }

        .pagination-dots {
          display: flex;
          gap: 0.5rem;
        }

        .dot {
          width: 24px;
          height: 4px;
          background: rgba(255, 255, 255, 0.25);
          border-radius: 2px;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: #c89b3c;
          width: 45px;
        }

        @media (max-width: 992px) {
          .slide-content-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .slideshow-stage {
            padding: 2.5rem 1.5rem 2rem;
          }
          .carousel-arrow {
            display: none;
          }
        }

        @media (max-width: 576px) {
          .slideshow-stage {
            padding: 1.5rem 1rem 1.5rem;
            border-radius: 16px;
          }
          .slide-title {
            font-size: 1.5rem;
          }
          .slide-actions {
            flex-direction: column;
            width: 100%;
          }
          .btn-slide-cart, .btn-slide-buy, .btn-slide-explore {
            width: 100%;
            text-align: center;
          }
          .stage-img {
            max-height: 180px;
          }
        }
      `}</style>
    </section>
  );
}
