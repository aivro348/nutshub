"use client";

import { useState } from "react";
import Link from "next/link";
import ProductVisual from "./ProductVisual";
import { addToCart } from "@/lib/cartStore";

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false);

  const badgeMap = {
    premium: <span className="product-badge badge-premium">Premium</span>,
    organic: <span className="product-badge badge-organic">Organic</span>,
    bestseller: <span className="product-badge badge-bestseller">Bestseller</span>
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="minimal-card-wrapper" style={{ position: "relative" }}>
      <Link
        href={`/products/${product.id}`}
        className="product-card minimal-card"
        style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
        aria-label={`View ${product.name} details`}
      >
        <article>
          <div className="product-image-wrap">
            <ProductVisual product={product} />
            <div className="product-image-overlay" />
            {badgeMap[product.badge]}
          </div>
          <div className="product-info">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-desc">{product.desc}</p>
            <div className="product-footer">
              <span className="product-price">
                {product.price} <small>/ {product.unit}</small>
              </span>
            </div>
          </div>
        </article>
      </Link>

      {/* Add to Cart button */}
      <button
        className={`add-cart-btn ${added ? "added" : ""}`}
        onClick={handleAddToCart}
        aria-label={`Add ${product.name} to cart`}
      >
        {added ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        )}
      </button>

      <style jsx>{`
        .minimal-card-wrapper {
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.22s ease;
          will-change: transform;
        }

        .minimal-card-wrapper:hover {
          transform: translateY(-4px);
        }

        .add-cart-btn {
          position: absolute;
          bottom: 16px;
          right: 16px;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(200, 155, 60, 0.4);
          background: #ffffff;
          box-shadow: 0 4px 12px rgba(0,0,0,0.06);
          color: #9e7724;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 5;
          transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .add-cart-btn:hover {
          background: #c89b3c;
          color: #ffffff;
          border-color: #c89b3c;
          transform: scale(1.1);
          box-shadow: 0 6px 18px rgba(200, 155, 60, 0.35);
        }

        .add-cart-btn.added {
          background: #107c41;
          color: #fff;
          border-color: transparent;
          animation: addPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes addPop {
          0% { transform: scale(1); }
          50% { transform: scale(1.25); }
          100% { transform: scale(1); }
        }

        @media (max-width: 768px) {
          :global(.minimal-card-wrapper) :global(.product-info) {
            padding: 14px 12px;
          }

          :global(.minimal-card-wrapper) :global(.product-name) {
            font-size: 0.95rem;
            margin-bottom: 4px;
          }

          :global(.minimal-card-wrapper) :global(.product-desc) {
            font-size: 0.78rem;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            line-height: 1.35;
          }

          :global(.minimal-card-wrapper) :global(.product-price) {
            font-size: 0.9rem;
          }

          .add-cart-btn {
            width: 32px;
            height: 32px;
            bottom: 12px;
            right: 12px;
          }
        }
      `}</style>
    </div>
  );
}
