"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface BrandCampaignProps {
  onExploreClick: () => void;
}

export function BrandCampaign({ onExploreClick }: BrandCampaignProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  return (
    <section id="campaign" className="px-3 py-10 sm:px-6 sm:py-16">
      <div
        ref={containerRef}
        className="relative mx-auto flex min-h-[540px] max-w-[1400px] items-end overflow-hidden rounded-[28px] bg-charcoal shadow-xl sm:min-h-[640px] sm:rounded-[34px]"
      >
        {/* Subtle Scroll-Triggered Parallax Photograph */}
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <Image
            src="/images/campaign-chicago.jpg"
            alt="Models striding under Chicago Loop elevated train tracks in contemporary streetwear"
            fill
            sizes="(max-width: 1440px) 100vw, 1400px"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/45 to-charcoal/25"
        />

        {/* Delicate Stitch Accent Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[22px] border border-ivory/15 sm:inset-6 sm:rounded-[28px]"
        />

        {/* Campaign Editorial Copy */}
        <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-block rounded-full border border-beige/35 bg-charcoal/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-beige backdrop-blur-sm">
              SECTION 06 · AUTUMN / WINTER CAMPAIGN
            </span>

            <h2 className="mt-4 font-serif text-4xl font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              MADE FOR THE STREETS. DESIGNED FOR EVERYWHERE.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-lg">
              From everyday essentials to statement pieces, discover clothing that moves with your lifestyle.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2.5 rounded-full bg-terracotta px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore the Collection</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
