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
  Products,
  PromoBar,
  Testimonials,
  WhyUs,
} from "@/components/bymoor/sections";
import { WhatsAppFloat } from "@/components/bymoor/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bymoor Coffee | Premium Chikmagalur Filter Coffee — Strong. Smooth. Soulful." },
      {
        name: "description",
        content:
          "Buy authentic Bymoor Premium Chikmagalur Filter Coffee. Pure, Premium, Timeless South Indian filter coffee. 100% Arabica bean + chicory blend, shade grown. Order on WhatsApp: 91085 53083.",
      },
      { property: "og:title", content: "Bymoor Coffee | From the Hills of Chikmagalur to Your Cup" },
      {
        property: "og:description",
        content:
          "Strong. Smooth. Soulful. Authentic filter coffee from the misty hills of Chikkamagalur. Festive Offer 35% OFF.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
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
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <PromoBar />
        <About />
        <WhyUs />
        <Products />
        <Journey />
        <Difference />
        <Testimonials />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
