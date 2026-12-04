import { createFileRoute } from "@tanstack/react-router";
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
import { Coffee } from "lucide-react";

const VALID_CATEGORIES = new Set<CategoryFilter>([
  "all",
  "signature",
  "pure-arabica",
  "specialty",
  "instant",
  "cold-brew",
  "combos",
]);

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

  return (
    <PageShell topPadding>
      <section className="bg-espresso py-14 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-accent">
            <Coffee className="size-3.5" /> Estate-Direct Storefront
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
            Shop <span className="text-gold-gradient">Bymoor Coffee</span>
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-cream/75">
            Roasted fresh in small batches in Chikkamagaluru. Choose your coffee-to-chicory ratio, preferred grind, and pack size—delivered pan-India with free shipping above ₹499.
          </p>
        </div>
      </section>
      <TrustBadges />
      <ProductsSection initialCategory={category ?? "all"} />
      <BlendRatioGuide />
      <MarketplaceBadges />
    </PageShell>
  );
}
