import { useEffect, useState } from "react";
import {
  Menu,
  ShoppingBag,
  X,
  Coffee,
  Heart,
  Package,
  Search,
  Sun,
  Moon,
  User,
  MapPin,
  Truck,
  Phone,
} from "lucide-react";
import { useShop } from "@/context/ShopContext";

const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why" },
  { label: "Journey", href: "#journey" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function SiteNav({ onOpenOrders }: { onOpenOrders?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const {
    totalItemsCount,
    wishlist,
    orders,
    user,
    theme,
    toggleTheme,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchModalOpen,
    setIsAuthModalOpen,
  } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 transition-all duration-300">
      {/* Top Announcement Bar (like Coorg Coffees) */}
      <div className="bg-[#18110D] text-[#D8C7B2] border-b border-[#2C2018] text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-0.5">
            <span className="flex items-center gap-1.5 font-medium tracking-wide">
              <MapPin className="size-3 text-accent shrink-0" />
              <span>From the Misty Hills of Chikmagalur</span>
            </span>
            <span className="hidden md:inline text-white/30">•</span>
            <span className="flex items-center gap-1.5 font-semibold text-accent tracking-wide">
              <Truck className="size-3 shrink-0" />
              <span>Free Shipping on Orders Above ₹499</span>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+919108553083"
              className="flex items-center gap-1.5 hover:text-accent transition-colors font-medium"
            >
              <Phone className="size-3 text-accent" />
              <span>+91 91085 53083</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-espresso/95 py-3 shadow-luxe backdrop-blur-xl border-b border-border/40"
            : "bg-espresso/80 py-4 backdrop-blur-md border-b border-border/20"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <span className="flex size-10 items-center justify-center rounded-full border border-accent/50 text-accent bg-accent/10 transition-transform group-hover:scale-105">
              <Coffee className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-wide text-cream font-bold">
                Bymoor <span className="text-gold-gradient font-normal">Coffee</span>
              </span>
              <span className="eyebrow block text-[0.6rem] text-accent tracking-widest uppercase">
                Pure Estate Harvest · Chikmagalur
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative text-sm font-medium text-cream/85 transition-colors hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchModalOpen(true)}
              aria-label="Search products"
              className="flex size-9 items-center justify-center rounded-full text-cream/90 hover:text-accent hover:bg-white/10 transition-colors"
              title="Search"
            >
              <Search className="size-4" />
            </button>

            {/* Dark / Light Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex size-9 items-center justify-center rounded-full text-cream/90 hover:text-accent hover:bg-white/10 transition-colors"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            {/* Account / Sign In Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              aria-label="Account profile"
              className="flex size-9 items-center justify-center rounded-full text-cream/90 hover:text-accent hover:bg-white/10 transition-colors"
              title={user ? `Signed in as ${user.name}` : "Sign In"}
            >
              <User className="size-4" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative hidden sm:flex size-9 items-center justify-center rounded-full text-cream/90 hover:text-accent hover:bg-white/10 transition-colors"
              title="Wishlist"
            >
              <Heart className="size-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-rose-500 text-[0.6rem] font-bold text-white shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button with Count Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs sm:text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 transition-all"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Cart</span>
              {totalItemsCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-espresso text-[0.65rem] font-bold text-cream">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-full text-cream lg:hidden hover:bg-white/10"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <ul className="mx-5 mt-3 grid gap-1 rounded-2xl bg-espresso/98 p-4 backdrop-blur-xl border border-cream/10 lg:hidden shadow-2xl">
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
                  <Package className="size-4" /> Track Orders ({orders.length})
                </button>
              </li>
            )}
          </ul>
        )}
      </nav>
    </header>
  );
}
