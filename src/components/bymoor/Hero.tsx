import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import heroPlantation from "@/assets/hero-plantation.jpg";
import productHero from "@/assets/product-hero.jpg";
import galleryRoasting from "@/assets/gallery-roasting.jpg";

const SLIDES = [
  {
    eyebrow: "CHIKMAGALUR'S FINEST ESTATE COFFEE",
    title: "Bring Richness to Your Everyday Cup",
    subtitle:
      "Handpicked under thick silver-oak shade in Chikkamagaluru. Classic 80:20, 70:30 & 100% Pure Arabica filter blends.",
    ctaLabel: "Shop Filter Coffee",
    ctaTo: "/shop" as const,
    ctaCategory: "signature" as const,
    badge: "Festive Offer: Flat 35% OFF",
    image: heroPlantation,
  },
  {
    eyebrow: "ROASTED FRESH IN SMALL BATCHES",
    title: "Strong. Smooth. Soulful Filter Kaapi",
    subtitle:
      "Slow-roasted for a thick golden decoction and velvety crema. Delivered fresh in aroma-lock zipper pouches.",
    ctaLabel: "Explore All Blends",
    ctaTo: "/shop" as const,
    ctaCategory: "all" as const,
    badge: "Free Shipping Above ₹499",
    image: productHero,
  },
  {
    eyebrow: "INSTANT CRYSTALS & COLD BREW",
    title: "Café-Style Coffee in 10 Seconds",
    subtitle:
      "100% pure freeze-dried Chikmagalur Arabica crystals and overnight cold brew steep bags for work & travel.",
    ctaLabel: "Shop Instant & Cold Brew",
    ctaTo: "/shop" as const,
    ctaCategory: "instant" as const,
    badge: "New Estate Launch",
    image: galleryRoasting,
  },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SLIDES[active] ?? SLIDES[0]!;

  return (
    <section
      id="home"
      className="relative mt-[82px] sm:mt-[92px] overflow-hidden bg-[#173D31]"
    >
      <div className="relative min-h-[420px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Image */}
        <img
          src={slide.image}
          alt={slide.title}
          className="absolute inset-0 size-full object-cover transition-all duration-700"
        />
        {/* Clean gradient overlay for crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#173D31]/92 via-[#241E17]/75 to-[#241E17]/30" />

        {/* Content */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:px-10">
          <div className="max-w-2xl text-white">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#C5382E] px-3 py-1 text-[0.62rem] sm:text-[0.7rem] font-bold uppercase tracking-wider text-white">
                {slide.badge}
              </span>
              <span className="text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#F5B301]">
                {slide.eyebrow}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              {slide.title}
            </h1>

            <p className="mt-3 text-xs sm:text-base leading-relaxed text-white/85 max-w-xl">
              {slide.subtitle}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <Link
                to={slide.ctaTo}
                search={slide.ctaCategory === "all" ? {} : { category: slide.ctaCategory }}
                className="inline-flex items-center gap-2 rounded-full bg-[#174F40] border border-white/20 px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#155C48] transition-all shadow-lg"
              >
                <ShoppingBag className="size-3.5 sm:size-4" />
                {slide.ctaLabel}
                <ArrowRight className="size-3.5 sm:size-4" />
              </Link>
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-[#241E17] hover:bg-[#FAF7F3] transition-colors"
              >
                Brewing Guides
              </Link>
            </div>
          </div>
        </div>

        {/* Left / Right Arrows */}
        <button
          type="button"
          onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="size-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                active === i ? "w-8 bg-[#F5B301]" : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
