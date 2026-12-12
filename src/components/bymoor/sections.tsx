import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Coffee,
  Flame,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Minus,
  Mountain,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { submitInquiryToApi, subscribeNewsletterToApi } from "@/lib/api";
import { toast } from "sonner";
import singlePack1 from "@/assets/customer/single-pack1.png";
import logoLight from "@/assets/customer/logo-light.jpeg";
import teamBymoor from "@/assets/customer/team-bymoor.jpeg";
import packHills from "@/assets/customer/pack-hills.jpeg";
import packCloseup from "@/assets/customer/pack-closeup.jpeg";
import popupStall from "@/assets/customer/popup-stall.jpeg";
import { Reveal } from "./Reveal";
import { waLink } from "./WhatsAppFloat";

function SectionHeading({
  eyebrow,
  title,
  sub,
  light,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className={`eyebrow ${light ? "text-accent" : "text-secondary dark:text-gold"}`}>{eyebrow}</span>
      <h2
        className={`mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl ${light ? "text-cream" : "text-foreground"}`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-sm leading-relaxed ${light ? "text-cream/70" : "text-muted-foreground"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

export function PromoBar() {
  const items = [
    "Festive Offer: Flat 35% OFF — Limited Period!",
    "From the Hills of Chikmagalur to Your Cup",
    "Strong · Smooth · Soulful",
    "Order on WhatsApp: 91085 53083 / 9632062109",
    "Pure · Premium · Timeless Filter Coffee",
    "100% Arabica Bean + Chicory Blend",
  ];
  return (
    <div className="overflow-hidden border-y border-primary/20 bg-primary py-3">
      <div className="animate-marquee flex w-max gap-12 pr-12">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="eyebrow flex items-center gap-3 text-white/95">
            <Sparkles className="size-3.5 text-gold" /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

const stats = [
  { value: "35% OFF", label: "Limited Festive Offer" },
  { value: "100%", label: "Arabica Selection" },
  { value: "Chikmagalur", label: "Single Mountain Origin" },
  { value: "500g", label: "Fresh Aroma-Lock Pouch" },
];

export function About() {
  return (
    <section id="about" className="bg-background py-16 lg:py-24 border-t border-border/60">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-sand/50 shadow-luxe bg-card">
            <img
              src={teamBymoor}
              alt="Team Bymoor Coffee in Chikkamagaluru"
              loading="lazy"
              width={1200}
              height={1000}
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="bg-espresso px-5 py-3 text-xs font-semibold text-cream flex items-center justify-between">
              <span>Team Bymoor · Chikkamagaluru</span>
              <span className="text-gold">Connecting Souls, Creating Memories</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow text-secondary dark:text-gold">Our Heritage</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Under the thick shade of coffee gardens...
          </h2>
          <p className="mt-2 font-display text-lg italic text-secondary/85 dark:text-gold">
            "Nature brews the finest moments. In every cup, a promise of togetherness."
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            From the misty hills of Chikkamagalur comes a blend that brings people closer.
            Bymoor Coffee is rooted in an unwavering dedication to authentic South Indian filter kaapi:
            pure, premium, and timeless.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Handpicked under deep canopy shade, sun-dried on estate yards, and slow-roasted to
            perfection, every batch delivers a rich aroma, velvety crema, and a taste that lingers
            with warmth and soul.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                  <p className="font-display text-xl sm:text-3xl font-bold text-secondary dark:text-gold break-words">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs sm:text-sm font-bold text-primary-foreground hover:opacity-90 transition-colors"
            >
              Read Full Estate Story &amp; Meet Our Team →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const reasons = [
  { icon: Leaf, title: "Grown in Ideal Shade", text: "Thick canopy preserves delicate aromatic oils and natural sweetness." },
  { icon: Mountain, title: "Rich Soil & Nutrition", text: "Mineral-packed Western Ghats earth nourishing every cherry." },
  { icon: Flame, title: "Rich Aroma & Smooth Taste", text: "Master roasted for full-bodied golden decoction with zero harshness." },
  { icon: Heart, title: "Tradition in Every Cup", text: "More than just coffee... it is a feeling of home and togetherness." },
];

export function WhyUs() {
  return (
    <section id="why" className="bg-cream dark:bg-card py-20 lg:py-28 border-y border-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Why Choose Bymoor"
          title="Strong. Smooth. Soulful."
          sub="The four marks of authenticity behind every pack of Bymoor Filter Coffee."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <r.icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-foreground">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const products = [
  {
    name: "Bymoor Premium Filter Coffee",
    weight: "500 g",
    price: 390,
    mrp: 600,
    rating: 4.9,
    reviews: 148,
    image: singlePack1,
    badge: "Festive 35% OFF",
    note: "Our flagship pouch. 100% Arabica Bean + 20% Chicory Blend. Strong, smooth & soulful.",
  },
  {
    name: "Bymoor Classic Filter Coffee",
    weight: "250 g",
    price: 210,
    mrp: 320,
    rating: 4.8,
    reviews: 92,
    image: packHills,
    badge: "Save 35%",
    note: "Rich aroma and velvety body for your daily morning South Indian filter brew.",
  },
  {
    name: "Bymoor Togetherness Family Pack",
    weight: "1 kg (2 × 500g)",
    price: 750,
    mrp: 1150,
    rating: 5.0,
    reviews: 115,
    image: packCloseup,
    badge: "Best Value · 35% OFF",
    note: "Bring people closer. Double aroma-lock packs from the misty hills of Chikkamagalur.",
  },
];

export function Products() {
  return (
    <section id="products" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Our Signature Blends"
          title="Strong. Smooth. Soulful."
          sub="Take advantage of our Limited Festive Offer — Flat 35% OFF. Order in one tap on WhatsApp."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.name + p.weight} delay={i * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:shadow-luxe">
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.name} ${p.weight}`}
                    loading="lazy"
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent-foreground shadow-gold">
                    {p.badge}
                  </span>
                  <button
                    aria-label="Add to wishlist"
                    className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground transition-colors hover:text-secondary"
                  >
                    <Heart className="size-4" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-accent" />
                    ))}
                    <span className="ml-2 text-xs text-muted-foreground">
                      {p.rating} · {p.reviews} reviews
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl">{p.name}</h3>
                  <p className="eyebrow mt-1 text-secondary dark:text-gold font-semibold">{p.weight}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.note}
                  </p>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-3xl text-secondary dark:text-gold">₹{p.price}</span>
                    <span className="text-sm text-muted-foreground line-through">₹{p.mrp}</span>
                    <span className="text-xs font-semibold text-accent">35% OFF</span>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={waLink(
                        `Hi Bymoor Coffee! I would like to order ${p.name} (${p.weight}) for ₹${p.price} (Festive Offer 35% OFF).`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-secondary"
                    >
                      <ShoppingBag className="size-4" /> Order Now
                    </a>
                    <a
                      href={waLink(`Tell me more about ${p.name} ${p.weight}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-secondary hover:text-secondary dark:hover:border-gold dark:hover:text-gold"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Grown in Ideal Shade", text: "Under the thick canopy of native trees in the misty hills of Chikkamagalur." },
  { title: "Selective Handpicking", text: "Harvesting only ripe, red cherries at peak natural sugar concentration." },
  { title: "Estate Drying", text: "Slowly sun-dried on clean estate yards to preserve rich flavours." },
  { title: "Soulful Roasting", text: "Carefully roasted to coax out notes of chocolate, caramel, and warm spices." },
  { title: "Traditional Blend", text: "Masterfully blended with 20% fine chicory for authentic South Indian filter kaapi." },
  { title: "Aroma-Lock Packaging", text: "Sealed immediately in premium matte pouches with zip-lock freshness." },
  { title: "To Your Cup", text: "Delivered fresh to your doorstep across India within days." },
];

export function Journey() {
  return (
    <section id="journey" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="The Bymoor Craft"
          title="From the Hills of Chikmagalur to Your Cup"
          sub="Seven deliberate steps honoring the heritage of true South Indian filter coffee."
        />
        <ol className="relative mt-16 space-y-10 border-l border-accent/30 pl-8">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <li className="relative">
                <span className="absolute -left-[2.6rem] flex size-9 items-center justify-center rounded-full bg-accent font-display text-sm text-accent-foreground">
                  {i + 1}
                </span>
                <h3 className="font-display text-2xl text-cream">{s.title}</h3>
                <p className="mt-2 text-sm text-cream/70">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const benefits = [
  "Premium Chikmagalur Mountain Origin",
  "100% Arabica Bean + Chicory Blend",
  "Rich aroma that awakens the senses",
  "Thick, velvety golden decoction",
  "Grown in ideal shade under thick tree cover",
  "In every cup, a promise of togetherness",
];

export function Difference() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <img
            src={singlePack1}
            alt="Bymoor Coffee 500g Premium Chikkamagaluru Filter Coffee"
            loading="lazy"
            width={1000}
            height={1200}
            className="h-[30rem] w-full rounded-[2rem] object-cover shadow-luxe"
          />
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow text-secondary dark:text-gold">The Bymoor Difference</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            More than just coffee... it's a feeling of home
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            From the misty hills of Chikkamagalur, Bymoor Coffee brings you an authentic filter
            brew designed to spark brighter moments. Our beans ripen slowly in mineral-rich soil
            and temperate hill breezes, resulting in an unforgettable cup that is strong, smooth,
            and soulful.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/12 dark:bg-gold/15 text-secondary dark:text-gold">
                  <Leaf className="size-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Kavitha Shastry",
    place: "Bengaluru, KA",
    text: "The aroma of Bymoor Coffee when the decoction brews takes me right back to our ancestral home. Thick, smooth, and no bitter aftertaste!",
  },
  {
    name: "Venkatesh Murthy",
    place: "Chennai, TN",
    text: "Hands down the best Chikmagalur filter coffee we've tried. The 35% festive offer on the 500g pouch made it impossible to pass up.",
  },
  {
    name: "Siddharth Hegde",
    place: "Mangaluru, KA",
    text: "Ordered directly through WhatsApp. The beans are genuinely fresh and the packaging is luxurious. Truly pure and soulful.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  return (
    <section id="reviews" className="bg-espresso py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="Good Coffee · Brighter Moments"
          title="Loved across thousands of South Indian homes"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <button
                onClick={() => setIndex(i)}
                className={`h-full w-full rounded-2xl border p-7 text-left transition-all duration-500 ${
                  index === i
                    ? "border-accent/60 bg-cream/8 shadow-gold"
                    : "border-accent/15 bg-cream/4 hover:border-accent/40"
                }`}
              >
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-3.5 fill-accent" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-cream/80">"{t.text}"</p>
                <p className="mt-6 font-display text-lg text-cream">{t.name}</p>
                <p className="text-xs text-cream/60">{t.place}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const gallery = [
  { src: packHills, alt: "Bymoor Coffee 500g Premium Chikkamagaluru Filter Coffee packs in the hills", span: "md:row-span-2" },
  { src: popupStall, alt: "Bymoor Coffee live pop-up stall and brass filter kaapi tasting bar", span: "" },
  { src: teamBymoor, alt: "Team Bymoor — Connecting Souls, Creating Memories", span: "" },
  { src: packCloseup, alt: "Bymoor Coffee 80:20 Arabica-Chicory 500g fresh-lock pouches", span: "md:row-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Gallery & Live Craft"
          title="From Estate to Tumbler"
          sub="Real Chikkamagaluru pouches, our community filter coffee stalls, and the people behind Bymoor Coffee."
        />
        <div className="mt-14 grid auto-rows-[16rem] gap-5 md:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.alt} delay={i * 90} className={g.span}>
              <div className="h-full overflow-hidden rounded-2xl border border-border">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Live Video Showcase */}
        <Reveal delay={180} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-border bg-espresso text-cream shadow-luxe grid lg:grid-cols-5">
            <div className="lg:col-span-3 aspect-video bg-black">
              <video
                controls
                playsInline
                preload="metadata"
                poster={popupStall}
                className="size-full object-cover"
              >
                <source src="/videos/bymoor-live.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="lg:col-span-2 p-7 sm:p-9 flex flex-col justify-center space-y-4">
              <span className="eyebrow text-accent">Bymoor Live Video</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                See Bymoor Coffee Brewed &amp; Shared Live
              </h3>
              <p className="text-sm text-cream/75 leading-relaxed">
                Experience the aroma, community pop-up tastings, and authentic South Indian brass davara froth in action.
              </p>
              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground hover:brightness-105 transition-all"
                >
                  Explore Full Story &amp; Gallery →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "What makes Bymoor Filter Coffee special?",
    a: "Bymoor Coffee is sourced directly from the shade-grown hills of Chikkamagalur. We blend premium 100% Arabica beans with 20% select chicory to produce the classic, velvety, thick decoction cherished in South Indian filter coffee culture.",
  },
  {
    q: "What is the Festive 35% OFF Offer?",
    a: "For a limited period, all retail packs (including our 500g pouch and family packs) are offered at 35% off. Simply message us on WhatsApp or call 91085 53083 / 9632062109 to secure your festive discount.",
  },
  {
    q: "How should I brew Bymoor Coffee for the best decoction?",
    a: "Use a traditional South Indian brass or stainless steel filter. Add 2-3 heaped teaspoons of Bymoor powder into the upper cup, lightly press with the disc, and pour boiling water. Allow 10-15 minutes for the thick decoction to collect. Mix with hot whole milk and jaggery or sugar, and froth back and forth in a davara-tumbler.",
  },
  {
    q: "What is the shelf life and packaging?",
    a: "Our coffee is packed in signature estate-green multi-layer pouches with airtight zip-locks that seal in the rich aroma. Best enjoyed within 6-9 months of roasting.",
  },
  {
    q: "How do I order and how fast is delivery?",
    a: "You can place your order instantly by clicking any WhatsApp button or calling +91 91085 53083 / +91 9632062109. Orders are dispatched within 24 hours with reliable door delivery across India in 2 to 5 days.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background pb-24 lg:pb-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-10">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display text-lg">{f.q}</span>
                {open === i ? (
                  <Minus className="size-4 shrink-0 text-secondary dark:text-gold" />
                ) : (
                  <Plus className="size-4 shrink-0 text-secondary dark:text-gold" />
                )}
              </button>
              {open === i && (
                <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSubmitting(true);
    await submitInquiryToApi({
      type: "contact",
      fullName: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    });
    setSubmitting(false);
    setSent(true);
    toast.success("Enquiry received! Our Chikmagalur team will call you shortly.");
  };

  return (
    <section id="contact" className="bg-cream dark:bg-card py-20 lg:py-28 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Order & Enquiries"
          title="Bring Bymoor to your home"
          sub="Retail packs, festive gift boxes, and bulk cafe orders welcome."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              {[
                { icon: Phone, label: "Order & Support", value: "+91 91085 53083 · +91 96320 62109" },
                { icon: Mail, label: "Email", value: "bymoorcoffee@gmail.com" },
                { icon: MapPin, label: "Origin", value: "Chikkamagaluru, Karnataka, India" },
                { icon: Truck, label: "Fast Delivery", value: "Pan-India Shipping · Dispatched in 24 hrs" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                    <c.icon className="size-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-primary">{c.label}</p>
                    <p className="mt-1 text-sm text-foreground">{c.value}</p>
                  </div>
                </div>
              ))}
              <iframe
                title="Chikkamagaluru location map"
                src="https://www.google.com/maps?q=Chikkamagaluru%20Karnataka&output=embed"
                loading="lazy"
                className="h-64 w-full rounded-2xl border border-accent/20"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[1.75rem] border border-border bg-background p-7 shadow-sm"
            >
              <div className="grid gap-4">
                {[
                  { label: "Your name", type: "text", name: "name" },
                  { label: "Phone number", type: "tel", name: "phone" },
                  { label: "Email", type: "email", name: "email" },
                ].map((f) => (
                  <label key={f.name} className="block">
                    <span className="eyebrow text-primary">{f.label}</span>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      maxLength={120}
                      className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="eyebrow text-primary">Message / Order details</span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="e.g. I want to order 2 packs of Bymoor 500g Filter Coffee with the 35% festive offer."
                    className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-colors disabled:opacity-60"
              >
                {submitting ? "Sending..." : sent ? "Thank you — we'll be in touch!" : "Send Order Request"}
              </button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Prefer instant order over WhatsApp?{" "}
                <a
                  href={waLink("Hello Bymoor Coffee! I would like to place an order.")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary font-semibold underline"
                >
                  Order on WhatsApp
                </a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    await subscribeNewsletterToApi(newsletterEmail.trim());
    setSubscribed(true);
    setNewsletterEmail("");
    toast.success("Subscribed! Use code FIRSTSIP at checkout for 15% OFF.");
  };

  return (
    <footer className="border-t border-accent/20 bg-espresso pt-16 pb-8">
      {/* Newsletter Capture Strip (Levista-style welcome perk) */}
      <div className="mx-auto max-w-7xl px-5 lg:px-10 mb-14">
        <div className="rounded-3xl border border-accent/25 bg-cream/5 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="eyebrow text-accent">Fresh Harvest Dispatch</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-cream">
              Unlock 15% OFF Your First Roast (<span className="text-accent font-mono">FIRSTSIP</span>)
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-cream/65">
              Join Chikmagalur coffee lovers for brewing notes, seasonal harvest drops, and festive offers.
            </p>
          </div>
          {subscribed ? (
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-xs sm:text-sm text-emerald-300 font-semibold">
              Subscribed! Apply coupon <span className="font-mono text-accent">FIRSTSIP</span> in your cart for 15% OFF.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full sm:w-72 rounded-full border border-accent/30 bg-espresso/80 px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-accent px-6 py-3 text-xs sm:text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 shrink-0"
              >
                Get 15% OFF
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-5 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img
              src={logoLight}
              alt="Bymoor Coffee Brand Emblem"
              className="size-12 rounded-2xl bg-white p-1 object-contain border border-accent/60 shadow-md"
            />
            <div>
              <p className="font-display text-2xl text-cream">
                Bymoor <span className="text-gold-gradient font-normal">Coffee</span>
              </p>
              <p className="eyebrow text-accent text-[0.65rem]">Connecting Souls, Creating Memories</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
            Strong. Smooth. Soulful. Authentic South Indian filter coffee sourced from the
            misty shade-grown hills of Chikkamagaluru to your cup.
          </p>
          <div className="mt-4 flex flex-col gap-1 text-xs text-cream/80">
            <span>📞 +91 91085 53083 · +91 96320 62109</span>
            <span>✉️ bymoorcoffee@gmail.com</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/bymoorcoffee/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/40 bg-cream/5 px-4 py-2 text-xs font-medium text-cream hover:border-accent hover:text-accent"
            >
              @bymoorcoffee
            </a>
            <a
              href={waLink("Hi Bymoor Coffee!")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-accent-foreground"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow text-accent">Shop Coffee</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/shop" search={{}} className="hover:text-accent">All Blends &amp; Packs</Link></li>
            <li><Link to="/shop" search={{ category: "signature" }} className="hover:text-accent">Filter Coffee Blends</Link></li>
            <li><Link to="/shop" search={{ category: "instant" }} className="hover:text-accent">Estate Instant Coffee</Link></li>
            <li><Link to="/shop" search={{ category: "cold-brew" }} className="hover:text-accent">Cold Brew Steep Bags</Link></li>
            <li><Link to="/shop" search={{ category: "combos" }} className="hover:text-accent">Brass Filter Combos</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Chikmagalur &amp; Brews</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/recipes" className="hover:text-accent">Brewing Recipes &amp; Journal</Link></li>
            <li><Link to="/franchise" className="hover:text-accent">Cafe &amp; Store Locator</Link></li>
            <li><Link to="/orders" className="hover:text-accent">Track My Orders</Link></li>
            <li><Link to="/franchise" className="hover:text-accent">Franchise Opportunity</Link></li>
            <li><Link to="/wholesale" className="hover:text-accent">B2B / HORECA Supply</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Help &amp; Policies</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/policies" hash="shipping" className="hover:text-accent">Shipping Policy</Link></li>
            <li><Link to="/policies" hash="refund" className="hover:text-accent">Return &amp; Refund Policy</Link></li>
            <li><Link to="/policies" hash="privacy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link to="/policies" hash="terms" className="hover:text-accent">Terms &amp; Conditions</Link></li>
            <li><Link to="/admin" className="hover:text-accent">Store Admin Portal</Link></li>
          </ul>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} Bymoor Coffee. All rights reserved. Chikkamagaluru, Karnataka.
      </p>
    </footer>
  );
}
