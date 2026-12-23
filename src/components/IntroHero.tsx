"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BrandEmblem } from "./BrandMark";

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
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-charcoal"
    >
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
                India · Contemporary Streetwear
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Bleed Background Image with subtle Ken Burns motion */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1.01 }}
        transition={{ duration: 7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-chicago.jpg"
          alt="Male and female streetwear models at golden dusk wearing The Woven Co."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric editorial vignette for crisp typographic legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-charcoal/50"
      />

      {/* Layer z-[2]: Left-Middle Main Animated Wordmark & Slogan (Behind Characters) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-center px-6 pb-24 sm:px-12 md:pb-28 lg:px-16">
        <div className="flex w-full flex-col items-start text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.95 }}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-beige/90 sm:text-sm md:text-base"
          >
            Worn Your Way. Made for the City.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-4xl font-semibold uppercase leading-[0.94] tracking-[-0.02em] text-white/80 sm:text-7xl lg:text-[7.25rem]"
            style={{
              maskImage:
                "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 22%, rgba(0,0,0,0.22) 42%, rgba(0,0,0,0.04) 62%, rgba(0,0,0,0) 80%)",
              WebkitMaskImage:
                "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 22%, rgba(0,0,0,0.22) 42%, rgba(0,0,0,0.04) 62%, rgba(0,0,0,0) 80%)",
            }}
          >
            THE WOVEN CO.
          </motion.h1>
        </div>
      </div>

      {/* Layer z-[3]: Foreground Characters Cutout Layer — Models stand in front of THE WOVEN CO. text */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1.01 }}
        transition={{ duration: 7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-[3]"
      >
        <Image
          src="/images/hero-characters.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Layer z-10: Foreground Interactive Controls, Editorial Copy & Scroll Indicator */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-end px-6 pb-8 pt-28 sm:px-12 sm:pb-12 md:pt-36 lg:px-16 lg:pb-12 pointer-events-none">
        {/* Lower Editorial Copy, CTAs & Scroll Indicator */}
        <div className="mt-auto pt-6 pointer-events-auto">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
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
                className="group inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Collection</span>
              </button>

              <button
                type="button"
                onClick={onDiscoverStory}
                className="inline-flex items-center justify-center rounded-full border border-ivory/40 bg-charcoal/40 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-md transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Discover Our Story</span>
              </button>
            </motion.div>
          </div>

          {/* Bottom Micro Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="mt-8 flex items-center justify-center pt-4 text-[11px] uppercase tracking-[0.2em] text-ivory/65"
          >
            <a
              href="#stats"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center text-ivory/80 transition-colors hover:text-white"
            >
              <span>Scroll to discover</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
