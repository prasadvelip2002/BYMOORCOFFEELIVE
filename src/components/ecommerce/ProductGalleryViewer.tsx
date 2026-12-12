import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { Product } from "@/types/ecommerce";
import { getProductGallery } from "@/data/products";

interface ProductGalleryViewerProps {
  product: Product;
  aspectClass?: string;
  roundedClass?: string;
  sideZoomBreakpoint?: "md" | "lg";
  topRightSlot?: React.ReactNode;
}

/**
 * Flipkart/Amazon-style product gallery:
 * - Main product image with desktop Amazon-style cursor lens + side 2.5x Magnifier Window
 * - Touch/click in-frame zoom fallback
 * - Interactive 4-thumbnail switcher (hover or click) and prev/next arrows
 */
export function ProductGalleryViewer({
  product,
  aspectClass = "aspect-square",
  roundedClass = "rounded-2xl",
  sideZoomBreakpoint = "lg",
  topRightSlot,
}: ProductGalleryViewerProps) {
  const slides = getProductGallery(product);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHoverZoom, setIsHoverZoom] = useState(false);
  const [isClickZoom, setIsClickZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveIdx(0);
    setIsHoverZoom(false);
    setIsClickZoom(false);
  }, [product.slug, product.image]);

  const activeSlide = slides[activeIdx] ?? slides[0];
  const total = slides.length;
  const activeImgUrl = activeSlide?.url ?? product.image;

  const updatePointerCoords = (clientX: number, clientY: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  const lensLeft = Math.min(82, Math.max(18, zoomPos.x));
  const lensTop = Math.min(82, Math.max(18, zoomPos.y));
  const sideVisibleClass =
    sideZoomBreakpoint === "md" ? "hidden md:block" : "hidden lg:block";

  return (
    <div className="relative w-full">
      {/* Main Image Frame (position anchor for Amazon side-zoom flyout) */}
      <div className="relative">
        <div
          ref={frameRef}
          onMouseEnter={(e) => {
            updatePointerCoords(e.clientX, e.clientY);
            setIsHoverZoom(true);
          }}
          onMouseMove={(e) => {
            updatePointerCoords(e.clientX, e.clientY);
            if (!isHoverZoom) setIsHoverZoom(true);
          }}
          onMouseLeave={() => setIsHoverZoom(false)}
          onClick={(e) => {
            updatePointerCoords(e.clientX, e.clientY);
            setIsClickZoom((prev) => !prev);
          }}
          className={`group/img relative overflow-hidden border border-border bg-card shadow-sm select-none ${
            isClickZoom ? "cursor-zoom-out" : "cursor-crosshair md:cursor-zoom-in"
          } ${roundedClass}`}
        >
          <img
            src={activeImgUrl}
            alt={`${product.name} — ${activeSlide?.label ?? "View"}`}
            draggable={false}
            style={
              isClickZoom
                ? {
                    transform: "scale(2.15)",
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  }
                : undefined
            }
            className={`w-full object-cover transition-transform duration-200 ${aspectClass}`}
          />

          {/* Amazon-Style Translucent Lens Reticle over main photo on desktop hover */}
          {isHoverZoom && !isClickZoom && (
            <div
              aria-hidden="true"
              style={{ left: `${lensLeft}%`, top: `${lensTop}%` }}
              className={`pointer-events-none ${sideVisibleClass} absolute size-28 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 border-primary/70 dark:border-gold/80 bg-background/20 backdrop-blur-[0.5px] shadow-sm`}
            />
          )}

          {/* Top-left badge */}
          <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-gold/40 bg-card/92 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-foreground backdrop-blur-sm shadow-xs">
            {product.badge}
          </span>

          {/* Optional top-right wishlist / action slot */}
          {topRightSlot && (
            <div
              onMouseEnter={() => setIsHoverZoom(false)}
              onClick={(e) => e.stopPropagation()}
            >
              {topRightSlot}
            </div>
          )}

          {/* Active slide angle label bottom-left */}
          {activeSlide && (
            <span className="pointer-events-none absolute bottom-3 left-3.5 rounded-full bg-espresso/80 px-2.5 py-0.5 text-[0.65rem] font-semibold text-cream backdrop-blur-sm">
              {activeSlide.label} ({activeIdx + 1}/{total})
            </span>
          )}

          {/* Subtle Hover-to-Zoom Hint Pill bottom-right */}
          <span className="pointer-events-none absolute bottom-3 right-3.5 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-0.5 text-[0.62rem] font-semibold text-foreground border border-border/60 backdrop-blur-sm shadow-xs">
            <ZoomIn className="size-3 text-primary dark:text-gold" />
            <span className={sideZoomBreakpoint === "md" ? "hidden md:inline" : "hidden lg:inline"}>
              {isClickZoom ? "Click to reset" : "Hover to zoom"}
            </span>
            <span className={sideZoomBreakpoint === "md" ? "md:hidden" : "lg:hidden"}>
              {isClickZoom ? "Tap to reset" : "Tap to zoom"}
            </span>
          </span>

          {/* Prev / Next arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onMouseEnter={() => setIsHoverZoom(false)}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsClickZoom(false);
                  setActiveIdx((prev) => (prev - 1 + total) % total);
                }}
                aria-label="Previous product image"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 flex size-8 items-center justify-center rounded-full bg-card/85 text-foreground shadow-sm backdrop-blur-sm opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 hover:bg-card transition-all"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onMouseEnter={() => setIsHoverZoom(false)}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsClickZoom(false);
                  setActiveIdx((prev) => (prev + 1) % total);
                }}
                aria-label="Next product image"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex size-8 items-center justify-center rounded-full bg-card/85 text-foreground shadow-sm backdrop-blur-sm opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 hover:bg-card transition-all"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          )}
        </div>

        {/* Amazon-Style High-Resolution Side Zoom Inspector Panel (Desktop Hover) */}
        {isHoverZoom && !isClickZoom && (
          <div
            aria-hidden="true"
            className={`pointer-events-none ${sideVisibleClass} absolute left-[calc(100%+18px)] top-0 z-40 h-full md:w-[300px] lg:w-[350px] overflow-hidden rounded-2xl border-2 border-primary/35 dark:border-gold/45 bg-card shadow-2xl`}
          >
            <img
              src={activeImgUrl}
              alt=""
              style={{
                transform: "scale(2.5)",
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              }}
              className="size-full object-cover will-change-transform"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-espresso/85 px-2.5 py-0.5 text-[0.62rem] font-semibold text-cream backdrop-blur-sm">
              2.5× Magnified View
            </span>
          </div>
        )}
      </div>

      {/* 4-Thumbnail Flipkart-style Strip Below Main Image */}
      {total > 1 && (
        <div className="mt-2.5 sm:mt-3 grid grid-cols-4 gap-1.5 sm:gap-2.5">
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={`${product.slug}-thumb-${idx}`}
                type="button"
                onClick={() => {
                  setIsClickZoom(false);
                  setActiveIdx(idx);
                }}
                onMouseEnter={() => {
                  setIsClickZoom(false);
                  setActiveIdx(idx);
                }}
                aria-label={`View ${slide.label}`}
                className={`group/thumb relative overflow-hidden rounded-xl border bg-card transition-all duration-200 focus:outline-none ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/25 dark:border-gold dark:ring-gold/30 opacity-100"
                    : "border-border/75 opacity-70 hover:opacity-100 hover:border-primary/45"
                }`}
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={slide.url}
                    alt={`${product.name} ${slide.label}`}
                    className="size-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                  />
                </div>
                <span
                  className={`block truncate px-1 py-1 text-center text-[0.6rem] font-semibold ${
                    isSelected
                      ? "bg-primary/10 text-primary dark:bg-gold/15 dark:text-gold"
                      : "text-muted-foreground"
                  }`}
                >
                  {slide.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
