import React, { useState } from "react";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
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
} from "lucide-react";

type CategoryFilter = "all" | "signature" | "pure-arabica" | "specialty" | "combos";

export function ProductsSection() {
  const {
    addToCart,
    buyNow,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
  } = useShop();

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  // Selected variant weight map per product id
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  // Selected grind map per product id
  const [selectedGrinds, setSelectedGrinds] = useState<Record<string, GrindType>>({});

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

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
    <section id="products" className="bg-background py-20 lg:py-28 relative">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow inline-flex items-center gap-1.5 text-accent bg-accent/10 px-3.5 py-1 rounded-full border border-accent/20 mb-3">
            <Sparkles className="size-3" /> Freshly Roasted Estate Coffees
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            From Chikmagalur Hills to Your Cup
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Select your preferred roast, grind, and pack size. Enjoy free delivery on orders above ₹499 and festive savings up to 35% OFF.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Blends" },
              { id: "signature", label: "Filter Coffee (80:20 & 70:30)" },
              { id: "pure-arabica", label: "100% Pure Arabica" },
              { id: "specialty", label: "Specialty Grade AAA" },
              { id: "combos", label: "Heritage Combos" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryFilter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-secondary text-secondary-foreground shadow-sm"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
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

        {/* Products Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, i) => {
            const currentVariant = getVariant(product);
            const currentGrind = getGrind(product);
            const inWishlist = isInWishlist(product.id);
            const discountPct = Math.round(
              ((currentVariant.mrp - currentVariant.price) / currentVariant.mrp) * 100
            );

            return (
              <Reveal key={product.id} delay={i * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:border-accent/40">
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-muted/40 aspect-[4/3]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badge */}
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent-foreground shadow-gold">
                      {product.badge}
                    </span>

                    {/* Quick View & Wishlist floating buttons */}
                    <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
                      <button
                        onClick={() => toggleWishlist(product)}
                        aria-label="Toggle Wishlist"
                        className="flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-transform hover:scale-110 hover:text-rose-500 shadow-sm"
                      >
                        <Heart
                          className={`size-4 ${
                            inWishlist ? "fill-rose-500 text-rose-500" : ""
                          }`}
                        />
                      </button>

                      <button
                        onClick={() => setQuickViewProduct(product)}
                        aria-label="Quick View"
                        className="flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-transform hover:scale-110 hover:text-secondary shadow-sm"
                      >
                        <Eye className="size-4" />
                      </button>
                    </div>

                    {/* Roast overlay chip */}
                    <div className="absolute bottom-3 left-3.5 flex items-center gap-1 rounded-full bg-espresso/85 backdrop-blur-md px-2.5 py-1 text-[0.68rem] text-cream font-medium">
                      <Flame className="size-3 text-accent" />
                      <span>{product.roastLevel}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-1 text-accent">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="size-3.5 fill-accent" />
                      ))}
                      <span className="ml-1.5 text-xs text-muted-foreground font-semibold">
                        {product.rating} ({product.reviewsCount})
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-foreground group-hover:text-secondary transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-secondary font-medium mt-0.5 line-clamp-1">
                      {product.subtitle}
                    </p>

                    {/* Flavor Notes */}
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {product.notes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full bg-accent/10 text-foreground px-2 py-0.5 text-[0.65rem] font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    {/* Weight Variant Switcher */}
                    <div className="mt-4">
                      <span className="text-[0.68rem] font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">
                        Select Weight:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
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
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                              currentVariant.weight === variant.weight
                                ? "bg-accent text-accent-foreground shadow-sm"
                                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                            }`}
                          >
                            {variant.weight}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Grind Selector */}
                    <div className="mt-3">
                      <span className="text-[0.68rem] font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
                        Grind Option:
                      </span>
                      <select
                        value={currentGrind}
                        onChange={(e) =>
                          setSelectedGrinds((prev) => ({
                            ...prev,
                            [product.id]: e.target.value as GrindType,
                          }))
                        }
                        className="w-full rounded-lg border border-border bg-background py-1.5 px-2.5 text-xs text-foreground focus:border-accent focus:outline-none"
                      >
                        {product.availableGrinds.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Pricing */}
                    <div className="mt-4 flex items-baseline gap-2.5 border-t border-border/60 pt-3">
                      <span className="font-display text-2xl font-bold text-secondary">
                        ₹{currentVariant.price}
                      </span>
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{currentVariant.mrp}
                      </span>
                      <span className="rounded bg-accent/20 px-1.5 py-0.5 text-[0.65rem] font-bold text-accent">
                        {discountPct}% OFF
                      </span>
                    </div>

                    {/* Action Buttons (Flipkart-Style Add to Cart + Buy Now) */}
                    <div className="mt-4 grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(product, currentVariant.weight, currentGrind, 1, true)
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-primary bg-background py-2.5 px-3 text-xs font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition-all shadow-sm"
                      >
                        <ShoppingBag className="size-3.5" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          buyNow(product, currentVariant.weight, currentGrind, 1)
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-secondary py-2.5 px-3 text-xs font-bold text-secondary-foreground hover:bg-secondary/90 transition-all shadow-md"
                      >
                        <Zap className="size-3.5" />
                        <span>Buy Now</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
