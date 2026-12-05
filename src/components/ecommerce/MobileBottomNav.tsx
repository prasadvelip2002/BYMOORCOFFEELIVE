import { Link, useRouterState } from "@tanstack/react-router";
import { useShop } from "@/context/ShopContext";
import { Home, ShoppingBag, Search, ShoppingCart, User } from "lucide-react";

export function MobileBottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const {
    totalItemsCount,
    setIsCartOpen,
    setIsSearchModalOpen,
    setIsAuthModalOpen,
    user,
  } = useShop();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.12)] pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto items-center px-1">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            pathname === "/" ? "text-accent font-bold" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Home className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">Home</span>
        </Link>

        <Link
          to="/shop"
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            pathname.startsWith("/shop") || pathname.startsWith("/products")
              ? "text-accent font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ShoppingBag className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">Shop</span>
        </Link>

        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Search className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">Search</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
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
        </button>

        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <User className="size-5" />
          <span className="text-[0.65rem] uppercase tracking-wider">
            {user ? user.name.split(" ")[0] : "Account"}
          </span>
        </button>
      </div>
    </nav>
  );
}
