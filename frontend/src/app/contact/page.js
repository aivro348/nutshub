import ContactForm from "@/components/ContactForm";
import PageHeroHeader from "@/components/PageHeroHeader";

export const metadata = {
  title: "Contact Us & Store Locations | NutsHub Bangalore",
  description: "Visit NutsHub at our Koramangala and Panathur branches in Bangalore, or contact us for home delivery & custom gift box orders."
};

const BRANCHES = [
  {
    name: "Koramangala Branch",
    tag: "Branch 1",
    address: "36/1, 1st Main Rd, below Seva In Action, S.T. Bed, 4th Block, Koramangala, Bengaluru, Karnataka 560034",
    phone: "094821 69835",
    phoneUrl: "tel:+919482169835",
    whatsappUrl: "https://wa.me/919482169835?text=Hi%20NutsHub%20Koramangala!%20I%20have%20an%20inquiry.",
    mapsUrl: "https://share.google/g8rmWdjaXBd2Sdy7W",
    image: "/images/store_koramangala.png"
  },
  {
    name: "Kadubeesanahalli / Panathur Branch",
    tag: "Branch 2",
    address: "Vaswani Reserve 84/2, Panathur Main Road, Kadubeesanahalli, Bengaluru, Karnataka 560103",
    phone: "094805 17939",
    phoneUrl: "tel:+919480517939",
    whatsappUrl: "https://wa.me/919480517939?text=Hi%20NutsHub%20Panathur!%20I%20have%20an%20inquiry.",
    mapsUrl: "https://share.google/v46ZsGxUA0ORQTGeJ",
    image: "/images/store_panathur.png"
  }
];

export default function ContactPage() {
  const contactDetails = [
    {
      icon: "📞",
      title: "Store Contact Numbers",
      lines: [
        "Koramangala: 094821 69835",
        "Kadubeesanahalli: 094805 17939"
      ]
    },
    {
      icon: "✉️",
      title: "Email Support",
      lines: ["hello@nutshub.online", "corporate@nutshub.online"]
    },
    {
      icon: "🕒",
      title: "Store Timings",
      lines: ["Monday - Sunday", "10:00 AM - 10:00 PM"]
    },
    {
      icon: "🚚",
      title: "Delivery Options",
      lines: ["Same-Day Delivery in Bangalore", "Pan-India Shipping Available"]
    }
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#fafaf7", color: "#121a16" }}>
      {/* LUXURY HERO HEADER BANNER */}
      <PageHeroHeader
        breadcrumb="HOME / CONTACT"
        subtitle="GET IN TOUCH"
        title="Visit Our Stores in Bangalore"
        bgImage="/images/hero_products.png"
      />

      {/* STORE BRANCHES GRID */}
      <section style={{ maxWidth: "1200px", margin: "60px auto", padding: "0 20px" }}>
        <h3 style={{ fontSize: "1.7rem", color: "#9e7724", marginBottom: "25px", textAlign: "center", fontWeight: 800, fontFamily: "var(--font-display)" }}>
          🏬 Our Official Store Locations & Direct Lines
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "25px" }}>
          {BRANCHES.map((branch, idx) => (
            <div key={idx} style={{
              background: "#ffffff",
              border: "1px solid rgba(200, 155, 60, 0.25)",
              borderRadius: "16px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 10px 30px rgba(0,0,0,0.04)"
            }}>
              {/* Store Photo Banner Header */}
              <div style={{ position: "relative", height: "300px", background: "linear-gradient(135deg, #0b2b1d 0%, #164e37 100%)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img 
                  src={branch.image} 
                  alt="" 
                  aria-hidden="true"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(20px) brightness(0.45)", transform: "scale(1.15)" }}
                />
                <img 
                  src={branch.image} 
                  alt={`${branch.name} Front`} 
                  style={{ position: "relative", zIndex: 2, height: "100%", width: "auto", maxHeight: "100%", objectFit: "contain", display: "block" }}
                />
                <div style={{ position: "absolute", bottom: "12px", left: "12px", right: "12px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 5 }}>
                  <span style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1.5px", color: "#ffffff", background: "#0b2b1d", border: "1px solid #c89b3c", padding: "4px 12px", borderRadius: "4px" }}>
                    {branch.tag} BOUTIQUE
                  </span>
                  <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "#121a16", background: "rgba(255, 255, 255, 0.92)", padding: "4px 10px", borderRadius: "4px", border: "1px solid rgba(200, 155, 60, 0.3)" }}>
                    📍 OFFICIAL STORE FRONT
                  </span>
                </div>
              </div>

              {/* Store Info Content */}
              <div style={{ padding: "25px", display: "flex", flexDirection: "column", flex: 1 }}>
                <h4 style={{ fontSize: "1.4rem", color: "#0b2b1d", margin: "0 0 10px", fontWeight: 800, fontFamily: "var(--font-display)" }}>
                  {branch.name}
                </h4>
                <p style={{ color: "#526059", fontSize: "0.92rem", lineHeight: "1.6", margin: "0 0 14px" }}>
                  📍 {branch.address}
                </p>
                <div style={{ marginBottom: "20px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                  <a
                    href={branch.phoneUrl}
                    style={{ color: "#9e7724", fontWeight: "800", textDecoration: "none", fontSize: "0.95rem" }}
                  >
                    📞 {branch.phone}
                  </a>
                  <span>•</span>
                  <a
                    href={branch.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#107c41", fontWeight: "800", textDecoration: "none", fontSize: "0.9rem" }}
                  >
                    💬 WhatsApp Chat
                  </a>
                </div>

                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    marginTop: "auto",
                    padding: "12px 24px",
                    fontSize: "0.88rem",
                    borderRadius: "8px",
                    textDecoration: "none",
                    textAlign: "center",
                    background: "linear-gradient(135deg, #c89b3c 0%, #a67c24 100%)",
                    color: "#ffffff",
                    fontWeight: 800,
                    boxShadow: "0 4px 15px rgba(200, 155, 60, 0.2)"
                  }}
                >
                  Get Google Maps Directions ➔
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT DETAILS & FORM GRID */}
      <section style={{ maxWidth: "1200px", margin: "0 auto 80px", padding: "0 20px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px"
        }}>
          {/* LEFT: Details cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {contactDetails.map((detail, idx) => (
              <div key={idx} style={{
                background: "#ffffff",
                border: "1px solid rgba(200, 155, 60, 0.25)",
                borderRadius: "var(--radius-lg)",
                padding: "25px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.03)"
              }}>
                <div style={{ fontSize: "1.8rem" }}>{detail.icon}</div>
                <h3 style={{ fontSize: "1.1rem", color: "#9e7724", margin: 0, fontWeight: 800 }}>{detail.title}</h3>
                <div style={{ color: "#526059", fontSize: "0.9rem", lineHeight: "1.5" }}>
                  {detail.lines.map((line, lidx) => <p key={lidx} style={{ margin: 0 }}>{line}</p>)}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Contact form */}
          <ContactForm />
        </div>
      </section>
    </main>
  );
}