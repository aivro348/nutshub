"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import FullScreenHeroSlider from "@/components/FullScreenHeroSlider";
import TrustBanner from "@/components/TrustBanner";
import LazySection from "@/components/LazySection";

// Lazy-load heavy below-the-fold components so they only mount
// when scrolled near, dramatically reducing initial render cost.
const ProductSlideshowCarousel = dynamic(
  () => import("@/components/ProductSlideshowCarousel"),
  { ssr: true }
);

const CraftsmanshipSection = dynamic(
  () => import("@/components/CraftsmanshipSection"),
  { ssr: true }
);

const ProductGrid = dynamic(
  () => import("@/components/ProductGrid"),
  { ssr: true }
);

const GiftBoxBanner = dynamic(
  () => import("@/components/GiftBoxBanner"),
  { ssr: true }
);

const GlimpsesSection = dynamic(
  () => import("@/components/GlimpsesSection"),
  { ssr: true }
);

const TestimonialFAQSection = dynamic(
  () => import("@/components/TestimonialFAQSection"),
  { ssr: true }
);

export default function HomePageClient({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <main className="homepage-main">
      {/* 1. Full-Screen Viewport Hero Product Slideshow Slider */}
      <FullScreenHeroSlider />

      {/* 2. Luxury High-Contrast Marquee Ticker */}
      <TrustBanner />

      {/* 3. Interactive Full-Width Product Types Slideshow Carousel */}
      <LazySection rootMargin="600px" minHeight="500px">
        <ProductSlideshowCarousel />
      </LazySection>

      {/* 4. Sourcing & Craftsmanship Narrative */}
      <LazySection rootMargin="400px" minHeight="400px">
        <CraftsmanshipSection />
      </LazySection>

      {/* 5. Master Pantry Reserve (Searchable & Filterable Product Grid) */}
      <LazySection rootMargin="400px" minHeight="600px">
        <ProductGrid
          products={products}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </LazySection>

      {/* 6. Custom Gifting Atelier Banner */}
      <LazySection rootMargin="400px" minHeight="500px">
        <GiftBoxBanner />
      </LazySection>

      {/* 7. Bangalore Boutique Stores (Panathur & Koramangala) */}
      <LazySection rootMargin="400px" minHeight="500px">
        <GlimpsesSection />
      </LazySection>

      {/* 8. Verified Reviews & FAQ Accordion */}
      <LazySection rootMargin="400px" minHeight="400px">
        <TestimonialFAQSection />
      </LazySection>

      <style jsx global>{`
        .homepage-main {
          background-color: #FAFAF7;
          color: #121A16;
          overflow-x: hidden;
        }
      `}</style>
    </main>
  );
}
