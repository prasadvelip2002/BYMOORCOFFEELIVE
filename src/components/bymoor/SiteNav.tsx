import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X, Coffee, Heart, Package } from "lucide-react";
import { useShop } from "@/context/ShopContext";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why" },
  { label: "Journey", href: "#journey" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function SiteNav({ onOpenOrders }: { onOpenOrders?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { totalItemsCount, wishlist, orders, setIsCartOpen, setIsWishlistOpen } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-espresso/95 py-3 shadow-luxe backdrop-blur-xl border-b border-white/5"
          : "bg-espresso/60 py-5 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full border border-accent/50 text-accent bg-accent/10">
            <Coffee className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-wide text-cream">
              Bymoor <span className="text-gold-gradient font-normal">Coffee</span>
            </span>
            <span className="eyebrow block text-[0.62rem] text-accent tracking-widest uppercase">
              Chikmagalur Single Origin
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm font-medium text-cream/80 transition-colors hover:text-accent after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wishlist Button */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            aria-label="View Wishlist"
            className="relative flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/90 hover:border-accent hover:text-accent hover:bg-accent/10 transition-colors"
          >
            <Heart className="size-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-rose-500 text-[0.65rem] font-bold text-white shadow-sm animate-scale">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Orders Tracking Button */}
          {onOpenOrders && (
            <button
              onClick={onOpenOrders}
              aria-label="View Orders"
              className="relative hidden sm:flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/90 hover:border-accent hover:text-accent hover:bg-accent/10 transition-colors"
              title="Track Orders"
            >
              <Package className="size-4" />
              {orders.length > 0 && (
                <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-secondary text-[0.65rem] font-bold text-white shadow-sm">
                  {orders.length}
                </span>
              )}
            </button>
          )}

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
            className="relative flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground shadow-gold hover:opacity-95 transition-all"
          >
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItemsCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-espresso text-[0.68rem] font-bold text-cream">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full border border-cream/25 text-cream xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <ul className="mx-5 mt-4 grid gap-1 rounded-2xl bg-espresso/98 p-4 backdrop-blur-xl border border-cream/10 xl:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-cream/85 hover:bg-accent/15 hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
          {onOpenOrders && (
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenOrders();
                }}
                className="w-full text-left rounded-lg px-3 py-2.5 text-sm text-accent font-semibold hover:bg-accent/15 flex items-center gap-2"
              >
                <Package className="size-4" /> My Orders ({orders.length})
              </button>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
