import { useState } from "react";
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
import storyHarvest from "@/assets/story-harvest.jpg";
import galleryRoasting from "@/assets/gallery-roasting.jpg";
import heroPlantation from "@/assets/hero-plantation.jpg";
import productHero from "@/assets/product-hero.jpg";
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
      <span className={`eyebrow ${light ? "text-accent" : "text-secondary"}`}>{eyebrow}</span>
      <h2
        className={`mt-4 font-display text-4xl leading-tight sm:text-5xl ${light ? "text-cream" : "text-foreground"}`}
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
    "Free shipping above ₹999",
    "10% off your first order — code COORG10",
    "Freshly roasted every week",
    "Farm direct from Coorg, Karnataka",
  ];
  return (
    <div className="overflow-hidden border-y border-accent/25 bg-espresso py-3">
      <div className="animate-marquee flex w-max gap-12 pr-12">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="eyebrow flex items-center gap-3 text-accent/85">
            <Sparkles className="size-3.5" /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "100%", label: "Pure Robusta" },
  { value: "1000+", label: "Happy Customers" },
  { value: "Weekly", label: "Freshly Roasted Batches" },
];

export function About() {
  return (
    <section id="about" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div className="relative">
            <img
              src={storyHarvest}
              alt="Handpicked coffee cherries from a Coorg plantation"
              loading="lazy"
              width={1200}
              height={1000}
              className="rounded-[2rem] object-cover shadow-luxe"
            />
            <img
              src={heroPlantation}
              alt="Coorg plantation hills in the morning mist"
              loading="lazy"
              width={1920}
              height={1280}
              className="absolute -bottom-10 -right-4 hidden w-52 rounded-2xl border-4 border-background object-cover shadow-luxe lg:block"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow text-secondary">Our Heritage</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            The Story of Coorg Coffee
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            High in the Western Ghats, where mist rests on the hills until noon, our coffee
            grows slowly under the shade of native trees. Every cherry is handpicked at peak
            ripeness, sun-dried on our own estate patios, and rested before roasting.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            We roast in small batches to protect the aroma, grind to order, and pack the same
            week — so the cup you brew tastes exactly like the land it came from. No blends
            you can't trace, no chemicals, no shortcuts.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="font-display text-3xl text-secondary">{s.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const reasons = [
  { icon: Coffee, title: "100% Pure Robusta", text: "Single-origin beans, never blended with fillers." },
  { icon: Flame, title: "Freshly Roasted", text: "Small batches roasted weekly for peak aroma." },
  { icon: Mountain, title: "Farm Direct", text: "Straight from our Coorg estate to your kitchen." },
  { icon: Leaf, title: "Naturally Grown", text: "Shade grown, chemical free, handpicked cherries." },
];

export function WhyUs() {
  return (
    <section id="why" className="bg-espresso py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="Crafted with uncompromising care"
          sub="Four promises behind every pack of Authentic Coorg Coffee."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-accent/20 bg-cream/5 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-accent/60 hover:shadow-gold">
                <span className="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <r.icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl text-cream">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{r.text}</p>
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
    name: "Robusta Coffee Powder",
    weight: "250 g",
    price: 350,
    mrp: 400,
    rating: 4.8,
    reviews: 64,
    image: productHero,
    note: "Bold and earthy. Perfect for your daily filter brew.",
  },
  {
    name: "Robusta Coffee Powder",
    weight: "500 g",
    price: 600,
    mrp: 680,
    rating: 4.9,
    reviews: 121,
    image: galleryRoasting,
    note: "Our bestseller — rich crema, deep chocolate finish.",
  },
  {
    name: "Coorg Mist Blend",
    weight: "1 kg",
    price: 999,
    mrp: 1200,
    rating: 5,
    reviews: 87,
    image: storyHarvest,
    note: "Arabica-Robusta estate blend from the land of mist & honey.",
  },
];

export function Products() {
  return (
    <section id="products" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Featured Products"
          title="Freshly roasted, ready to brew"
          sub="Order in one tap on WhatsApp — we pack and dispatch within 24 hours."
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
                  <span className="absolute left-4 top-4 rounded-full bg-secondary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-secondary-foreground">
                    Save ₹{p.mrp - p.price}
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
                  <p className="eyebrow mt-1 text-secondary">{p.weight}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.note}
                  </p>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-3xl">₹{p.price}</span>
                    <span className="text-sm text-muted-foreground line-through">₹{p.mrp}</span>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={waLink(
                        `I would like to order ${p.name} ${p.weight} (₹${p.price}) from Authentic Coorg Coffee.`,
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
                      className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-secondary hover:text-secondary"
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
  { title: "Plantation", text: "Shade-grown coffee in the misty hills of Coorg." },
  { title: "Harvesting", text: "Only ripe red cherries, handpicked in passes." },
  { title: "Drying", text: "Sun-dried on estate patios, raked by hand." },
  { title: "Roasting", text: "Small-batch roast profiles built for aroma." },
  { title: "Grinding", text: "Ground to order — filter, moka or press." },
  { title: "Packing", text: "Sealed in aroma-lock pouches the same day." },
  { title: "Delivered Fresh", text: "At your door within days of roasting." },
];

export function Journey() {
  return (
    <section id="journey" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="Coffee Journey"
          title="From cherry to your cup"
          sub="Seven deliberate steps, each one done by hand on our estate."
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
  "Rich aroma that fills the room",
  "Strong, full-bodied flavour",
  "Farm fresh, roasted weekly",
  "Chemical free cultivation",
  "Handpicked ripe cherries",
  "Naturally shade grown",
];

export function Difference() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <img
            src={galleryRoasting}
            alt="Freshly roasted coffee beans pouring from the roaster"
            loading="lazy"
            width={1000}
            height={1200}
            className="h-[30rem] w-full rounded-[2rem] object-cover shadow-luxe"
          />
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow text-secondary">The Difference</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Why our coffee tastes like Coorg
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Altitude, mist and slow ripening give our beans a density you can taste. We never
            over-roast to hide flaws, because there are none to hide.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/12 text-secondary">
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
    name: "Anitha Rao",
    place: "Bengaluru, KA",
    text: "The aroma the moment you open the pouch is unreal. This is the filter coffee I grew up with, finally back.",
  },
  {
    name: "Rahul Menon",
    place: "Kochi, KL",
    text: "Bold, thick decoction and zero bitterness. I've switched my whole family to the 1kg Mist Blend.",
  },
  {
    name: "Priya Nair",
    place: "Mysuru, KA",
    text: "Ordered on WhatsApp at night, dispatched next morning. Freshness you can genuinely taste.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  return (
    <section id="reviews" className="bg-espresso py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="Customer Love"
          title="1000+ homes brewing Coorg"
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
  { src: heroPlantation, alt: "Coorg plantation at sunrise", span: "md:row-span-2" },
  { src: galleryRoasting, alt: "Roasting coffee beans", span: "" },
  { src: storyHarvest, alt: "Handpicked coffee cherries", span: "" },
  { src: productHero, alt: "Coorg Coffee packaging", span: "md:row-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Life on the estate"
          sub="Plantations, roasting days, packing mornings and fresh brews."
        />
        <div className="mt-14 grid auto-rows-[16rem] gap-5 md:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.alt} delay={i * 90} className={g.span}>
              <div className="h-full overflow-hidden rounded-2xl">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "What type of coffee do you sell?",
    a: "100% pure Coorg-grown coffee — single-origin Robusta powder, Arabica beans, and our signature Coorg Mist Blend.",
  },
  {
    q: "How fresh is the coffee?",
    a: "We roast weekly in small batches and pack the same day, so your order is usually only days old when it arrives.",
  },
  {
    q: "How do you roast?",
    a: "Slow drum roasting with profiles tuned per lot — medium-dark for Robusta to keep body without bitterness.",
  },
  {
    q: "What is the shipping time?",
    a: "Dispatch within 24 hours. Delivery typically takes 2-5 days across India. Free shipping above ₹999.",
  },
  {
    q: "What is your return policy?",
    a: "If a pack arrives damaged or the seal is broken, message us on WhatsApp within 48 hours for a free replacement.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background pb-24 lg:pb-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-10">
        <SectionHeading eyebrow="FAQ" title="Good questions, honest answers" />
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
                  <Minus className="size-4 shrink-0 text-secondary" />
                ) : (
                  <Plus className="size-4 shrink-0 text-secondary" />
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
  return (
    <section id="contact" className="bg-espresso py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          light
          eyebrow="Contact"
          title="Let's get coffee to your kitchen"
          sub="Retail, bulk and wholesale enquiries welcome."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              {[
                { icon: Phone, label: "Call us", value: "+91 90718 70722 · +91 94834 72070" },
                { icon: Mail, label: "Email", value: "coorgcoffee1111@gmail.com" },
                { icon: MapPin, label: "Estate", value: "Madikeri, Coorg, Karnataka, India" },
                { icon: Truck, label: "Shipping", value: "All India · Free above ₹999" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-start gap-4 rounded-2xl border border-accent/20 bg-cream/5 p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <c.icon className="size-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-accent/80">{c.label}</p>
                    <p className="mt-1 text-sm text-cream/85">{c.value}</p>
                  </div>
                </div>
              ))}
              <iframe
                title="Coorg location map"
                src="https://www.google.com/maps?q=Madikeri%20Coorg%20Karnataka&output=embed"
                loading="lazy"
                className="h-64 w-full rounded-2xl border border-accent/20"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-[1.75rem] border border-accent/20 bg-cream/5 p-7"
            >
              <div className="grid gap-4">
                {[
                  { label: "Your name", type: "text", name: "name" },
                  { label: "Phone number", type: "tel", name: "phone" },
                  { label: "Email", type: "email", name: "email" },
                ].map((f) => (
                  <label key={f.name} className="block">
                    <span className="eyebrow text-accent/80">{f.label}</span>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      maxLength={120}
                      className="mt-2 w-full rounded-xl border border-accent/25 bg-espresso/60 px-4 py-3 text-sm text-cream outline-none focus:border-accent"
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="eyebrow text-accent/80">Message</span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    maxLength={1000}
                    className="mt-2 w-full rounded-xl border border-accent/25 bg-espresso/60 px-4 py-3 text-sm text-cream outline-none focus:border-accent"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-accent px-6 py-4 text-sm font-semibold text-accent-foreground shadow-gold transition-transform hover:scale-[1.02]"
              >
                {sent ? "Thank you — we'll be in touch!" : "Send Enquiry"}
              </button>
              <p className="mt-4 text-center text-xs text-cream/55">
                Prefer instant replies?{" "}
                <a
                  href={waLink("Hello! I have an enquiry about Coorg Coffee.")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline"
                >
                  Message us on WhatsApp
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
  return (
    <footer className="border-t border-accent/20 bg-espresso pt-16 pb-8">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="font-display text-xl text-cream">Authentic Coorg Coffee</p>
          <p className="eyebrow mt-2 text-accent">From the land of mist &amp; honey</p>
          <p className="mt-5 text-sm leading-relaxed text-cream/65">
            Single-origin coffee grown, roasted and packed by our family in the hills of
            Coorg, Karnataka.
          </p>
        </div>
        <div>
          <p className="eyebrow text-accent">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            {["About", "Products", "Journey", "Gallery", "FAQ", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-accent">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Products</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>250g Robusta Powder</li>
            <li>500g Robusta Powder</li>
            <li>1kg Coorg Mist Blend</li>
            <li>Arabica Beans</li>
            <li>Gift &amp; Combo Packs</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-accent">Newsletter</p>
          <p className="mt-4 text-sm text-cream/65">
            Brewing tips, harvest news and early access to new roasts.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex overflow-hidden rounded-full border border-accent/30"
          >
            <input
              type="email"
              required
              placeholder="you@email.com"
              className="w-full bg-transparent px-4 py-3 text-sm text-cream outline-none placeholder:text-cream/40"
            />
            <button className="bg-accent px-5 text-sm font-semibold text-accent-foreground">
              Join
            </button>
          </form>
          <div className="mt-5 flex gap-3">
            <a
              href="https://instagram.com/coorg_coffee_"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/30 px-4 py-2 text-xs text-cream/80 hover:border-accent hover:text-accent"
            >
              Instagram
            </a>
            <a
              href={waLink("Hi Coorg Coffee!")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-accent/30 px-4 py-2 text-xs text-cream/80 hover:border-accent hover:text-accent"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} Authentic Coorg Coffee. All rights reserved.
      </p>
    </footer>
  );
}
