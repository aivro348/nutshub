import { Suspense } from "react";
import Script from "next/script";
import "./globals.css";
import StyledJsxRegistry from "./registry";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CursorGlow from "@/components/CursorGlow";
import WhatsAppButton from "@/components/WhatsAppButton";
import GoogleAnalyticsPageView from "@/components/GoogleAnalyticsPageView";

export const metadata = {
  metadataBase: new URL("https://www.nutshub.online"),
  title: {
    default: "NutsHub — Premium Dry Fruits, Exotic Nuts & Gift Boxes | Bangalore",
    template: "%s | NutsHub"
  },
  description: "NutsHub is Bangalore's premier dry fruit and nut boutique in Panathur & Koramangala. Shop Kashmiri Mamra almonds, W180 king cashews, Iranian pistachios, Medjool dates, saffron & luxury gift boxes with 30-minute Bangalore delivery.",
  keywords: [
    "NutsHub",
    "NutsHub Bangalore",
    "NutsHub Panathur",
    "NutsHub Koramangala",
    "dry fruits Bangalore",
    "premium dry fruits online",
    "Mamra almonds",
    "W180 cashews",
    "Iranian pistachios",
    "Medjool dates",
    "dry fruit gift boxes Bangalore"
  ],
  authors: [{ name: "NutsHub" }],
  creator: "NutsHub",
  publisher: "NutsHub",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  verification: {
    google: "3a4AnKGhjpOrKWnt67PaeTDVBtF5Hh8NQTjn4EPzPec",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" }
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "NutsHub — Premium Dry Fruits & Nuts | Panathur, Bangalore",
    description: "NutsHub is one of the leading dry fruit and nut retailers in Panathur, Bangalore. Handpicked, naturally dried, premium almonds, cashews, pistachios, walnuts, and dates.",
    url: "https://www.nutshub.online",
    siteName: "NutsHub",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "NutsHub Premium Dry Fruits and Nuts",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NutsHub — Premium Dry Fruits & Nuts | Panathur, Bangalore",
    description: "NutsHub is one of the leading dry fruit and nut retailers in Panathur, Bangalore.",
    images: ["/images/hero.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="3a4AnKGhjpOrKWnt67PaeTDVBtF5Hh8NQTjn4EPzPec" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        
        {/* Resource Hints & Preloads for Lightning-Fast FCP/LCP */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        
        {/* Preload Critical Hero LCP Images */}
        <link rel="preload" href="/images/hero_bg_mamra.png" as="image" />
        <link rel="preload" href="/images/almond_mamra.png" as="image" />

        <link 
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Cinzel+Decorative:wght@700;900&family=Italiana&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Syne:wght@400..800&display=swap" 
          rel="stylesheet" 
        />
        <style dangerouslySetInnerHTML={{ __html: `
          html, body { background-color: #fafaf7 !important; text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; }
          .loading-screen {
            position: fixed !important;
            inset: 0 !important;
            z-index: 999999 !important;
            background: #fafaf7 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.4s ease !important;
            pointer-events: auto;
          }
          .loading-screen.fade-out {
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
          }
          .hero-float-img, .hero-sub-float { opacity: 0.75; }
          @media (max-width: 768px) {
            .hero-float-img, .hero-sub-float { display: none !important; }
          }
        ` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.nutshub.online/#organization",
                  "name": "NutsHub",
                  "alternateName": ["NutsHub Dry Fruits", "NutsHub Bangalore"],
                  "url": "https://www.nutshub.online",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://www.nutshub.online/images/nutshub.jpg"
                  },
                  "image": "https://www.nutshub.online/images/hero.png",
                  "description": "NutsHub is Bangalore's luxury dry fruit, exotic nut, spice, and custom gift box atelier with flagship stores in Panathur and Koramangala.",
                  "telephone": "+91-9480517939",
                  "areaServed": {
                    "@type": "City",
                    "name": "Bengaluru"
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+91-9480517939",
                    "contactType": "customer service",
                    "areaServed": "IN",
                    "availableLanguage": ["English", "Hindi", "Kannada"]
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.nutshub.online/#website",
                  "url": "https://www.nutshub.online",
                  "name": "NutsHub",
                  "publisher": { "@id": "https://www.nutshub.online/#organization" },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://www.nutshub.online/products?search={search_term_string}",
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "ItemList",
                  "@id": "https://www.nutshub.online/#sitelinks",
                  "name": "Quick Links",
                  "itemListElement": [
                    { "@type": "SiteNavigationElement", "position": 1, "name": "Home", "description": "NutsHub flagship dry fruits, nuts, and gift boxes in Bangalore.", "url": "https://www.nutshub.online/" },
                    { "@type": "SiteNavigationElement", "position": 2, "name": "Products", "description": "Explore 90+ Mamra almonds, W180 cashews, pistachios, dates & spices.", "url": "https://www.nutshub.online/products" },
                    { "@type": "SiteNavigationElement", "position": 3, "name": "Gift Boxes", "description": "Build custom corporate and festive dry fruit gift hampers.", "url": "https://www.nutshub.online/gift-box" },
                    { "@type": "SiteNavigationElement", "position": 4, "name": "About Us", "description": "Visit our Panathur and Koramangala flagship dry fruit showrooms.", "url": "https://www.nutshub.online/about" },
                    { "@type": "SiteNavigationElement", "position": 5, "name": "Why Us", "description": "Direct orchard sourcing, nitrogen-flushed freshness & 30-min delivery.", "url": "https://www.nutshub.online/why-us" },
                    { "@type": "SiteNavigationElement", "position": 6, "name": "FAQs", "description": "Answers on Bangalore delivery, storage, quality & bulk gifting.", "url": "https://www.nutshub.online/faq" },
                    { "@type": "SiteNavigationElement", "position": 7, "name": "Reviews", "description": "Read verified customer reviews from Bengaluru dry fruit lovers.", "url": "https://www.nutshub.online/reviews" }
                  ]
                },
                {
                  "@type": "GroceryStore",
                  "@id": "https://www.nutshub.online/#panathur",
                  "name": "NutsHub — Panathur Flagship Store",
                  "parentOrganization": { "@id": "https://www.nutshub.online/#organization" },
                  "url": "https://www.nutshub.online/about",
                  "image": "https://www.nutshub.online/images/store_panathur.png",
                  "telephone": "+91-9480517939",
                  "priceRange": "₹₹",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Vaswani Reserve 84/2, Panathur Main Road, Kadubeesanahalli",
                    "addressLocality": "Bengaluru",
                    "addressRegion": "Karnataka",
                    "postalCode": "560103",
                    "addressCountry": "IN"
                  },
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                    "opens": "10:00",
                    "closes": "22:00"
                  }
                },
                {
                  "@type": "GroceryStore",
                  "@id": "https://www.nutshub.online/#koramangala",
                  "name": "NutsHub — Koramangala Store",
                  "parentOrganization": { "@id": "https://www.nutshub.online/#organization" },
                  "url": "https://www.nutshub.online/about",
                  "image": "https://www.nutshub.online/images/store_koramangala.png",
                  "telephone": "+91-9480517939",
                  "priceRange": "₹₹",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "36/1, 1st Main Rd, below Seva In Action, S.T. Bed, 4th Block, Koramangala",
                    "addressLocality": "Bengaluru",
                    "addressRegion": "Karnataka",
                    "postalCode": "560034",
                    "addressCountry": "IN"
                  },
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                    "opens": "10:00",
                    "closes": "22:00"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Non-blocking Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9R25BZ3DC4"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9R25BZ3DC4', {
                send_page_view: true,
                cookie_flags: 'max-age=7200;secure;samesite=none'
              });
            `
          }}
        />
        <Suspense fallback={null}>
          <GoogleAnalyticsPageView />
        </Suspense>
        <StyledJsxRegistry>
          <LoadingScreen />
          <CursorGlow />
          <Navbar />
          <div style={{ flex: "1 0 auto" }}>
            {children}
          </div>
          <Footer />
          <WhatsAppButton />
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
