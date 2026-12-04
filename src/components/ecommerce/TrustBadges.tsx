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
    <section className="bg-muted py-6 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {badges.map((b) => (
            <div
              key={b.title}
              className="flex items-center gap-2.5 sm:gap-4 p-3 sm:p-4 rounded-xl border border-border bg-card transition-all hover:border-[#174F40]/40"
            >
              <div className="flex size-9 sm:size-11 items-center justify-center rounded-xl bg-[#E9F2EF] text-[#174F40] shrink-0">
                <b.icon className="size-4 sm:size-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-foreground leading-tight">
                  {b.title}
                </h4>
                <p className="text-[0.65rem] sm:text-xs text-muted-foreground mt-0.5 line-clamp-1">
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
