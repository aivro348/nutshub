"use client";

import { useState, useRef, useEffect } from "react";

export default function TestimonialFAQSection() {
  const [openFaq, setOpenFaq] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  const REVIEWS = [
    {
      id: 1,
      name: "Ananya Sharma",
      location: "Panathur, Bangalore",
      text: "The Kashmiri Mamra almonds are out of this world! You can taste the natural almond oil in every bite. Arrived within 25 minutes of ordering.",
      badge: "VERIFIED BUYER",
      initials: "AS"
    },
    {
      id: 2,
      name: "Vikram R.",
      location: "Koramangala, Bangalore",
      text: "We ordered 50 custom corporate hampers for Diwali. The velvet boxes and gold ribbons exceeded our expectations. Truly high luxury.",
      badge: "CORPORATE CLIENT",
      initials: "VR"
    },
    {
      id: 3,
      name: "Priya Nair",
      location: "HSR Layout, Bangalore",
      text: "Best W180 King Cashews in Bangalore! Plump, giant size with zero broken pieces. The nitrogen seal really keeps them crisp.",
      badge: "VERIFIED BUYER",
      initials: "PN"
    },
    {
      id: 4,
      name: "Rajesh Menon",
      location: "Bellandur, Bangalore",
      text: "Ordered the Mongra Saffron for my wife's biryani. The aroma fills the entire house. Purest saffron I've ever used — worth every rupee.",
      badge: "VERIFIED BUYER",
      initials: "RM"
    },
    {
      id: 5,
      name: "Sneha Kapoor",
      location: "Sarjapur Road, Bangalore",
      text: "The 7-in-1 Superfood Seeds Mix is my daily breakfast essential now. Love the crunch and the nitrogen-sealed freshness. Reordering monthly!",
      badge: "REGULAR CUSTOMER",
      initials: "SK"
    },
    {
      id: 6,
      name: "Arjun Patel",
      location: "Whitefield, Bangalore",
      text: "Gift boxes were a hit at my sister's wedding. Everyone thought they were from some boutique in London. NutsHub quality is unmatched.",
      badge: "WEDDING ORDER",
      initials: "AP"
    },
    {
      id: 7,
      name: "Meera Iyer",
      location: "Indiranagar, Bangalore",
      text: "Iranian Pistachios are incredible — big shells, perfectly roasted, not too salty. My kids can't stop eating them. Delivery was super fast.",
      badge: "VERIFIED BUYER",
      initials: "MI"
    },
    {
      id: 8,
      name: "Karthik Srinivas",
      location: "JP Nagar, Bangalore",
      text: "Ordered 25 corporate boxes for our startup's milestone celebration. Custom monogramming, velvet finish — looked like a ₹5000 hamper. Amazing value.",
      badge: "CORPORATE CLIENT",
      initials: "KS"
    }
  ];

  const FAQS = [
    {
      q: "How fast is express delivery in Bangalore?",
      a: "We fulfill local orders directly from our Panathur and Koramangala boutiques. Delivery usually takes 25 to 40 minutes across Kadubeesanahalli, Bellandur, HSR Layout, Sarjapur Road, and Koramangala."
    },
    {
      q: "Are NutsHub products 100% organic and preservative-free?",
      a: "Yes. All our almonds, cashews, pistachios, walnuts, and raisins are 100% raw, naturally sun-cured, and nitrogen flash packed with zero mineral oils or synthetic preservatives."
    },
    {
      q: "Can I customize gift boxes for weddings or corporate events?",
      a: "Absolutely! Our Gifting Atelier allows you to pick custom dry fruit combinations, velvet box colors, gold foil monograms, and silk ribbons. Contact us for bulk pricing."
    },
    {
      q: "Where are your physical stores located in Bangalore?",
      a: "We have two flagship boutiques: (1) Panathur Main Road, Kadubeesanahalli and (2) 4th Block, Koramangala. Both stores feature interactive tasting counters open 9 AM – 10 PM."
    },
    {
      q: "What makes NutsHub different from supermarket dry fruits?",
      a: "Every batch is hand-graded for kernel size, moisture content, and oil retention. We nitrogen-flush seal within 24 hours of sorting, ensuring zero oxidation and maximum crunch for up to 12 months."
    },
    {
      q: "Do you offer bulk pricing for large orders?",
      a: "Yes! We offer special pricing for orders above ₹5,000. Corporate, wedding, and wholesale enquiries get dedicated account management. WhatsApp us or visit our stores for quotes."
    }
  ];

  // Auto-scroll reviews
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let animId;
    let scrollPos = 0;
    const speed = 0.4;

    const animate = () => {
      if (!isPaused) {
        scrollPos += speed;
        if (scrollPos >= track.scrollWidth / 2) {
          scrollPos = 0;
        }
        track.scrollLeft = scrollPos;
      }
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  return (
    <section className="reviews-faq-dark">
      {/* Background */}
      <div className="rfq-bg-glow" />

      {/* =========== REVIEWS =========== */}
      <div className="reviews-section">
        <div className="section-head">
          <span className="head-badge">✦ CLIENT VOICES & REVIEWS</span>
          <h2 className="section-title">
            Loved by Bangalore's <em>Connoisseurs</em>
          </h2>
          <div className="title-divider">
            <span className="div-line" />
            <span className="div-gem">◆</span>
            <span className="div-line" />
          </div>
        </div>

        {/* Scrolling Reviews Carousel */}
        <div
          className="reviews-carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="reviews-track" ref={trackRef}>
            {[...REVIEWS, ...REVIEWS].map((rev, idx) => (
              <div key={`${rev.id}-${idx}`} className="review-card">
                <div className="rev-top">
                  <span className="rev-stars">★★★★★</span>
                  <span className={`rev-badge ${rev.badge === "CORPORATE CLIENT" ? "corp" : rev.badge === "WEDDING ORDER" ? "wed" : rev.badge === "REGULAR CUSTOMER" ? "reg" : ""}`}>
                    {rev.badge}
                  </span>
                </div>
                <p className="rev-text">"{rev.text}"</p>
                <div className="rev-author">
                  <div className="rev-avatar">{rev.initials}</div>
                  <div className="rev-info">
                    <span className="rev-name">{rev.name}</span>
                    <span className="rev-loc">📍 {rev.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-fade-l" />
          <div className="carousel-fade-r" />
        </div>
      </div>

      {/* =========== FAQ =========== */}
      <div className="faq-section">
        <div className="section-head">
          <span className="head-badge">✦ FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="section-title">
            Everything You Need <em>To Know</em>
          </h2>
          <div className="title-divider">
            <span className="div-line" />
            <span className="div-gem">◆</span>
            <span className="div-line" />
          </div>
        </div>

        <div className="faq-accordion">
          {FAQS.map((faq, idx) => (
            <div key={idx} className={`faq-item ${openFaq === idx ? "open" : ""}`}>
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="faq-q-btn"
              >
                <span className="faq-num">0{idx + 1}</span>
                <span className="faq-q-text">{faq.q}</span>
                <span className="faq-icon">{openFaq === idx ? "−" : "+"}</span>
              </button>
              <div className={`faq-answer ${openFaq === idx ? "show" : ""}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .reviews-faq-dark {
          position: relative;
          padding: 5rem 0;
          background: linear-gradient(180deg, #060d09 0%, #0b1a12 30%, #0d1f15 70%, #060d09 100%);
          overflow: hidden;
        }

        .rfq-bg-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 600px;
          background: radial-gradient(ellipse, rgba(200, 155, 60, 0.05) 0%, transparent 70%);
          filter: blur(80px);
          pointer-events: none;
        }

        .section-head {
          text-align: center;
          margin-bottom: 2.5rem;
          position: relative;
          z-index: 2;
          padding: 0 2rem;
        }

        .head-badge {
          font-size: 0.7rem;
          letter-spacing: 3px;
          color: #c89b3c;
          font-weight: 800;
        }

        .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 400;
          color: #f5f0e8;
          line-height: 1.2;
          margin: 0.75rem 0 0.75rem;
        }

        .section-title em {
          color: #c89b3c;
          font-style: italic;
        }

        .title-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }
        .div-line {
          width: 40px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200, 155, 60, 0.4), transparent);
        }
        .div-gem {
          font-size: 0.45rem;
          color: #c89b3c;
        }

        /* ========= REVIEWS CAROUSEL ========= */
        .reviews-section {
          margin-bottom: 5rem;
        }

        .reviews-carousel-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
        }

        .reviews-track {
          display: flex;
          gap: 1.25rem;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 0.5rem 2rem 1.5rem;
        }
        .reviews-track::-webkit-scrollbar { display: none; }

        .carousel-fade-l,
        .carousel-fade-r {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 80px;
          pointer-events: none;
          z-index: 5;
        }
        .carousel-fade-l {
          left: 0;
          background: linear-gradient(90deg, #060d09, transparent);
        }
        .carousel-fade-r {
          right: 0;
          background: linear-gradient(270deg, #060d09, transparent);
        }

        /* Review Card */
        .review-card {
          flex: 0 0 340px;
          background: linear-gradient(145deg, rgba(20, 40, 30, 0.85), rgba(10, 25, 18, 0.95));
          border: 1px solid rgba(200, 155, 60, 0.12);
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.35s ease;
        }

        .review-card:hover {
          border-color: rgba(200, 155, 60, 0.35);
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
        }

        .rev-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .rev-stars {
          color: #d4af37;
          font-size: 0.95rem;
          letter-spacing: 2px;
          text-shadow: 0 0 8px rgba(212, 175, 55, 0.4);
        }

        .rev-badge {
          font-size: 0.62rem;
          letter-spacing: 1.2px;
          color: #5cb85c;
          background: rgba(92, 184, 92, 0.1);
          border: 1px solid rgba(92, 184, 92, 0.25);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          font-weight: 800;
        }
        .rev-badge.corp {
          color: #6ea8fe;
          background: rgba(110, 168, 254, 0.1);
          border-color: rgba(110, 168, 254, 0.25);
        }
        .rev-badge.wed {
          color: #e57373;
          background: rgba(229, 115, 115, 0.1);
          border-color: rgba(229, 115, 115, 0.25);
        }
        .rev-badge.reg {
          color: #f5d078;
          background: rgba(245, 208, 120, 0.1);
          border-color: rgba(245, 208, 120, 0.25);
        }

        .rev-text {
          font-size: 0.88rem;
          line-height: 1.6;
          color: rgba(245, 240, 232, 0.75);
          font-style: italic;
          margin-bottom: 1.25rem;
          flex: 1;
        }

        .rev-author {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 1rem;
        }

        .rev-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c89b3c, #9e7724);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 800;
          color: #0b1a12;
          flex-shrink: 0;
        }

        .rev-info {
          display: flex;
          flex-direction: column;
        }

        .rev-name {
          font-size: 0.85rem;
          color: #f5f0e8;
          font-weight: 700;
        }

        .rev-loc {
          font-size: 0.72rem;
          color: rgba(200, 200, 190, 0.45);
          margin-top: 0.1rem;
        }

        /* ========= FAQ SECTION ========= */
        .faq-section {
          max-width: 780px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
        }

        .faq-accordion {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .faq-item {
          background: rgba(20, 40, 30, 0.6);
          border: 1px solid rgba(200, 155, 60, 0.1);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-item.open {
          border-color: rgba(200, 155, 60, 0.35);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.08);
        }

        .faq-q-btn {
          width: 100%;
          padding: 1.15rem 1.4rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          text-align: left;
          cursor: pointer;
          background: transparent;
          border: none;
        }

        .faq-num {
          font-family: var(--font-display);
          font-size: 0.75rem;
          color: #c89b3c;
          font-weight: 800;
          opacity: 0.5;
          min-width: 22px;
        }

        .faq-q-text {
          font-size: 0.95rem;
          color: #f5f0e8;
          font-weight: 600;
          flex: 1;
          line-height: 1.4;
        }

        .faq-icon {
          font-size: 1.3rem;
          color: #c89b3c;
          font-weight: 400;
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }

        .faq-item.open .faq-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, padding 0.35s ease;
          padding: 0 1.4rem 0 3.6rem;
        }

        .faq-answer.show {
          max-height: 300px;
          padding: 0 1.4rem 1.4rem 3.6rem;
        }

        .faq-answer p {
          font-size: 0.88rem;
          line-height: 1.7;
          color: rgba(200, 200, 190, 0.6);
          border-top: 1px solid rgba(200, 155, 60, 0.1);
          padding-top: 1rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .review-card {
            flex: 0 0 280px;
            padding: 1.25rem;
          }
          .faq-section {
            padding: 0 1.25rem;
          }
          .faq-q-btn {
            padding: 1rem 1rem;
          }
          .faq-answer.show {
            padding: 0 1rem 1rem 2.8rem;
          }
        }
      `}</style>
    </section>
  );
}
