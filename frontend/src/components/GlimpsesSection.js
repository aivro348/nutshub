"use client";

import { useState } from "react";

export default function GlimpsesSection() {
  const STORES = [
    {
      id: "koramangala",
      branchBadge: "BRANCH 1",
      name: "Koramangala Branch",
      address: "36/1, 1st Main Rd, below Seva In Action, S.T. Bed, 4th Block, Koramangala, Bengaluru, Karnataka 560034",
      timing: "9:00 AM – 10:00 PM (Open 7 Days)",
      phoneDisplay: "094821 69835",
      phoneRaw: "+919482169835",
      whatsappUrl: "https://wa.me/919482169835",
      gmapsUrl: "https://share.google/g8rmWdjaXBd2Sdy7W",
      image: "/images/store_koramangala.png",
      features: [
        "Interactive Tasting Bar",
        "Custom Gift Box Station",
        "Cold-Storage Vault",
        "Koramangala 30-Min Delivery"
      ]
    },
    {
      id: "panathur",
      branchBadge: "BRANCH 2",
      name: "Kadubeesanahalli / Panathur Branch",
      address: "Vaswani Reserve 84/2, Panathur Main Road, Kadubeesanahalli, Bengaluru, Karnataka 560103",
      timing: "9:00 AM – 10:00 PM (Open 7 Days)",
      phoneDisplay: "094805 17939",
      phoneRaw: "+919480517939",
      whatsappUrl: "https://wa.me/919480517939",
      gmapsUrl: "https://share.google/v46ZsGxUA0ORQTGeJ",
      image: "/images/store_panathur.png",
      features: [
        "Exotic Nut Cellar",
        "Corporate Gifting Suite",
        "Organic Botanicals",
        "Panathur 30-Min Delivery"
      ]
    }
  ];

  return (
    <section className="stores-dark-section" id="stores">
      <div className="stores-container">
        {/* Section Header */}
        <div className="section-head">
          <div className="head-badge">
            <span>🏬 OUR OFFICIAL STORE LOCATIONS &amp; DIRECT LINES</span>
          </div>
          <h2 className="section-title">
            Visit Our <span className="serif-title">Bangalore Boutiques</span>
          </h2>
          <p className="section-subtitle">
            Walk into our stores to sample Kashmiri Mamra Almonds &amp; W180 King Cashews, build custom luxury gift boxes, or get 30-minute instant delivery across Bangalore.
          </p>
        </div>

        {/* Both Stores Side-By-Side 2-Column Grid */}
        <div className="stores-grid-two-col">
          {STORES.map((store) => (
            <div key={store.id} className="store-card-full">
              {/* Store Photo Banner Header */}
              <div className="store-photo-stage">
                <img 
                  src={store.image} 
                  alt="" 
                  className="store-banner-bg-blur" 
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <img 
                  src={store.image} 
                  alt={`${store.name} Store Front`} 
                  className="store-banner-img"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.target.src = store.id === "koramangala" ? "/images/kormangala.png" : "/images/store_panathur.jpg";
                  }}
                />
                <div className="photo-overlay-tag">
                  <span className="badge-branch-tag">{store.branchBadge}</span>
                  <span className="badge-live-tag">📍 OFFICIAL STORE FRONT</span>
                </div>
              </div>

              {/* Store Details & Actions */}
              <div className="store-card-body">
                <h3 className="store-card-title">{store.name}</h3>

                <div className="store-info-row">
                  <span className="icon-marker">📍</span>
                  <p className="address-text">{store.address}</p>
                </div>

                <div className="store-info-row">
                  <span className="icon-marker">🕒</span>
                  <p className="timing-text">{store.timing}</p>
                </div>

                <div className="store-info-row">
                  <span className="icon-marker">📞</span>
                  <a href={`tel:${store.phoneRaw}`} className="phone-direct-link">
                    {store.phoneDisplay}
                  </a>
                </div>

                {/* Features List */}
                <div className="store-features-list">
                  {store.features.map((feat, i) => (
                    <span key={i} className="feat-chip">✓ {feat}</span>
                  ))}
                </div>

                {/* Direct Action Buttons */}
                <div className="store-card-actions">
                  <a 
                    href={store.gmapsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-store-gmaps"
                  >
                    <span>Get Google Maps Directions ➔</span>
                  </a>

                  <div className="dual-contact-btns">
                    <a 
                      href={store.whatsappUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-store-wa"
                    >
                      <span>💬 WhatsApp Chat</span>
                    </a>
                    <a 
                      href={`tel:${store.phoneRaw}`} 
                      className="btn-store-call"
                    >
                      <span>📞 Call Store</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .stores-dark-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #060d09 0%, #0b1a12 50%, #060d09 100%);
          color: #ffffff;
          position: relative;
          overflow: hidden;
        }

        .stores-dark-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 30%, rgba(200, 155, 60, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .stores-container {
          max-width: 1320px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .section-head {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 3.5rem auto;
        }

        .head-badge {
          font-family: var(--font-body);
          font-size: 0.78rem;
          letter-spacing: 2px;
          color: #f5d078;
          margin-bottom: 0.85rem;
          font-weight: 800;
        }

        .section-title {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 4.5vw, 3.6rem);
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 1rem;
          color: #ffffff;
        }

        .serif-title {
          font-style: italic;
          color: #f5d078;
        }

        .section-subtitle {
          font-size: 1.05rem;
          color: rgba(255, 255, 255, 0.82);
          line-height: 1.65;
        }

        .stores-grid-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
        }

        .store-card-full {
          background: rgba(11, 26, 18, 0.85);
          border: 1px solid rgba(200, 155, 60, 0.28);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
          display: flex;
          flex-direction: column;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          backdrop-filter: blur(16px);
        }

        .store-card-full:hover {
          transform: translateY(-6px);
          border-color: #c89b3c;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(200, 155, 60, 0.2);
        }

        .store-photo-stage {
          position: relative;
          height: 320px;
          background: linear-gradient(135deg, #0b2b1d 0%, #164e37 100%);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .store-banner-bg-blur {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(25px) brightness(0.35);
          transform: scale(1.15);
        }

        .store-banner-img {
          position: relative;
          z-index: 2;
          max-height: 100%;
          max-width: 100%;
          width: auto;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.6));
          transition: transform 0.5s ease;
        }

        .store-card-full:hover .store-banner-img {
          transform: scale(1.05);
        }

        .photo-overlay-tag {
          position: absolute;
          bottom: 14px;
          left: 14px;
          right: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 5;
        }

        .badge-branch-tag {
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 900;
          letter-spacing: 1.5px;
          color: #ffffff;
          background: #c89b3c;
          padding: 0.4rem 0.85rem;
          border-radius: 6px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .badge-live-tag {
          font-size: 0.72rem;
          font-weight: 800;
          color: #ffffff;
          background: rgba(6, 17, 12, 0.85);
          backdrop-filter: blur(12px);
          padding: 0.4rem 0.85rem;
          border-radius: 6px;
          border: 1px solid rgba(200, 155, 60, 0.4);
        }

        .store-card-body {
          padding: 2.2rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .store-card-title {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 1.25rem 0;
        }

        .store-info-row {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          margin-bottom: 0.95rem;
        }

        .icon-marker {
          font-size: 1.15rem;
          flex-shrink: 0;
        }

        .address-text, .timing-text {
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.6;
          margin: 0;
        }

        .phone-direct-link {
          font-size: 1.05rem;
          font-weight: 900;
          color: #f5d078;
          text-decoration: none;
          transition: color 0.25s;
        }

        .phone-direct-link:hover {
          color: #ffffff;
          text-decoration: underline;
        }

        .store-features-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin: 1.4rem 0 1.85rem;
        }

        .feat-chip {
          font-size: 0.78rem;
          font-weight: 700;
          color: #f5d078;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.3);
          padding: 0.4rem 0.85rem;
          border-radius: 8px;
        }

        .store-card-actions {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          margin-top: auto;
          padding-top: 1.4rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .btn-store-gmaps {
          display: block;
          text-align: center;
          padding: 0.95rem 1.4rem;
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.88rem;
          font-weight: 900;
          letter-spacing: 0.8px;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.35s ease;
          box-shadow: 0 4px 18px rgba(200, 155, 60, 0.35);
        }

        .btn-store-gmaps:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(200, 155, 60, 0.55);
        }

        .dual-contact-btns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        .btn-store-wa {
          display: block;
          text-align: center;
          padding: 0.85rem 1rem;
          background: #107c41;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.82rem;
          font-weight: 900;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(16, 124, 65, 0.3);
        }

        .btn-store-wa:hover {
          background: #159a52;
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(16, 124, 65, 0.45);
        }

        .btn-store-call {
          display: block;
          text-align: center;
          padding: 0.85rem 1rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(200, 155, 60, 0.4);
          color: #f5d078;
          font-family: var(--font-body);
          font-size: 0.82rem;
          font-weight: 900;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-store-call:hover {
          background: #c89b3c;
          color: #ffffff;
          border-color: #c89b3c;
          transform: translateY(-2px);
        }

        @media (max-width: 992px) {
          .stores-grid-two-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
