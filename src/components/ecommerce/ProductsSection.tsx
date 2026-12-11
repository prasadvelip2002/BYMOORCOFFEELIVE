import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import { fetchProductsFromApi } from "@/lib/api";
import type { Product, GrindType } from "@/types/ecommerce";
import { Reveal } from "@/components/bymoor/Reveal";
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Eye,
  Sparkles,
  Coffee,
  Check,
  Flame,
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
  // Selected grind map per product id
  const [selectedGrinds, setSelectedGrinds] = useState<Record<string, GrindType>>({});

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

  const displayedProducts = limit ? sortedProducts.slice(0, limit) : sortedProducts;

  const getVariant = (product: Product) => {
    const fallback = product.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
    const weight = selectedVariants[product.id] ?? fallback.weight;
    return product.variants.find((v) => v.weight === weight) ?? fallback;
  };

  const getGrind = (product: Product): GrindType => {
    const fallback: GrindType = product.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)";
    return selectedGrinds[product.id] ?? fallback;
  };

  return (
    <section id="products" className="bg-background py-14 lg:py-20 relative">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow inline-flex items-center gap-1.5 text-[#6B3E26] dark:text-[#D9A441] bg-[#F3E9DB] dark:bg-muted px-3.5 py-1 rounded-full border border-[#D4B483]/50 mb-3">
            <Sparkles className="size-3 text-[#D9A441]" /> Estate-Direct Coffee Selection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Our Coffee Range
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Rich aroma, bold flavour, and authentic Chikkamagaluru filter coffee—freshly roasted to order.
          </p>
        </div>

        {/* Filter Controls & Search (Full toolbar on /shop; kept clean & uncluttered on Home showcase) */}
        {!showExploreAll && (
          <div className="mt-8 flex flex-col gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
              {[
                { id: "all", label: "All Blends" },
                { id: "signature", label: "Filter Coffee" },
                { id: "pure-arabica", label: "100% Arabica" },
                { id: "specialty", label: "Specialty AAA" },
                { id: "instant", label: "Instant" },
                { id: "cold-brew", label: "Cold Brew" },
                { id: "combos", label: "Brassware & Combos" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as CategoryFilter)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeCategory === cat.id
                      ? "bg-[#1F5E46] text-[#FBF5EC] shadow-sm"
                      : "bg-card border border-[#D4B483]/50 text-[#6B3E26] hover:text-[#0E382E] hover:border-[#1F5E46]/50"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center">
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
          </div>
        )}

        {/* Products Grid: 2-col on mobile, 3-col on tablet, 4-col on desktop (Levista compact layout) */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {displayedProducts.map((product, i) => {
            const currentVariant = getVariant(product);
            const currentGrind = getGrind(product);
            const inWishlist = isInWishlist(product.id);
            const discountPct = Math.round(
              ((currentVariant.mrp - currentVariant.price) / currentVariant.mrp) * 100
            );

            return (
              <Reveal key={product.id} delay={i * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-[#D4B483]/55 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#1F5E46]/50">
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-[#FBF5EC] aspect-square">
                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      className="block size-full"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    {/* Badge */}
                    <span className="absolute left-2 top-2 sm:left-3 sm:top-3 rounded-full bg-[#6B3E26] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[0.55rem] sm:text-[0.65rem] font-bold uppercase tracking-wider text-[#FBF5EC] shadow-sm">
                      {product.badge}
                    </span>

                    {/* Quick View & Wishlist floating buttons */}
                    <div className="absolute right-2 top-2 sm:right-3 sm:top-3 flex flex-col gap-1.5">
                      <button
                        onClick={() => toggleWishlist(product)}
                        aria-label="Toggle Wishlist"
                        className="flex size-7 sm:size-8 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-transform hover:scale-110 hover:text-rose-500 shadow-sm"
                      >
                        <Heart
                          className={`size-3.5 sm:size-4 ${
                            inWishlist ? "fill-rose-500 text-rose-500" : ""
                          }`}
                        />
                      </button>

                      <button
                        onClick={() => setQuickViewProduct(product)}
                        aria-label="Quick View"
                        className="hidden sm:flex opacity-0 group-hover:opacity-100 size-8 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-all hover:scale-110 hover:text-[#1F5E46] shadow-sm"
                      >
                        <Eye className="size-4" />
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-0.5 text-[#D9A441]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="size-3 sm:size-3.5 fill-[#D9A441]" />
                      ))}
                      <span className="ml-1 text-[0.65rem] sm:text-xs text-[#6B3E26] dark:text-[#D4B483] font-semibold">
                        {product.rating}
                      </span>
                    </div>

                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      className="mt-1.5 font-display text-xs sm:text-sm lg:text-base font-bold text-foreground group-hover:text-[#1F5E46] transition-colors line-clamp-2 leading-snug block"
                    >
                      {product.name}
                    </Link>

                    {/* Weight Variant Switcher */}
                    <div className="mt-2.5">
                      <div className="flex flex-wrap gap-1">
                        {product.variants.map((variant) => (
                          <button
                            key={variant.weight}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({
                                ...prev,
                                [product.id]: variant.weight,
                              }))
                            }
                            className={`rounded-md px-1.5 py-0.5 sm:px-2 sm:py-1 text-[0.62rem] sm:text-[0.68rem] font-semibold transition-all ${
                              currentVariant.weight === variant.weight
                                ? "bg-[#1F5E46] text-[#FBF5EC] shadow-sm"
                                : "bg-muted text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {variant.weight}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Grind Selector */}
                    <div className="mt-2">
                      <select
                        aria-label="Select grind type"
                        value={currentGrind}
                        onChange={(e) =>
                          setSelectedGrinds((prev) => ({
                            ...prev,
                            [product.id]: e.target.value as GrindType,
                          }))
                        }
                        className="w-full rounded-md border border-border bg-background py-1 px-2 text-[0.65rem] sm:text-xs text-foreground focus:border-[#1F5E46] focus:outline-none"
                      >
                        {product.availableGrinds.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Pricing */}
                    <div className="mt-auto pt-2.5 flex flex-wrap items-baseline gap-1.5 border-t border-border/60">
                      <span className="font-display text-base sm:text-xl font-bold text-[#0E382E] dark:text-[#FBF5EC]">
                        ₹{currentVariant.price}
                      </span>
                      <span className="text-[0.68rem] sm:text-xs text-muted-foreground line-through">
                        ₹{currentVariant.mrp}
                      </span>
                      <span className="rounded bg-[#D9A441]/25 px-1.5 py-0.5 text-[0.58rem] sm:text-[0.65rem] font-bold text-[#6B3E26] dark:text-[#D9A441]">
                        -{discountPct}%
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(product, currentVariant.weight, currentGrind, 1, true)
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#1F5E46] py-2 px-2.5 text-[0.7rem] sm:text-xs font-bold text-[#FBF5EC] hover:bg-[#0E382E] transition-all"
                      >
                        <ShoppingBag className="size-3 sm:size-3.5" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          buyNow(product, currentVariant.weight, currentGrind, 1)
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#6B3E26] py-2 px-2.5 text-[0.7rem] sm:text-xs font-bold text-[#FBF5EC] hover:bg-[#0E382E] transition-all"
                      >
                        <Zap className="size-3 sm:size-3.5 text-[#D9A441]" />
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
              className="inline-flex items-center gap-2 rounded-full bg-[#1F5E46] px-8 py-3.5 text-sm font-bold text-[#FBF5EC] hover:bg-[#0E382E] transition-all shadow-md"
            >
              View Full Coffee Catalog ({products.length} Blends) <ArrowRight className="size-4 text-[#D9A441]" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
