"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

export default function GiftBoxBanner() {
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const GIFT_BOXES = [
    {
      id: "luxury-assorted",
      title: "Royal Velvet Assorted Reserve",
      badge: "HAND-BOUND GOLD THREAD",
      tagline: "4-Slot | Velvet & Gold Foil",
      desc: "Kashmiri Mamra, W180 King Cashews, Medjool Dates & Iranian Pista.",
      price: "₹950",
      mrp: "₹1,188",
      image: "/images/giftbox_luxury_assorted.png"
    },
    {
      id: "corporate-crest",
      title: "Executive Corporate Crest Box",
      badge: "CUSTOM LOGO MONOGRAM",
      tagline: "6-Slot | Embossed Ribbon",
      desc: "Corporate branding with personalized greeting card & premium dry fruit mix.",
      price: "₹1,450",
      mrp: "₹1,800",
      image: "/images/giftbox_corporate.png"
    },
    {
      id: "festive-grand",
      title: "Festive Grand Celebration Box",
      badge: "3×3 COMPARTMENT VAULT",
      tagline: "9-Slot | Gold Leaf Wooden Chest",
      desc: "Full 9-compartment artisan vault with premium global harvests & Paan candies.",
      price: "₹2,250",
      mrp: "₹2,800",
      image: "/images/giftbox_festival.png"
    },
    {
      id: "dates-nuts-combo",
      title: "Omani Dates & Mamra Vault",
      badge: "PURE ORGANIC HERITAGE",
      tagline: "2×2 Slot | Double Gold Foil",
      desc: "Soft Ajwa & Medjool dates paired with handpicked Kashmiri Mamra almonds.",
      price: "₹1,200",
      mrp: "₹1,500",
      image: "/images/giftbox_dates_nuts.png"
    },
    {
      id: "premium-reserve",
      title: "Premium Reserve Selection",
      badge: "BESTSELLER COLLECTION",
      tagline: "5-Slot | Satin Lined Box",
      desc: "Curated top 5 bestsellers: Mamra, W180, Pista, Walnuts & Saffron.",
      price: "₹1,800",
      mrp: "₹2,200",
      image: "/images/giftbox_premium.png"
    },
    {
      id: "mini-luxe",
      title: "Mini Luxe Sampler Gift",
      badge: "PERFECT STARTER BOX",
      tagline: "3-Slot | Compact Foil Box",
      desc: "Entry luxury with Mamra, King Cashews & Black Kishmish for quick gifting.",
      price: "₹550",
      mrp: "₹700",
      image: "/images/giftbox_mini.png"
    },
    {
      id: "nut-lovers",
      title: "The Nut Lovers Treasure",
      badge: "PURE NUT COLLECTION",
      tagline: "4-Slot | Matte Black & Gold",
      desc: "All-nut exclusive: Mamra, W180, Iran Pista Shell & Walnut Light Halves.",
      price: "₹1,350",
      mrp: "₹1,680",
      image: "/images/giftbox_nut_lovers.png"
    },
    {
      id: "combo-delight",
      title: "Combo Delight Hamper",
      badge: "FAMILY FAVOURITE",
      tagline: "6-Slot | Mixed Joy Pack",
      desc: "Family-sized hamper with nuts, dried fruits, seeds & chocolate treats.",
      price: "₹1,100",
      mrp: "₹1,400",
      image: "/images/giftbox_combo.png"
    }
  ];

  // Scroll to index helper
  const scrollToIndex = (index) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const card = track.children[index];
    if (card) {
      const scrollPos = card.offsetLeft - (track.clientWidth / 2 - card.clientWidth / 2);
      track.scrollTo({ left: scrollPos, behavior: "smooth" });
    }
    setCurrentIndex(index);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % GIFT_BOXES.length;
    scrollToIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + GIFT_BOXES.length) % GIFT_BOXES.length;
    scrollToIndex(prevIdx);
  };

  // Step-by-step auto-slide timer (every 3.5 seconds)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % GIFT_BOXES.length;
        if (trackRef.current) {
          const card = trackRef.current.children[next];
          if (card) {
            const scrollPos = card.offsetLeft - (trackRef.current.clientWidth / 2 - card.clientWidth / 2);
            trackRef.current.scrollTo({ left: scrollPos, behavior: "smooth" });
          }
        }
        return next;
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, GIFT_BOXES.length]);

  return (
    <section className="gift-studio-dark" id="gifting">
      {/* Background Effects */}
      <div className="gift-bg-glow" />
      <div className="gift-bg-pattern" />

      <div className="gift-inner">
        {/* Section Header */}
        <div className="gift-header">
          <span className="gift-badge">✦ THE ROYALS GIFTING STUDIO</span>
          <h2 className="gift-title">
            Craft Your Own<br />
            <em>Bespoke Luxury Hamper</em>
          </h2>
          <div className="gift-divider">
            <span className="div-line" />
            <span className="div-gem">◆</span>
            <span className="div-line" />
          </div>
          <p className="gift-lead">
            Select from velvet embossed boxes, gold foil wraps &amp; hand-embroidered silk ribbons for weddings, festivals, or corporate celebrations.
          </p>

          {/* Perks */}
          <div className="gift-perks">
            <div className="perk">
              <span className="perk-emoji">🎁</span>
              <span>Custom Monogramming</span>
            </div>
            <div className="perk">
              <span className="perk-emoji">✨</span>
              <span>Velvet &amp; Gold Foil</span>
            </div>
            <div className="perk">
              <span className="perk-emoji">🚚</span>
              <span>Pan-India Express</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="gift-ctas">
            <Link href="/gift-box" className="btn-studio">
              <span>OPEN GIFT BOX STUDIO ➔</span>
            </Link>
            <a
              href="https://wa.me/919480517939?text=Hi%20NutsHub!%20I%20want%20to%20order%20custom%20bulk%20corporate%20gift%20boxes."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-corporate"
            >
              <span>BULK &amp; CORPORATE 💬</span>
            </a>
          </div>
        </div>

        {/* Step-by-Step Card Slider Stage */}
        <div
          className="gift-carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Arrow Nav Controls */}
          <button className="slider-nav-arrow prev" onClick={handlePrev} title="Previous Hamper">
            ‹
          </button>
          <button className="slider-nav-arrow next" onClick={handleNext} title="Next Hamper">
            ›
          </button>

          <div className="gift-carousel-track" ref={trackRef}>
            {GIFT_BOXES.map((box, idx) => (
              <div
                key={box.id}
                className={`gift-scroll-card ${idx === currentIndex ? "active-card" : ""}`}
                onClick={() => scrollToIndex(idx)}
              >
                <div className="gsc-image-stage">
                  <span className="gsc-badge">{box.badge}</span>
                  <img
                    src={box.image}
                    alt={box.title}
                    className="gsc-img"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => { e.target.src = "/images/giftbox.png"; }}
                  />
                </div>
                <div className="gsc-body">
                  <span className="gsc-tagline">{box.tagline}</span>
                  <h3 className="gsc-title">{box.title}</h3>
                  <p className="gsc-desc">{box.desc}</p>
                  <div className="gsc-footer">
                    <div className="gsc-price-group">
                      <span className="gsc-price">{box.price}</span>
                      <span className="gsc-mrp">{box.mrp}</span>
                    </div>
                    <Link href="/gift-box#builder" className="gsc-cta">
                      CUSTOMISE 🎁
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="slider-pagination-row">
            <span className="slide-counter-badge">
              0{currentIndex + 1} / 0{GIFT_BOXES.length}
            </span>

            <div className="slider-dots">
              {GIFT_BOXES.map((b, idx) => (
                <button
                  key={b.id}
                  onClick={() => scrollToIndex(idx)}
                  className={`dot-btn ${idx === currentIndex ? "active" : ""}`}
                  title={b.title}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .gift-studio-dark {
          position: relative;
          padding: 5.5rem 0;
          background: linear-gradient(180deg, #060d09 0%, #0b1a12 40%, #0d1f15 80%, #060d09 100%);
          overflow: hidden;
        }

        .gift-bg-glow {
          position: absolute;
          top: 30%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 500px;
          background: radial-gradient(ellipse, rgba(200, 155, 60, 0.08) 0%, transparent 70%);
          filter: blur(60px);
          pointer-events: none;
        }

        .gift-bg-pattern {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(200, 155, 60, 0.04) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        .gift-inner {
          position: relative;
          z-index: 2;
        }

        /* Header */
        .gift-header {
          max-width: 680px;
          margin: 0 auto 3rem;
          text-align: center;
          padding: 0 2rem;
        }

        .gift-badge {
          font-size: 0.72rem;
          letter-spacing: 3px;
          color: #c89b3c;
          font-weight: 800;
        }

        .gift-title {
          font-family: var(--font-display);
          font-size: clamp(2.2rem, 4.5vw, 3.4rem);
          font-weight: 400;
          color: #f5f0e8;
          line-height: 1.15;
          margin: 0.75rem 0 1rem;
        }

        .gift-title em {
          color: #c89b3c;
          font-style: italic;
        }

        .gift-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .div-line {
          width: 45px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200, 155, 60, 0.5), transparent);
        }
        .div-gem {
          font-size: 0.5rem;
          color: #c89b3c;
        }

        .gift-lead {
          font-size: 0.98rem;
          color: #e5dfd3;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          font-weight: 400;
        }

        /* Perks */
        .gift-perks {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 2rem;
        }

        .perk {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1.1rem;
          background: rgba(200, 155, 60, 0.12);
          border: 1px solid rgba(200, 155, 60, 0.4);
          border-radius: 100px;
          font-size: 0.8rem;
          color: #ffffff;
          font-weight: 700;
          backdrop-filter: blur(8px);
        }

        .perk-emoji {
          font-size: 0.9rem;
        }

        /* CTA Row with High Contrast Clear Text */
        .gift-ctas {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn-studio {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.95rem 2.4rem;
          background: linear-gradient(135deg, #c89b3c 0%, #9e7724 100%) !important;
          border: 1.5px solid #f5d078 !important;
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.9rem;
          font-weight: 900;
          letter-spacing: 1.2px;
          border-radius: 10px;
          text-decoration: none;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5) !important;
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.45);
          transition: all 0.35s ease;
        }

        .btn-studio span {
          color: #ffffff !important;
          -webkit-text-fill-color: #ffffff !important;
          font-weight: 900 !important;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5) !important;
        }

        .btn-studio:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 35px rgba(200, 155, 60, 0.65);
          background: linear-gradient(135deg, #e5c158 0%, #c89b3c 100%) !important;
        }

        .btn-corporate {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.95rem 2.2rem;
          background: rgba(200, 155, 60, 0.16) !important;
          border: 1.5px solid #c89b3c !important;
          color: #f5d078 !important;
          -webkit-text-fill-color: #f5d078 !important;
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.9rem;
          font-weight: 800;
          letter-spacing: 0.8px;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.35s ease;
        }

        .btn-corporate span {
          color: #f5d078 !important;
          -webkit-text-fill-color: #f5d078 !important;
          font-weight: 800 !important;
        }

        .btn-corporate:hover {
          background: rgba(200, 155, 60, 0.28) !important;
          border-color: #f5d078 !important;
          transform: translateY(-2px);
        }

        /* Step-by-Step Card Slider Stage */
        .gift-carousel-wrapper {
          position: relative;
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .slider-nav-arrow {
          position: absolute;
          top: 42%;
          transform: translateY(-50%);
          z-index: 10;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(11, 43, 29, 0.9);
          border: 1.5px solid #c89b3c;
          color: #f5d078;
          font-size: 1.6rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
        }

        .slider-nav-arrow.prev {
          left: 0.5rem;
        }

        .slider-nav-arrow.next {
          right: 0.5rem;
        }

        .slider-nav-arrow:hover {
          background: #c89b3c;
          color: #0b1a12;
          transform: translateY(-50%) scale(1.1);
        }

        .gift-carousel-track {
          display: flex;
          gap: 1.5rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 1.25rem 1rem 2rem;
          scroll-behavior: smooth;
        }
        .gift-carousel-track::-webkit-scrollbar { display: none; }

        /* Gift Card */
        .gift-scroll-card {
          flex: 0 0 320px;
          scroll-snap-align: center;
          background: linear-gradient(145deg, rgba(20, 40, 30, 0.9), rgba(10, 25, 18, 0.95));
          border: 1px solid rgba(200, 155, 60, 0.18);
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gift-scroll-card.active-card,
        .gift-scroll-card:hover {
          border-color: #c89b3c;
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), 0 0 30px rgba(200, 155, 60, 0.15);
        }

        /* Card Image */
        .gsc-image-stage {
          position: relative;
          height: 200px;
          background: linear-gradient(135deg, rgba(200, 155, 60, 0.08) 0%, rgba(11, 43, 29, 0.4) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }

        .gsc-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(11, 43, 29, 0.9);
          border: 1px solid rgba(200, 155, 60, 0.4);
          color: #f5d078;
          font-size: 0.6rem;
          font-weight: 800;
          letter-spacing: 1px;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          backdrop-filter: blur(8px);
        }

        .gsc-img {
          max-height: 160px;
          object-fit: contain;
          filter: drop-shadow(0 12px 25px rgba(0, 0, 0, 0.5));
          transition: transform 0.45s ease;
        }

        .gift-scroll-card:hover .gsc-img {
          transform: scale(1.1) rotate(-2deg);
        }

        /* Card Body */
        .gsc-body {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
        }

        .gsc-tagline {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.8px;
          color: #c89b3c;
          text-transform: uppercase;
          margin-bottom: 0.35rem;
        }

        .gsc-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 700;
          color: #f5f0e8;
          margin: 0 0 0.45rem;
          line-height: 1.25;
        }

        .gsc-desc {
          font-size: 0.8rem;
          color: #d5cfc2;
          line-height: 1.5;
          margin-bottom: 1.1rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Card Footer */
        .gsc-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.9rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-top: auto;
        }

        .gsc-price-group {
          display: flex;
          align-items: baseline;
          gap: 0.4rem;
        }

        .gsc-price {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 900;
          color: #f5f0e8;
        }

        .gsc-mrp {
          font-size: 0.78rem;
          color: rgba(200, 200, 190, 0.45);
          text-decoration: line-through;
        }

        .gsc-cta {
          padding: 0.5rem 0.9rem;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.35);
          border-radius: 6px;
          color: #f5d078;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .gift-scroll-card:hover .gsc-cta {
          background: linear-gradient(135deg, #c89b3c, #a67c24);
          border-color: #c89b3c;
          color: #0b1a12;
        }

        /* Pagination Controls */
        .slider-pagination-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1rem;
          padding: 0 0.5rem;
        }

        .slide-counter-badge {
          font-size: 0.8rem;
          font-weight: 800;
          color: #c89b3c;
          letter-spacing: 1.5px;
        }

        .slider-dots {
          display: flex;
          gap: 0.45rem;
        }

        .dot-btn {
          width: 26px;
          height: 4px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot-btn.active {
          background: #c89b3c;
          width: 48px;
          box-shadow: 0 0 10px rgba(200, 155, 60, 0.5);
        }

        @media (max-width: 768px) {
          .gift-header {
            padding: 0 1rem;
          }
          .gift-scroll-card {
            flex: 0 0 280px;
          }
          .slider-nav-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

