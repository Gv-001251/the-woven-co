"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_COLLECTIONS } from "@/data/woven";

interface FeaturedCollectionProps {
  onSelectCategory: (categorySlug: string) => void;
}

export function FeaturedCollection({
  onSelectCategory,
}: FeaturedCollectionProps) {
  return (
    <section id="collection" className="px-3 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1400px]">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-terracotta">
              SECTION 03 · CURATED CAPSULES
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold uppercase tracking-[-0.02em] text-charcoal sm:text-6xl">
              THE COLLECTION
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Four foundational silhouettes engineered in heavyweight brushed fleece, compact jersey, and weather-ready twill for daily movement.
          </p>
        </motion.div>

        {/* 4 Category Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_COLLECTIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              onClick={() => onSelectCategory(item.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectCategory(item.slug);
                }
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border border-charcoal/10 bg-white p-3.5 shadow-sm transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              {/* Image Frame */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-stone">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                  <span className="rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal backdrop-blur-sm">
                    {item.pieceCount}
                  </span>
                  <span className="rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    From ${item.startingPrice}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-terracotta">
                    {item.fabricNote}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-charcoal">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors group-hover:text-terracotta">
                    Explore Collection
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-ivory text-charcoal transition-all duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
