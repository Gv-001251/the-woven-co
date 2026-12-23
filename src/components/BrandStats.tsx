"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BRAND_STATS } from "@/data/woven";

interface BrandStatsProps {
  onExploreClick: () => void;
}

export function BrandStats({ onExploreClick }: BrandStatsProps) {
  const [years, styles, comfort, collections] = BRAND_STATS;

  return (
    <section id="stats" className="px-3 py-8 sm:px-6 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1400px] rounded-[28px] border border-charcoal/10 bg-white p-5 shadow-sm sm:rounded-[34px] sm:p-8 lg:p-10"
      >
        {/* Asymmetric Bento Grid inspired by SushiZen 6s frame */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Left Hero Stat Block (Terracotta Accent, Full Height) */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={onExploreClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onExploreClick();
              }
            }}
            className="group relative flex min-h-[340px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-terracotta p-7 text-white sm:p-9 lg:col-span-6 lg:min-h-[470px]"
          >
            {/* Subtle woven diagonal line texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0, rgba(255,255,255,0.22) 1px, transparent 1px, transparent 18px)",
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <p className="max-w-sm text-sm leading-relaxed text-white/90 sm:text-base">
                Every silhouette is milled, cut, and tested for real city cadence — balancing heavyweight structure with breathable all-day ease.
              </p>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-terracotta">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10 mt-12">
              <div className="font-serif text-7xl font-semibold leading-none tracking-tight sm:text-8xl lg:text-[7.5rem]">
                {comfort.value}
              </div>
              <p className="mt-3 text-lg font-medium tracking-wide text-ivory sm:text-xl">
                {comfort.label}
              </p>
              <p className="mt-1 text-xs text-white/75">{comfort.detail}</p>
            </div>
          </motion.div>

          {/* Right Asymmetric 2-Row Editorial Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 lg:gap-5">
            {/* Tile 1: 05+ Years */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.3 }}
              className="flex min-h-[215px] flex-col justify-between rounded-[22px] bg-terracotta-soft p-6 text-white sm:p-7"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                Studio Heritage
              </span>
              <div>
                <div className="font-serif text-5xl font-semibold leading-none sm:text-6xl">
                  {years.value}
                </div>
                <p className="mt-2.5 text-sm font-medium text-ivory/95">
                  {years.label}
                </p>
              </div>
            </motion.div>

            {/* Tile 2: Textile Photography */}
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[215px] overflow-hidden rounded-[22px] bg-stone"
            >
              <Image
                src="/images/stat-texture.jpg"
                alt="Close-up editorial photograph of folded heavyweight brushed cotton and contrast stitching"
                fill
                sizes="(max-width: 640px) 100vw, 330px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>

            {/* Tile 3: Street Photography */}
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[215px] overflow-hidden rounded-[22px] bg-stone"
            >
              <Image
                src="/images/stat-street.jpg"
                alt="Woman in warm ivory oversized hoodie standing beside downtown Chicago limestone columns"
                fill
                sizes="(max-width: 640px) 100vw, 330px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>

            {/* Tile 4: Split pair of 25+ Styles & 03 Core Collections */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
                className="flex min-h-[215px] flex-col justify-between rounded-[22px] bg-beige p-5 text-charcoal sm:p-6"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/65">
                  Archive
                </span>
                <div>
                  <div className="font-serif text-4xl font-semibold leading-none sm:text-5xl">
                    {styles.value}
                  </div>
                  <p className="mt-2 text-xs font-semibold leading-snug text-charcoal/85 sm:text-sm">
                    {styles.label}
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
                className="flex min-h-[215px] flex-col justify-between rounded-[22px] bg-charcoal p-5 text-ivory sm:p-6"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-beige/70">
                  Capsules
                </span>
                <div>
                  <div className="font-serif text-4xl font-semibold leading-none text-ivory sm:text-5xl">
                    {collections.value}
                  </div>
                  <p className="mt-2 text-xs font-semibold leading-snug text-beige sm:text-sm">
                    {collections.label}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-charcoal/55">
          <span>* Fictional editorial brand statistics presented for demonstration.</span>
          <span className="uppercase tracking-[0.16em]">Chicago Lookbook · 2026</span>
        </div>
      </motion.div>
    </section>
  );
}
