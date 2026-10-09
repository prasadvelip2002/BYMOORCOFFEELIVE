import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/bymoor/SiteNav";
import { Hero } from "@/components/bymoor/Hero";
import {
  About,
  Contact,
  Difference,
  Faq,
  Footer,
  Gallery,
  Journey,
  PromoBar,
  Testimonials,
  WhyUs,
} from "@/components/bymoor/sections";
import { WhatsAppFloat } from "@/components/bymoor/WhatsAppFloat";
import { ProductsSection } from "@/components/ecommerce/ProductsSection";
import { CartDrawer } from "@/components/ecommerce/CartDrawer";
import { WishlistDrawer } from "@/components/ecommerce/WishlistDrawer";
import { CheckoutModal } from "@/components/ecommerce/CheckoutModal";
import { ProductQuickViewModal } from "@/components/ecommerce/ProductQuickViewModal";
import { OrderSuccessModal } from "@/components/ecommerce/OrderSuccessModal";
import { OrdersListModal } from "@/components/ecommerce/OrdersListModal";
import { MobileBottomNav } from "@/components/ecommerce/MobileBottomNav";
import { AuthModal } from "@/components/ecommerce/AuthModal";
import { SearchModal } from "@/components/ecommerce/SearchModal";
import { TrustBadges } from "@/components/ecommerce/TrustBadges";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bymoor Coffee | Premium Chikmagalur Filter Coffee — Strong. Smooth. Soulful." },
      {
        name: "description",
        content:
          "Buy authentic Bymoor Premium Chikmagalur Filter Coffee online. Single origin, 100% Arabica and traditional chicory blends. Free Pan-India Delivery & Instant Razorpay Checkout.",
      },
      { property: "og:title", content: "Bymoor Coffee | From the Hills of Chikmagalur to Your Cup" },
      {
        property: "og:description",
        content:
          "Strong. Smooth. Soulful. Authentic filter coffee from the misty hills of Chikkamagalur. Festive Offer 35% OFF. Add to cart & buy now.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OnlineStore",
          name: "Bymoor Coffee",
          description:
            "Pure, Premium, Timeless Chikmagalur Filter Coffee. Strong, smooth, and soulful.",
          telephone: "+919108553083",
          email: "bymoorcoffee@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chikkamagaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <SiteNav onOpenOrders={() => setIsOrdersOpen(true)} />
      <main>
        <Hero />
        <PromoBar />
        <TrustBadges />
        <About />
        <WhyUs />
        <ProductsSection />
        <Journey />
        <Difference />
        <Testimonials />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />

      {/* Mobile Bottom Navigation Bar (like Coorg Coffees) */}
      <MobileBottomNav />

      {/* E-Commerce Drawers & Modals */}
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
