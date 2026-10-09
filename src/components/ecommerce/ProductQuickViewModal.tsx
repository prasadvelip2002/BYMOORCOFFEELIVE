import React, { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import type { GrindType } from "@/types/ecommerce";
import {
  X,
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Coffee,
  Mountain,
} from "lucide-react";

export function ProductQuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    buyNow,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const [selectedWeight, setSelectedWeight] = useState<string>("");
  const [selectedGrind, setSelectedGrind] = useState<GrindType>("South Indian Filter (Medium-Fine)");
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (quickViewProduct) {
      const firstVariant = quickViewProduct.variants[0];
      const firstGrind = quickViewProduct.availableGrinds[0];
      if (firstVariant) setSelectedWeight(firstVariant.weight);
      if (firstGrind) setSelectedGrind(firstGrind);
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const fallbackVariant = quickViewProduct.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
  const currentVariant =
    quickViewProduct.variants.find((v) => v.weight === selectedWeight) ?? fallbackVariant;

  const inWishlist = isInWishlist(quickViewProduct.id);
  const discountPercent = Math.round(
    ((currentVariant.mrp - currentVariant.price) / currentVariant.mrp) * 100
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        <div className="relative w-full max-w-3xl transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border">
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute right-4 top-4 z-10 rounded-full bg-background/80 p-2 text-foreground backdrop-blur-md hover:bg-background transition-colors"
          >
            <X className="size-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image & Highlights */}
            <div className="relative bg-muted/40 p-6 flex flex-col justify-between">
              <div className="relative overflow-hidden rounded-2xl border border-border">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="h-80 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent-foreground shadow-gold">
                  {quickViewProduct.badge}
                </span>
              </div>

              {/* Coffee Profile Pills */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl border border-border bg-background/80 p-2.5 flex items-center gap-2">
                  <Coffee className="size-4 text-accent shrink-0" />
                  <div>
                    <span className="text-muted-foreground block text-[0.68rem]">Roast Level</span>
                    <strong className="text-foreground">{quickViewProduct.roastLevel}</strong>
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-background/80 p-2.5 flex items-center gap-2">
                  <Mountain className="size-4 text-secondary shrink-0" />
                  <div>
                    <span className="text-muted-foreground block text-[0.68rem]">Elevation</span>
                    <strong className="text-foreground">{quickViewProduct.elevation}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details & Actions */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                {/* Rating */}
                <div className="flex items-center gap-1.5 text-accent">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground font-semibold">
                    {quickViewProduct.rating} ({quickViewProduct.reviewsCount} verified reviews)
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                  {quickViewProduct.name}
                </h3>
                <p className="text-xs text-secondary font-medium mt-1">
                  {quickViewProduct.subtitle}
                </p>

                {/* Price */}
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-3xl font-bold text-secondary">
                    ₹{currentVariant.price}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{currentVariant.mrp}
                  </span>
                  <span className="rounded-md bg-accent/20 px-2 py-0.5 text-xs font-bold text-accent">
                    {discountPercent}% OFF
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                  {quickViewProduct.description}
                </p>

                {/* Flavor Notes */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {quickViewProduct.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full bg-cream/10 border border-accent/25 px-2.5 py-0.5 text-[0.68rem] text-foreground font-medium"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Weight Selector */}
                <div className="mt-5">
                  <label className="block text-xs font-semibold text-muted-foreground mb-2">
                    Select Pack Size / Weight:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variants.map((v) => (
                      <button
                        key={v.weight}
                        type="button"
                        onClick={() => setSelectedWeight(v.weight)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                          selectedWeight === v.weight
                            ? "border-accent bg-accent text-accent-foreground shadow-sm"
                            : "border-border bg-background text-foreground hover:border-accent/50"
                        }`}
                      >
                        {v.weight} — ₹{v.price}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grind Selector */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5">
                    Select Grind Size:
                  </label>
                  <select
                    value={selectedGrind}
                    onChange={(e) => setSelectedGrind(e.target.value as GrindType)}
                    className="w-full rounded-xl border border-border bg-background py-2 px-3 text-xs focus:border-accent focus:outline-none font-medium"
                  >
                    {quickViewProduct.availableGrinds.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div className="mt-4 flex items-center gap-4">
                  <span className="text-xs font-semibold text-muted-foreground">Quantity:</span>
                  <div className="flex items-center border border-border rounded-full bg-background">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="size-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-l-full"
                    >
                      <Minus className="size-3" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="size-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-r-full"
                    >
                      <Plus className="size-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Flipkart-Style) */}
              <div className="mt-6 pt-4 border-t border-border space-y-2.5">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewProduct, selectedWeight, selectedGrind, quantity, true);
                      setQuickViewProduct(null);
                    }}
                    className="flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-transparent py-3 text-xs sm:text-sm font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition-all shadow-sm"
                  >
                    <ShoppingBag className="size-4" /> Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      buyNow(quickViewProduct, selectedWeight, selectedGrind, quantity);
                      setQuickViewProduct(null);
                    }}
                    className="flex items-center justify-center gap-2 rounded-full bg-secondary py-3 text-xs sm:text-sm font-bold text-secondary-foreground hover:bg-secondary/90 transition-all shadow-md"
                  >
                    <Zap className="size-4" /> Buy Now
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct)}
                    className="flex items-center gap-1.5 hover:text-rose-500 transition-colors"
                  >
                    <Heart
                      className={`size-4 ${
                        inWishlist ? "fill-rose-500 text-rose-500" : ""
                      }`}
                    />
                    <span>{inWishlist ? "Wishlisted" : "Save to Wishlist"}</span>
                  </button>

                  <div className="flex items-center gap-1 text-[0.7rem] text-emerald-600 dark:text-emerald-400 font-medium">
                    <ShieldCheck className="size-3.5" /> 100% Authentic Chikmagalur Roast
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
