"use client";

import { useState, useEffect, useRef } from "react";
import { getCartCount, subscribeCart } from "@/lib/cartStore";

export default function CartIcon({ onClick }) {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prevCountRef = useRef(0);

  useEffect(() => {
    // Mount & load initial count quietly without triggering reload bump animation
    const initialCount = getCartCount();
    setCount(initialCount);
    prevCountRef.current = initialCount;
    setMounted(true);

    const unsub = subscribeCart(() => {
      const newCount = getCartCount();
      setCount(newCount);
      
      // Only trigger bump pulse when count increases after user adds an item
      if (newCount > prevCountRef.current) {
        setBump(true);
        const timer = setTimeout(() => setBump(false), 400);
        return () => clearTimeout(timer);
      }
      prevCountRef.current = newCount;
    });

    return () => unsub();
  }, []);

  return (
    <>
      <button
        className={`cart-icon-btn ${bump ? "bump" : ""}`}
        onClick={onClick}
        aria-label={`Shopping cart, ${mounted ? count : 0} items`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {mounted && count > 0 && (
          <span className={`cart-badge ${bump ? "animate" : ""}`}>
            {count}
          </span>
        )}
      </button>

      <style jsx>{`
        .cart-icon-btn {
          position: relative;
          width: 42px;
          height: 42px;
          border-radius: 10px;
          border: 1px solid rgba(223, 183, 108, 0.15);
          background: rgba(223, 183, 108, 0.04);
          color: rgba(255, 255, 255, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
          flex-shrink: 0;
        }

        .cart-icon-btn:hover {
          border-color: rgba(223, 183, 108, 0.4);
          color: #dfb76c;
          background: rgba(223, 183, 108, 0.08);
        }

        .cart-icon-btn.bump {
          animation: cartBump 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes cartBump {
          0% { transform: scale(1); }
          40% { transform: scale(1.18); }
          100% { transform: scale(1); }
        }

        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          min-width: 18px;
          height: 18px;
          border-radius: 999px;
          background: linear-gradient(135deg, #b88d3b, #dfb76c);
          color: #0a0704;
          font-size: 0.65rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 5px;
          box-shadow: 0 2px 8px rgba(223, 183, 108, 0.3);
        }

        .cart-badge.animate {
          animation: badgePop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes badgePop {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
      `}</style>
    </>
  );
}
