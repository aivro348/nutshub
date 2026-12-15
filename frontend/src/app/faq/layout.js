export const metadata = {
  title: "Frequently Asked Questions — Delivery, Storage & Corporate Gifting",
  description: "Answers to common questions about NutsHub Bangalore 30-45 minute delivery, nitrogen-flushed freshness packaging, Kashmiri Mamra almonds, and corporate dry fruit gift boxes.",
  alternates: { canonical: "/faq" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where are NutsHub stores located in Bangalore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NutsHub has two flagship stores in Bengaluru: Panathur Main Road (Vaswani Reserve 84/2, Kadubeesanahalli, 560103) and Koramangala 4th Block (36/1, 1st Main Rd, S.T. Bed, 560034), open daily 10:00 AM to 10:00 PM."
      }
    },
    {
      "@type": "Question",
      "name": "How fast does NutsHub deliver in Bangalore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NutsHub offers 30 to 45 minute express delivery across Panathur, Kadubeesanahalli, Bellandur, Marathahalli, Koramangala, Indiranagar, and HSR Layout, with free delivery on orders above ₹5,000."
      }
    },
    {
      "@type": "Question",
      "name": "Does NutsHub offer custom and corporate dry fruit gift boxes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, NutsHub offers bespoke festive and corporate dry fruit gift boxes with custom assortments of Mamra almonds, W180 cashews, Iranian pistachios, and Medjool dates."
      }
    }
  ]
};

export default function FAQLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      {children}
    </>
  );
}

