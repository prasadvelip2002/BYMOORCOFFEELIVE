import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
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
  ShieldCheck,
} from "lucide-react";
import { useShop } from "@/context/ShopContext";
import logoLight from "@/assets/customer/logo-light.jpeg";

const navItems = [
  { label: "Home", route: "/" as const },
  { label: "Shop", route: "/shop" as const },
  { label: "About", route: "/about" as const },
  { label: "Blog & Recipes", route: "/recipes" as const },
  { label: "Contact", href: "/#contact" },
] as const;

const ANNOUNCEMENTS = [
  "Hand-Picked Shade-Grown Arabica · Chikkamagaluru, Karnataka",
  "Free Pan-India Shipping Above ₹499 · Dispatched in 24 Hrs",
  "Festive Offer: Flat 35% OFF + Extra 15% with code FIRSTSIP",
  "Monthly Estate Refill Plan: Save an Extra 10% on Every Pack",
];

export function SiteNav({ onOpenOrders }: { onOpenOrders?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [tickerIdx, setTickerIdx] = useState(0);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const {
    totalItemsCount,
    wishlistProducts,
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

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 transition-all duration-300">
      {/* Top Announcement Bar (Soft Blush in Light / Mocha Brown in Dark) */}
      <div className="bg-blush text-foreground text-[11px] py-2 px-4 border-b border-border">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 font-medium tracking-wide">
            <Truck className="size-3.5 text-primary dark:text-gold shrink-0" />
            <span>{ANNOUNCEMENTS[tickerIdx]}</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 shrink-0 text-muted-foreground">
            <span className="hidden md:inline-flex items-center gap-1">
              <MapPin className="size-3 text-primary dark:text-gold shrink-0" /> Chikkamagaluru
            </span>
            <span className="hidden md:inline opacity-35">•</span>
            <Link
              to="/franchise"
              className="hidden sm:inline hover:text-primary transition-colors font-medium"
            >
              Franchise &amp; Store Locator
            </Link>
            <span className="hidden sm:inline opacity-35">•</span>
            <a
              href="tel:+919108553083"
              className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
            >
              <Phone className="size-3 text-primary dark:text-gold" />
              <span>+91 91085 53083</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 bg-background/95 backdrop-blur-md border-b border-border ${
          scrolled ? "py-2.5 shadow-md" : "py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-10">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src={logoLight}
              alt="Bymoor Coffee Logo"
              className="size-10 rounded-full bg-white p-0.5 object-contain ring-2 ring-gold/75 shadow-sm transition-transform group-hover:scale-105"
            />
            <span className="leading-tight">
              <span className="block font-display text-lg sm:text-xl tracking-wider text-foreground font-bold uppercase">
                Bymoor Coffee
              </span>
              <span className="block text-[0.58rem] font-semibold text-muted-foreground tracking-[0.22em] uppercase">
                — Chikkamagaluru Estate —
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const isActive =
                "route" in item &&
                (item.route === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.route));
              return (
                <li key={item.label}>
                  {"href" in item ? (
                    <a
                      href={item.href}
                      className="relative text-sm font-semibold transition-colors text-foreground/80 hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-primary after:w-0 hover:after:w-full after:transition-all"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.route}
                      className={`relative text-sm font-semibold transition-colors flex items-center gap-1 ${
                        isActive ? "text-primary" : "text-foreground/80 hover:text-primary"
                      } after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-primary after:transition-all ${
                        isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Action Icons: on mobile, Search/Cart/Account live in MobileBottomNav */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setIsSearchModalOpen(true)}
              aria-label="Search products"
              className="hidden md:flex size-9 items-center justify-center rounded-full text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
              title="Search"
            >
              <Search className="size-4" />
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex size-9 items-center justify-center rounded-full text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            <button
              onClick={() => setIsAuthModalOpen(true)}
              aria-label="Account profile"
              className="hidden md:flex size-9 items-center justify-center rounded-full text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
              title={user ? `Signed in as ${user.name}` : "Sign In"}
            >
              <User className="size-4" />
            </button>

            <button
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative hidden md:flex size-9 items-center justify-center rounded-full text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
              title="Wishlist"
            >
              <Heart className="size-4" />
              {wishlistProducts.length > 0 && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[0.6rem] font-bold text-primary-foreground shadow-sm">
                  {wishlistProducts.length}
                </span>
              )}
            </button>

            {onOpenOrders && (
              <button
                onClick={onOpenOrders}
                aria-label="My Coffee Orders"
                className="relative hidden md:flex size-9 items-center justify-center rounded-full text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
                title="My Coffee Orders"
              >
                <Package className="size-4" />
                {orders.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-gold text-[0.6rem] font-bold text-gold-foreground shadow-sm">
                    {orders.length}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className="hidden md:flex relative items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-bold text-primary-foreground hover:opacity-90 transition-all shadow-sm"
            >
              <ShoppingBag className="size-4" />
              <span>Cart ({totalItemsCount})</span>
            </button>

            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-full text-foreground lg:hidden hover:bg-muted"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <ul className="mx-5 mt-3 grid gap-1 rounded-2xl bg-card p-4 border border-border lg:hidden shadow-xl">
            {navItems.map((item) => (
              <li key={item.label}>
                {"href" in item ? (
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/85 hover:bg-muted hover:text-primary"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.route}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/85 hover:bg-muted hover:text-primary"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  setIsWishlistOpen(true);
                }}
                className="w-full text-left rounded-lg px-3 py-2.5 text-sm text-foreground/85 font-medium hover:bg-muted hover:text-primary flex items-center gap-2"
              >
                <Heart className="size-4 text-primary dark:text-gold" /> Wishlist ({wishlistProducts.length})
              </button>
            </li>
            {onOpenOrders && (
              <li>
                <button
                  onClick={() => {
                    setOpen(false);
                    onOpenOrders();
                  }}
                  className="w-full text-left rounded-lg px-3 py-2.5 text-sm text-primary font-semibold hover:bg-muted flex items-center gap-2"
                >
                  <Package className="size-4" /> Quick Order Tracker ({orders.length})
                </button>
              </li>
            )}
          </ul>
        )}
      </nav>
    </header>
  );
}
