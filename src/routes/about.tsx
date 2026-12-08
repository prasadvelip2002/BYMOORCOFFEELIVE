import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import heroPlantation from "@/assets/hero-plantation.jpg";
import storyHarvest from "@/assets/story-harvest.jpg";
import galleryRoasting from "@/assets/gallery-roasting.jpg";
import logoDark from "@/assets/customer/logo-dark.jpeg";
import teamBymoor from "@/assets/customer/team-bymoor.jpeg";
import packHills from "@/assets/customer/pack-hills.jpeg";
import packCloseup from "@/assets/customer/pack-closeup.jpeg";
import popupStall from "@/assets/customer/popup-stall.jpeg";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Coffee,
  Flame,
  HeartHandshake,
  Leaf,
  Mountain,
  Play,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Bymoor Coffee | Our Chikkamagaluru Heritage, People & Process" },
      {
        name: "description",
        content:
          "Discover Bymoor Coffee's Chikkamagaluru estate roots, our 5-step Grown-to-Crafted process, estate video showcase, and the roasters behind every cup.",
      },
    ],
  }),
  component: AboutPage,
});

const TIMELINE_MILESTONES = [
  {
    step: "01",
    era: "Estate Roots",
    title: "Bababudangiri & Mullayanagiri",
    desc: "Sourced from high-altitude family-tended coffee gardens between 3,900 and 4,600 ft in Chikkamagaluru, Karnataka.",
  },
  {
    step: "02",
    era: "Shade Canopy",
    title: "100% Shade-Grown Cherries",
    desc: "Grown beneath native silver oak, pepper vines, and cardamom trees so cherries mature slowly and retain natural sweetness.",
  },
  {
    step: "03",
    era: "Craft Roasting",
    title: "Small-Batch Precision",
    desc: "Roasted daily in controlled batches and blended with Jamnagar chicory into 100%, 80:20, 70:30, and 60:40 recipes.",
  },
  {
    step: "04",
    era: "Fresh Dispatch",
    title: "24-Hour Aroma-Lock Delivery",
    desc: "Nitrogen-flushed pouches with one-way aroma valves shipped pan-India within 24 hours of roasting.",
  },
];

const LEADERSHIP_AND_TEAM = [
  {
    name: "Prasad Velip",
    role: "Founder & Estate Sourcing Lead",
    location: "Chikkamagaluru & Bengaluru",
    bio: "Partners directly with Western Ghats growers to curate single-estate Arabica and signature South Indian filter blends.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Raghavendra Gowda",
    role: "Head Master Roaster",
    location: "Chikkamagaluru Roastery",
    bio: "18+ years crafting medium-dark South Indian filter roast curves for rich golden decoction and zero bitterness.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kavitha Shetty",
    role: "Quality & Cupping Specialist",
    location: "Sensory & Brew Lab",
    bio: "Leads daily cupping, screen-19 Mysore Nuggets grading, and grind calibration across filter, espresso, and cold brew.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Team Bymoor Pop-Up Crew",
    role: "Brew Baristas & Tasting Specialists",
    location: "Bengaluru & Chikkamagaluru Events",
    bio: "Connecting souls and creating memories at live weekend tasting bars with traditional brass davara-tumbler filter kaapi.",
    image: teamBymoor,
  },
];

const FIVE_STEP_PROCESS = [
  {
    step: "01",
    title: "GROWN",
    desc: "Nurtured in mineral-rich volcanic soil at 4,200+ ft under misty Western Ghats shade canopies.",
    icon: Leaf,
  },
  {
    step: "02",
    title: "HAND-PICKED",
    desc: "Only peak-ripe crimson coffee cherries are selectively hand-harvested across multiple winter passes.",
    icon: HeartHandshake,
  },
  {
    step: "03",
    title: "PROCESSED",
    desc: "Washed in pure mountain spring water and sun-dried slowly on raised estate drying patios.",
    icon: Mountain,
  },
  {
    step: "04",
    title: "GRADED",
    desc: "Sorted by bean size (Plantation A & Grade AAA) and cupped for aroma, body, and clean cocoa finish.",
    icon: Award,
  },
  {
    step: "05",
    title: "CRAFTED",
    desc: "Small-batch roasted, ground to order, and aroma-lock sealed for a soulful cup every morning.",
    icon: Flame,
  },
];

function AboutPage() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <PageShell topPadding>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#173D31] py-16 sm:py-24 text-white">
        <img
          src={heroPlantation}
          alt="Misty Chikkamagaluru coffee plantation"
          className="absolute inset-0 size-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-[#F5B301]">
            <Sparkles className="size-3.5" /> PURE · PREMIUM · TIMELESS
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            A Premium Coffee Brand With Rich Chikkamagaluru Heritage
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/85 leading-relaxed">
            Born in the birthplace of Indian coffee. Every pouch of Bymoor carries the warmth of shade-grown hills, master small-batch roasting, and timeless South Indian hospitality.
          </p>
        </div>
      </section>

      {/* Estate Story + Video Film Showcase */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-5">
              <span className="eyebrow text-[#174F40]">
                CHIKKAMAGALURU: WHERE OUR STORY IS WRITTEN
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                From Misty Mountain Estates to Your Morning Davara
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                In the misty valleys of Chikkamagaluru—where Baba Budan planted India's very first seven coffee seeds in the 17th century—coffee is not merely a crop; it is a rhythm of life.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                At Bymoor Coffee, we work hand-in-hand with local estate growers, slow-roast our beans in small batches, and seal every pack within hours so the rich, soulful aroma fills your home the moment you tear open the pouch.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-border bg-muted p-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#174F40]">
                    4,200+ ft
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Western Ghats Estate Elevation
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-muted p-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#174F40]">
                    100%
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Shade-Grown &amp; Traceable Lots
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Estate & Roasting Video Showcase */}
            <div className="rounded-3xl overflow-hidden border border-border bg-card shadow-xl">
              <div className="relative aspect-video bg-[#173D31]">
                {playVideo ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    poster={packHills}
                    className="size-full object-cover"
                  >
                    <source
                      src="/videos/bymoor-live.mp4"
                      type="video/mp4"
                    />
                  </video>
                ) : (
                  <>
                    <img
                      src={packHills}
                      alt="Bymoor Coffee Premium Chikkamagaluru Filter Coffee & Pop-Up Film"
                      className="size-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-6 text-center text-white">
                      <button
                        type="button"
                        onClick={() => setPlayVideo(true)}
                        aria-label="Play estate story video"
                        className="flex size-16 sm:size-20 items-center justify-center rounded-full bg-[#174F40] text-white shadow-2xl border-2 border-white/40 hover:scale-110 transition-transform"
                      >
                        <Play className="size-7 sm:size-8 fill-white ml-1" />
                      </button>
                      <p className="mt-4 font-display text-lg sm:text-xl font-bold">
                        Watch Bymoor Live Showcase
                      </p>
                      <p className="text-xs text-white/80 mt-1">
                        Chikkamagaluru Filter Coffee &amp; Live Pop-Up Moments
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A Timeline of Excellence */}
      <section className="bg-[#FAF7F3] dark:bg-card py-14 sm:py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-[#174F40]">A TIMELINE OF EXCELLENCE</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              The Chikkamagaluru Connection
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {TIMELINE_MILESTONES.map((m) => (
              <div
                key={m.step}
                className="rounded-2xl border border-border bg-background p-5 sm:p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#174F40] bg-[#E9F2EF] px-2.5 py-1 rounded-full">
                    {m.era}
                  </span>
                  <span className="font-display text-2xl font-bold text-muted-foreground/30">
                    {m.step}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People Behind Bymoor (Leadership, Roasters & Growers) */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow inline-flex items-center gap-1.5 text-[#174F40]">
              <Users className="size-3.5" /> THE PEOPLE BEHIND EVERY CUP
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              Meet Our Founders, Roasters &amp; Growers
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
              Passionate coffee people dedicated to preserving authentic Chikkamagaluru craftsmanship.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {LEADERSHIP_AND_TEAM.map((person) => (
              <article
                key={person.name}
                className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/4] overflow-hidden bg-muted">
                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-sm sm:text-lg font-bold text-foreground">
                    {person.name}
                  </h3>
                  <p className="text-[0.7rem] sm:text-xs font-semibold text-[#174F40] mt-0.5">
                    {person.role}
                  </p>
                  <p className="text-[0.65rem] text-muted-foreground mt-0.5">
                    {person.location}
                  </p>
                  <p className="hidden sm:block mt-3 text-xs text-muted-foreground leading-relaxed">
                    {person.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The 5-Step Bymoor Process (GROWN -> HAND-PICKED -> PROCESSED -> GRADED -> CRAFTED) */}
      <section className="bg-[#E9F2EF] dark:bg-card py-14 sm:py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-[#174F40]">THE BYMOOR PROCESS</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              From Estate Cherry to Golden Decoction
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_STEP_PROCESS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-background p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#174F40] text-white">
                      <item.icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#174F40]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-wide text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Estate Gallery & Explore CTA */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
            {[packHills, popupStall, teamBymoor, packCloseup, heroPlantation, storyHarvest, galleryRoasting, logoDark].map(
              (img, idx) => (
                <div
                  key={idx}
                  className="aspect-square overflow-hidden rounded-2xl border border-border"
                >
                  <img
                    src={img}
                    alt={`Bymoor Coffee Estate & Craft ${idx + 1}`}
                    loading="lazy"
                    className="size-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )
            )}
          </div>

          <div className="rounded-3xl bg-[#173D31] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5B301]">
                <CheckCircle2 className="size-4" /> Fresh-Roasted &amp; Ready to Brew
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                Taste Chikkamagaluru in Every Morning Cup
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-white/80">
                Enjoy Flat 35% Festive OFF + Free Pan-India Shipping above ₹499.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-bold text-[#173D31] hover:bg-[#FAF7F3]"
              >
                <ShoppingBag className="size-4" /> Explore Our Products
              </Link>
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
              >
                <Coffee className="size-4" /> Brewing Guides <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
