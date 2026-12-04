import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { FileText, RefreshCw, ShieldCheck, Truck } from "lucide-react";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Shipping, Refund, Privacy & Terms Policies | Bymoor Coffee" },
      {
        name: "description",
        content:
          "Official pan-India shipping policy, return & refund guidelines, privacy policy, and terms of service for Bymoor Coffee Chikmagalur.",
      },
    ],
  }),
  component: PoliciesPage,
});

function PoliciesPage() {
  return (
    <PageShell topPadding>
      <section className="bg-espresso py-14 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-5xl px-5 lg:px-10 text-center">
          <span className="eyebrow text-accent">Transparency &amp; Customer Trust</span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold">
            Store Policies &amp; Compliance
          </h1>
          <p className="mt-2 text-sm text-cream/75">
            Clear guidelines on dispatch timelines, returns, Razorpay payment security, and customer privacy.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-5 lg:px-10 space-y-8">
          <article id="shipping" className="rounded-3xl border border-border bg-card p-7 space-y-3 scroll-mt-32">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2.5">
              <Truck className="size-5 text-accent" /> Shipping &amp; Dispatch Policy
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every Bymoor Coffee pouch is freshly roasted and packed in Chikkamagaluru, Karnataka. Orders confirmed before 2:00 PM IST are roasted and dispatched within 24 business hours.
            </p>
            <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1.5">
              <li><strong>Free Pan-India Shipping:</strong> Automatically applied on all orders of ₹499 and above. Orders below ₹499 carry a flat ₹50 delivery fee.</li>
              <li><strong>Estimated Delivery:</strong> 2–3 business days across Karnataka &amp; South India metros; 3–6 business days across the rest of India.</li>
              <li><strong>Order Tracking:</strong> Track live status anytime on our <a href="/orders" className="text-accent underline">Orders Page</a> using your Order ID or email.</li>
            </ul>
          </article>

          <article id="refund" className="rounded-3xl border border-border bg-card p-7 space-y-3 scroll-mt-32">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2.5">
              <RefreshCw className="size-5 text-accent" /> Cancellation, Return &amp; Refund Policy
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Because roasted coffee is a perishable food product, opened pouches cannot be returned. However, we stand behind every batch with a 100% freshness &amp; damage replacement guarantee:
            </p>
            <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1.5">
              <li><strong>Order Cancellations:</strong> Orders can be cancelled free of charge before dispatch by contacting us on +91 91085 53083 or bymoorcoffee@gmail.com.</li>
              <li><strong>Damaged or Incorrect Items:</strong> Share an unboxing photo within 48 hours of delivery for a free immediate replacement or full refund.</li>
              <li><strong>Refund Timeline:</strong> Approved Razorpay UPI/Card refunds are processed within 5–7 business days back to your original payment source.</li>
            </ul>
          </article>

          <article id="privacy" className="rounded-3xl border border-border bg-card p-7 space-y-3 scroll-mt-32">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2.5">
              <ShieldCheck className="size-5 text-accent" /> Privacy Policy
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We collect only the information necessary to roast, pack, ship, and support your coffee orders (name, delivery address, phone number, and email). All online payments are encrypted and processed securely through PCI-DSS compliant Razorpay gateways; Bymoor Coffee never stores your card or UPI PIN details.
            </p>
          </article>

          <article id="terms" className="rounded-3xl border border-border bg-card p-7 space-y-3 scroll-mt-32">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2.5">
              <FileText className="size-5 text-accent" /> Terms &amp; Conditions
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All product prices listed on Bymoor Coffee are inclusive of applicable GST in Indian Rupees (INR). Promotional coupon codes (such as FESTIVE35, FIRSTSIP, and CHIKMAGALUR) and Monthly Estate Refill discounts are subject to minimum order thresholds shown at checkout. For wholesale or franchise agreements, dedicated commercial terms apply upon written onboarding.
            </p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
