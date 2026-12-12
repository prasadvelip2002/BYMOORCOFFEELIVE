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
import singlePack1 from "@/assets/customer/single-pack1.png";
import packHills from "@/assets/customer/pack-hills.jpeg";
import popupStall from "@/assets/customer/popup-stall.jpeg";
import packCloseup from "@/assets/customer/pack-closeup.jpeg";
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
  image: string;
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
    image: singlePack1,
  },
  {
    eyebrow: "ROASTED FRESH IN SMALL BATCHES",
    title: "Strong. Smooth. Soulful Filter Kaapi",
    subtitle:
      "Slow-roasted for a thick golden decoction and velvety crema. Delivered fresh in aroma-lock zipper pouches.",
    ctaLabel: "Explore All Blends",
    ctaCategory: "all",
    badge: "Free Shipping Above ₹499",
    image: packHills,
  },
  {
    eyebrow: "CONNECTING SOULS, CREATING MEMORIES",
    title: "Live Tasting Bars & Neighbourhood Pop-Ups",
    subtitle:
      "Hand-poured Chikkamagaluru filter kaapi in traditional brass davara-tumblers—crafted for homes, cafés, and community events.",
    ctaLabel: "Explore Franchise & Events",
    ctaTo: "/franchise",
    badge: "Fresh Estate Pop-Ups",
    image: popupStall,
  },
  {
    eyebrow: "INSTANT CRYSTALS & COLD BREW",
    title: "Café-Style Coffee in 10 Seconds",
    subtitle:
      "100% pure freeze-dried Chikmagalur Arabica crystals and overnight cold brew steep bags for work & travel.",
    ctaLabel: "Shop Instant & Cold Brew",
    ctaCategory: "instant",
    badge: "New Estate Launch",
    image: packCloseup,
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
      {/* Shop Promotional Hero Carousel */}
      <section className="relative overflow-hidden bg-espresso border-b border-accent/20">
        <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex items-center">
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 size-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/75 to-espresso/30" />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:px-10">
            <div className="max-w-2xl text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-secondary px-3 py-1 text-[0.62rem] sm:text-[0.7rem] font-bold uppercase tracking-wider text-secondary-foreground">
                  {slide.badge}
                </span>
                <span className="text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-gold">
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
                {slide.ctaTo ? (
                  <Link
                    to={slide.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-primary border border-white/20 px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-primary-foreground hover:bg-primary transition-all shadow-lg"
                  >
                    <ShoppingBag className="size-3.5 sm:size-4" />
                    {slide.ctaLabel}
                    <ArrowRight className="size-3.5 sm:size-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleHeroCta(slide.ctaCategory ?? "all")}
                    className="inline-flex items-center gap-2 rounded-full bg-primary border border-white/20 px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-primary-foreground hover:bg-primary transition-all shadow-lg"
                  >
                    <ShoppingBag className="size-3.5 sm:size-4" />
                    {slide.ctaLabel}
                    <ArrowRight className="size-3.5 sm:size-4" />
                  </button>
                )}
                <Link
                  to="/recipes"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-espresso hover:bg-cream transition-colors"
                >
                  Brewing Guides
                </Link>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setActive((prev) => (prev - 1 + SHOP_SLIDES.length) % SHOP_SLIDES.length)
            }
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % SHOP_SLIDES.length)}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {SHOP_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  active === i
                    ? "w-8 bg-gold"
                    : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            ))}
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
