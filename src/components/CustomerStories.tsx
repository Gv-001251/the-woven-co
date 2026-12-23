"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { CUSTOMER_STORIES } from "@/data/woven";

export function CustomerStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="stories" className="w-full bg-white py-14 sm:py-20 border-b border-charcoal/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-serif text-4xl font-semibold uppercase tracking-[-0.02em] text-charcoal sm:text-6xl">
              WHAT PEOPLE ARE SAYING
            </h2>
          </div>
        </motion.div>

        {/* Three Editorial Testimonial Cards (SushiZen 14s frame composition) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CUSTOMER_STORIES.map((story, idx) => {
            const isHighlighted = idx === activeIndex;
            const initials = story.name
              .split(" ")
              .map((n) => n[0])
              .join("");

            return (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(idx)}
                className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border p-5 transition-all duration-300 ${
                  isHighlighted
                    ? "border-terracotta/45 bg-ivory shadow-md"
                    : "border-charcoal/10 bg-ivory/45 hover:border-charcoal/25 hover:bg-ivory/80"
                }`}
              >
                <div>
                  {/* Card Top: Customer Profile + Stars */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal font-serif text-sm font-semibold text-ivory">
                        {initials}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-charcoal">
                          {story.name}
                        </h3>
                        <p className="text-[11px] text-charcoal/60">
                          {story.city} · {story.handle}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${story.rating} out of 5 stars`}
                    >
                      {Array.from({ length: story.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-3.5 w-3.5 fill-terracotta text-terracotta"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Short Quote */}
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                    Wearing: {story.wornPiece}
                  </p>
                </div>

                {/* Bottom Lifestyle Image */}
                <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[18px] bg-stone">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Spotlight Controls */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {CUSTOMER_STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Highlight story by ${story.name}`}
              aria-pressed={idx === activeIndex}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-8 bg-terracotta"
                  : "w-2.5 bg-charcoal/20 hover:bg-charcoal/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
