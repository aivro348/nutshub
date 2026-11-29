"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function FullScreenHeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const router = useRouter();

  // 10 Distinct Product Types showcasing the entire NutsHub Atelier range
  const TEN_PRODUCT_TYPES_SLIDES = [
    {
      id: "almond-mamra",
      type: "01 • Royal Almonds",
      badge: "Kashmiri GI Reserve",
      title: "Kashmiri Mamra Almonds",
      desc: "Handpicked Royal Mamra Almonds with 50%+ natural oil content. The purest brain food direct from high-altitude Kashmiri orchards.",
      price: "₹1,000",
      mrp: "₹1,250",
      unit: "250g",
      productImg: "/images/hero_bg_mamra.png"
    },
    {
      id: "cashew-180",
      type: "02 • King Cashews",
      badge: "Jumbo W180 Grade",
      title: "King W180 Jumbo Cashews",
      desc: "The undisputed King of Cashews. Giant W180 grade, naturally sweet, buttery, and flawlessly unbroken whole kernels.",
      price: "₹450",
      mrp: "₹550",
      unit: "250g",
      productImg: "/images/hero_bg_cashew.png"
    },
    {
      id: "pista-iran",
      type: "03 • Emerald Pistachios",
      badge: "Authentic Iranian",
      title: "Iranian Emerald Pistachios",
      desc: "Slow-roasted to perfection with natural sea salt. Large open shells bursting with rich aromatic crunch and deep green kernels.",
      price: "₹550",
      mrp: "₹680",
      unit: "250g",
      productImg: "/images/hero_bg_pista.png"
    },
    {
      id: "walnut-giri",
      type: "04 • Mountain Walnuts",
      badge: "High Omega-3",
      title: "Kashmiri Walnut Halves (Giri)",
      desc: "Snow-white tender walnut halves rich in Omega-3 (ALA) and brain-boosting fatty acids. Freshly cracked with zero bitterness.",
      price: "₹620",
      mrp: "₹775",
      unit: "250g",
      productImg: "/images/hero_bg_walnut.png"
    },
    {
      id: "medjool-dates",
      type: "05 • Imperial Dates",
      badge: "King of Dates",
      title: "Royal Medjool Jumbo Dates",
      desc: "Soft, succulent, and rich in natural caramel sweetness. Handpicked Jumbo dates from sun-drenched palm groves.",
      price: "₹480",
      mrp: "₹600",
      unit: "250g",
      productImg: "/images/medjool_dates_custom.png"
    },
    {
      id: "afgan-kishmish",
      type: "06 • Sun-Dried Raisins",
      badge: "Mountain Harvest",
      title: "Afghan Green Kishmish",
      desc: "Long, slender, seedless green raisins dried naturally under mountain sunlight. Rich in bio-available iron and natural vitality.",
      price: "₹280",
      mrp: "₹350",
      unit: "250g",
      productImg: "/images/hero_bg_kishmish.png"
    },
    {
      id: "blueberry",
      type: "07 • Wild Dried Berries",
      badge: "Super Antioxidant",
      title: "Sun-Dried Wild Blueberries",
      desc: "Rich in anthocyanins and vitamins. Plump, tangy-sweet dried blueberries that elevate your morning bowls and natural immunity.",
      price: "₹725",
      mrp: "₹850",
      unit: "250g",
      productImg: "/images/blueberry_custom.png"
    },
    {
      id: "seeds-wellness-mix",
      type: "08 • Superfood Seeds",
      badge: "7-in-1 Daily Vitality",
      title: "Roasted Super Seeds Wellness Mix",
      desc: "Crunchy roasted blend of pumpkin, chia, flax, watermelon, and sunflower seeds seasoned with pure Himalayan pink salt.",
      price: "₹325",
      mrp: "₹400",
      unit: "250g",
      productImg: "/images/seeds_mix_custom.png"
    },
    {
      id: "moringa-powder",
      type: "09 • Ayurvedic Botanicals",
      badge: "100% Sun-Dried Organic",
      title: "Organic Moringa Leaf Powder",
      desc: "Potent Ayurvedic superfood sun-dried at low temperatures. Packed with plant protein, bio-available calcium, and iron.",
      price: "₹500",
      mrp: "₹620",
      unit: "250g",
      productImg: "/images/moringa_powder.png"
    },
    {
      id: "gift-box",
      type: "10 • Bespoke Gift Hampers",
      badge: "Handcrafted Luxury",
      title: "Royal Atelier 4-Jar Gift Box",
      desc: "Curated collection of 4 artisanal jars presented in a handcrafted embossed gold-foiled luxury casket for festive gifting.",
      price: "₹2,450",
      mrp: "₹2,950",
      unit: "Gift Box",
      productImg: "/images/giftbox_luxury_assorted.png"
    }
  ];

  const SLIDES = useMemo(() => {
    return TEN_PRODUCT_TYPES_SLIDES;
  }, []);

  const current = SLIDES[currentSlide] || SLIDES[0] || {};

  const nextSlide = () => {
    if (SLIDES.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    if (SLIDES.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleProductRedirect = () => {
    if (current?.id) {
      if (current.id === "gift-box") {
        router.push("/gift-box");
      } else {
        router.push(`/products/${current.id}`);
      }
    }
  };

  useEffect(() => {
    if (isPaused || SLIDES.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isPaused, SLIDES.length]);

  return (
    <section 
      className="full-bleed-drone-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Product Image Completely Fitting the Screen (Only ONE single image) */}
      <div className="hero-screen-fit-stage" key={`bg-${current.id}`}>
        <img 
          src={current.productImg} 
          alt={current.title} 
          className="hero-full-fit-image"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-cinematic-overlay" />
      </div>

      {/* Navigation Arrows */}
      <button className="drone-arrow prev" onClick={prevSlide} aria-label="Previous product type">‹</button>
      <button className="drone-arrow next" onClick={nextSlide} aria-label="Next product type">›</button>

      {/* Top Header Bar */}
      <div className="drone-top-bar">
        <div className="top-pills-left">
          <span className="pill-type-tag">✦ {current.type}</span>
          <span className="pill-badge-tag">{current.badge}</span>
        </div>
        <span className="pill-slide-counter">
          {currentSlide + 1 < 10 ? `0${currentSlide + 1}` : currentSlide + 1} / {SLIDES.length < 10 ? `0${SLIDES.length}` : SLIDES.length}
        </span>
      </div>

      {/* Hero Content Stage with Left Floating Glass Card */}
      <div className="hero-content-stage">
        <div className="drone-glass-card" key={`card-${current.id}`}>
          <h1 className="drone-hero-title" onClick={handleProductRedirect}>
            {current.title}
          </h1>

          <div className="drone-translucent-desc-box">
            <p className="drone-desc-text">{current.desc}</p>
          </div>

          <div className="drone-actions-row">
            <div className="drone-price-tag">
              <span className="current-price">{current.price}</span>
              <span className="mrp-price">{current.mrp}</span>
              <span className="unit-label">/ {current.unit}</span>
            </div>

            <Link href={current.id === "gift-box" ? "/gift-box" : `/products?category=${current.id}`} className="btn-explore-drone primary-btn">
              ORDER {current.title.toUpperCase()} 🛒
            </Link>
            <Link href="/products" className="btn-explore-drone secondary-btn">
              EXPLORE ALL PRODUCTS ➔
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 10 Minimal Dot Indicators */}
      <div className="drone-pagination-dots">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(idx)}
            className={`drone-dot ${idx === currentSlide ? "active" : ""}`}
            title={slide.title}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
          />
        ))}
      </div>

      <style jsx>{`
        .full-bleed-drone-hero {
          position: relative;
          width: 100vw;
          min-height: 92vh;
          height: 92vh;
          overflow: hidden;
          margin-left: calc(50% - 50vw);
          margin-right: calc(50% - 50vw);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 7.5rem 3.5rem 1.8rem;
          box-sizing: border-box;
          color: #ffffff;
          background: #05140e;
        }

        .hero-screen-fit-stage {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          overflow: hidden;
          pointer-events: none;
        }

        .hero-full-fit-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center right;
          animation: kenBurnsFit 14s ease-in-out infinite alternate;
          transition: opacity 0.8s ease-in-out;
        }

        @keyframes kenBurnsFit {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }

        .hero-cinematic-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: 
            linear-gradient(90deg, rgba(5, 20, 14, 0.94) 0%, rgba(5, 20, 14, 0.78) 42%, rgba(5, 20, 14, 0.22) 80%, rgba(5, 20, 14, 0.35) 100%),
            linear-gradient(180deg, rgba(5, 20, 14, 0.65) 0%, transparent 25%, transparent 75%, rgba(5, 20, 14, 0.88) 100%);
        }

        .hero-content-stage {
          position: relative;
          z-index: 10;
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
          display: flex;
          align-items: center;
          flex: 1;
        }

        .drone-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.12);
          border: 1.5px solid rgba(200, 155, 60, 0.4);
          color: #ffffff;
          font-size: 2.2rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 30;
          backdrop-filter: blur(12px);
          transition: all 0.35s ease;
        }

        .drone-arrow.prev { left: 2rem; }
        .drone-arrow.next { right: 2rem; }

        .drone-arrow:hover {
          background: #c89b3c;
          border-color: #c89b3c;
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 10px 30px rgba(200, 155, 60, 0.45);
        }

        .drone-top-bar {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
        }

        .top-pills-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .pill-type-tag {
          display: inline-flex;
          align-items: center;
          padding: 0.45rem 1.15rem;
          background: rgba(200, 155, 60, 0.16);
          border: 1px solid rgba(200, 155, 60, 0.45);
          border-radius: 100px;
          font-size: 0.78rem;
          color: #f5d078;
          font-weight: 700;
          backdrop-filter: blur(12px);
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        .pill-badge-tag {
          display: inline-flex;
          align-items: center;
          padding: 0.45rem 1rem;
          background: rgba(16, 124, 65, 0.25);
          border: 1px solid rgba(16, 124, 65, 0.5);
          border-radius: 100px;
          font-size: 0.75rem;
          color: #a8f5c8;
          font-weight: 700;
          backdrop-filter: blur(12px);
          letter-spacing: 0.5px;
        }

        .pill-slide-counter {
          font-family: var(--font-display, serif);
          font-size: 0.84rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: #c89b3c;
          background: rgba(11, 43, 29, 0.75);
          padding: 0.45rem 1.15rem;
          border-radius: 100px;
          border: 1px solid rgba(200, 155, 60, 0.35);
          backdrop-filter: blur(12px);
        }

        /* HERO SPLIT STAGE */
        .drone-hero-split-stage {
          position: relative;
          z-index: 10;
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 3.5rem;
          flex: 1;
        }

        /* LEFT GLASS CARD */
        .drone-glass-card {
          max-width: 580px;
          animation: cardSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes cardSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .drone-hero-title {
          font-family: var(--font-display, serif);
          font-size: clamp(2.4rem, 4.5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          color: #ffffff;
          margin: 0 0 1rem 0;
          letter-spacing: -0.5px;
          cursor: pointer;
          transition: color 0.25s ease;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }

        .drone-hero-title:hover {
          color: #f5d078;
        }

        .drone-translucent-desc-box {
          background: rgba(11, 43, 29, 0.60);
          border: 1px solid rgba(200, 155, 60, 0.3);
          backdrop-filter: blur(16px);
          border-radius: 14px;
          padding: 1.1rem 1.4rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }

        .drone-desc-text {
          font-size: 0.95rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.92);
          margin: 0;
        }

        .drone-actions-row {
          display: flex;
          align-items: center;
          gap: 1.8rem;
          flex-wrap: wrap;
        }

        .drone-price-tag {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }

        .drone-price-tag .current-price {
          font-family: var(--font-display, serif);
          font-size: 2.1rem;
          font-weight: 900;
          color: #ffffff;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
        }

        .drone-price-tag .mrp-price {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.5);
          text-decoration: line-through;
        }

        .drone-price-tag .unit-label {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.8);
        }

        .btn-explore-drone {
          display: inline-flex;
          align-items: center;
          padding: 0.85rem 1.8rem;
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          color: #ffffff;
          font-family: var(--font-body, sans-serif);
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.8px;
          border-radius: 100px;
          text-decoration: none;
          transition: all 0.35s ease;
          box-shadow: 0 6px 20px rgba(200, 155, 60, 0.4);
        }

        .btn-explore-drone:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(200, 155, 60, 0.55);
        }

        .btn-explore-drone.secondary-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: none;
        }

        .btn-explore-drone.secondary-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.6);
          box-shadow: 0 10px 30px rgba(255, 255, 255, 0.15);
        }

        /* RIGHT SINGLE PRODUCT STAGE */
        .drone-product-showcase-stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          animation: floatStage 5s ease-in-out infinite;
        }

        @keyframes floatStage {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.02); }
        }

        .product-glow-halo {
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(200, 155, 60, 0.32) 0%, rgba(11, 43, 29, 0) 70%);
          filter: blur(35px);
          z-index: 1;
        }

        .uncropped-product-img {
          position: relative;
          z-index: 2;
          max-width: 480px;
          max-height: 480px;
          width: 100%;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 25px 50px rgba(0, 0, 0, 0.7));
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .drone-product-showcase-stage:hover .uncropped-product-img {
          transform: scale(1.08) rotate(2deg);
        }

        /* Bottom Minimal Dot Indicators */
        .drone-pagination-dots {
          position: relative;
          z-index: 10;
          display: flex;
          gap: 0.65rem;
          justify-content: center;
          padding-top: 1.2rem;
        }

        .drone-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.35);
          cursor: pointer;
          padding: 0;
          transition: all 0.35s ease;
        }

        .drone-dot.active {
          background: #c89b3c;
          box-shadow: 0 0 10px rgba(200, 155, 60, 0.75);
          transform: scale(1.35);
        }

        .drone-dot:hover {
          background: rgba(255, 255, 255, 0.7);
        }

        @media (max-width: 992px) {
          .full-bleed-drone-hero {
            height: auto;
            min-height: 85vh;
            padding: 5.5rem 1.25rem 1.5rem;
          }
          .drone-hero-split-stage {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            align-items: center;
          }
          .drone-product-showcase-stage {
            display: flex;
            height: 220px;
            order: -1;
          }
          .uncropped-product-img {
            max-height: 200px;
          }
          .drone-arrow {
            display: none;
          }
        }

        @media (max-width: 576px) {
          .full-bleed-drone-hero {
            padding: 5rem 1rem 1.25rem;
          }
          .drone-glass-card {
            padding: 1.25rem 1rem;
            border-radius: 16px;
          }
          .drone-hero-title {
            font-size: 1.6rem;
            line-height: 1.2;
          }
          .drone-desc-text {
            font-size: 0.85rem;
            line-height: 1.5;
          }
          .drone-actions-row {
            flex-direction: column;
            align-items: stretch;
            gap: 0.85rem;
          }
          .drone-price-tag {
            justify-content: center;
          }
          .btn-explore-drone {
            text-align: center;
            width: 100%;
            justify-content: center;
          }
          .drone-product-showcase-stage {
            height: 160px;
          }
          .uncropped-product-img {
            max-height: 150px;
          }
        }
      `}</style>
    </section>
  );
}
