import React from "react";
import { useShop } from "@/context/ShopContext";
import {
  CheckCircle,
  Truck,
  MessageCircle,
  Printer,
  ShoppingBag,
  MapPin,
  Calendar,
  X,
  PackageCheck,
} from "lucide-react";

export function OrderSuccessModal() {
  const { activeOrder, setActiveOrder } = useShop();

  if (!activeOrder) return null;

  const handlePrint = () => {
    window.print();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Bymoor Coffee! I have placed an order.\n\nOrder Number: ${activeOrder.orderNumber}\nAmount: ₹${activeOrder.total} (${activeOrder.paymentMethod.toUpperCase()})\nItems:\n${activeOrder.items
      .map((i) => `• ${i.name} (${i.weight}, ${i.grind}) x ${i.quantity}`)
      .join("\n")}\n\nDeliver to: ${activeOrder.shippingAddress.fullName}, ${activeOrder.shippingAddress.city} - ${activeOrder.shippingAddress.pincode}.\nPlease share dispatch updates!`
  );

  const whatsappUrl = `https://wa.me/919108553083?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/85 backdrop-blur-md transition-opacity"
        onClick={() => setActiveOrder(null)}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        <div className="relative w-full max-w-2xl transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border">
          {/* Header */}
          <div className="bg-espresso text-cream p-6 text-center relative overflow-hidden">
            <button
              onClick={() => setActiveOrder(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-cream/70 hover:bg-cream/10 hover:text-cream transition-colors"
            >
              <X className="size-5" />
            </button>

            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent/20 text-accent mb-3 ring-8 ring-accent/10">
              <CheckCircle className="size-10" />
            </div>
            <span className="eyebrow text-accent">Order Confirmed!</span>
            <h2 className="font-display text-2xl font-bold mt-1 text-cream">
              Thank You for Your Order
            </h2>
            <p className="text-sm text-cream/80 mt-1">
              Order ID: <span className="font-mono font-bold text-accent">{activeOrder.orderNumber}</span>
            </p>
          </div>

          <div className="p-6 space-y-6">
            {/* Live Status Tracker */}
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between text-xs font-semibold mb-4">
                <span className="flex items-center gap-1.5 text-foreground">
                  <Truck className="size-4 text-accent" /> Live Tracking Status
                </span>
                <span className="text-accent flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  Estimated: {activeOrder.estimatedDeliveryDate}
                </span>
              </div>

              {/* Progress Steps */}
              <div className="relative flex justify-between">
                {/* Horizontal line */}
                <div className="absolute top-3.5 left-4 right-4 h-0.5 bg-border -z-0" />
                <div className="absolute top-3.5 left-4 w-1/4 h-0.5 bg-accent -z-0" />

                <div className="relative z-10 text-center flex flex-col items-center">
                  <div className="size-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold shadow-md">
                    ✓
                  </div>
                  <span className="text-[0.68rem] font-bold mt-1 text-foreground">Confirmed</span>
                </div>

                <div className="relative z-10 text-center flex flex-col items-center">
                  <div className="size-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold shadow-md animate-pulse">
                    <PackageCheck className="size-3.5" />
                  </div>
                  <span className="text-[0.68rem] font-bold mt-1 text-secondary">Roasting</span>
                </div>

                <div className="relative z-10 text-center flex flex-col items-center">
                  <div className="size-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-semibold">
                    3
                  </div>
                  <span className="text-[0.68rem] text-muted-foreground mt-1">Dispatched</span>
                </div>

                <div className="relative z-10 text-center flex flex-col items-center">
                  <div className="size-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-semibold">
                    4
                  </div>
                  <span className="text-[0.68rem] text-muted-foreground mt-1">Delivered</span>
                </div>
              </div>
            </div>

            {/* Items Summary */}
            <div className="rounded-2xl border border-border bg-background p-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Items in this Order ({activeOrder.items.length})
              </h4>
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {activeOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs py-1 border-b border-border/50 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-11 rounded-lg object-cover border border-border"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{item.name}</p>
                        <p className="text-muted-foreground text-[0.7rem]">
                          {item.weight} • {item.grind} • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-foreground">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Details */}
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  Payment:{" "}
                  <strong className="text-foreground uppercase">
                    {activeOrder.paymentMethod === "razorpay"
                      ? "Razorpay Online Gateway"
                      : activeOrder.paymentMethod === "razorpay_link"
                      ? "Razorpay UPI Link (@prasadprabhakarvelip)"
                      : "Cash on Delivery"}
                  </strong>
                  {activeOrder.razorpayPaymentId && (
                    <span className="font-mono text-[0.65rem] text-muted-foreground block">
                      Ref: {activeOrder.razorpayPaymentId}
                    </span>
                  )}
                </span>
                <span className="text-base font-bold text-secondary font-display">
                  Total: ₹{activeOrder.total}
                </span>
              </div>
              {activeOrder.paymentMethod === "razorpay_link" && (
                <div className="mt-2 p-2.5 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-between text-xs">
                  <span className="text-foreground font-medium">Paid via Razorpay Link:</span>
                  <a
                    href={`https://razorpay.me/@prasadprabhakarvelip`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent underline font-semibold hover:text-accent/80"
                  >
                    View razorpay.me/@prasadprabhakarvelip ↗
                  </a>
                </div>
              )}
            </div>

            {/* Shipping Address */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl border border-border bg-espresso/5 text-xs text-muted-foreground">
              <MapPin className="size-4 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground">
                  Delivering to: {activeOrder.shippingAddress.fullName} (+91{" "}
                  {activeOrder.shippingAddress.phone})
                </p>
                <p>
                  {activeOrder.shippingAddress.flatHouse},{" "}
                  {activeOrder.shippingAddress.streetArea},{" "}
                  {activeOrder.shippingAddress.city},{" "}
                  {activeOrder.shippingAddress.state} - {activeOrder.shippingAddress.pincode}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <MessageCircle className="size-4" /> Notify us on WhatsApp
              </a>

              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Printer className="size-4" /> Print Receipt
              </button>

              <button
                onClick={() => setActiveOrder(null)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-secondary transition-colors"
              >
                <ShoppingBag className="size-4" /> Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
