"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BrandEmblem } from "./BrandMark";

interface FooterProps {
  onNavigate: (target: string) => void;
  onSelectCollection: (slug: string) => void;
  onOpenStory: () => void;
}

export function Footer({
  onNavigate,
  onSelectCollection,
  onOpenStory,
}: FooterProps) {
  return (
    <footer className="px-3 pb-6 pt-6 sm:px-6 sm:pb-10">
      {/* Warm Muted Beige/Ivory Footer Container inspired by SushiZen 16s bottom */}
      <div className="mx-auto max-w-[1400px] rounded-[28px] border border-charcoal/10 bg-[#EAE1D5] px-6 py-10 text-charcoal sm:rounded-[34px] sm:px-12 sm:py-12">
        {/* Top Row: Logo + Quick Navigation */}
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-center">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#hero");
            }}
            className="inline-flex items-center gap-3"
          >
            <BrandEmblem
              className="h-7 w-7"
              strokeColor="#191716"
              accentColor="#A94738"
            />
            <span className="font-serif text-xl font-semibold tracking-[0.14em] text-charcoal">
              THE WOVEN CO.
            </span>
          </a>

          <nav
            aria-label="Footer quick navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
          >
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#collection");
              }}
              className="transition-colors hover:text-terracotta"
            >
              Collections
            </a>
            <a
              href="#shop-the-look"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#shop-the-look");
              }}
              className="transition-colors hover:text-terracotta"
            >
              Shop the Look
            </a>
            <a
              href="#find-your-style"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#find-your-style");
              }}
              className="transition-colors hover:text-terracotta"
            >
              Find Your Style
            </a>
            <button
              type="button"
              onClick={onOpenStory}
              className="uppercase transition-colors hover:text-terracotta"
            >
              Our Story
            </button>
            <a
              href="#newsletter"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#newsletter");
              }}
              className="transition-colors hover:text-terracotta"
            >
              Newsletter
            </a>
          </nav>
        </div>

        {/* Hairline Stitch Divider */}
        <div className="stitch-border w-full" />

        {/* Middle Info Grid */}
        <div className="grid grid-cols-1 gap-8 py-9 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Worn Your Way. Made for the City.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/75">
              Contemporary Chicago streetwear combining everyday comfort, heavyweight natural textiles, and modern architectural lines.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
              Portfolio concept crafted by Lumer Labs as an international creative demonstration for JustEatUp.com.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
              Collections
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/75">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection("hoodies")}
                  className="transition-colors hover:text-terracotta"
                >
                  Oversized Hoodies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection("t-shirts")}
                  className="transition-colors hover:text-terracotta"
                >
                  Essential T-Shirts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection("jackets")}
                  className="transition-colors hover:text-terracotta"
                >
                  Urban Jackets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection("essentials")}
                  className="transition-colors hover:text-terracotta"
                >
                  Everyday Essentials
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">
                Dispatches &amp; Social
              </h3>
              <p className="mt-3 text-sm text-charcoal/75">
                West Loop Studio · Chicago, IL
              </p>
              <a
                href="#newsletter"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#newsletter");
                }}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition-colors hover:text-charcoal"
              >
                <span>Join the Drop Newsletter</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Woven Co. on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-ivory/75 text-charcoal transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Woven Co. on Pinterest"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-ivory/75 text-charcoal transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 20l4-9" />
                  <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Woven Co. on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-ivory/75 text-charcoal transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Lumer Labs Credit */}
        <div className="flex flex-col justify-between gap-3 border-t border-charcoal/10 pt-6 text-xs text-charcoal/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} THE WOVEN CO. All rights reserved. Fictional Showcase.
          </p>
          <p className="font-medium text-charcoal/80">
            Designed &amp; Developed by Lumer Labs.
          </p>
        </div>
      </div>
    </footer>
  );
}
