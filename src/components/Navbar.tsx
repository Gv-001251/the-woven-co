"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Heart, ArrowUpRight } from "lucide-react";
import { BrandEmblem } from "./BrandMark";

interface NavbarProps {
  wishlistCount: number;
  onNavigate: (sectionId: string) => void;
  onOpenStory: () => void;
}

const NAV_LINKS = [
  { label: "Collections", target: "#collection" },
  { label: "Shop Look", target: "#shop-the-look" },
  { label: "Styles", target: "#find-your-style" },
  { label: "Campaign", target: "#campaign" },
  { label: "Stories", target: "#stories" },
];

export function Navbar({
  wishlistCount,
  onNavigate,
  onOpenStory,
}: NavbarProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const sheet = dialog.querySelector("[data-drawer-sheet]");
      if (!sheet) return false;
      const r = sheet.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const down = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const up = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) setDrawerOpen(false);
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", down);
    dialog.addEventListener("pointerup", up);
    return () => {
      dialog.removeEventListener("pointerdown", down);
      dialog.removeEventListener("pointerup", up);
    };
  }, []);

  const handleLinkClick = (target: string) => {
    setDrawerOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? "px-3 pt-3 sm:px-6" : "px-5 pt-5 sm:px-10 sm:pt-7"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1380px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "border border-charcoal/10 bg-ivory/90 shadow-lg backdrop-blur-md"
              : "border border-white/20 bg-charcoal/30 text-white backdrop-blur-md"
          }`}
        >
          {/* Brand Emblem + Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#hero");
            }}
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta rounded-full"
          >
            <BrandEmblem
              className="h-7 w-7"
              strokeColor={scrolled ? "#191716" : "#FFFFFF"}
              accentColor="#A94738"
            />
            <span
              className={`font-serif text-base font-semibold tracking-[0.14em] sm:text-lg ${
                scrolled ? "text-charcoal" : "text-white"
              }`}
            >
              THE WOVEN CO.
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.target);
                }}
                className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  scrolled
                    ? "text-charcoal/75 hover:text-terracotta"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenStory}
              className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                scrolled
                  ? "text-charcoal/75 hover:text-terracotta"
                  : "text-white/85 hover:text-white"
              }`}
            >
              Our Story
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("#shop-the-look")}
              aria-label={`Saved wishlist items: ${wishlistCount}`}
              className={`relative flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                scrolled
                  ? "border-charcoal/15 bg-white text-charcoal hover:border-terracotta hover:text-terracotta"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  wishlistCount > 0 ? "fill-terracotta text-terracotta" : ""
                }`}
              />
              <span>{wishlistCount}</span>
            </button>

            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#collection");
              }}
              className={`hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all sm:inline-flex ${
                scrolled
                  ? "bg-terracotta text-white hover:bg-charcoal"
                  : "bg-terracotta text-white hover:bg-white hover:text-charcoal"
              }`}
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors lg:hidden ${
                scrolled
                  ? "border-charcoal/15 bg-white text-charcoal"
                  : "border-white/25 bg-white/10 text-white"
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-label="Mobile navigation drawer"
        onClose={() => setDrawerOpen(false)}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-transparent p-0"
      >
        <div
          data-drawer-sheet
          className="ml-auto flex h-full w-full flex-col justify-between bg-charcoal p-7 text-ivory shadow-2xl"
        >
          <div>
            <div className="flex items-center justify-between border-b border-ivory/15 pb-5">
              <div className="flex items-center gap-2.5">
                <BrandEmblem
                  className="h-6 w-6"
                  strokeColor="#F5F1EB"
                  accentColor="#A94738"
                />
                <span className="font-serif text-base font-semibold tracking-[0.14em]">
                  THE WOVEN CO.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-terracotta hover:border-terracotta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className="group flex items-center justify-between rounded-2xl px-3 py-3.5 text-left transition-colors hover:bg-ivory/10"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-[11px] font-medium text-terracotta">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-2xl font-medium tracking-wide text-ivory">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ivory/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenStory();
                }}
                className="group flex items-center justify-between rounded-2xl px-3 py-3.5 text-left transition-colors hover:bg-ivory/10"
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-[11px] font-medium text-terracotta">
                    06
                  </span>
                  <span className="font-serif text-2xl font-medium tracking-wide text-ivory">
                    Our Story
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ivory/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
              </button>
            </nav>
          </div>

          <div className="space-y-4 border-t border-ivory/15 pt-6">
            <button
              type="button"
              onClick={() => handleLinkClick("#newsletter")}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-beige hover:text-charcoal"
            >
              <span>Join Drops & Lookbook</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="text-center text-[11px] tracking-wider text-ivory/55">
              Worn Your Way. Made for the City.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
