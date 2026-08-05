import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/coorg/SiteNav";
import { Hero } from "@/components/coorg/Hero";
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
} from "@/components/coorg/sections";
import { WhatsAppFloat } from "@/components/coorg/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Authentic Coorg Coffee | 100% Pure Robusta, Farm Fresh" },
      {
        name: "description",
        content:
          "Buy 100% pure Robusta coffee powder from the misty hills of Coorg. Freshly roasted small batches, farm direct, delivered across India. Order on WhatsApp.",
      },
      { property: "og:title", content: "Authentic Coorg Coffee | From Our Land to Your Cup" },
      {
        property: "og:description",
        content:
          "Single-origin Coorg coffee — handpicked, sun-dried and freshly roasted. Rich aroma, bold flavour, farm direct.",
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
          name: "Authentic Coorg Coffee",
          description:
            "Single-origin Robusta and Arabica coffee grown and roasted in Coorg, Karnataka.",
          telephone: "+919071870722",
          email: "coorgcoffee1111@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Madikeri",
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
