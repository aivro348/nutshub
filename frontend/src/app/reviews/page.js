import TestimonialCarousel from "@/components/TestimonialCarousel";
import PageHeroHeader from "@/components/PageHeroHeader";

export const metadata = {
  title: "Reviews — Verified Bangalore Customers",
  description: "Read 5,000+ verified customer reviews for NutsHub dry fruits, jumbo cashews, Mamra almonds, and same-day delivery in Bangalore.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const stats = [
    { value: "4.9★", label: "Average Rating" },
    { value: "5,000+", label: "Happy Customers" },
    { value: "98%", label: "Repeat Orders" },
    { value: "100%", label: "Freshness Guaranteed" }
  ];

  const reviewGrid = [
    {
      stars: "★★★★★",
      quote: "The quality of almonds and cashews from NutsHub is unmatched. They are always fresh, crunchy, and full of flavour. My go-to store for all dry fruits now!",
      author: "Priya Sharma",
      role: "Panathur, Bangalore",
      verified: true
    },
    {
      stars: "★★★★★",
      quote: "Absolutely blown away by the size of the W180 Cashews. They are huge, buttery, and clean. Unlike normal supermarkets, there are no broken parts.",
      author: "Vikram Mehta",
      role: "Koramangala, Bangalore",
      verified: true
    },
    {
      stars: "★★★★★",
      quote: "The Mamra almonds are fantastic! High oil contents are visible when you soak them. Highly recommend for kids' morning diet.",
      author: "Meenakshi Iyer",
      role: "Indiranagar, Bangalore",
      verified: true
    },
    {
      stars: "★★★★★",
      quote: "Excellent packaging! Saffawi dates arrived fresh and chewy. The custom gift box builder made my corporate gifts process incredibly easy.",
      author: "Sanjay Sen",
      role: "Whitefield, Bangalore",
      verified: true
    },
    {
      stars: "★★★★★",
      quote: "Very nice dry fruits. The Pista Iran shell ones are nicely roasted and salted. Fast doorstep delivery inside Bangalore.",
      author: "Rohan Das",
      role: "Bellandur, Bangalore",
      verified: true
    },
    {
      stars: "★★★★★",
      quote: "Been buying pumpkin and flax seeds here for months. Clean, plain, and perfect for health shakes.",
      author: "Dr. K. Srinivas",
      role: "HSR Layout, Bangalore",
      verified: true
    }
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#fafaf7", color: "#121a16" }}>
      {/* LUXURY HERO HEADER BANNER */}
      <PageHeroHeader
        breadcrumb="HOME / REVIEWS"
        subtitle="5,000+ VERIFIED BANGALORE HOUSEHOLDS"
        title="Loved Across Bangalore"
        bgImage="/images/hero_products.png"
        showFloatingImages={true}
      />

      {/* STATS COUNT */}
      <section style={{ maxWidth: "1000px", margin: "50px auto 40px", padding: "0 20px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
          textAlign: "center"
        }}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{
              background: "#ffffff",
              border: "1px solid rgba(200, 155, 60, 0.25)",
              borderRadius: "var(--radius-lg)",
              padding: "24px 20px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.03)"
            }}>
              <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "#9e7724", marginBottom: "4px", fontFamily: "var(--font-display)" }}>{stat.value}</div>
              <div style={{ fontSize: "0.82rem", color: "#526059", textTransform: "uppercase", letterSpacing: "1.5px", fontWeight: 800 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED CAROUSEL */}
      <section style={{ maxWidth: "850px", margin: "60px auto 80px", padding: "0 20px" }}>
        <h3 style={{ fontSize: "1.9rem", textAlign: "center", marginBottom: "30px", color: "#9e7724", fontFamily: "var(--font-display)", fontWeight: 800 }}>
          Featured Customer Stories
        </h3>
        <TestimonialCarousel />
      </section>

      {/* REVIEW GRID */}
      <section style={{ maxWidth: "1250px", margin: "0 auto 80px", padding: "0 20px" }}>
        <h3 style={{ fontSize: "1.9rem", textAlign: "center", marginBottom: "40px", fontFamily: "var(--font-display)", color: "#121a16" }}>
          Verified Customer Ratings
        </h3>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "30px"
        }}>
          {reviewGrid.map((review, idx) => (
            <div key={idx} style={{
              background: "#ffffff",
              border: "1px solid rgba(200, 155, 60, 0.25)",
              borderRadius: "var(--radius-lg)",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 10px 30px rgba(0,0,0,0.03)"
            }}>
              <div>
                <div style={{ color: "#c89b3c", fontSize: "1.1rem", marginBottom: "14px", letterSpacing: "2px" }}>{review.stars}</div>
                <p style={{ color: "#33413b", fontSize: "0.98rem", lineHeight: "1.65", fontStyle: "italic", marginBottom: "20px" }}>
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "15px" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1rem", color: "#121a16" }}>{review.author}</div>
                  <div style={{ fontSize: "0.8rem", color: "#9e7724" }}>{review.role}</div>
                </div>
                {review.verified && (
                  <span style={{ fontSize: "0.72rem", background: "rgba(16, 124, 65, 0.1)", border: "1px solid rgba(16, 124, 65, 0.25)", color: "#107c41", padding: "4px 10px", borderRadius: "999px", fontWeight: 800 }}>
                    ✓ Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}