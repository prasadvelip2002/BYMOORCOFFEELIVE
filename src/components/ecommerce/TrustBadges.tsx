import React from "react";
import { Truck, ShieldCheck, Award, Leaf } from "lucide-react";

export function TrustBadges() {
  const badges = [
    {
      icon: Truck,
      title: "PAN INDIA DELIVERY",
      subtitle: "Fast & Secure Shipping",
    },
    {
      icon: ShieldCheck,
      title: "SAFE & SECURE PAYMENT",
      subtitle: "100% Secure Razorpay & COD",
    },
    {
      icon: Award,
      title: "ESTATE PREMIUM QUALITY",
      subtitle: "Single Origin Shade-Grown",
    },
    {
      icon: Leaf,
      title: "FRESHLY ROASTED TO ORDER",
      subtitle: "Small-Batch with Aroma Lock",
    },
  ];

  return (
    <section className="bg-blush/45 dark:bg-espresso py-4 sm:py-5 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {badges.map((b) => (
            <div
              key={b.title}
              className="flex items-center gap-3 p-3 sm:px-4 sm:py-3 rounded-2xl border border-border/80 bg-background/70 dark:bg-card transition-all hover:border-primary/50"
            >
              <div className="flex size-9 sm:size-10 items-center justify-center rounded-xl border border-gold/40 bg-blush/60 dark:bg-sand/40 text-coffee dark:text-gold shrink-0">
                <b.icon className="size-4 sm:size-5 stroke-[1.75]" />
              </div>
              <div className="min-w-0">
                <h4 className="font-sans text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-foreground leading-tight">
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
