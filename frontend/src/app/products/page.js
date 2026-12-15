import Link from "next/link";
import { Suspense } from "react";
import ProductsCatalogClient from "@/components/ProductsCatalogClient";
import PageHeroHeader from "@/components/PageHeroHeader";
import { PRODUCTS } from "@/data/products";

export const metadata = {
  title: "Products — Dry Fruits & Nuts Catalog",
  description: "Explore 90+ jumbo Mamra almonds, W180 cashews, Iranian pistachios, Medjool dates, organic seeds, and exotic dried fruits at NutsHub Bangalore.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const highlights = [
    { icon: "🌰", title: "Grade-A Jumbo Selection", desc: "Handpicked kernel sizes including W180 Cashews & Mamra Almonds." },
    { icon: "🌿", title: "100% Sun-Dried", desc: "No artificial glazes, sulfites, or chemical preservatives." },
    { icon: "📦", title: "Nitrogen Flush Sealed", desc: "Locked crispness, natural oil retention & 12 months shelf life." },
    { icon: "🚚", title: "Same-Day Bangalore Delivery", desc: "Rapid doorstep dispatch across Koramangala & Panathur." },
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#fafaf7", color: "#121a16" }}>
      {/* LUXURY HERO HEADER BANNER */}
      <PageHeroHeader
        breadcrumb="HOME / PRODUCTS"
        subtitle="OUR FULL GOURMET COLLECTION"
        title="Premium Dry Fruits & Nuts Catalog"
        bgImage="/images/hero_products.png"
        showFloatingImages={true}
      />

      {/* HIGHLIGHT QUALITY PILLARS */}
      <section style={{ maxWidth: "1320px", margin: "16px auto 8px", padding: "0 12px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "10px"
        }}>
          {highlights.map((h, i) => (
            <div key={i} style={{
              background: "#ffffff",
              border: "1px solid rgba(200, 155, 60, 0.25)",
              borderRadius: "12px",
              padding: "10px 12px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.02)"
            }}>
              <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{h.icon}</span>
              <div>
                <h4 style={{ fontSize: "0.82rem", color: "#121a16", margin: "0 0 2px", fontWeight: 800 }}>{h.title}</h4>
                <p style={{ fontSize: "0.74rem", color: "#526059", margin: 0, lineHeight: 1.25 }}>{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN PRODUCTS CATALOG WITH AMAZON/FLIPKART FILTERS */}
      <section id="products" style={{ padding: "0 0 40px" }}>
        <Suspense fallback={
          <div style={{ 
            maxWidth: "1320px", 
            margin: "0 auto", 
            padding: "30px 20px 60px" 
          }}>
            {/* Skeleton category pills */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px", overflowX: "auto" }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{
                  width: "120px", height: "38px", borderRadius: "999px",
                  background: "linear-gradient(90deg, #f0ede6 25%, #e8e4dc 50%, #f0ede6 75%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 1.5s ease-in-out infinite",
                  flexShrink: 0
                }} />
              ))}
            </div>
            {/* Skeleton product grid */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", 
              gap: "20px" 
            }}>
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} style={{
                  background: "#ffffff",
                  borderRadius: "16px",
                  border: "1px solid rgba(200, 155, 60, 0.15)",
                  overflow: "hidden"
                }}>
                  <div style={{
                    height: "200px",
                    background: "linear-gradient(90deg, #f0ede6 25%, #e8e4dc 50%, #f0ede6 75%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.5s ease-in-out infinite"
                  }} />
                  <div style={{ padding: "16px" }}>
                    <div style={{ height: "14px", width: "60%", borderRadius: "4px", background: "#eae6de", marginBottom: "10px" }} />
                    <div style={{ height: "12px", width: "90%", borderRadius: "4px", background: "#eae6de", marginBottom: "8px" }} />
                    <div style={{ height: "18px", width: "40%", borderRadius: "4px", background: "#eae6de" }} />
                  </div>
                </div>
              ))}
            </div>
            <style>{`
              @keyframes shimmer {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
              }
            `}</style>
          </div>
        }>
          <ProductsCatalogClient products={PRODUCTS} />
        </Suspense>
      </section>

      {/* GIFT BOX PROMO CTA */}
      <section style={{ maxWidth: "1200px", margin: "0 auto 80px", padding: "0 20px" }}>
        <div style={{
          background: "#ffffff",
          border: "1px solid rgba(200, 155, 60, 0.35)",
          borderRadius: "var(--radius-lg)",
          padding: "50px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "30px",
          boxShadow: "0 10px 35px rgba(0,0,0,0.04)"
        }}>
          <div style={{ maxWidth: "600px" }}>
            <span style={{ color: "#9e7724", fontSize: "0.82rem", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase" }}>
              LOOKING FOR FESTIVE & CORPORATE GIFTING?
            </span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", color: "#121a16", margin: "10px 0 15px", lineHeight: 1.2 }}>
              Build Your Custom Dry Fruit Gift Box
            </h3>
            <p style={{ color: "#526059", fontSize: "1rem", lineHeight: 1.6, margin: 0 }}>
              Select custom compartments (2x2, 2x3, or 3x3 grid), choose your dry fruit mix, and calculate pricing with direct WhatsApp ordering.
            </p>
          </div>
          <Link href="/gift-box" style={{
            padding: "16px 36px",
            fontSize: "0.95rem",
            borderRadius: "8px",
            whiteSpace: "nowrap",
            background: "linear-gradient(135deg, #c89b3c 0%, #a67c24 100%)",
            color: "#ffffff",
            fontWeight: 800,
            textDecoration: "none",
            boxShadow: "0 4px 15px rgba(200, 155, 60, 0.25)"
          }}>
            Build Custom Box 🎁
          </Link>
        </div>
      </section>
    </main>
  );
}