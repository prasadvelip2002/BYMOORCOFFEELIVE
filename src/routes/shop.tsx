import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import {
  ProductsSection,
  type CategoryFilter,
} from "@/components/ecommerce/ProductsSection";
import {
  BlendRatioGuide,
  MarketplaceBadges,
} from "@/components/bymoor/ReferenceHighlights";
import { TrustBadges } from "@/components/ecommerce/TrustBadges";
import bymoorNatureVisual from "@/assets/customer/bymoor-nature-visual.jpg";
import bymoorTrioStudio from "@/assets/products/bymoor-trio-studio.jpg";
import popupStall from "@/assets/customer/popup-stall.jpeg";
import instantJarStudio from "@/assets/products/instant-jar-studio.jpg";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

const VALID_CATEGORIES = new Set<CategoryFilter>([
  "all",
  "signature",
  "pure-arabica",
  "specialty",
  "instant",
  "cold-brew",
  "combos",
]);

interface ShopSlide {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaCategory?: CategoryFilter;
  ctaTo?: "/franchise";
  badge: string;
  caption: string;
  image: string;
  fit: "cover" | "studio";
  objectPos?: string;
}

const SHOP_SLIDES: ShopSlide[] = [
  {
    eyebrow: "CHIKMAGALUR'S FINEST ESTATE COFFEE",
    title: "Bring Richness to Your Everyday Cup",
    subtitle:
      "Handpicked under thick silver-oak shade in Chikkamagaluru. Classic 80:20, 70:30 & 100% Pure Arabica filter blends.",
    ctaLabel: "Shop Filter Coffee",
    ctaCategory: "signature",
    badge: "Festive Offer: Flat 35% OFF",
    caption: "Bymoor 500g Aroma-Lock Filter Pouches",
    image: bymoorNatureVisual,
    fit: "cover",
    objectPos: "object-center",
  },
  {
    eyebrow: "ROASTED FRESH IN SMALL BATCHES",
    title: "Strong. Smooth. Soulful Filter Kaapi",
    subtitle:
      "Slow-roasted for a thick golden decoction and velvety crema. Delivered fresh in aroma-lock zipper pouches.",
    ctaLabel: "Explore All Blends",
    ctaCategory: "all",
    badge: "Free Shipping Above ₹499",
    caption: "Roasted Small-Batch Estate Range",
    image: bymoorTrioStudio,
    fit: "studio",
  },
  {
    eyebrow: "CONNECTING SOULS, CREATING MEMORIES",
    title: "Live Tasting Bars & Neighbourhood Pop-Ups",
    subtitle:
      "Hand-poured Chikkamagaluru filter kaapi in traditional brass davara-tumblers—crafted for homes, cafés, and community events.",
    ctaLabel: "Explore Franchise & Events",
    ctaTo: "/franchise",
    badge: "Fresh Estate Pop-Ups",
    caption: "Bymoor Live Tasting Counter",
    image: popupStall,
    fit: "cover",
    objectPos: "object-[center_30%]",
  },
  {
    eyebrow: "INSTANT CRYSTALS & COLD BREW",
    title: "Café-Style Coffee in 10 Seconds",
    subtitle:
      "100% pure freeze-dried Chikmagalur Arabica crystals and overnight cold brew steep bags for work & travel.",
    ctaLabel: "Shop Instant & Cold Brew",
    ctaCategory: "instant",
    badge: "New Estate Launch",
    caption: "Freeze-Dried Crystal Glass Jar",
    image: instantJarStudio,
    fit: "studio",
  },
];

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { category?: CategoryFilter } => {
    const raw = typeof search["category"] === "string" ? search["category"] : undefined;
    if (raw && VALID_CATEGORIES.has(raw as CategoryFilter)) {
      return { category: raw as CategoryFilter };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Shop Chikmagalur Filter Coffee, Instant & Brassware | Bymoor Coffee" },
      {
        name: "description",
        content:
          "Browse all Bymoor Coffee blends: 80:20 Royal Reserve, 100% Pure Arabica, Specialty Grade AAA, Freeze-Dried Instant, Cold Brew & Brass Filter Sets.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { category } = Route.useSearch();
  const [active, setActive] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>(
    category ?? "all"
  );

  useEffect(() => {
    setSelectedCategory(category ?? "all");
  }, [category]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SHOP_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SHOP_SLIDES[active] ?? SHOP_SLIDES[0]!;

  const handleHeroCta = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    const el = document.getElementById("products");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageShell topPadding>
      {/* Shop Promotional Hero Carousel (Balanced Responsive Split Showcase) */}
      <section className="relative overflow-hidden bg-espresso border-b border-gold/20 text-cream">
        {/* Subtle decorative botanical glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Copy & Controls */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-gold px-3 py-1 text-[0.62rem] sm:text-xs font-bold uppercase tracking-wider text-gold-foreground shadow-xs">
                  {slide.badge}
                </span>
                <span className="text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {slide.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.12] tracking-tight text-cream">
                {slide.title}
              </h1>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-cream/80 max-w-xl">
                {slide.subtitle}
              </p>

              <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                {slide.ctaTo ? (
                  <Link
                    to={slide.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs sm:text-sm font-bold text-gold-foreground shadow-gold transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <ShoppingBag className="size-4" />
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleHeroCta(slide.ctaCategory ?? "all")}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs sm:text-sm font-bold text-gold-foreground shadow-gold transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <ShoppingBag className="size-4" />
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="size-4" />
                  </button>
                )}

                <Link
                  to="/recipes"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/8 px-5 py-3 text-xs sm:text-sm font-semibold text-cream hover:border-gold hover:text-gold transition-colors"
                >
                  Brewing Guides
                </Link>
              </div>

              {/* Clean Responsive Slide Controls (Works smoothly on Mobile & Desktop without overlapping text) */}
              <div className="mt-7 flex items-center gap-4 pt-4 border-t border-cream/15">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActive((prev) => (prev - 1 + SHOP_SLIDES.length) % SHOP_SLIDES.length)
                    }
                    aria-label="Previous slide"
                    className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-cream/25 bg-cream/8 text-cream hover:border-gold hover:text-gold transition-colors"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive((prev) => (prev + 1) % SHOP_SLIDES.length)}
                    aria-label="Next slide"
                    className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-cream/25 bg-cream/8 text-cream hover:border-gold hover:text-gold transition-colors"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {SHOP_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        active === i
                          ? "w-7 bg-gold"
                          : "w-2 bg-cream/35 hover:bg-cream/65"
                      }`}
                    />
                  ))}
                </div>

                <span className="ml-auto text-xs font-medium text-cream/60">
                  {active + 1} / {SHOP_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Right Cleanly Proportioned Showcase Image Frame (Zero stretching / clipping) */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/25 bg-[#FAF6EE] shadow-2xl aspect-[5/4] sm:aspect-[4/3]">
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.title}
                  className={`size-full transition-all duration-500 ${
                    slide.fit === "studio"
                      ? "object-contain p-2 sm:p-3"
                      : `object-cover ${slide.objectPos ?? "object-center"}`
                  }`}
                />
                <span className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-full bg-espresso/85 px-3 py-1 text-[0.65rem] sm:text-xs font-semibold text-cream backdrop-blur-sm border border-gold/25">
                  {slide.caption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBadges />
      <ProductsSection initialCategory={selectedCategory} />
      <BlendRatioGuide />
      <MarketplaceBadges />
    </PageShell>
  );
}
