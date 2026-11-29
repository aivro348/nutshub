"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductVisual from "./ProductVisual";
import { getCatalog } from "@/lib/catalogStore";
import { addToCart } from "@/lib/cartStore";

export default function ProductDetailClient({ id, initialProduct }) {
  const [product, setProduct] = useState(initialProduct);
  const [allProducts, setAllProducts] = useState([initialProduct]);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const catalog = getCatalog();
    setAllProducts(catalog);
    const found = catalog.find((p) => p.id === id);
    if (found) {
      setProduct(found);
    }
  }, [id]);

  if (!product) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fafaf7',
        color: '#121a16',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#9e7724' }}>Product Not Found</h1>
        <p style={{ color: '#526059', marginBottom: '2rem' }}>The requested product does not exist in our catalog.</p>
        <Link 
          href="/" 
          style={{
            padding: '0.8rem 2rem',
            background: '#c89b3c',
            color: '#ffffff',
            borderRadius: '8px',
            fontWeight: 800,
            textDecoration: 'none'
          }}
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const similarProducts = (allProducts || []).filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const cleanPrice = product.price ? product.price.replace(/[^\d.]/g, '') : '0';

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": `https://nutshub.online/${product.image}`,
    "description": product.fullDesc || product.desc,
    "sku": product.code || "1000",
    "brand": {
      "@type": "Brand",
      "name": "NutsHub"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://nutshub.online/products/${product.id}`,
      "priceCurrency": "INR",
      "price": cleanPrice,
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "NutsHub"
      }
    }
  };

  const whatsappMsg = encodeURIComponent(
    `Hello NutsHub! I would like to order ${product.name} (${product.price} / ${product.unit}). Please share delivery availability.`
  );

  return (
    <div style={{ background: '#fafaf7', minHeight: '100vh', color: '#121a16' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* MAIN CONTAINER */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '6rem 2rem 3rem' }}>
        {/* BREADCRUMB */}
        <nav style={{ marginBottom: '2.5rem', fontSize: '0.85rem', color: '#61736a' }}>
          <Link href="/" style={{ color: '#61736a', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span style={{ textTransform: 'capitalize' }}>{(product.category || "").replace("-", " ")}</span>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span style={{ color: '#9e7724', fontWeight: 700 }}>{product.name}</span>
        </nav>

        {/* DETAILS SECTION */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3.5rem', marginBottom: '4rem' }}>
          {/* IMAGE PANEL */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(200, 155, 60, 0.25)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '350px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
          }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', maxWidth: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <ProductVisual product={product} />
            </div>
          </div>

          {/* INFORMATION PANEL */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#9e7724',
              marginBottom: '0.5rem',
              display: 'block'
            }}>
              Product Code: {product.code || "1000"}
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 800, marginBottom: '1rem', lineHeight: '1.2', color: '#121a16' }}>
              {product.name}
            </h1>

            {/* PRICING ROW */}
            <div style={{
              fontSize: '1.8rem',
              fontWeight: 800,
              color: '#9e7724',
              paddingBottom: '1.5rem',
              borderBottom: '1px solid rgba(0,0,0,0.08)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'baseline',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <span>{product.price} <small style={{ fontSize: '0.9rem', color: '#61736a', fontWeight: 400 }}>/ {product.unit}</small></span>
              {product.priceKg && product.priceKg !== product.price && (
                <span style={{ fontSize: '1.1rem', color: '#61736a', fontWeight: 400 }}>
                  (1 Kg: {product.priceKg})
                </span>
              )}
            </div>

            <p style={{ color: '#526059', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              {product.fullDesc || product.desc}
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <a 
                href={`https://wa.me/919480517939?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '1rem 2.5rem',
                  background: 'linear-gradient(135deg, #c89b3c, #a67c24)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 15px rgba(200, 155, 60, 0.25)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>Order on WhatsApp</span>
              </a>
              <button
                onClick={() => {
                  addToCart(product);
                  setAddedToCart(true);
                  setTimeout(() => setAddedToCart(false), 1500);
                }}
                style={{
                  padding: '1rem 2rem',
                  border: addedToCart ? '1px solid #107c41' : '1.5px solid #c89b3c',
                  background: addedToCart ? '#107c41' : '#ffffff',
                  color: addedToCart ? '#ffffff' : '#9e7724',
                  borderRadius: '8px',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease'
                }}
              >
                {addedToCart ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* NUTRITIONAL & MEDICAL DETAILS BLOCK */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginBottom: '5rem' }}>
          {/* NUTRITIONAL INFO */}
          {product.nutrition && (
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(200, 155, 60, 0.25)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#9e7724' }}>
                🔬 Nutritional Profile (Per 100g)
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
                <tbody>
                  <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                    <td style={{ padding: '0.75rem 0', color: '#526059' }}>💪 Protein</td>
                    <td style={{ padding: '0.75rem 0', fontWeight: 800, textAlign: 'right', color: '#121a16' }}>{product.nutrition.protein || "Trace"}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                    <td style={{ padding: '0.75rem 0', color: '#526059' }}>🦴 Calcium</td>
                    <td style={{ padding: '0.75rem 0', fontWeight: 800, textAlign: 'right', color: '#121a16' }}>{product.nutrition.calcium || "Trace"}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.75rem 0', color: '#526059' }}>🩸 Iron</td>
                    <td style={{ padding: '0.75rem 0', fontWeight: 800, textAlign: 'right', color: '#121a16' }}>{product.nutrition.iron || "Trace"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* MEDICAL USES & EATING TIP */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {product.medicalUses && (
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#9e7724' }}>
                  ❤️ Scientific & Medical Applications
                </h3>
                <p style={{ color: '#526059', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                  {product.medicalUses}
                </p>
              </div>
            )}

            {product.eatingAdvice && (
              <div style={{
                background: 'rgba(200, 155, 60, 0.08)',
                borderLeft: '4px solid #c89b3c',
                padding: '1.25rem',
                borderRadius: '0 var(--radius-sm) var(--radius-sm) 0'
              }}>
                <h4 style={{ color: '#9e7724', fontWeight: 800, fontSize: '1rem', marginBottom: '0.5rem' }}>
                  💡 Health Consumption Advice
                </h4>
                <p style={{ color: '#526059', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                  {product.eatingAdvice}
                </p>
              </div>
            )}
          </div>

          {/* PRIMARY BENEFITS */}
          {product.benefits && (
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(200, 155, 60, 0.25)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.25rem', color: '#9e7724' }}>
                🌟 Key Body & Health Benefits
              </h3>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, color: '#526059', lineHeight: '2' }}>
                {product.benefits.map((benefit, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>
                    <strong style={{ color: '#121a16' }}>{benefit}</strong> — targeted support for daily metabolic function.
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RELATED PRODUCTS */}
        {similarProducts.length > 0 && (
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '4rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '2.5rem', color: '#121a16' }}>
              Similar Products in <span style={{ color: '#9e7724' }}>{(product.category || "").replace("-", " ")}</span>
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.5rem'
            }}>
              {similarProducts.map((p) => (
                <Link 
                  href={`/products/${p.id}`} 
                  key={p.id}
                  style={{
                    textDecoration: 'none',
                    background: '#ffffff',
                    border: '1px solid rgba(200, 155, 60, 0.25)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    color: '#121a16',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.02)'
                  }}
                >
                  <div>
                    <div style={{ position: 'relative', height: '140px', width: '100%', marginBottom: '1rem', background: '#fafaf7', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                      <ProductVisual product={p} />
                    </div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>{p.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#526059', marginBottom: '1rem' }}>{p.desc}</p>
                  </div>
                  <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 800, color: '#9e7724' }}>{p.price}</span>
                    <span style={{ fontSize: '0.75rem', color: '#61736a' }}>{p.unit}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
