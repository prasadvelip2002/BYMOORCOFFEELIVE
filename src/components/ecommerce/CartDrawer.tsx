import React, { useState } from "react";
import { useShop } from "@/context/ShopContext";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check,
  Truck,
} from "lucide-react";
import { AVAILABLE_COUPONS } from "@/data/products";

export function CartDrawer() {
  const {
    cart,
    selectedCartItems,
    selectedItemsCount,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    toggleCartItemSelected,
    setAllCartSelected,
    subtotal,
    mrpTotal,
    discount,
    couponDiscount,
    shippingFee,
    total,
    totalSavings,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    user,
    setIsAuthModalOpen,
    setIsCheckoutOpen,
  } = useShop();

  const [couponInput, setCouponInput] = useState("");

  if (!isCartOpen) return null;

  const allSelected =
    cart.length > 0 && selectedCartItems.length === cart.length;

  const freeShippingThreshold = 499;
  const progressToFreeShipping =
    shippingFee === 0
      ? 100
      : Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const amountNeededForFreeShipping =
    shippingFee === 0 ? 0 : Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = applyCoupon(couponInput);
    if (ok) setCouponInput("");
  };

  const handleProceedToCheckout = () => {
    if (selectedItemsCount === 0) return;
    setIsCartOpen(false);
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex w-full justify-end pl-0 sm:pl-10 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-md bg-card text-card-foreground shadow-2xl flex flex-col border-l border-border overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 sm:px-6 py-4 sm:py-5 bg-background">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent/20 text-accent">
                <ShoppingBag className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold">Your Coffee Cart</h2>
                <p className="text-xs text-muted-foreground">
                  {cart.length === 0
                    ? "Cart is empty"
                    : `${selectedCartItems.length} of ${cart.length} product(s) selected`}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              aria-label="Close cart"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          {cart.length > 0 && (
            <div className="bg-espresso/5 px-4 sm:px-6 py-3 border-b border-border">
              <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                <span className="flex items-center gap-1.5 font-medium text-foreground">
                  <Truck className="size-3.5 text-accent" />
                  {amountNeededForFreeShipping === 0
                    ? "🎉 You have qualified for FREE Shipping!"
                    : `Add ₹${amountNeededForFreeShipping} more for FREE Shipping!`}
                </span>
                <span className="font-semibold text-accent">{progressToFreeShipping}%</span>
              </div>
              <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-500 rounded-full"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <ShoppingBag className="size-10 stroke-1" />
                </div>
                <h3 className="font-display text-xl">Your cart is empty</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  Bring the authentic aroma of Chikmagalur to your home. Explore our master-roasted filter coffees.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-secondary transition-colors"
                >
                  Explore Signature Coffees
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Select All / Unselect All Bar */}
                <div className="flex items-center justify-between rounded-xl border border-border bg-muted/40 px-3.5 py-2 text-xs">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none font-semibold text-foreground">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={(e) => setAllCartSelected(e.target.checked)}
                      className="size-4 rounded accent-primary cursor-pointer"
                    />
                    <span>
                      Select All ({selectedCartItems.length}/{cart.length})
                    </span>
                  </label>
                  <span className="text-[0.68rem] text-muted-foreground">
                    Only checked items will be billed
                  </span>
                </div>

                {cart.map((item) => {
                  const isSelected = item.selected !== false;
                  return (
                  <div
                    key={item.cartItemId}
                    className={`flex gap-3 sm:gap-4 p-3 sm:p-3.5 rounded-2xl border transition-all hover:shadow-sm ${
                      isSelected
                        ? "border-border bg-background"
                        : "border-border/50 bg-muted/30 opacity-65"
                    }`}
                  >
                    <div className="flex items-center shrink-0">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleCartItemSelected(item.cartItemId)}
                        aria-label={`Select ${item.name} for checkout`}
                        className="size-4 rounded accent-primary cursor-pointer"
                      />
                    </div>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-16 sm:size-20 rounded-xl object-cover shrink-0 border border-border"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-bold truncate leading-tight">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                          title="Remove item"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[0.72rem] text-muted-foreground">
                        <span className="font-semibold text-primary dark:text-gold shrink-0">{item.weight}</span>
                        <span>•</span>
                        <span className="truncate">{item.grind}</span>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="font-bold text-sm text-foreground">
                            ₹{item.price * item.quantity}
                          </span>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{item.mrp * item.quantity}
                          </span>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex items-center border border-border rounded-full bg-card">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="size-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-l-full"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="size-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-r-full"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  );
                })}

                {/* Promo Code Box */}
                <div className="pt-2">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-accent/10 border border-accent/30 text-xs">
                      <div className="flex items-center gap-2">
                        <Check className="size-4 text-accent" />
                        <div>
                          <span className="font-bold text-foreground">
                            {appliedCoupon.code}
                          </span>
                          <p className="text-muted-foreground">
                            Saved {appliedCoupon.discountPercent}% on items!
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-xs font-semibold text-destructive hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-1 min-w-0">
                        <Tag className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Promo Code (e.g. FESTIVE35)"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                          className="w-full rounded-full border border-border bg-background py-2 pl-9 pr-3 text-xs uppercase focus:border-accent focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={!couponInput.trim()}
                        className="shrink-0 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground hover:bg-secondary/90 disabled:opacity-50 transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}

                  {/* Available Coupon Pills */}
                  {!appliedCoupon && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {AVAILABLE_COUPONS.map((c) => (
                        <button
                          key={c.code}
                          onClick={() => applyCoupon(c.code)}
                          className="inline-flex items-center gap-1 rounded-full border border-dashed border-accent/40 bg-accent/5 px-2.5 py-1 text-[0.68rem] text-foreground hover:bg-accent/15 transition-colors"
                        >
                          <span className="font-semibold text-accent">{c.code}</span>
                          <span className="text-muted-foreground">({c.discountPercent}% OFF)</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-border bg-background p-4 sm:p-6 space-y-4">
              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Price ({selectedItemsCount} selected items)</span>
                  <span className="line-through">₹{mrpTotal}</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span>Discounted Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-accent font-medium">
                    <span>Festive Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                {appliedCoupon && (
                  <div className="flex justify-between text-accent font-medium">
                    <span>Coupon Discount ({appliedCoupon.code})</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>
                    {shippingFee === 0 ? (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        FREE
                      </span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between text-base font-bold text-foreground">
                  <span>Total Payable</span>
                  <span className="font-display text-lg text-primary dark:text-gold">₹{total}</span>
                </div>
                {totalSavings > 0 && (
                  <p className="text-[0.7rem] text-emerald-600 dark:text-emerald-400 font-semibold text-right">
                    You save ₹{totalSavings} on this order!
                  </p>
                )}
              </div>

              {/* Checkout Button (Flipkart Style) */}
              <button
                type="button"
                disabled={selectedItemsCount === 0}
                onClick={handleProceedToCheckout}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 px-6 font-semibold text-primary-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md group"
              >
                <span>
                  {selectedItemsCount === 0
                    ? "Select at least 1 item"
                    : `Proceed to Checkout (${selectedItemsCount})`}
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[0.7rem] text-muted-foreground">
                <ShieldCheck className="size-3.5 text-accent" />
                <span>100% Secure Checkout · Razorpay / COD · Pan-India Delivery</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
