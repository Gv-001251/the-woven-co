"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STYLE_NAV_CATEGORIES } from "@/data/woven";
import { StitchSwatchesGraphic } from "./BrandMark";

interface CategoryNavigationProps {
  onSelectStyle: (filterSlug: string, targetSection: string) => void;
}

export function CategoryNavigation({ onSelectStyle }: CategoryNavigationProps) {
  const [hoveredId, setHoveredId] = useState<string | null>("t-shirts");

  return (
    <section id="find-your-style" className="px-3 py-10 sm:px-6 sm:py-16">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-charcoal/10 bg-white p-6 shadow-sm sm:rounded-[34px] sm:p-10 lg:p-12">
        {/* Top-right decorative textile emblem mirroring SushiZen 10s/12s corner fan */}
        <div
          aria-hidden="true"
          className="pointer-events-none -right-8 -top-8 hidden opacity-85 sm:absolute sm:block"
        >
          <StitchSwatchesGraphic className="h-36 w-36" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-terracotta">
              SECTION 05 · CATEGORY DIRECTORY
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold uppercase tracking-[-0.02em] text-charcoal sm:text-6xl">
              FIND YOUR STYLE
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-charcoal/55 sm:pb-2">
            Hover or tap any line to preview
          </p>
        </motion.div>

        {/* Full-Width Interactive Horizontal Rows (SushiZen 10s & 12s Menu Inspiration) */}
        <div
          className="divide-y divide-charcoal/10 border-y border-charcoal/10"
          onMouseLeave={() => setHoveredId(null)}
        >
          {STYLE_NAV_CATEGORIES.map((category, idx) => {
            const isActive = hoveredId === category.id;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="relative"
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(category.id)}
                  onFocus={() => setHoveredId(category.id)}
                  onClick={() =>
                    onSelectStyle(category.filterSlug, category.targetSection)
                  }
                  className={`group relative flex w-full items-center justify-between gap-4 rounded-xl px-4 py-5 text-left transition-all duration-300 sm:px-7 sm:py-7 ${
                    isActive
                      ? "bg-terracotta text-white shadow-md"
                      : "bg-ivory/40 text-charcoal hover:bg-terracotta hover:text-white"
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className={`text-xs font-semibold tracking-widest transition-colors ${
                        isActive ? "text-beige" : "text-terracotta group-hover:text-beige"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="block font-serif text-2xl font-semibold uppercase tracking-wide sm:text-3xl lg:text-4xl">
                        {category.title}
                      </span>
                      <span
                        className={`mt-1 block text-xs transition-colors sm:text-sm ${
                          isActive
                            ? "text-ivory/85"
                            : "text-charcoal/60 group-hover:text-ivory/85"
                        }`}
                      >
                        {category.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Count + Animated Arrow */}
                  <div className="relative z-10 flex items-center gap-4 sm:gap-6">
                    <span
                      className={`hidden text-xs font-semibold uppercase tracking-[0.18em] sm:inline-block ${
                        isActive
                          ? "text-ivory/90"
                          : "text-charcoal/55 group-hover:text-ivory/90"
                      }`}
                    >
                      {category.count}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-white/40 bg-white text-terracotta rotate-45"
                          : "border-charcoal/15 bg-white text-charcoal group-hover:border-white/40 group-hover:rotate-45 group-hover:text-terracotta"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform" />
                    </span>
                  </div>
                </button>

                {/* Floating Tilted Preview Image on Desktop (SushiZen 12s frame signature effect) */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, scale: 0.88, y: 12, rotate: -6 }}
                      animate={{ opacity: 1, scale: 1, y: 0, rotate: -4 }}
                      exit={{ opacity: 0, scale: 0.9, y: 8, rotate: -2 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute right-24 top-1/2 z-20 hidden -translate-y-1/2 overflow-hidden rounded-2xl border-2 border-white bg-stone shadow-2xl md:block lg:right-36"
                    >
                      <div className="relative h-28 w-40 lg:h-36 lg:w-52">
                        <Image
                          src={category.previewImage}
                          alt={category.previewAlt}
                          fill
                          sizes="220px"
                          className="object-cover"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
