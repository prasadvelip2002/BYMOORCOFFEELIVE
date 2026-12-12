import React, { useState, useEffect, useRef } from "react";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import { fetchProductsFromApi } from "@/lib/api";
import type { Product } from "@/types/ecommerce";
import {
  X,
  Search,
  ShoppingBag,
  Eye,
  Star,
  Coffee,
  ArrowRight,
} from "lucide-react";

export function SearchModal() {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    setQuickViewProduct,
    addToCart,
  } = useShop();

  const [query, setQuery] = useState("");
  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      void fetchProductsFromApi().then(setCatalog);
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const results = catalog.filter((p) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.notes.some((n) => n.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/85 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSearchModalOpen(false)}
      />

      <div className="flex min-h-full items-start justify-center p-4 pt-16 sm:p-6 sm:pt-20 text-center">
        <div className="relative w-full max-w-2xl transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border">
          {/* Search Input Bar */}
          <div className="relative flex items-center border-b border-border bg-background px-5 py-4">
            <Search className="size-5 text-accent shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search Chikmagalur coffees, roast, tasting notes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-xs text-muted-foreground hover:text-foreground mr-2"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsSearchModalOpen(false)}
              className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Search Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
            {!query.trim() ? (
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Popular Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "80:20 Filter Coffee",
                    "100% Pure Arabica",
                    "Mysore Nuggets Extra Bold",
                    "Dark Roast",
                    "Brass Filter Combo",
                    "Single Estate",
                  ].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setQuery(tag)}
                      className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-3">
                    Featured Signature Blends
                  </span>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {PRODUCTS.slice(0, 2).map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setQuickViewProduct(p);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex gap-3 p-3 rounded-2xl border border-border bg-background hover:border-accent/40 cursor-pointer transition-all"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="size-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <h5 className="font-display text-xs font-bold truncate">
                            {p.name}
                          </h5>
                          <p className="text-[0.68rem] text-secondary dark:text-gold mt-0.5">
                            From ₹{p.variants[0]?.price ?? 390}
                          </p>
                          <div className="mt-1 flex items-center gap-1 text-[0.68rem] text-muted-foreground">
                            <Star className="size-3 fill-accent text-accent" />
                            <span>{p.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <Coffee className="size-10 text-muted-foreground mx-auto stroke-1" />
                <h4 className="font-display text-base">No coffees found</h4>
                <p className="text-xs text-muted-foreground">
                  Try searching for "Arabica", "Filter", "80:20", or "Nuggets"
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  Found {results.length} result(s) for "{query}"
                </p>
                {results.map((product) => {
                  const variant = product.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
                  const grind = product.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)";

                  return (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-border bg-background hover:shadow-sm transition-all"
                    >
                      <div
                        onClick={() => {
                          setQuickViewProduct(product);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center gap-3.5 flex-1 min-w-0 cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="size-14 rounded-xl object-cover shrink-0 border border-border"
                        />
                        <div className="min-w-0">
                          <h5 className="font-display text-sm font-bold text-foreground truncate">
                            {product.name}
                          </h5>
                          <p className="text-xs text-secondary dark:text-gold font-medium mt-0.5">
                            {variant.weight} · {product.roastLevel}
                          </p>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="font-bold text-sm text-foreground">
                              ₹{variant.price}
                            </span>
                            <span className="text-xs text-muted-foreground line-through">
                              ₹{variant.mrp}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product, variant.weight, grind, 1, true);
                            setIsSearchModalOpen(false);
                          }}
                          className="flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold text-accent-foreground shadow-gold hover:opacity-90 transition-opacity"
                        >
                          <ShoppingBag className="size-3.5" />
                          <span className="hidden sm:inline">Add</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
