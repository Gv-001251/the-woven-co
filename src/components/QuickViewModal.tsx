"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, Heart, Check, Ruler, ShieldCheck } from "lucide-react";
import type { ProductItem } from "@/data/woven";

interface QuickViewModalProps {
  product: ProductItem | null;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onClose: () => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
}: QuickViewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setSelectedSize(product.sizes.includes("M") ? "M" : product.sizes[0]);
      setSelectedColor(product.colors[0]?.name ?? "");
      setSavedNotice(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  // Fallback light-dismiss for browsers without native `closedby="any"` (e.g. Safari)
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

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quickview-title"
      onClose={handleCloseEvent}
      closedby="any"
      className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-[28px] border border-charcoal/10 bg-ivory p-0 text-charcoal shadow-2xl"
    >
      {product && (
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Editorial Lookbook Image */}
          <div className="relative aspect-[3/4] md:col-span-6 md:aspect-auto md:min-h-[500px] bg-stone overflow-hidden">
            <Image
              src={product.image}
              alt={product.alt}
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal backdrop-blur-sm">
              {product.category}
            </span>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                    THE WOVEN CO. — ARCHIVE
                  </p>
                  <h1
                    id="quickview-title"
                    className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl"
                  >
                    {product.name}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close quick view"
                  autoFocus
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal/15 bg-white text-charcoal transition-colors hover:bg-charcoal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-charcoal">
                  ${product.price} USD
                </span>
                <span className="text-xs uppercase tracking-widest text-charcoal/55">
                  Demo Lookbook Piece
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                {product.description}
              </p>

              {/* Fabric & Fit Specs */}
              <div className="mt-5 space-y-2 rounded-2xl border border-charcoal/10 bg-white/75 p-4 text-xs text-charcoal/80">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span>
                    <strong className="font-semibold text-charcoal">Textile:</strong>{" "}
                    {product.fabric}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <span>
                    <strong className="font-semibold text-charcoal">Silhouette:</strong>{" "}
                    {product.fit}
                  </span>
                </div>
              </div>

              {/* Color Swatches */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-charcoal/70">
                    Colourway
                  </span>
                  <span className="font-medium text-charcoal">{selectedColor}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        aria-label={`Select colour ${color.name}`}
                        aria-pressed={active}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-transform ${
                          active
                            ? "scale-110 border-terracotta ring-2 ring-terracotta/30"
                            : "border-charcoal/25 hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {active && (
                          <span
                            className={`h-2 w-2 rounded-full ${
                              color.hex === "#F5F1EB" || color.hex === "#D8C9B9"
                                ? "bg-charcoal"
                                : "bg-white"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-charcoal/70">
                    Size
                  </span>
                  <span className="text-charcoal/60">Unisex Studio Fit</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`min-w-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? "border-charcoal bg-charcoal text-white"
                            : "border-charcoal/15 bg-white text-charcoal hover:border-charcoal"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Showcase Actions */}
            <div className="mt-7 space-y-3 border-t border-charcoal/10 pt-5">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    if (!isWishlisted) onToggleWishlist(product.id);
                    setSavedNotice(true);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  {savedNotice ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>
                        Saved ({selectedSize} · {selectedColor})
                      </span>
                    </>
                  ) : (
                    <span>Save Look to Wardrobe</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  aria-pressed={isWishlisted}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-sm font-semibold transition-colors ${
                    isWishlisted
                      ? "border-terracotta bg-terracotta/10 text-terracotta"
                      : "border-charcoal/20 bg-white text-charcoal hover:border-charcoal"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? "fill-terracotta" : ""}`}
                  />
                  <span>{isWishlisted ? "Wishlisted" : "Wishlist"}</span>
                </button>
              </div>
              <p className="text-[11px] leading-relaxed text-charcoal/60">
                Showcase Preview: The Woven Co. is a fictional streetwear demonstration built by Lumer Labs — no checkout or payment is processed.
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
