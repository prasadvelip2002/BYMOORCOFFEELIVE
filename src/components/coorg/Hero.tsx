import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Star } from "lucide-react";
import heroPlantation from "@/assets/hero-plantation.jpg";
import productHero from "@/assets/product-hero.jpg";
import { FloatingBeans } from "./FloatingBeans";
import { waLink } from "./WhatsAppFloat";

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-espresso">
      <img
        src={heroPlantation}
        alt="Sunrise over the misty coffee plantations of Coorg"
        width={1920}
        height={1280}
        className="absolute inset-0 size-full object-cover"
        style={{ transform: `translate3d(0, ${offset * 0.28}px, 0) scale(1.12)` }}
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <FloatingBeans />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-36 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pt-44">
        <div>
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-accent/40 px-4 py-2 text-accent">
            <Star className="size-3.5 fill-accent" /> Single origin · Coorg, Karnataka
          </span>
          <h1 className="mt-7 font-display text-5xl leading-[1.03] text-cream sm:text-6xl lg:text-7xl">
            Authentic <span className="text-gold-gradient">Coorg</span> Coffee
          </h1>
          <p className="mt-4 font-display text-2xl italic text-accent/90">
            From Our Land to Your Cup
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75">
            Experience 100% pure Robusta coffee sourced directly from the lush hills of
            Coorg. Rich aroma. Bold flavour. Freshly roasted with love, in small batches.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground shadow-gold transition-transform hover:scale-[1.03]"
            >
              Shop Now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-cream/35 px-8 py-4 text-sm font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
            >
              Our Story
            </a>
            <a
              href={waLink("Hi! Can you help me choose the best Coorg coffee?")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            className="glass-panel overflow-hidden rounded-[2rem] p-3"
            style={{ transform: `translate3d(0, ${offset * -0.05}px, 0)` }}
          >
            <img
              src={productHero}
              alt="Premium Coorg Coffee pouch with roasted beans and a steaming cup"
              width={1200}
              height={1408}
              className="h-[26rem] w-full rounded-[1.6rem] object-cover lg:h-[34rem]"
            />
          </div>
          <div className="glass-panel absolute -bottom-6 left-4 rounded-2xl px-6 py-4 text-cream">
            <p className="font-display text-2xl text-accent">₹600</p>
            <p className="text-xs text-cream/70">500g Robusta · Freshly roasted</p>
          </div>
        </div>
      </div>
    </section>
  );
}
