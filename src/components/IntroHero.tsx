"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import { BrandEmblem, StitchSwatchesGraphic } from "./BrandMark";

interface IntroHeroProps {
  onExploreCollection: () => void;
  onDiscoverStory: () => void;
}

export function IntroHero({
  onExploreCollection,
  onDiscoverStory,
}: IntroHeroProps) {
  const [introActive, setIntroActive] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroActive(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-3 pt-3 pb-10 sm:px-6 sm:pt-5 sm:pb-14"
    >
      {/* Subtle floating woven graphic accents outside the rounded hero frame */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-8 top-24 hidden opacity-70 lg:block"
      >
        <StitchSwatchesGraphic className="h-32 w-32" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-6 bottom-12 hidden opacity-70 lg:block"
      >
        <StitchSwatchesGraphic className="h-36 w-36" />
      </motion.div>

      {/* Smooth opening curtain screen transitioning into the framed editorial hero */}
      <AnimatePresence>
        {introActive && (
          <motion.div
            key="intro-veil"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal text-ivory"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center px-6"
            >
              <BrandEmblem
                className="h-12 w-12"
                strokeColor="#F5F1EB"
                accentColor="#A94738"
              />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="mt-4 font-serif text-3xl font-semibold tracking-[0.22em] sm:text-5xl"
              >
                THE WOVEN CO.
              </motion.p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.28, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 h-px w-32 origin-center bg-terracotta"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-3 text-[11px] uppercase tracking-[0.3em] text-beige"
              >
                Chicago · Contemporary Streetwear
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rounded Editorial Campaign Container (SushiZen 2s-4s frame composition) */}
      <motion.div
        initial={{ scale: 1.03, borderRadius: "0px" }}
        animate={{ scale: 1, borderRadius: "32px" }}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex min-h-[86svh] max-w-[1400px] flex-col justify-end overflow-hidden rounded-[26px] bg-charcoal shadow-2xl sm:min-h-[88svh] sm:rounded-[34px]"
      >
        {/* Subtle slow Ken Burns zoom on the Chicago campaign photograph */}
        <motion.div
          initial={{ scale: 1.09 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-chicago.jpg"
            alt="Male and female streetwear models in downtown Chicago at golden dusk wearing The Woven Co."
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1400px"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Atmospheric editorial vignette for crisp typographic legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/38 to-charcoal/45"
        />

        {/* Delicate woven frame border inset */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[22px] border border-ivory/15 sm:inset-6 sm:rounded-[28px]"
        />

        {/* Hero Center & Lower Editorial Content */}
        <div className="relative z-10 flex flex-col justify-between px-6 pb-8 pt-28 sm:px-12 sm:pb-12 md:pt-36 lg:px-16 lg:pb-14">
          {/* Season Capsule Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mb-auto inline-flex w-fit items-center gap-2 rounded-full border border-ivory/25 bg-charcoal/45 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-terracotta" />
            <span>Chicago Lookbook · Capsule 03</span>
          </motion.div>

          {/* Main Animated Wordmark + Editorial Copy */}
          <div className="mt-16 sm:mt-24">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.95 }}
              className="text-xs font-semibold uppercase tracking-[0.28em] text-beige sm:text-sm"
            >
              Worn Your Way. Made for the City.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-serif text-5xl font-semibold uppercase leading-[0.94] tracking-[-0.02em] text-white sm:text-7xl lg:text-[7.25rem]"
            >
              THE WOVEN CO.
            </motion.h1>

            <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                <p className="font-serif text-xl italic text-ivory/95 sm:text-2xl md:text-[1.75rem]">
                  &ldquo;Style is not just what you wear. It&apos;s how you move.&rdquo;
                </p>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                  Contemporary essentials for the everyday city life. Tailored in heavyweight combed cotton and architectural silhouettes built for downtown motion.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 1.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end"
              >
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onDiscoverStory}
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-charcoal/40 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-md transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Discover Our Story</span>
                </button>
              </motion.div>
            </div>
          </div>

          {/* Bottom Micro Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="mt-8 flex items-center justify-between border-t border-ivory/15 pt-4 text-[11px] uppercase tracking-[0.2em] text-ivory/65"
          >
            <span>Chicago · Downtown Editorial</span>
            <a
              href="#stats"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 text-ivory/80 transition-colors hover:text-white"
            >
              <span>Scroll to discover</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
