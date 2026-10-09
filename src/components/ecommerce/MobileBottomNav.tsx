import React, { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import { Home, ShoppingBag, Search, ShoppingCart, User } from "lucide-react";

export function MobileBottomNav() {
  const {
    totalItemsCount,
    setIsCartOpen,
    setIsSearchModalOpen,
    setIsAuthModalOpen,
    user,
  } = useShop();

  const [activeTab, setActiveTab] = useState<"home" | "shop" | "search" | "cart" | "account">("home");

  // Track active section based on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const productsEl = document.getElementById("products");
      if (productsEl) {
        const top = productsEl.offsetTop - 200;
        const height = productsEl.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          setActiveTab("shop");
          return;
        }
      }
      if (scrollPos < 300) {
        setActiveTab("home");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (tab: "home" | "shop" | "search" | "cart" | "account") => {
    setActiveTab(tab);
    if (tab === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tab === "shop") {
      const el = document.getElementById("products");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (tab === "search") {
      setIsSearchModalOpen(true);
    } else if (tab === "cart") {
      setIsCartOpen(true);
    } else if (tab === "account") {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.15)] md:hidden">
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto items-center px-1">
        {/* Home */}
        <button
          onClick={() => handleNav("home")}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === "home" ? "text-accent font-bold" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Home className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">Home</span>
          {activeTab === "home" && (
            <span className="size-1 rounded-full bg-accent -mt-0.5" />
          )}
        </button>

        {/* Shop */}
        <button
          onClick={() => handleNav("shop")}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === "shop" ? "text-accent font-bold" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ShoppingBag className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">Shop</span>
          {activeTab === "shop" && (
            <span className="size-1 rounded-full bg-accent -mt-0.5" />
          )}
        </button>

        {/* Search */}
        <button
          onClick={() => handleNav("search")}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === "search" ? "text-accent font-bold" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Search className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">Search</span>
          {activeTab === "search" && (
            <span className="size-1 rounded-full bg-accent -mt-0.5" />
          )}
        </button>

        {/* Cart */}
        <button
          onClick={() => handleNav("cart")}
          className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === "cart" ? "text-accent font-bold" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <div className="relative">
            <ShoppingCart className="size-5" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-accent text-[0.6rem] font-bold text-accent-foreground shadow-sm">
                {totalItemsCount}
              </span>
            )}
          </div>
          <span className="text-[0.65rem] uppercase tracking-wider">Cart</span>
          {activeTab === "cart" && (
            <span className="size-1 rounded-full bg-accent -mt-0.5" />
          )}
        </button>

        {/* Account */}
        <button
          onClick={() => handleNav("account")}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === "account" ? "text-accent font-bold" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <User className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider truncate max-w-[50px]">
            {user ? "Account" : "Sign In"}
          </span>
          {activeTab === "account" && (
            <span className="size-1 rounded-full bg-accent -mt-0.5" />
          )}
        </button>
      </div>
    </nav>
  );
}
