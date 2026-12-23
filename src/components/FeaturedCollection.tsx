"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FEATURED_COLLECTIONS } from "@/data/woven";

interface FeaturedCollectionProps {
  onSelectCategory: (categorySlug: string) => void;
}

export function FeaturedCollection({
  onSelectCategory,
}: FeaturedCollectionProps) {
  return (
    <section id="collection" className="w-full bg-white py-14 sm:py-20 border-b border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end"
        >
          <div>
            <h2 className="font-serif text-4xl font-semibold uppercase tracking-[-0.02em] text-charcoal sm:text-6xl">
              THE COLLECTION
            </h2>
          </div>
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
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    {item.name}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-3.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors group-hover:text-terracotta">
                    Explore Collection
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
