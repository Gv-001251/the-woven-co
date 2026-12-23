"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { STYLE_NAV_CATEGORIES } from "@/data/woven";

interface CategoryNavigationProps {
  onSelectStyle: (filterSlug: string, targetSection: string) => void;
}

export function CategoryNavigation({ onSelectStyle }: CategoryNavigationProps) {
  const [hoveredId, setHoveredId] = useState<string>("new-arrivals");

  const activeCategory =
    STYLE_NAV_CATEGORIES.find((c) => c.id === hoveredId) ||
    STYLE_NAV_CATEGORIES[0];

  return (
    <section id="find-your-style" className="w-full bg-[#EFEAE2] text-charcoal py-14 sm:py-20 border-b border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-serif text-3xl font-semibold uppercase tracking-tight text-charcoal sm:text-4xl">
              FIND YOUR STYLE
            </h2>
          </div>
        </motion.div>

        {/* Responsive Layout: Stacked on mobile, 2-column on desktop */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
          {/* Categories List */}
          <div className="divide-y divide-charcoal/15 border-y border-charcoal/15 lg:col-span-7">
            {STYLE_NAV_CATEGORIES.map((category, idx) => {
              const isActive = hoveredId === category.id;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(category.id)}
                    onMouseOver={() => setHoveredId(category.id)}
                    onPointerEnter={() => setHoveredId(category.id)}
                    onFocus={() => setHoveredId(category.id)}
                    onClick={() => {
                      setHoveredId(category.id);
                      onSelectStyle(category.filterSlug, category.targetSection);
                    }}
                    className="group relative flex w-full items-baseline justify-between gap-4 py-3.5 text-left transition-all duration-300 sm:py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
                  >
                    <div className="transition-transform duration-300 ease-out group-hover:translate-x-2">
                      <span
                        className={`block font-serif text-lg font-semibold uppercase tracking-wide transition-colors sm:text-2xl lg:text-[1.75rem] ${
                          isActive
                            ? "text-terracotta"
                            : "text-charcoal group-hover:text-terracotta"
                        }`}
                      >
                        {category.title}
                      </span>
                      <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-charcoal/60 transition-colors group-hover:text-charcoal/85">
                        {category.subtitle}
                      </span>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Preview image: Responsive on both mobile and desktop */}
          <div className="flex flex-col items-center justify-center lg:col-span-5 lg:items-end">
            <div
              onClick={() => onSelectStyle(activeCategory.filterSlug, activeCategory.targetSection)}
              className="group relative aspect-[4/5] w-full max-w-[280px] cursor-pointer overflow-hidden rounded-[20px] sm:rounded-[22px] bg-stone shadow-lg transition-transform duration-300 hover:scale-[1.02] sm:max-w-[340px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeCategory.previewImage}
                    alt={activeCategory.previewAlt}
                    fill
                    sizes="(max-width: 640px) 280px, 340px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-white">
                    <span className="font-serif text-sm uppercase tracking-wider font-medium">
                      {activeCategory.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                      Explore
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
