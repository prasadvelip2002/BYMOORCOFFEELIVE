import React from "react";
import { Truck, ShieldCheck, Award, HeartHandshake } from "lucide-react";

export function TrustBadges() {
  const badges = [
    {
      icon: Truck,
      title: "PAN INDIA DELIVERY",
      subtitle: "Fast & Express Logistics to 28+ States",
    },
    {
      icon: ShieldCheck,
      title: "SAFE & SECURE PAYMENT",
      subtitle: "100% Secure Razorpay & COD Available",
    },
    {
      icon: Award,
      title: "ESTATE PREMIUM QUALITY",
      subtitle: "Single Origin Shade-Grown Chikmagalur",
    },
    {
      icon: HeartHandshake,
      title: "FRESHLY ROASTED TO ORDER",
      subtitle: "Small-Batch Roasted Aroma Lock Valves",
    },
  ];

  return (
    <section className="bg-background py-8 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div
              key={b.title}
              className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-card/60 backdrop-blur-sm transition-all hover:border-accent/40 hover:shadow-sm"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent shrink-0">
                <b.icon className="size-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground">
                  {b.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  {b.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
