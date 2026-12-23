"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SHOP_PRODUCTS, type ProductItem } from "@/data/woven";

interface ShopTheLookProps {
  activeFilter: string;
  onFilterChange: (slug: string) => void;
  wishlistIds?: string[];
  onToggleWishlist?: (id: string) => void;
  onQuickView: (product: ProductItem) => void;
}

const FILTER_TABS = [
  { label: "All Looks", slug: "all" },
  { label: "Oversized Hoodies", slug: "hoodies" },
  { label: "Essential T-Shirts", slug: "t-shirts" },
  { label: "Urban Jackets", slug: "jackets" },
  { label: "Everyday Essentials", slug: "essentials" },
];

export function ShopTheLook({
  activeFilter,
  onFilterChange,
  onQuickView,
}: ShopTheLookProps) {
  const visibleProducts =
    activeFilter === "all"
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.categorySlug === activeFilter);

  return (
    <section id="shop-the-look" className="w-full bg-white py-14 sm:py-20 border-b border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16">
        {/* Header inspired by SushiZen TOP PICKS OF THE WEEK (8s frame) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-charcoal/10 pb-7 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="font-serif text-4xl font-semibold uppercase tracking-[-0.02em] text-charcoal sm:text-6xl">
              SHOP THE LOOK
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter signature looks by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(tab.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? "bg-charcoal text-white shadow-sm"
                      : "border border-charcoal/15 bg-ivory/70 text-charcoal/75 hover:border-charcoal hover:text-charcoal"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, idx) => {
            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-charcoal/10 bg-ivory/45 p-3.5 transition-all duration-300 hover:border-terracotta/30 hover:bg-ivory hover:shadow-lg"
              >
                {/* Product Photography */}
                <div
                  className="relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[18px] bg-stone"
                  onClick={() => onQuickView(product)}
                >
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Product Metadata */}
                <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                      {product.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-charcoal/65">
                      {product.fit}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-end border-t border-charcoal/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="inline-flex items-center justify-center rounded-full border border-charcoal/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-all hover:border-terracotta hover:bg-terracotta hover:text-white"
                    >
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {activeFilter !== "all" && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => onFilterChange("all")}
              className="rounded-full border border-charcoal/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:bg-charcoal hover:text-white"
            >
              Show All 4 Looks
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
