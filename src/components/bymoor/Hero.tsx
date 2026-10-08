import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Star, ShoppingBag } from "lucide-react";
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
        alt="Sunrise over the misty coffee plantations of Chikkamagalur"
        width={1920}
        height={1280}
        className="absolute inset-0 size-full object-cover"
        style={{ transform: `translate3d(0, ${offset * 0.28}px, 0) scale(1.12)` }}
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <FloatingBeans />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-36 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pt-44">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-accent">
              <Star className="size-3.5 fill-accent" /> Premium Chikmagalur Origin
            </span>
            <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold text-accent-foreground shadow-gold">
              Festive Offer: 35% OFF
            </span>
          </div>

          <h1 className="mt-7 font-display text-5xl leading-[1.03] text-cream sm:text-6xl lg:text-7xl">
            Bymoor <span className="text-gold-gradient">Coffee</span>
          </h1>
          <p className="mt-3 font-display text-2xl italic text-accent tracking-wide sm:text-3xl">
            Strong. Smooth. Soulful.
          </p>
          <p className="mt-2 text-sm uppercase tracking-widest text-cream/70 font-medium">
            From the Hills of Chikmagalur to Your Cup
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/80">
            More than just coffee... it's a feeling in every sip. Crafted from handpicked
            beans grown under the thick canopy shade of Chikkamagalur's misty hills. Rich aroma,
            velvety smooth decoction, and a timeless tradition of togetherness.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-accent-foreground shadow-gold transition-all hover:scale-[1.03] hover:brightness-105"
            >
              <ShoppingBag className="size-4" />
              Shop Now · 35% OFF
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={waLink("Hi Bymoor Coffee! I would like to order the 500g Premium Chikmagalur Filter Coffee (Festive Offer 35% OFF).")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/35 px-7 py-4 text-sm font-semibold text-cream transition-colors hover:border-accent hover:text-accent"
            >
              <MessageCircle className="size-4" />
              Order on WhatsApp
            </a>
            <a
              href="tel:+919108553083"
              className="inline-flex items-center gap-2 rounded-full bg-cream/10 border border-cream/20 px-6 py-4 text-sm font-semibold text-cream transition-transform hover:scale-[1.03]"
            >
              Call: 91085 53083
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            className="glass-panel overflow-hidden rounded-[2rem] p-3 shadow-2xl"
            style={{ transform: `translate3d(0, ${offset * -0.05}px, 0)` }}
          >
            <img
              src={productHero}
              alt="Bymoor Coffee - Premium Chikmagalur Filter Coffee 500g pouch and brass filter coffee tumbler"
              width={1200}
              height={1408}
              className="h-[26rem] w-full rounded-[1.6rem] object-cover lg:h-[34rem]"
            />
          </div>
          <div className="glass-panel absolute -bottom-6 left-4 rounded-2xl px-6 py-4 text-cream">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl text-accent">₹390</span>
              <span className="text-sm text-cream/50 line-through">₹600</span>
              <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[0.7rem] font-bold text-accent">
                35% OFF
              </span>
            </div>
            <p className="mt-1 text-xs text-cream/80 font-medium">
              500g Premium Filter Coffee · 100% Arabica Blend
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
