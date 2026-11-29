"use client";

import { useEffect, useRef } from "react";

export default function PageHeroHeader({ 
  subtitle = "OUR COLLECTION", 
  title = "Premium Selections", 
  bgImage = "/images/hero_products.png",
  breadcrumb = "HOME / PRODUCTS",
  showFloatingImages = true
}) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const bg = bgRef.current;
      if (!bg) return;
      const scrollY = window.scrollY;
      bg.style.transform = `translateY(${scrollY * 0.3}px) scale(1.08)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="page-hero-cinematic" ref={heroRef}>
      {/* Parallax background — full bleed cinematic */}
      <div className="hero-bg-parallax" ref={bgRef}>
        <img src={bgImage} alt="" loading="eager" decoding="async" />
      </div>

      {/* Dark cinematic overlay for text readability */}
      <div className="hero-overlay-dark" />

      {/* Content */}
      <div className="hero-content-inner">
        <div className="hero-breadcrumb">
          {breadcrumb.split(" / ").map((part, i, arr) => (
            <span key={i}>
              <span className={i === arr.length - 1 ? "breadcrumb-active" : "breadcrumb-muted"}>{part}</span>
              {i < arr.length - 1 && <span className="breadcrumb-dot">•</span>}
            </span>
          ))}
        </div>

        <h1 className="hero-title-cinematic">{title}</h1>

        <div className="hero-gold-accent" />

        {subtitle && (
          <p className="hero-subtitle-text">{subtitle}</p>
        )}
      </div>

      <style jsx>{`
        .page-hero-cinematic {
          position: relative;
          width: 100%;
          min-height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
          padding: 100px 20px 40px;
          box-sizing: border-box;
          background: #05140e;
        }

        .hero-bg-parallax {
          position: absolute;
          inset: -20%;
          z-index: 0;
          will-change: transform;
        }

        .hero-bg-parallax img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          filter: brightness(0.85) saturate(1.15);
          opacity: 1;
        }

        .hero-overlay-dark {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: 
            linear-gradient(
              180deg,
              rgba(5, 20, 14, 0.55) 0%,
              rgba(5, 20, 14, 0.45) 50%,
              rgba(5, 20, 14, 0.7) 100%
            );
          pointer-events: none;
        }

        .hero-content-inner {
          position: relative;
          z-index: 10;
          animation: heroContentEntry 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes heroContentEntry {
          from { opacity: 0; translate: 0 10px; }
          to { opacity: 1; translate: 0 0; }
        }

        .hero-breadcrumb {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 16px;
          border-radius: 999px;
          background: rgba(11, 43, 29, 0.7);
          border: 1px solid rgba(200, 155, 60, 0.4);
          margin-bottom: 14px;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }

        .breadcrumb-muted {
          color: rgba(255, 255, 255, 0.7);
        }

        .breadcrumb-active {
          color: #f5d078;
        }

        .breadcrumb-dot {
          color: #c89b3c;
          margin: 0 2px;
        }

        .hero-title-cinematic {
          font-family: var(--font-display);
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          letter-spacing: 0.01em;
          line-height: 1.15;
          text-wrap: balance;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }

        .hero-gold-accent {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #c89b3c, transparent);
          margin: 12px auto;
          border-radius: 999px;
          box-shadow: 0 0 12px rgba(200, 155, 60, 0.4);
        }

        .hero-subtitle-text {
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.82rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 700;
          margin: 0;
        }

        @media (max-width: 768px) {
          .page-hero-cinematic {
            min-height: 240px;
            padding: 85px 16px 30px;
          }

          .hero-title-cinematic {
            font-size: clamp(1.6rem, 6vw, 2.2rem);
            line-height: 1.2;
          }
        }
      `}</style>
    </section>
  );
}
