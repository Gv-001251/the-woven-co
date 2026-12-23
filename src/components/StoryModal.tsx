"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ArrowUpRight, Layers, Sparkles, Compass } from "lucide-react";

interface StoryModalProps {
  open: boolean;
  onClose: () => void;
  onExploreCollection: () => void;
}

export function StoryModal({
  open,
  onClose,
  onExploreCollection,
}: StoryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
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
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", down);
    dialog.addEventListener("pointerup", up);
    return () => {
      dialog.removeEventListener("pointerdown", down);
      dialog.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="story-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
      closedby="any"
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-[28px] border border-charcoal/10 bg-ivory p-0 text-charcoal shadow-2xl"
    >
      <div className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              CHICAGO STUDIO NOTE · EST. 2021
            </p>
            <h1
              id="story-modal-title"
              className="mt-2 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl"
            >
              CRAFTED FOR CITY MOTION
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close brand story"
            autoFocus
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal/15 bg-white text-charcoal transition-colors hover:bg-charcoal hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone">
            <Image
              src="/images/story-atelier.jpg"
              alt="Fabric swatches and pattern cutting tools in the studio"
              fill
              sizes="(max-width: 640px) 100vw, 350px"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone">
            <Image
              src="/images/story-city.jpg"
              alt="Two young adults wearing layered neutral streetwear in downtown Chicago"
              fill
              sizes="(max-width: 640px) 100vw, 350px"
              className="object-cover"
            />
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-charcoal/80 sm:text-base">
          Born along Chicago&apos;s limestone avenues and elevated transit corridors, THE WOVEN CO. approaches daily streetwear with architectural restraint. Instead of chasing seasonal noise, every capsule refines three foundations: heavyweight brushed French terry, enzyme-washed compact jersey, and weather-conscious urban outerwear.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-charcoal/10 bg-white/80 p-4">
            <Layers className="h-4 w-4 text-terracotta" />
            <h2 className="mt-2.5 text-sm font-semibold text-charcoal">
              Tactile Textiles
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
              Custom-milled 290gsm–480gsm organic cottons engineered for drape and longevity.
            </p>
          </div>
          <div className="rounded-2xl border border-charcoal/10 bg-white/80 p-4">
            <Compass className="h-4 w-4 text-terracotta" />
            <h2 className="mt-2.5 text-sm font-semibold text-charcoal">
              Urban Proportion
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
              Boxy drop-shoulder cuts balanced for effortless layering over city commutes.
            </p>
          </div>
          <div className="rounded-2xl border border-charcoal/10 bg-white/80 p-4">
            <Sparkles className="h-4 w-4 text-terracotta" />
            <h2 className="mt-2.5 text-sm font-semibold text-charcoal">
              Portfolio Craft
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
              Fictional editorial showcase designed & engineered by Lumer Labs.
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 pt-5">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal/60">
            Worn Your Way. Made for the City.
          </span>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onExploreCollection();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta"
          >
            <span>Explore The Collection</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
