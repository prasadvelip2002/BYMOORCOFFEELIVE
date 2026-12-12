import React from "react";
import { useShop } from "@/context/ShopContext";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";

export function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
  } = useShop();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex w-full justify-end pl-0 sm:pl-10 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-md bg-card text-card-foreground shadow-2xl flex flex-col border-l border-border overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 sm:px-6 py-4 sm:py-5 bg-background">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-rose-500/15 text-rose-500">
                <Heart className="size-5 fill-rose-500" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold">Your Wishlist</h2>
                <p className="text-xs text-muted-foreground">
                  {wishlistProducts.length} item(s) saved for later
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              aria-label="Close wishlist"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Heart className="size-10 stroke-1" />
                </div>
                <h3 className="font-display text-xl">Your wishlist is empty</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  Explore our Chikmagalur single estate coffees and tap the heart icon to save your favorites!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlistProducts.map((product) => {
                  const defaultVariant = product.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
                  const defaultGrind = product.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)";

                  return (
                    <div
                      key={product.id}
                      className="flex gap-3 sm:gap-4 p-3 sm:p-3.5 rounded-2xl border border-border bg-background transition-shadow hover:shadow-sm"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="size-16 sm:size-20 rounded-xl object-cover shrink-0 border border-border"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-sm font-bold truncate">
                            {product.name}
                          </h4>
                          <button
                            onClick={() => toggleWishlist(product)}
                            className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                            title="Remove from wishlist"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <p className="text-xs text-primary dark:text-gold font-medium mt-0.5">
                          {defaultVariant.weight} · {product.roastLevel}
                        </p>
                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="font-bold text-sm text-foreground">
                            ₹{defaultVariant.price}
                          </span>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{defaultVariant.mrp}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            addToCart(product, defaultVariant.weight, defaultGrind, 1, true);
                            setIsWishlistOpen(false);
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-secondary transition-colors"
                        >
                          <ShoppingBag className="size-3.5" /> Move to Cart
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
