import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { FRANCHISE_MODELS, FALLBACK_OUTLETS } from "@/data/brandContent";
import { fetchOutletsFromApi, submitInquiryToApi } from "@/lib/api";
import popupStall from "@/assets/customer/popup-stall.jpeg";
import teamBymoor from "@/assets/customer/team-bymoor.jpeg";
import type { StoreOutletItem } from "@/types/ecommerce";
import { toast } from "sonner";
import {
  Building2,
  Check,
  Clock,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Store,
} from "lucide-react";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "Franchise Opportunity & Store Locator | Bymoor Coffee" },
      {
        name: "description",
        content:
          "Partner with Bymoor Coffee to open an authentic Chikmagalur filter coffee kiosk or cafe, or locate a nearby Bymoor experience bar.",
      },
    ],
  }),
  component: FranchisePage,
});

function FranchisePage() {
  const [outlets, setOutlets] = useState<StoreOutletItem[]>(FALLBACK_OUTLETS);
  const [selectedState, setSelectedState] = useState("all");
  const [cityFilter, setCityFilter] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void fetchOutletsFromApi(selectedState, cityFilter).then(setOutlets);
  }, [selectedState, cityFilter]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    await submitInquiryToApi({
      type: "franchise",
      fullName: String(fd.get("fullName") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      companyOrCity: String(fd.get("city") || ""),
      state: String(fd.get("state") || ""),
      planOrVolume: String(fd.get("model") || ""),
      message: String(fd.get("message") || ""),
    });
    setLoading(false);
    setSubmitted(true);
    e.currentTarget.reset();
    toast.success("Franchise application submitted! Our expansion team will reach out within 24 hours.");
  };

  return (
    <PageShell topPadding>
      {/* Hero */}
      <section className="bg-espresso py-16 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-accent">
            <Store className="size-3.5" /> Franchise &amp; Outlet Network
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
            Bring Authentic <span className="text-gold-gradient">Chikmagalur Kaapi</span> to Your City
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-cream/75">
            Inspired by timeless South Indian degree coffee culture—partner with Bymoor Coffee for high-margin kiosks, neighborhood cafes, and flagship roastery lounges.
          </p>
        </div>
      </section>

      {/* Franchise Models */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-accent">Turnkey Partnership Models</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Choose Your Store Format
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {FRANCHISE_MODELS.map((model, idx) => (
              <div
                key={model.name}
                className={`rounded-[2rem] border p-8 flex flex-col justify-between ${
                  idx === 1
                    ? "border-accent bg-espresso text-cream shadow-luxe"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-accent">
                    <Sparkles className="size-3" /> {model.area}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold">{model.name}</h3>
                  <p className="mt-2 font-mono text-2xl font-bold text-accent">
                    {model.investment}
                  </p>
                  <p
                    className={`mt-2 text-xs ${
                      idx === 1 ? "text-cream/70" : "text-muted-foreground"
                    }`}
                  >
                    <strong>Ideal For:</strong> {model.idealFor}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm">
                    {model.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <Check className="size-4 text-accent shrink-0 mt-0.5" />
                        <span className={idx === 1 ? "text-cream/85" : "text-muted-foreground"}>
                          {h}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#franchise-form"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-xs font-bold text-accent-foreground shadow-gold hover:brightness-105"
                >
                  Apply for {model.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Pop-Up & Kiosk Visual Showcase */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2 items-center rounded-3xl border border-border bg-card overflow-hidden shadow-lg">
            <div className="grid grid-cols-2 gap-1 bg-border h-full min-h-[280px]">
              <img
                src={popupStall}
                alt="Bymoor Coffee Live Tasting Canopy & Pop-Up Counter"
                loading="lazy"
                className="size-full object-cover"
              />
              <img
                src={teamBymoor}
                alt="Team Bymoor Coffee Branded Apparel & Event Crew"
                loading="lazy"
                className="size-full object-cover object-top"
              />
            </div>
            <div className="p-8 space-y-4">
              <span className="eyebrow text-accent">Real Kiosk &amp; Event Presence</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                Connecting Souls, Creating Memories — Live Pop-Up Blueprint
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                From weekend carnival filter-kaapi stalls to permanent mall and high-street kiosks, partners receive official Bymoor branding, barista uniform kits, brass brewing hardware, and fresh estate-roasted coffee supply.
              </p>
              <a
                href="#franchise-form"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-2.5 text-xs font-bold text-cream hover:bg-primary transition-colors"
              >
                Request Franchise Deck →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Store & Outlet Locator (Kumbakonam + Levista style) */}
      <section className="bg-card/60 py-16 border-y border-border">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-accent flex items-center gap-1.5">
                <MapPin className="size-3.5" /> Store &amp; Stockist Locator
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Find Bymoor Cafes &amp; Retail Counters
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["all", "Karnataka", "Tamil Nadu", "Telangana"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedState(st)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selectedState === st
                      ? "bg-accent text-accent-foreground"
                      : "bg-background border border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {st === "all" ? "All States" : st}
                </button>
              ))}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 size-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter by city..."
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="rounded-full border border-border bg-background py-2 pl-8 pr-3 text-xs focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {outlets.map((outlet) => (
              <div
                key={outlet.id}
                className="rounded-2xl border border-border bg-background p-6 space-y-3 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-[0.65rem] font-bold text-accent uppercase tracking-wider">
                    {outlet.outletType}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {outlet.city}, {outlet.state}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                  <Building2 className="size-4 text-accent shrink-0" />
                  {outlet.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {outlet.address}
                </p>
                <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5 text-accent" /> {outlet.hours}
                  </span>
                  <a
                    href={`tel:${outlet.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-accent"
                  >
                    <Phone className="size-3 text-accent" /> {outlet.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Franchise Application Form */}
      <section id="franchise-form" className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-10">
          <div className="rounded-[2rem] border border-accent/25 bg-card p-8 sm:p-10 shadow-lg">
            <span className="eyebrow text-accent">Franchise Enquiry</span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Apply for a Bymoor Coffee Franchise
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your target city and preferred format. Our franchise onboarding team will share the full investment deck and ROI sheet.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Full Name *</span>
                <input
                  required
                  name="fullName"
                  type="text"
                  placeholder="e.g. Karthik Rao"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Phone Number *</span>
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+91 98XXXXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Email Address *</span>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="partner@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Preferred Model *</span>
                <select
                  name="model"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                >
                  {FRANCHISE_MODELS.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name} ({m.investment})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Target City *</span>
                <input
                  required
                  name="city"
                  type="text"
                  placeholder="e.g. Bengaluru / Hubballi"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">State *</span>
                <input
                  required
                  name="state"
                  type="text"
                  placeholder="e.g. Karnataka"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-muted-foreground">
                  Shop Availability &amp; Background
                </span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us if you own/lease a commercial space, approximate sq. ft., and timeline..."
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-accent py-4 px-6 text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 disabled:opacity-60"
                >
                  {loading
                    ? "Submitting Application..."
                    : submitted
                    ? "Application Received — Submit Another"
                    : "Submit Franchise Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
