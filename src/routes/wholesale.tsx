import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { ESTATE_INFRASTRUCTURE_STATS } from "@/data/brandContent";
import { submitInquiryToApi } from "@/lib/api";
import { toast } from "sonner";
import { Award, Building, Factory, Globe, Leaf, PackageCheck } from "lucide-react";

export const Route = createFileRoute("/wholesale")({
  head: () => ({
    meta: [
      { title: "B2B Wholesale, HORECA & Estate Coffee Supply | Bymoor Coffee" },
      {
        name: "description",
        content:
          "Berry-to-Cup Chikmagalur coffee supply for hotels, restaurants, cafes, corporate offices, and green bean exporters.",
      },
    ],
  }),
  component: WholesalePage,
});

const B2B_SEGMENTS = [
  {
    icon: Leaf,
    title: "Green Coffee & Estate Lots",
    desc: "Plantation A, Peaberry, Mysore Nuggets Extra Bold, and Monsoon Malabar lots sorted and graded at origin in Chikmagalur.",
    specs: ["Screen 18–19 Grading", "Moisture < 11%", "25kg / 50kg Jute & GrainPro Bags"],
  },
  {
    icon: Factory,
    title: "HORECA Roast & Ground Supply",
    desc: "Consistent daily roast profiles for hotels, darshinis, tech-park cafeterias, and specialty cafes across India.",
    specs: ["Custom 80:20, 70:30, 60:40 & 100% Lots", "5kg & 10kg Nitrogen-Flushed Pouches", "Weekly Standing Dispatch"],
  },
  {
    icon: Globe,
    title: "Private Label & Instant Coffee",
    desc: "Spray-dried, agglomerated, and freeze-dried Chikmagalur instant coffee or custom co-branded retail pouches.",
    specs: ["Low MOQ Pilot Batches", "Custom Packaging Support", "FSSAI & Export Documentation"],
  },
];

function WholesalePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    await submitInquiryToApi({
      type: "wholesale",
      fullName: String(fd.get("fullName") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      companyOrCity: String(fd.get("company") || ""),
      state: String(fd.get("state") || ""),
      planOrVolume: String(fd.get("volume") || ""),
      message: String(fd.get("message") || ""),
    });
    setLoading(false);
    setSubmitted(true);
    e.currentTarget.reset();
    toast.success("B2B quote request sent! Our estate supply desk will send pricing shortly.");
  };

  return (
    <PageShell topPadding>
      {/* Hero */}
      <section className="bg-espresso py-16 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-accent">
            <Factory className="size-3.5" /> Berry-to-Cup Estate Infrastructure
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
            B2B Wholesale &amp; <span className="text-gold-gradient">HORECA Supply</span>
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-cream/75">
            Direct from Chikmagalur plantations to hotels, cafes, offices, and global buyers—engineered for cup-to-cup consistency at scale.
          </p>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {ESTATE_INFRASTRUCTURE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-accent/25 bg-cream/5 p-5 text-center"
              >
                <p className="font-display text-2xl sm:text-3xl font-bold text-accent">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-cream/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-accent">Industrial &amp; Hospitality Solutions</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Beans &amp; Brews Tailored for Your Business
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {B2B_SEGMENTS.map((seg) => (
              <div
                key={seg.title}
                className="rounded-[2rem] border border-border bg-card p-8 flex flex-col justify-between hover:border-accent/40 transition-colors"
              >
                <div>
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <seg.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold">{seg.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {seg.desc}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-border pt-5 text-xs text-foreground font-medium">
                  {seg.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <PackageCheck className="size-4 text-accent shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale Quote Form */}
      <section className="bg-card/60 py-16 border-t border-border">
        <div className="mx-auto max-w-3xl px-5 lg:px-10">
          <div className="rounded-[2rem] border border-border bg-background p-8 sm:p-10 shadow-lg">
            <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest">
              <Award className="size-4" /> Custom Trade Pricing
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Request a Bulk / HORECA Quotation
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Free sample tasting kits available for qualified cafes, hotels, corporate pantries, and distributors.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Contact Name *</span>
                <input
                  required
                  name="fullName"
                  type="text"
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Company / Cafe Name *</span>
                <input
                  required
                  name="company"
                  type="text"
                  placeholder="Hotel / Cafe / Company"
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Work Email *</span>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="procurement@company.com"
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Phone Number *</span>
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+91 98XXXXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">City &amp; State *</span>
                <input
                  required
                  name="state"
                  type="text"
                  placeholder="e.g. Bengaluru, Karnataka"
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-muted-foreground">Monthly Volume *</span>
                <select
                  name="volume"
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                >
                  <option value="25 - 50 kg / month">25 – 50 kg / month (Cafe / Office)</option>
                  <option value="50 - 200 kg / month">50 – 200 kg / month (Hotel / Restaurant Chain)</option>
                  <option value="200 - 1000 kg / month">200 – 1,000 kg / month (Distributor)</option>
                  <option value="1 MT+ / Export Lot">1 MT+ / Export Green or Instant Lots</option>
                </select>
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-muted-foreground">
                  Blend Ratio, Grind &amp; Packaging Requirements
                </span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Specify preferred ratio (e.g. 80:20, 70:30, 100% Arabica), pack size (1kg/5kg/25kg), or sample kit request..."
                  className="mt-1.5 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:border-accent focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-secondary py-4 px-6 text-sm font-bold text-secondary-foreground hover:brightness-110 disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  <Building className="size-4" />
                  {loading
                    ? "Sending Request..."
                    : submitted
                    ? "Quote Request Sent — Submit Another"
                    : "Request Bulk Quote & Sample Kit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
