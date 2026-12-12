import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import { fetchProductsFromApi } from "@/lib/api";
import type { Product, GrindType } from "@/types/ecommerce";
import bymoorPouchStudio from "@/assets/customer/bymoor-pouch-studio.jpg";
import bymoorPairStudio from "@/assets/products/bymoor-pair-studio.jpg";
import bymoorTrioStudio from "@/assets/products/bymoor-trio-studio.jpg";
import instantJarStudio from "@/assets/products/instant-jar-studio.jpg";
import coldBrewStudio from "@/assets/products/cold-brew-studio.jpg";
import brassFilterStudio from "@/assets/products/brass-filter-studio.jpg";
import { Reveal } from "@/components/bymoor/Reveal";
import {
  Heart,
  ShoppingBag,
  Zap,
  Eye,
  Search,
  ArrowRight,
  ArrowUpDown,
} from "lucide-react";

export type CategoryFilter =
  | "all"
  | "signature"
  | "pure-arabica"
  | "specialty"
  | "instant"
  | "cold-brew"
  | "combos";

type PackFormatFilter = "all" | "pouch" | "jar" | "bags" | "kit";
type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "discount";

const CATEGORY_TABS: Array<{
  id: CategoryFilter;
  title: string;
  subtitle: string;
  image: string;
}> = [
  { id: "all", title: "All Blends", subtitle: "Complete Range", image: bymoorTrioStudio },
  { id: "signature", title: "Filter", subtitle: "Coffee", image: bymoorPouchStudio },
  { id: "pure-arabica", title: "Pure Arabica", subtitle: "Estate", image: bymoorPairStudio },
  { id: "instant", title: "Instant", subtitle: "Coffee", image: instantJarStudio },
  { id: "cold-brew", title: "Cold", subtitle: "Coffee", image: coldBrewStudio },
  { id: "combos", title: "Brass", subtitle: "& Combos", image: brassFilterStudio },
];

function CoffeeBeanAccent() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-3.5 w-5 -rotate-12 overflow-hidden rounded-full bg-secondary shadow-xs shrink-0"
    >
      <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rotate-12 bg-background/65" />
    </span>
  );
}

function MalnadCrestMotif({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 42"
      className={`hidden sm:block h-8 w-12 shrink-0 text-secondary dark:text-gold ${flip ? "-scale-x-100" : ""}`}
      fill="currentColor"
    >
      {/* Stylized Malnad forest elephant & coffee sprig crest */}
      <path d="M46 15c-4-4-11-5-17-2-3 1.5-5 4-6 7-3 1-5 3-5 6 0 2 1.2 3.5 3 4v7h4v-7h3v7h4v-8c2.2.3 4.5.3 6.5-.2v8.2h4v-8c1.5-.7 2.8-1.8 3.6-3.2 1.2 1.2 2.4 2.7 2.6 4.4.2 1.6-.6 3.1-2 3.8l1.2 2.2c2.6-1.2 4.1-3.8 3.8-6.6-.4-3.3-2.6-6.2-5.7-7.6zm-26 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
      <circle cx="14" cy="21" r="1.4" opacity="0.6" />
    </svg>
  );
}

export function ProductsSection({
  initialCategory = "all",
  limit,
  showExploreAll = false,
}: {
  initialCategory?: CategoryFilter;
  limit?: number;
  showExploreAll?: boolean;
}) {
  const {
    addToCart,
    buyNow,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
  } = useShop();

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(initialCategory);
  const [packFormat, setPackFormat] = useState<PackFormatFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  // Selected variant weight map per product id
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  useEffect(() => {
    void fetchProductsFromApi().then(setProducts);
  }, []);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const matchesPackFormat = (product: Product) => {
    if (packFormat === "all") return true;
    const weights = product.variants.map((v) => v.weight.toLowerCase()).join(" ");
    if (packFormat === "jar") return weights.includes("jar");
    if (packFormat === "bags") return weights.includes("bag");
    if (packFormat === "kit") return weights.includes("kit");
    return !weights.includes("jar") && !weights.includes("bag") && !weights.includes("kit");
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch && matchesPackFormat(product);
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aVar = a.variants[0] ?? { price: 0, mrp: 1 };
    const bVar = b.variants[0] ?? { price: 0, mrp: 1 };
    if (sortBy === "price-asc") return aVar.price - bVar.price;
    if (sortBy === "price-desc") return bVar.price - aVar.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "discount") {
      const aDisc = (aVar.mrp - aVar.price) / aVar.mrp;
      const bDisc = (bVar.mrp - bVar.price) / bVar.mrp;
      return bDisc - aDisc;
    }
    return 0;
  });

  // When user clicks a specific category tab on Home, show all matches in that category;
  // when "all" is active with a limit, respect the preview limit.
  const displayedProducts =
    limit && activeCategory === "all" ? sortedProducts.slice(0, limit) : sortedProducts;

  const getVariant = (product: Product) => {
    const fallback = product.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
    const weight = selectedVariants[product.id] ?? fallback.weight;
    return product.variants.find((v) => v.weight === weight) ?? fallback;
  };

  const getGrind = (product: Product): GrindType => {
    return product.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)";
  };

  return (
    <section id="products" className="bg-background py-14 lg:py-20 relative overflow-hidden">
      {/* Levista-inspired top-left hand-drawn coffee branch & curved frame */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none hidden md:block absolute -top-2 -left-2 w-40 lg:w-52 text-primary/35 dark:text-gold/25"
        fill="none"
      >
        <path
          d="M0 132 C82 132 128 84 128 0"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.6"
        />
        <g stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.12">
          <path d="M18 12 C42 28 52 56 34 78 C16 62 12 36 18 12 Z" />
          <path d="M52 2 C74 18 82 44 66 64 C48 50 44 26 52 2 Z" />
          <path d="M4 62 C30 70 46 94 34 120 C12 108 2 84 4 62 Z" />
          <path d="M42 74 C66 80 82 102 72 126 C50 116 38 94 42 74 Z" />
        </g>
        <g fill="currentColor" opacity="0.55">
          <ellipse cx="92" cy="24" rx="5.5" ry="7.5" transform="rotate(-18 92 24)" />
          <ellipse cx="64" cy="70" rx="5" ry="7" transform="rotate(22 64 70)" />
          <ellipse cx="52" cy="144" rx="5.5" ry="7.5" transform="rotate(-12 52 144)" />
          <ellipse cx="26" cy="106" rx="4.5" ry="6.5" transform="rotate(30 26 106)" />
        </g>
      </svg>

      <div className="mx-auto max-w-7xl px-5 lg:px-10 relative">
        {/* Levista-Style Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-[0.26em] text-coffee dark:text-gold">
            <CoffeeBeanAccent />
            <span>Shop By Category</span>
            <CoffeeBeanAccent />
          </div>

          <div className="mt-3 flex items-center justify-center gap-4 sm:gap-6">
            <MalnadCrestMotif />
            <h2 className="font-display text-xl sm:text-3xl lg:text-[2.55rem] font-bold uppercase tracking-[0.04em] leading-tight text-foreground">
              Different Blends, Different Strengths
            </h2>
            <MalnadCrestMotif flip />
          </div>

          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Choose the blend that suits your preference, add hot milk or water, stir and enjoy.
          </p>
        </div>

        {/* Levista-Style Visual Image Category Tabs (Swipeable on mobile/tablet, centered on desktop) */}
        <div className="mt-7 sm:mt-8 flex items-end justify-start lg:justify-center gap-4 sm:gap-7 lg:gap-8 overflow-x-auto pt-2 pb-2 px-2">
          {CATEGORY_TABS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className="group relative flex shrink-0 flex-col items-center pb-2.5 transition-all cursor-pointer focus:outline-none"
              >
                <div
                  className={`h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-2xl border p-1 transition-all duration-300 ${
                    isActive
                      ? "border-primary/45 dark:border-gold/55 bg-card shadow-md scale-105 opacity-100"
                      : "border-border/60 bg-card/70 opacity-65 grayscale-[25%] group-hover:opacity-100 group-hover:grayscale-0"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={`${cat.title} ${cat.subtitle}`}
                    className="size-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="mt-2.5 text-center leading-tight">
                  <span
                    className={`block text-[0.7rem] sm:text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {cat.title}
                  </span>
                  <span
                    className={`block text-[0.66rem] font-medium ${
                      isActive
                        ? "text-coffee dark:text-gold"
                        : "text-muted-foreground/75"
                    }`}
                  >
                    {cat.subtitle}
                  </span>
                </span>

                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-primary dark:bg-gold" />
                )}
              </button>
            );
          })}
        </div>

        {/* Additional Sort / Search / Pack Format Controls on /shop */}
        {!showExploreAll && (
          <div className="mt-6 flex flex-wrap items-center gap-2 w-full justify-center">
              <select
                aria-label="Filter by pack format"
                value={packFormat}
                onChange={(e) => setPackFormat(e.target.value as PackFormatFilter)}
                className="rounded-full border border-border bg-card py-2 px-3 text-xs text-foreground focus:border-accent focus:outline-none"
              >
                <option value="all">All Pack Formats</option>
                <option value="pouch">Aroma Pouches (250g–2kg)</option>
                <option value="jar">Glass Jars (Instant)</option>
                <option value="bags">Cold Brew Steep Bags</option>
                <option value="kit">Brass Filter Kits</option>
              </select>

              <div className="relative flex items-center">
                <ArrowUpDown className="absolute left-3 size-3.5 text-muted-foreground pointer-events-none" />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-border bg-card py-2 pl-8 pr-3 text-xs text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Customer Rated</option>
                  <option value="discount">Highest Discount</option>
                </select>
              </div>

              <div className="relative w-full sm:w-52">
                <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search beans, roasts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-border bg-card py-2 pl-9 pr-3 text-xs focus:border-accent focus:outline-none"
                />
              </div>
          </div>
        )}

        {/* Levista-Style Compact 5-Column Product Grid: Clean studio tiles, -% pill, minimal text & single Add to Cart CTA */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {displayedProducts.map((product, i) => {
            const currentVariant = getVariant(product);
            const currentGrind = getGrind(product);
            const inWishlist = isInWishlist(product.id);
            const discountPct = Math.round(
              ((currentVariant.mrp - currentVariant.price) / currentVariant.mrp) * 100
            );

            return (
              <Reveal key={product.id} delay={i * 50}>
                <article className="group flex h-full flex-col">
                  {/* Soft Studio Image Tile with Uniform Botanical Engraving & Discount Pill */}
                  <div className="relative overflow-hidden rounded-xl border border-border/45 bg-card aspect-square shadow-xs transition-shadow duration-300 group-hover:shadow-md">
                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      className="relative z-10 block size-full"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105 dark:brightness-95"
                      />
                    </Link>

                    {/* Levista-Style Compact Discount Pill */}
                    {discountPct > 0 && (
                      <span className="absolute left-2.5 top-2.5 z-20 rounded-full bg-destructive px-2.5 py-0.5 text-[0.65rem] font-bold text-destructive-foreground shadow-xs">
                        -{discountPct}%
                      </span>
                    )}

                    {/* Subtle Top-Right Wishlist & Quick View Controls */}
                    <div className="absolute right-2 top-2 z-20 flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label="Toggle Wishlist"
                        className="flex size-7 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-transform hover:scale-110 hover:text-rose-500 shadow-xs border border-border/40"
                      >
                        <Heart
                          className={`size-3.5 ${inWishlist ? "fill-rose-500 text-rose-500" : ""}`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        aria-label="Quick View 4-Photo Gallery"
                        title="Quick View & 4-Photo Gallery"
                        className="flex size-7 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-all sm:opacity-0 sm:group-hover:opacity-100 hover:scale-110 hover:text-primary shadow-xs border border-border/40"
                      >
                        <Eye className="size-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Minimal Clean Details Below Tile */}
                  <div className="mt-2.5 flex flex-1 flex-col">
                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      title={product.name}
                      className="text-sm font-semibold text-foreground hover:text-primary dark:hover:text-gold transition-colors line-clamp-1"
                    >
                      {product.name}
                    </Link>

                    {/* Minimal Weight Switcher Row */}
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      {product.variants.map((variant) => {
                        const selected = currentVariant.weight === variant.weight;
                        return (
                          <button
                            key={variant.weight}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({
                                ...prev,
                                [product.id]: variant.weight,
                              }))
                            }
                            className={`text-[0.7rem] transition-colors cursor-pointer ${
                              selected
                                ? "font-bold text-foreground underline underline-offset-2 decoration-primary dark:decoration-gold"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {variant.weight}
                          </button>
                        );
                      })}
                    </div>

                    {/* Clean Compact Price Line */}
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="text-sm font-bold text-destructive dark:text-gold">
                        ₹{currentVariant.price}.00
                      </span>
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{currentVariant.mrp}.00
                      </span>
                    </div>

                    {/* Responsive Action Row: Full-width stacked on <640px phones, side-by-side on sm+ */}
                    <div className="mt-auto pt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(product, currentVariant.weight, currentGrind, 1, true)
                        }
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-primary px-2.5 text-xs sm:text-[0.7rem] font-semibold text-primary-foreground shadow-xs transition-all hover:brightness-110 active:scale-[0.98]"
                      >
                        <ShoppingBag className="size-3.5 sm:size-3 shrink-0" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          buyNow(product, currentVariant.weight, currentGrind, 1)
                        }
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-primary/40 dark:border-gold/55 bg-card/70 px-2.5 text-xs sm:text-[0.7rem] font-semibold text-primary dark:text-gold transition-all hover:bg-primary/8 dark:hover:bg-gold/12 active:scale-[0.98]"
                      >
                        <Zap className="size-3.5 sm:size-3 shrink-0 text-gold" />
                        <span>Buy Now</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {showExploreAll && (
          <div className="mt-10 text-center">
            <Link
              to="/shop"
              search={{}}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-90 transition-all shadow-md"
            >
              View Full Coffee Catalog ({products.length} Blends) <ArrowRight className="size-4 text-gold" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
