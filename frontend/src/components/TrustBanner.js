"use client";

export default function TrustBanner() {
  const HIGHLIGHTS = [
    "KASHMIRI MAMRA ALMONDS",
    "JUMBO W180 CASHEWS",
    "IRANIAN EMERALD PISTACHIOS",
    "ORGANIC CHILEAN WALNUTS",
    "HANDPICKED OMANI DATES",
    "VACUUM-SEALED FRESHNESS",
    "30-MIN BANGALORE DELIVERY",
    "PANATHUR & KORAMANGALA BOUTIQUES"
  ];

  return (
    <div className="luxury-ticker-wrap">
      <div className="ticker-track">
        {[...HIGHLIGHTS, ...HIGHLIGHTS, ...HIGHLIGHTS].map((item, idx) => (
          <div key={idx} className="ticker-item">
            <span className="ticker-text">{item}</span>
            <span className="ticker-star">✦</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        .luxury-ticker-wrap {
          background: linear-gradient(90deg, #091a12 0%, #12291d 50%, #091a12 100%);
          border-top: 1px solid rgba(200, 155, 60, 0.4);
          border-bottom: 1px solid rgba(200, 155, 60, 0.4);
          padding: 1rem 0;
          overflow: hidden;
          position: relative;
          z-index: 10;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }

        .ticker-track {
          display: flex;
          align-items: center;
          gap: 3rem;
          width: max-content;
          animation: marquee 30s linear infinite;
        }

        .luxury-ticker-wrap:hover .ticker-track {
          animation-play-state: paused;
        }

        .ticker-item {
          display: flex;
          align-items: center;
          gap: 3rem;
        }

        .ticker-text {
          font-family: var(--font-fancy, sans-serif);
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 2.5px;
          background: linear-gradient(135deg, #e5c158 0%, #c89b3c 50%, #ebd48e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .ticker-star {
          color: #d4af37;
          font-size: 0.85rem;
          text-shadow: 0 0 8px rgba(212, 175, 55, 0.5);
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
