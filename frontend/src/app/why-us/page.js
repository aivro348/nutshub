import SnackQuiz from "@/components/SnackQuiz";
import InteractiveCashew from "@/components/InteractiveCashew";
import PageHeroHeader from "@/components/PageHeroHeader";

export const metadata = {
  title: "Why Us — Direct Sourcing & Freshness",
  description: "Discover why NutsHub jumbo almonds, W180 cashews, and Kashmiri walnuts are rated Bangalore's best dry fruits store.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  const comparisons = [
    {
      feature: "Sourcing & Origin",
      nutshub: "Direct import from select orchards in Kashmir, Iran, California & Afghanistan",
      others: "Mass wholesale channels, unverified origin mixed batches"
    },
    {
      feature: "Processing & Purity",
      nutshub: "100% natural sun-dried, zero chemical glazes or sulfur treatments",
      others: "Often sulfur-treated to artificially enhance color & shine"
    },
    {
      feature: "Crunch & Freshness",
      nutshub: "Triple-layer nitrogen sealed in small fresh batches",
      others: "Stored in open sacks for months before retail packaging"
    },
    {
      feature: "Kernel Size & Sorting",
      nutshub: "Strict Jumbo grading (e.g. W180 Cashews, Mamra Almonds)",
      others: "Mixed size grades, high percentage of broken pieces"
    }
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#fafaf7", color: "#121a16" }}>
      {/* LUXURY HERO HEADER BANNER */}
      <PageHeroHeader
        breadcrumb="HOME / WHY US"
        subtitle="THE NUTSHUB STANDARD OF EXCELLENCE"
        title="The Premium Difference"
        bgImage="/images/hero_products.png"
        showFloatingImages={true}
      />

      {/* COMPARISON TABLE */}
      <section style={{ maxWidth: "1000px", margin: "60px auto 80px", padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <p style={{ color: "#9e7724", textTransform: "uppercase", letterSpacing: "2.5px", fontSize: "0.85rem", fontWeight: 800, margin: "0 0 6px" }}>
            UNCOMPROMISING QUALITY COMPARISON
          </p>
          <h3 style={{ fontSize: "2.2rem", color: "#121a16", fontFamily: "var(--font-display)", margin: 0 }}>
            NutsHub vs. Standard Retailing
          </h3>
          <div className="gold-line" aria-hidden="true" style={{ margin: "1rem auto", width: "60px", height: "3px", backgroundColor: "#c89b3c" }} />
        </div>

        <div style={{
          overflowX: "auto",
          background: "#ffffff",
          border: "1px solid rgba(200, 155, 60, 0.3)",
          borderRadius: "var(--radius-lg)",
          padding: "24px",
          boxShadow: "0 10px 35px rgba(0,0,0,0.04)"
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "#526059" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid rgba(200, 155, 60, 0.4)", color: "#121a16" }}>
                <th style={{ padding: "18px", textAlign: "left", fontSize: "1rem" }}>Feature</th>
                <th style={{ padding: "18px", textAlign: "left", color: "#9e7724", fontSize: "1.05rem", fontWeight: 800 }}>✨ NutsHub Standard</th>
                <th style={{ padding: "18px", textAlign: "left", fontSize: "1rem" }}>Supermarket Average</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <td style={{ padding: "18px", fontWeight: "800", color: "#121a16" }}>{row.feature}</td>
                  <td style={{ padding: "18px", color: "#121a16", fontWeight: 700, background: "rgba(200, 155, 60, 0.05)" }}>✓ {row.nutshub}</td>
                  <td style={{ padding: "18px", fontSize: "0.92rem", color: "#61736a" }}>✕ {row.others}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* INTERACTIVE CASHEW SECTION */}
      <section style={{
        maxWidth: "1000px",
        margin: "0 auto 80px",
        padding: "45px",
        background: "#ffffff",
        border: "1px solid rgba(200, 155, 60, 0.3)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "0 10px 35px rgba(0,0,0,0.04)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h3 style={{ fontSize: "1.9rem", color: "#9e7724", marginBottom: "10px", fontFamily: "var(--font-display)" }}>
            Interactive Cashew Anatomy Guide
          </h3>
          <p style={{ color: "#526059", fontSize: "1rem" }}>
            Hover or tap to dissect the kernel structure and health values of a premium cashew.
          </p>
        </div>
        <InteractiveCashew />
      </section>

      {/* SNACK QUIZ */}
      <section style={{
        maxWidth: "1000px",
        margin: "0 auto 80px",
        padding: "45px",
        background: "#ffffff",
        border: "1px solid rgba(200, 155, 60, 0.3)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "0 10px 35px rgba(0,0,0,0.04)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h3 style={{ fontSize: "1.9rem", color: "#9e7724", marginBottom: "10px", fontFamily: "var(--font-display)" }}>
            Personalized Snack Finder Quiz
          </h3>
          <p style={{ color: "#526059", fontSize: "1rem" }}>
            Answer 3 quick questions to discover your ideal daily dry fruit or nut snack.
          </p>
        </div>
        <SnackQuiz />
      </section>
    </main>
  );
}