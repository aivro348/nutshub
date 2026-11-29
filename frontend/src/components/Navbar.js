"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CartIcon from "./CartIcon";
import CartSidebar from "./CartSidebar";

export default function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Scroll listener for nav glassmorphism
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuActive(false);
  }, [pathname]);

  // Hide navbar on admin/login pages (after all hooks)
  if (pathname?.startsWith("/admin") || pathname === "/login") {
    return null;
  }

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Gift Box", href: "/gift-box" },
    { name: "About", href: "/about" },
    { name: "Why Us", href: "/why-us" },
    { name: "Reviews", href: "/reviews" },
    { name: "FAQ", href: "/faq" },
  ];

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuActive]);

  const handleLinkClick = () => {
    setMenuActive(false);
  };

  const isActive = (path) => pathname === path ? "active" : "";

  return (
    <header style={{ position: "relative", zIndex: 100000 }}>
      {/* Mobile Drawer Backdrop Overlay */}
      <div
        className={`mobile-nav-backdrop ${menuActive ? "active" : ""}`}
        onClick={() => setMenuActive(false)}
        aria-hidden="true"
      />

      <nav
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100000,
        }}
      >
        <Link
          href="/"
          className="nav-brand"
          style={{ display: "flex", alignItems: "center", cursor: "pointer", zIndex: 100001, pointerEvents: "auto" }}
          onClick={() => setMenuActive(false)}
        >
          <div style={{ position: "relative", marginRight: "12px", display: "flex", alignItems: "center" }}>
            <img
              src="/images/nutshub.jpg"
              alt="NutsHub Official Logo"
              style={{
                height: "44px",
                width: "44px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #d4af37",
                boxShadow: "0 0 16px rgba(212, 175, 55, 0.45)",
              }}
            />
            <span style={{
              position: "absolute",
              bottom: "-2px",
              right: "-2px",
              width: "12px",
              height: "12px",
              background: "#107c41",
              border: "2px solid #ffffff",
              borderRadius: "50%",
            }} />
          </div>
          <span style={{ fontFamily: "var(--font-display, serif)", fontWeight: 900, fontSize: "1.5rem", letterSpacing: "0.5px", color: "#ffffff", textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>
            Nuts<span style={{ color: "#f5d078", fontWeight: 800 }}>Hub</span>
          </span>
        </Link>

        <ul
          className={`nav-links ${menuActive ? "active" : ""}`}
          role="list"
          style={{ pointerEvents: "auto", zIndex: 100001 }}
        >
          {/* Mobile Drawer Header */}
          <li className="mobile-drawer-header">
            <span className="drawer-title">
              Nuts<span style={{ color: "#f5d078" }}>Hub</span>
            </span>
            <button
              className="drawer-close-btn"
              onClick={() => setMenuActive(false)}
              aria-label="Close navigation menu"
            >
              ✕
            </button>
          </li>

          {navItems.map((item) => (
            <li key={item.name} style={{ pointerEvents: "auto", width: "100%", textAlign: "center" }}>
              <Link
                href={item.href}
                className={isActive(item.href)}
                style={{ cursor: "pointer", pointerEvents: "auto", display: "block", width: "100%" }}
                onClick={() => setMenuActive(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}
          <li style={{ pointerEvents: "auto", width: "100%", marginTop: "0.5rem" }}>
            <Link
              href="/contact"
              className={`nav-cta ${isActive("/contact")}`}
              style={{ cursor: "pointer", pointerEvents: "auto", display: "block", width: "100%" }}
              onClick={() => setMenuActive(false)}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", pointerEvents: "auto", zIndex: 100001 }}>
          <CartIcon onClick={() => setCartOpen(true)} />
          <button
            className={`hamburger ${menuActive ? "active" : ""}`}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuActive}
            onClick={() => setMenuActive(!menuActive)}
            style={{ cursor: "pointer", pointerEvents: "auto" }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
