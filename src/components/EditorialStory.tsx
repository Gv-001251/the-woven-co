"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface EditorialStoryProps {
  onDiscoverStory: () => void;
}

export function EditorialStory({ onDiscoverStory }: EditorialStoryProps) {
  return (
    <section id="story" className="w-full bg-woven-canvas py-14 sm:py-20 border-b border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16">
        {/* Split Editorial Layout inspired by SushiZen 16s top composition */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Portrait Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-stone shadow-md">
              <Image
                src="/images/story-atelier.jpg"
                alt="Minimalist fashion atelier worktable with charcoal, warm ivory, beige, and terracotta textile swatches"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal backdrop-blur-sm">
                01 · Atelier &amp; Textiles
              </span>
            </div>
          </motion.div>

          {/* Center Editorial Story Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center lg:col-span-4"
          >
            <h2 className="font-serif text-4xl font-semibold uppercase leading-[1.0] tracking-[-0.02em] text-charcoal sm:text-5xl">
              MORE THAN JUST CLOTHING.
            </h2>

            <div className="my-5 h-px w-16 bg-terracotta/50" />

            <p className="text-sm leading-relaxed text-charcoal/80 sm:text-base">
              We believe great style starts with the essentials. Every piece is designed to bring together comfort, individuality and the energy of everyday city life.
            </p>

            <p className="mt-3 text-xs leading-relaxed text-charcoal/60">
              Developed in India as an architectural uniform for creative movement—from morning studio sketches to midnight avenues.
            </p>

            <button
              type="button"
              onClick={onDiscoverStory}
              className="group mt-7 inline-flex items-center justify-center rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              <span>Discover Our Story</span>
            </button>
          </motion.div>

          {/* Right Complementary Street Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-stone shadow-md">
              <Image
                src="/images/story-city.jpg"
                alt="Two young adults walking down a sunlit city sidewalk in neutral streetwear essentials"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <span className="absolute bottom-4 right-4 rounded-full bg-charcoal/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
                02 · Everyday City Life
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
