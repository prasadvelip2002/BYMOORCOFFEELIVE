import React from "react";
import { useShop } from "@/context/ShopContext";
import { SiteNav } from "@/components/bymoor/SiteNav";
import { Footer } from "@/components/bymoor/sections";
import { WhatsAppFloat } from "@/components/bymoor/WhatsAppFloat";
import { CartDrawer } from "@/components/ecommerce/CartDrawer";
import { WishlistDrawer } from "@/components/ecommerce/WishlistDrawer";
import { CheckoutModal } from "@/components/ecommerce/CheckoutModal";
import { ProductQuickViewModal } from "@/components/ecommerce/ProductQuickViewModal";
import { OrderSuccessModal } from "@/components/ecommerce/OrderSuccessModal";
import { OrdersListModal } from "@/components/ecommerce/OrdersListModal";
import { MobileBottomNav } from "@/components/ecommerce/MobileBottomNav";
import { AuthModal } from "@/components/ecommerce/AuthModal";
import { SearchModal } from "@/components/ecommerce/SearchModal";

export function PageShell({
  children,
  topPadding = false,
}: {
  children: React.ReactNode;
  topPadding?: boolean;
}) {
  const { isOrdersOpen, setIsOrdersOpen } = useShop();

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0 flex flex-col">
      <SiteNav onOpenOrders={() => setIsOrdersOpen(true)} />
      <main className={topPadding ? "flex-1 pt-28 md:pt-32" : "flex-1"}>
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileBottomNav />

      {/* Global E-Commerce Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <ProductQuickViewModal />
      <OrderSuccessModal />
      <OrdersListModal isOpen={isOrdersOpen} onClose={() => setIsOrdersOpen(false)} />
      <AuthModal />
      <SearchModal />
    </div>
  );
}
