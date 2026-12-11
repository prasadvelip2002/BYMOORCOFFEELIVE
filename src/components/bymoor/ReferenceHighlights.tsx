import { Link } from "@tanstack/react-router";
import {
  BLEND_RATIO_GUIDE,
  MARKETPLACE_PARTNERS,
  SHOP_CATEGORIES,
} from "@/data/brandContent";
import { Reveal } from "@/components/bymoor/Reveal";
import {
  ArrowRight,
  Award,
  Building2,
  Coffee,
  CupSoda,
  Factory,
  Gift,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Store,
} from "lucide-react";

const CATEGORY_ICONS = {
  signature: Coffee,
  "pure-arabica": Sparkles,
  instant: CupSoda,
  "cold-brew": Snowflake,
  specialty: Award,
  combos: Gift,
} as const;

export function ShopByCategoryStrip() {
  return (
    <section className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="eyebrow inline-flex items-center gap-1.5 text-[#6B3E26] dark:text-[#D9A441]">
              <Sparkles className="size-3.5 text-[#D9A441]" /> Shop By Category
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-foreground">
              Explore Every Roast &amp; Format
            </h2>
          </div>
          <Link
            to="/shop"
            search={{}}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F5E46] dark:text-[#D9A441] hover:underline"
          >
            Browse All Coffees <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {SHOP_CATEGORIES.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] ?? Coffee;
            return (
              <Reveal key={cat.id} delay={idx * 50}>
                <Link
                  to="/shop"
                  search={{ category: cat.id }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#D4B483]/50 bg-card p-4 sm:p-5 transition-all hover:-translate-y-1 hover:border-[#1F5E46] hover:shadow-md h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#F3E9DB] border border-[#D4B483]/45 text-[#6B3E26] transition-colors group-hover:bg-[#1F5E46] group-hover:text-[#FBF5EC]">
                      <Icon className="size-5" />
                    </span>
                    <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-[#1F5E46]" />
                  </div>
                  <div className="mt-4">
                    <span className="text-[0.6rem] font-bold uppercase tracking-wider text-[#D9A441]">
                      {cat.badge}
                    </span>
                    <h3 className="mt-0.5 font-display text-sm font-bold text-foreground group-hover:text-[#1F5E46] transition-colors line-clamp-1">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-[0.7rem] text-muted-foreground line-clamp-2">
                      {cat.subtitle}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BlendRatioGuide() {
  return (
    <section className="bg-background py-16 lg:py-24 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
              <Coffee className="size-3.5" /> South Indian Degree &amp; Filter Guide
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              Choose Your Signature Coffee-Chicory Ratio
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              From purist 100% single-estate Arabica to velvety 60:40 temple-town degree kaapi, pick the roast ratio tailored to your morning ritual.
            </p>
          </div>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline shrink-0"
          >
            View Brewing Guides <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {BLEND_RATIO_GUIDE.map((item, idx) => (
            <Reveal key={item.ratio} delay={idx * 70}>
              <Link
                to="/products/$slug"
                params={{ slug: item.slug }}
                className="group flex h-full flex-col justify-between rounded-xl sm:rounded-2xl border border-border bg-card p-4 sm:p-6 transition-all hover:-translate-y-1 hover:border-[#1F5E46]/50 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-accent/15 px-3 py-1 font-mono text-xs font-bold text-accent">
                    {item.ratio}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                    {item.strength}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {item.bestFor}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-accent">
                  Explore Blend <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarketplaceBadges() {
  return (
    <section className="bg-card/60 py-14 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 text-center">
        <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
          <Sparkles className="size-3.5" /> Pan-India Quick Commerce &amp; Retail
        </span>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-foreground">
          Also Available Across Leading Platforms
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
          Order direct from our Chikmagalur estate for the Festive 35% OFF &amp; fresh-roast guarantee, or find Bymoor packs on:
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {MARKETPLACE_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="rounded-2xl border border-border bg-background px-4 py-4 flex flex-col items-center justify-center text-center transition-colors hover:border-accent/40"
            >
              <span className="font-display text-base font-bold text-foreground">
                {partner.name}
              </span>
              <span className="mt-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-[0.65rem] font-semibold text-accent">
                {partner.badge}
              </span>
              <span className="mt-1 text-[0.68rem] text-muted-foreground">
                {partner.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs sm:text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 transition-all"
          >
            <ShoppingBag className="size-4" /> Shop Estate-Direct (Best Price + Free Shipping)
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PartnerShowcaseBanner() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Franchise Card (Kumbakonam-inspired) */}
          <div className="rounded-[2rem] border border-accent/25 bg-espresso p-8 sm:p-10 text-cream flex flex-col justify-between relative overflow-hidden">
            <div>
              <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
                <Store className="size-3.5" /> Franchise &amp; Outlets
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold">
                Own a Bymoor Degree Kaapi Cafe
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">
                Partner with an authentic Chikmagalur filter coffee brand. Low-capex Kiosk, Express Cafe, and Flagship Lounge models with complete training and zero-compromise estate supply.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/franchise"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs sm:text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105"
              >
                Explore Franchise Models <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/franchise"
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-3 text-xs sm:text-sm font-semibold text-cream hover:border-accent hover:text-accent"
              >
                <Building2 className="size-4" /> Store Locator
              </Link>
            </div>
          </div>

          {/* Wholesale / B2B Card (Vidya-inspired) */}
          <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
                <Factory className="size-3.5" /> Berry-to-Cup B2B &amp; HORECA
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold text-foreground">
                Bulk Estates, Hotels &amp; Corporate Supply
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Direct farm-gate sourcing from Bababudangiri &amp; Mullayanagiri slopes. Custom roast profiles, 5kg/25kg bulk packs, green beans, and private-label instant or filter coffee for hospitality and exports.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/wholesale"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-xs sm:text-sm font-bold text-secondary-foreground hover:brightness-110"
              >
                Request Wholesale Quote <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
