"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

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
    <section id="campaign" className="relative w-full overflow-hidden bg-charcoal">
      <div
        ref={containerRef}
        className="relative flex min-h-[580px] w-full items-end overflow-hidden py-16 sm:min-h-[680px] sm:py-24"
      >
        {/* Subtle Scroll-Triggered Parallax Photograph */}
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <Image
            src="/images/campaign-chicago.jpg"
            alt="Models striding through contemporary city streets in urban streetwear"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-charcoal/30"
        />

        {/* Campaign Editorial Copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h2 className="font-serif text-4xl font-semibold uppercase leading-[0.98] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              MADE FOR THE STREETS. DESIGNED FOR EVERYWHERE.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-lg">
              From everyday essentials to statement pieces, discover clothing that moves with your lifestyle.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center justify-center rounded-full bg-terracotta px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore the Collection</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
