"use client";

import { useState } from "react";
import Link from "next/link";

export default function CraftsmanshipSection() {
  const [activeTab, setActiveTab] = useState("mamra");

  const HEALTH_GUIDE = [
    {
      id: "mamra",
      name: "Kashmiri Mamra Almonds",
      icon: "👑",
      calories: "579 kcal / 100g",
      servingCal: "~35 kcal (6 almonds)",
      image: "/images/almond_mamra.png",
      tagline: "High-Altitude Neural & Brain Fuel",
      macros: [
        { label: "Protein", val: "21.1g" },
        { label: "Almond Oil", val: "54.2g" },
        { label: "Vitamin E", val: "25.6mg" },
        { label: "Calcium", val: "264mg" }
      ],
      benefits: [
        "Boosts neural memory & cognitive concentration",
        "Reduces LDL (bad) cholesterol & protects heart arteries",
        "Deeply nourishes skin & hair with natural almond oils",
        "Slow-release glycemic energy for diabetics"
      ],
      ayurvedicAdvice: "Soak 5-6 Mamra almonds overnight, peel in the morning, and consume with warm milk."
    },
    {
      id: "cashews",
      name: "King W180 Cashews",
      icon: "🧈",
      calories: "553 kcal / 100g",
      servingCal: "~45 kcal (8 kernels)",
      image: "/images/cashew_180.png",
      tagline: "Heart-Healthy Creamy Mineral Vault",
      macros: [
        { label: "Protein", val: "18.2g" },
        { label: "Magnesium", val: "292mg" },
        { label: "Zinc", val: "5.8mg" },
        { label: "Iron", val: "6.7mg" }
      ],
      benefits: [
        "Strengthens bone density & muscular stamina",
        "Magnesium prevents muscle cramps & anxiety",
        "Promotes healthy red blood cell production",
        "Zero cholesterol with heart-protective oleic acid"
      ],
      ayurvedicAdvice: "Enjoy raw or light dry-roasted mid-afternoon for sustained physical endurance."
    },
    {
      id: "pista",
      name: "Iranian Emerald Pistachios",
      icon: "🥜",
      calories: "562 kcal / 100g",
      servingCal: "~160 kcal (30 shells)",
      image: "/images/pista_iran.png",
      tagline: "Antioxidant & Vision Shield",
      macros: [
        { label: "Protein", val: "20.2g" },
        { label: "Dietary Fiber", val: "10.6g" },
        { label: "Vitamin B6", val: "1.7mg" },
        { label: "Potassium", val: "1025mg" }
      ],
      benefits: [
        "Lutein & Zeaxanthin protect eye vision & reduce blue-light strain",
        "Supports gut digestive microbiome & healthy metabolism",
        "Regulates blood pressure with high natural potassium",
        "High satiety nut ideal for healthy weight management"
      ],
      ayurvedicAdvice: "Consume 15-20 kernels daily as a pre-workout or evening energy snack."
    },
    {
      id: "raisins",
      name: "Afghan Kishmish & Dates",
      icon: "🍇",
      calories: "299 kcal / 100g",
      servingCal: "~42 kcal (15 kishmish)",
      image: "/images/afgan_kishmish_custom.png",
      tagline: "Pure Bio-Available Iron & Digestives",
      macros: [
        { label: "Natural Sugar", val: "65g" },
        { label: "Iron", val: "2.6mg" },
        { label: "Potassium", val: "749mg" },
        { label: "Fiber", val: "4.5g" }
      ],
      benefits: [
        "Fights anemia and boosts hemoglobin levels naturally",
        "Stimulates healthy bowel digestive motility",
        "Natural electrolyte replenisher after workouts",
        "Rich in polyphenols for liver detoxification"
      ],
      ayurvedicAdvice: "Soak 10 raisins in water overnight; drink the infused water and chew raisins in the morning."
    },
    {
      id: "moringa",
      name: "Organic Moringa Powder",
      icon: "🌿",
      calories: "205 kcal / 100g",
      servingCal: "~10 kcal (1 tsp / 5g)",
      image: "/images/moringa_powder.png",
      tagline: "Ayurvedic Miracle Superfood Detox",
      macros: [
        { label: "Iron", val: "28mg" },
        { label: "Calcium", val: "2000mg" },
        { label: "Protein", val: "27g" },
        { label: "Vitamin C", val: "15.7mg" }
      ],
      benefits: [
        "7x more Vitamin C than oranges & 17x more Calcium than milk",
        "Potent anti-inflammatory that supports joint flexibility",
        "Regulates blood sugar levels & curbs appetite cravings",
        "Natural daily liver & cellular blood purifier"
      ],
      ayurvedicAdvice: "Mix 1 teaspoon into warm water, green tea, or morning smoothies daily."
    },
    {
      id: "seeds",
      name: "Superfood Seeds & Walnuts",
      icon: "🌱",
      calories: "559 kcal / 100g",
      servingCal: "~140 kcal (2 tbsp mix)",
      image: "/images/seeds_mix_custom.png",
      tagline: "Plant Omega-3 & Anti-Inflammatory Blend",
      macros: [
        { label: "Omega-3 (ALA)", val: "9.1g" },
        { label: "Protein", val: "19.5g" },
        { label: "Magnesium", val: "392mg" },
        { label: "Fiber", val: "18.2g" }
      ],
      benefits: [
        "Omega-3 fatty acids preserve cardiac artery elasticity",
        "Zinc & Selenium boost immune defense & hormone balance",
        "Promotes glowing skin texture & scalp hair roots",
        "Keeps hunger full for 4+ hours with rich dietary fiber"
      ],
      ayurvedicAdvice: "Sprinkle 2 tablespoons over yogurt, salads, or oatmeal every morning."
    }
  ];

  const current = HEALTH_GUIDE.find(item => item.id === activeTab) || HEALTH_GUIDE[0];

  return (
    <section className="health-science-section" id="nutrition-science">
      <div className="health-container">
        {/* Section Header */}
        <div className="health-header">
          <span className="health-badge">✦ NUTRITIONAL SCIENCE &amp; AYURVEDIC WELLNESS</span>
          <h2 className="health-title">
            Calorie Guide &amp; <em>Health Benefits</em>
          </h2>
          <div className="health-divider">
            <span className="hdiv-line" />
            <span className="hdiv-gem">◆</span>
            <span className="hdiv-line" />
          </div>
          <p className="health-lead">
            Every dry fruit at NutsHub is lab-verified for kernel purity, high natural oil retention, and bio-available vitamins. Explore calories &amp; clinical health benefits below:
          </p>
        </div>

        {/* Interactive Category Tabs Bar */}
        <div className="health-tabs-wrapper">
          <div className="health-tabs">
            {HEALTH_GUIDE.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`tab-btn ${activeTab === item.id ? "active" : ""}`}
              >
                <span className="tab-icon">{item.icon}</span>
                <span className="tab-name">{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Stage Card */}
        <div className="health-stage">
          {/* Left Column: Visual Product Showcase */}
          <div className="stage-visual">
            <div className="visual-card">
              <span className="cal-badge">⚡ {current.calories}</span>
              <div className="img-stage">
                <img src={current.image} alt={current.name} className="product-img" loading="lazy" decoding="async" />
              </div>
              <div className="cal-breakdown">
                <span className="cal-serving">Serving Est: <strong>{current.servingCal}</strong></span>
              </div>
            </div>

            <div className="ayurvedic-box">
              <span className="ayur-tag">🌿 AYURVEDIC CONSUMPTION ADVICE</span>
              <p className="ayur-text">{current.ayurvedicAdvice}</p>
            </div>
          </div>

          {/* Right Column: Nutrition & Benefits Breakdown */}
          <div className="stage-details">
            <div className="details-header">
              <span className="det-tagline">{current.tagline}</span>
              <h3 className="det-name">{current.name}</h3>
            </div>

            {/* Macros Grid */}
            <div className="macros-grid">
              {current.macros.map((m, idx) => (
                <div key={idx} className="macro-card">
                  <span className="macro-val">{m.val}</span>
                  <span className="macro-lbl">{m.label}</span>
                </div>
              ))}
            </div>

            {/* Health Benefits Checklist */}
            <div className="benefits-list">
              <h4 className="benefits-title">Key Health &amp; Medicinal Benefits:</h4>
              <ul>
                {current.benefits.map((benefit, i) => (
                  <li key={i} className="benefit-item">
                    <span className="check-icon">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="stage-actions">
              <Link href={`/products?category=${current.id === "mamra" ? "almonds-nuts" : current.id === "cashews" ? "cashews" : current.id === "pista" ? "pistachios-walnuts" : current.id === "raisins" ? "raisins-dates" : current.id === "moringa" ? "spices-herbs" : "seeds-mixes"}`} className="btn-buy-reserve">
                ORDER {current.name.toUpperCase()} 🛒
              </Link>
              <Link href="/products" className="btn-all-catalog">
                EXPLORE ALL PRODUCTS ➔
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .health-science-section {
          padding: 5.5rem 2rem;
          background: linear-gradient(180deg, #f4f2ec 0%, #fafaf7 50%, #f4f2ec 100%);
          color: #121a16;
          position: relative;
        }

        .health-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .health-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 2.5rem;
        }

        .health-badge {
          font-size: 0.72rem;
          letter-spacing: 2.5px;
          color: #8b6508;
          font-weight: 800;
        }

        .health-title {
          font-family: var(--font-display);
          font-size: clamp(2.2rem, 4vw, 3.4rem);
          font-weight: 400;
          color: #121a16;
          line-height: 1.15;
          margin: 0.5rem 0 0.75rem;
        }

        .health-title em {
          color: #b8860b;
          font-style: italic;
        }

        .health-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .hdiv-line {
          width: 45px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200, 155, 60, 0.5), transparent);
        }
        .hdiv-gem {
          font-size: 0.5rem;
          color: #c89b3c;
        }

        .health-lead {
          font-size: 0.98rem;
          color: #526059;
          line-height: 1.65;
        }

        /* Tabs Bar */
        .health-tabs-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 2.5rem;
          overflow-x: auto;
          scrollbar-width: thin;
        }

        .health-tabs {
          display: flex;
          gap: 0.5rem;
          padding: 0.4rem;
          background: #ffffff;
          border: 1.5px solid rgba(200, 155, 60, 0.25);
          border-radius: 100px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.03);
        }

        .tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.25rem;
          background: transparent;
          border: none;
          border-radius: 100px;
          font-family: var(--font-body);
          font-size: 0.88rem;
          font-weight: 700;
          color: #526059;
          cursor: pointer;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .tab-btn:hover {
          color: #8b6508;
          background: rgba(200, 155, 60, 0.08);
        }

        .tab-btn.active {
          background: linear-gradient(135deg, #0b2b1d 0%, #164e37 100%);
          color: #ffffff;
          box-shadow: 0 4px 16px rgba(11, 43, 29, 0.25);
        }

        .tab-icon {
          font-size: 1rem;
        }

        /* Main Stage Grid */
        .health-stage {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 2.5rem;
          background: #ffffff;
          border: 1.5px solid rgba(200, 155, 60, 0.25);
          border-radius: 24px;
          padding: 2.5rem;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.04);
        }

        /* Left Visual Stage */
        .stage-visual {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .visual-card {
          position: relative;
          background: linear-gradient(145deg, #fafaf7 0%, #f0eee9 100%);
          border: 1px solid rgba(200, 155, 60, 0.2);
          border-radius: 18px;
          padding: 1.5rem;
          text-align: center;
        }

        .cal-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #0b2b1d;
          border: 1px solid #c89b3c;
          color: #f5d078;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 0.3rem 0.75rem;
          border-radius: 50px;
        }

        .img-stage {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 1rem 0;
        }

        .product-img {
          max-height: 180px;
          object-fit: contain;
          filter: drop-shadow(0 12px 25px rgba(0, 0, 0, 0.12));
          transition: transform 0.4s ease;
        }

        .visual-card:hover .product-img {
          transform: scale(1.08) rotate(2deg);
        }

        .cal-breakdown {
          padding-top: 0.85rem;
          border-top: 1px solid rgba(200, 155, 60, 0.2);
          font-size: 0.85rem;
          color: #526059;
        }

        .cal-breakdown strong {
          color: #0b2b1d;
        }

        .ayurvedic-box {
          background: linear-gradient(135deg, #0b2b1d 0%, #164e37 100%);
          border-radius: 16px;
          padding: 1.25rem 1.4rem;
          color: #ffffff;
        }

        .ayur-tag {
          font-size: 0.65rem;
          letter-spacing: 1.5px;
          color: #f5d078;
          font-weight: 800;
          display: block;
          margin-bottom: 0.4rem;
        }

        .ayur-text {
          font-family: var(--font-fancy);
          font-size: 0.88rem;
          line-height: 1.55;
          color: #e5dfd3;
          margin: 0;
          font-style: italic;
        }

        /* Right Details Stage */
        .stage-details {
          display: flex;
          flex-direction: column;
        }

        .det-tagline {
          font-size: 0.75rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #8b6508;
          font-weight: 800;
        }

        .det-name {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          color: #0b2b1d;
          margin: 0.2rem 0 1.25rem;
        }

        /* Macros Grid */
        .macros-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.85rem;
          margin-bottom: 1.75rem;
        }

        .macro-card {
          background: #fafaf7;
          border: 1px solid rgba(200, 155, 60, 0.25);
          border-radius: 12px;
          padding: 0.85rem 0.5rem;
          text-align: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.02);
        }

        .macro-val {
          display: block;
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 900;
          color: #0b2b1d;
        }

        .macro-lbl {
          font-size: 0.72rem;
          color: #526059;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Benefits List */
        .benefits-list {
          margin-bottom: 2rem;
        }

        .benefits-title {
          font-size: 0.95rem;
          font-weight: 800;
          color: #121a16;
          margin-bottom: 0.85rem;
        }

        .benefits-list ul {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .benefit-item {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.92rem;
          color: #38453f;
          line-height: 1.5;
        }

        .check-icon {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: rgba(16, 124, 65, 0.12);
          color: #107c41;
          font-weight: 900;
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* Stage Actions */
        .stage-actions {
          display: flex;
          gap: 1rem;
          margin-top: auto;
          flex-wrap: wrap;
        }

        .btn-buy-reserve {
          padding: 0.9rem 1.8rem;
          background: linear-gradient(135deg, #c89b3c 0%, #a67c24 100%);
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 1px;
          border-radius: 8px;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(200, 155, 60, 0.25);
          transition: all 0.3s ease;
        }

        .btn-buy-reserve:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(200, 155, 60, 0.4);
        }

        .btn-all-catalog {
          padding: 0.9rem 1.6rem;
          background: #ffffff;
          border: 1.5px solid rgba(200, 155, 60, 0.35);
          color: #8b6508;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 1px;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-all-catalog:hover {
          background: rgba(200, 155, 60, 0.1);
          border-color: #c89b3c;
        }

        @media (max-width: 992px) {
          .health-stage {
            grid-template-columns: 1fr;
          }
          .macros-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}

