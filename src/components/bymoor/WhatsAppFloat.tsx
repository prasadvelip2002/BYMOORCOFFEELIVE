import { MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "919108553083";
export const ALT_PHONE_NUMBER = "+91 96320 62109";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hello Bymoor Coffee! I would like to order the Premium Chikmagalur Filter Coffee.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-3 md:bottom-6 md:right-6 z-40 flex items-center gap-3 rounded-full bg-primary p-3.5 md:px-5 md:py-3.5 text-primary-foreground shadow-xl transition-transform hover:scale-105"
    >
      <MessageCircle className="size-5" />
      <span className="hidden text-sm font-semibold md:inline">Order on WhatsApp</span>
    </a>
  );
}
