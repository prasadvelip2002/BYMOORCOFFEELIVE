import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { Hero } from "@/components/bymoor/Hero";
import {
  About,
  Contact,
  Difference,
  Faq,
  Gallery,
  Journey,
  PromoBar,
  Testimonials,
  WhyUs,
} from "@/components/bymoor/sections";
import {
  BlendRatioGuide,
  MarketplaceBadges,
  PartnerShowcaseBanner,
  ShopByCategoryStrip,
} from "@/components/bymoor/ReferenceHighlights";
import { ProductsSection } from "@/components/ecommerce/ProductsSection";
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
  return (
    <PageShell>
      <Hero />
      <PromoBar />
      <TrustBadges />
      <ShopByCategoryStrip />
      <ProductsSection limit={6} showExploreAll />
      <BlendRatioGuide />
      <About />
      <WhyUs />
      <Journey />
      <Difference />
      <MarketplaceBadges />
      <PartnerShowcaseBanner />
      <Testimonials />
      <Gallery />
      <Faq />
      <Contact />
    </PageShell>
  );
}
