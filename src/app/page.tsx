"use client";

import React, { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { IntroHero } from "@/components/IntroHero";
import { BrandStats } from "@/components/BrandStats";
import { FeaturedCollection } from "@/components/FeaturedCollection";
import { ShopTheLook } from "@/components/ShopTheLook";
import { CategoryNavigation } from "@/components/CategoryNavigation";
import { BrandCampaign } from "@/components/BrandCampaign";
import { CustomerStories } from "@/components/CustomerStories";
import { EditorialStory } from "@/components/EditorialStory";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { StoryModal } from "@/components/StoryModal";
import type { ProductItem } from "@/data/woven";

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );
  const [storyOpen, setStoryOpen] = useState(false);

  const scrollToSection = useCallback((selector: string) => {
    const id = selector.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectCategory = useCallback(
    (slug: string, targetSection = "#shop-the-look") => {
      setActiveFilter(slug);
      scrollToSection(targetSection);
    },
    [scrollToSection]
  );

  const handleToggleWishlist = useCallback((id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-woven-canvas text-charcoal">
        <Navbar
          wishlistCount={wishlistIds.length}
          onNavigate={scrollToSection}
          onOpenStory={() => setStoryOpen(true)}
        />

        <main>
          {/* Section 01 — Animated Intro / Hero */}
          <IntroHero
            onExploreCollection={() => scrollToSection("#collection")}
            onDiscoverStory={() => scrollToSection("#story")}
          />

          {/* Section 02 — Brand Statistics */}
          <BrandStats onExploreClick={() => scrollToSection("#collection")} />

          {/* Section 03 — Featured Collection */}
          <FeaturedCollection
            onSelectCategory={(slug) => handleSelectCategory(slug)}
          />

          {/* Section 04 — Shop The Look */}
          <ShopTheLook
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={setQuickViewProduct}
          />

          {/* Section 05 — Category Navigation */}
          <CategoryNavigation onSelectStyle={handleSelectCategory} />

          {/* Section 06 — Brand Campaign */}
          <BrandCampaign
            onExploreClick={() => scrollToSection("#collection")}
          />

          {/* Section 07 — Customer Stories */}
          <CustomerStories />

          {/* Section 08 — Editorial / Brand Story */}
          <EditorialStory onDiscoverStory={() => setStoryOpen(true)} />

          {/* Section 09 — Newsletter & Final CTA */}
          <NewsletterSection />
        </main>

        {/* Section 10 — Footer */}
        <Footer
          onNavigate={scrollToSection}
          onSelectCollection={(slug) => handleSelectCategory(slug)}
          onOpenStory={() => setStoryOpen(true)}
        />

        {/* Interactive Modals */}
        <QuickViewModal
          product={quickViewProduct}
          isWishlisted={
            quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
          }
          onToggleWishlist={handleToggleWishlist}
          onClose={() => setQuickViewProduct(null)}
        />

        <StoryModal
          open={storyOpen}
          onClose={() => setStoryOpen(false)}
          onExploreCollection={() => scrollToSection("#collection")}
        />
      </div>
    </MotionConfig>
  );
}
