import { MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "919071870722";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hello Authentic Coorg Coffee! I would like to place an order.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-secondary px-5 py-4 text-secondary-foreground shadow-luxe transition-transform hover:scale-105"
    >
      <MessageCircle className="size-5" />
      <span className="hidden text-sm font-semibold sm:inline">Order on WhatsApp</span>
    </a>
  );
}
