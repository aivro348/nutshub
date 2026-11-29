"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Gift Boxes", href: "/gift-box" },
  { label: "About Us", href: "/about" },
  { label: "Why Us", href: "/why-us" },
  { label: "FAQs", href: "/faq" },
  { label: "Reviews", href: "/reviews" },
];

const stores = [
  {
    name: "Branch 1 — Koramangala",
    address:
      "36/1, 1st Main Rd, below Seva In Action, S.T. Bed, 4th Block, Koramangala, Bengaluru, Karnataka 560034",
    phone: "+919482169835",
    phoneDisplay: "094821 69835",
    whatsappUrl: "https://wa.me/919482169835",
    mapUrl: "https://share.google/g8rmWdjaXBd2Sdy7W",
  },
  {
    name: "Branch 2 — Kadubeesanahalli / Panathur",
    address:
      "Vaswani Reserve 84/2, Panathur Main Road, Kadubeesanahalli, Bengaluru, Karnataka 560103",
    phone: "+919480517939",
    phoneDisplay: "094805 17939",
    whatsappUrl: "https://wa.me/919480517939",
    mapUrl: "https://share.google/v46ZsGxUA0ORQTGeJ",
  },
];

/* ───── SVG Icons ───── */
const MapPinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="premium-footer">
      {/* ── Decorative top border ── */}
      <div className="footer-top-border">
        <div className="footer-border-glow" />
      </div>

      {/* ════════════════ MAIN GRID ════════════════ */}
      <div className="footer-grid-wrapper">
        <div className="footer-grid">
          {/* ─── COL 1: Brand ─── */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo-link">
              <img
                src="/images/nutshub.jpg"
                alt="NutsHub Logo"
                className="footer-logo-img"
              />
              <span className="footer-logo-text">
                Nuts<span className="logo-hub">Hub</span>
              </span>
            </Link>

            <p className="footer-tagline">
              Premium quality dry fruits &amp; nuts, handpicked for your health
              and well-being. Delivered fresh across Bangalore.
            </p>

            {/* Social icons */}
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/nutshub.blr/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://wa.me/919480517939"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="social-icon"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="tel:+919480517939"
                aria-label="Call us"
                className="social-icon"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>

          {/* ─── COL 2: Quick Links ─── */}
          <nav className="footer-col" aria-label="Footer navigation">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links-list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ─── COL 3: Koramangala ─── */}
          <div className="footer-col">
            <h4 className="footer-heading">
              <MapPinIcon />
              <span>{stores[0].name}</span>
            </h4>
            <p className="store-address">{stores[0].address}</p>
            <div className="store-contact-row">
              <a href={`tel:${stores[0].phone}`} className="store-contact-link phone-link">
                <PhoneIcon />
                <span>{stores[0].phoneDisplay}</span>
              </a>
              <a
                href={stores[0].whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="store-contact-link wa-link"
              >
                <WhatsAppIcon />
                <span>WhatsApp Chat</span>
              </a>
            </div>
            <a
              href={stores[0].mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-link"
            >
              <span>Get Google Maps Directions ➔</span>
              <ExternalLinkIcon />
            </a>
          </div>

          {/* ─── COL 4: Panathur ─── */}
          <div className="footer-col">
            <h4 className="footer-heading">
              <MapPinIcon />
              <span>{stores[1].name}</span>
            </h4>
            <p className="store-address">{stores[1].address}</p>
            <div className="store-contact-row">
              <a href={`tel:${stores[1].phone}`} className="store-contact-link phone-link">
                <PhoneIcon />
                <span>{stores[1].phoneDisplay}</span>
              </a>
              <a
                href={stores[1].whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="store-contact-link wa-link"
              >
                <WhatsAppIcon />
                <span>WhatsApp Chat</span>
              </a>
            </div>
            <a
              href={stores[1].mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-link"
            >
              <span>Get Google Maps Directions ➔</span>
              <ExternalLinkIcon />
            </a>

            {/* Store Hours Inline under Branch 2 */}
            <div className="store-hours-inline">
              <span className="live-dot" />
              <ClockIcon />
              <span>Open Daily · 10:00 AM – 10:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════ BOTTOM BAR ════════════════ */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © {new Date().getFullYear()} NutsHub. All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to Top */}
      <button
        className={`back-to-top ${showBackToTop ? "visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      <style jsx>{`
        /* ══════════════════════════════
           ROOT (DARK EMERALD GREEN LUXURY)
        ══════════════════════════════ */
        .premium-footer {
          position: relative;
          z-index: 1;
          background: linear-gradient(180deg, #0b2b1d 0%, #06170f 60%, #040e09 100%);
          margin-top: auto;
          overflow: hidden;
          color: #ffffff;
          border-top: 1px solid rgba(200, 155, 60, 0.35);
        }

        /* ── Decorative top border ── */
        .footer-top-border {
          position: relative;
          height: 3px;
        }

        .footer-border-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(200, 155, 60, 0.4) 15%,
            rgba(200, 155, 60, 0.95) 50%,
            rgba(200, 155, 60, 0.4) 85%,
            transparent 100%
          );
        }

        .footer-border-glow::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 25px;
          background: linear-gradient(
            180deg,
            rgba(200, 155, 60, 0.15),
            transparent
          );
          pointer-events: none;
        }

        /* ══════════════════════════════
           MAIN GRID
        ══════════════════════════════ */
        .footer-grid-wrapper {
          max-width: 1240px;
          margin: 0 auto;
          padding: 60px 32px 0;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr 0.9fr 1.1fr 1.1fr;
          gap: 48px;
          padding-bottom: 44px;
          border-bottom: 1px solid rgba(200, 155, 60, 0.25);
        }

        /* ── Brand column ── */
        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .footer-logo-link {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          width: fit-content;
        }

        .footer-logo-img {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #c89b3c;
          box-shadow: 0 0 24px rgba(200, 155, 60, 0.4);
          transition: all 0.4s ease;
        }

        .footer-logo-link:hover .footer-logo-img {
          box-shadow: 0 0 36px rgba(200, 155, 60, 0.6);
          border-color: #f5d078;
        }

        .footer-logo-text {
          font-family: var(--font-display);
          font-size: 1.85rem;
          font-weight: 900;
          color: #ffffff;
        }

        .logo-hub {
          color: #f5d078;
          font-weight: 800;
        }

        .footer-tagline {
          color: rgba(255, 255, 255, 0.82);
          font-size: 0.9rem;
          line-height: 1.75;
          margin: 0;
          max-width: 320px;
          font-weight: 400;
        }

        /* Social Icons */
        .footer-socials {
          display: flex;
          gap: 12px;
          margin-top: 4px;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          border: 1px solid rgba(200, 155, 60, 0.35);
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #f5d078;
          text-decoration: none;
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .social-icon:hover {
          background: linear-gradient(135deg, #c89b3c, #a67c24);
          color: #ffffff;
          border-color: transparent;
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.45);
        }

        /* ── Column heading ── */
        .footer-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          margin: 0 0 22px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(200, 155, 60, 0.3);
        }

        .footer-heading svg {
          color: #f5d078;
          flex-shrink: 0;
        }

        /* ── Quick Links ── */
        .footer-links-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .footer-links-list li a {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #ffffff;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 700;
          padding: 7px 0;
          transition: all 0.25s ease;
          position: relative;
        }

        .footer-links-list li a::before {
          content: "";
          display: inline-block;
          width: 0;
          height: 2px;
          background: #f5d078;
          transition: width 0.3s ease;
          flex-shrink: 0;
        }

        .footer-links-list li a:hover {
          color: #f5d078;
          padding-left: 6px;
        }

        .footer-links-list li a:hover::before {
          width: 14px;
        }

        /* ── Store address ── */
        .store-address {
          color: rgba(255, 255, 255, 0.82);
          font-size: 0.88rem;
          line-height: 1.65;
          margin: 0 0 16px;
          font-weight: 400;
        }

        /* ── Store contact links ── */
        .store-contact-row {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }

        .store-contact-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 700;
          text-decoration: none;
          padding: 7px 14px;
          border-radius: 10px;
          transition: all 0.25s ease;
          width: fit-content;
        }

        .phone-link {
          color: #f5d078;
          background: rgba(200, 155, 60, 0.15);
          border: 1px solid rgba(200, 155, 60, 0.35);
        }

        .phone-link:hover {
          background: #c89b3c;
          color: #ffffff;
          border-color: #c89b3c;
          transform: translateY(-2px);
        }

        .wa-link {
          color: #34d399;
          background: rgba(52, 211, 153, 0.15);
          border: 1px solid rgba(52, 211, 153, 0.35);
        }

        .wa-link:hover {
          background: #107c41;
          color: #ffffff;
          border-color: #107c41;
          transform: translateY(-2px);
        }

        /* ── Directions link ── */
        .directions-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #f5d078;
          font-size: 0.82rem;
          font-weight: 700;
          text-decoration: none;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          transition: all 0.25s ease;
        }

        .directions-link svg {
          transition: transform 0.25s ease;
        }

        .directions-link:hover {
          color: #ffffff;
        }

        .directions-link:hover svg {
          transform: translate(2px, -2px);
        }

        /* ── Store Hours Inline under Branch 2 ── */
        .store-hours-inline {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 14px;
          padding: 8px 12px;
          background: rgba(200, 155, 60, 0.12);
          border: 1px solid rgba(200, 155, 60, 0.3);
          border-radius: 10px;
          color: #f5d078;
          font-size: 0.82rem;
          font-weight: 700;
          width: fit-content;
        }

        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 10px rgba(52, 211, 153, 0.8);
          animation: livePulse 2s ease-in-out infinite;
        }

        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.8); }
        }

        /* ══════════════════════════════
           BOTTOM BAR
        ══════════════════════════════ */
        .footer-bottom {
          padding: 0 32px;
          background: #040e09;
        }

        .footer-bottom-inner {
          max-width: 1240px;
          margin: 0 auto;
          padding: 24px 0;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        .footer-copyright {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.88rem;
          font-weight: 600;
          margin: 0;
        }

        /* ══════════════════════════════
           BACK TO TOP
        ══════════════════════════════ */
        .back-to-top {
          position: fixed;
          bottom: 100px;
          right: 28px;
          z-index: 9989;
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: rgba(6, 23, 15, 0.95);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(200, 155, 60, 0.4);
          color: #f5d078;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
        }

        .back-to-top.visible {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .back-to-top:hover {
          background: #c89b3c;
          color: #ffffff;
          border-color: #f5d078;
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(200, 155, 60, 0.45);
        }

        /* ══════════════════════════════
           RESPONSIVE
        ══════════════════════════════ */
        @media (max-width: 1080px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px 48px;
          }

          .footer-brand {
            grid-column: 1 / -1;
            max-width: 500px;
          }
        }

        @media (max-width: 768px) {
          .footer-grid-wrapper {
            padding: 48px 20px 0;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .footer-brand {
            max-width: 100%;
          }

          .footer-tagline {
            max-width: 100%;
          }

          .hours-banner-inner {
            flex-direction: column;
            gap: 8px;
          }

          .footer-bottom {
            padding: 0 20px;
          }

          .footer-bottom-inner {
            flex-direction: column;
            gap: 12px;
            text-align: center;
            padding: 20px 0;
          }

          .back-to-top {
            bottom: 85px;
            right: 20px;
          }
        }

        @media (max-width: 480px) {
          .footer-grid-wrapper {
            padding: 40px 16px 0;
          }

          .footer-bottom {
            padding: 0 16px;
          }

          .store-contact-link {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </footer>
  );
}
