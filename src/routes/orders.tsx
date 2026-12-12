import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import { getCourierTrackingUrl } from "@/lib/tracking";
import {
  fetchOrderByNumberFromApi,
  fetchOrdersByEmailFromApi,
  type BackendOrderSummary,
} from "@/lib/api";
import type { GrindType, Order } from "@/types/ecommerce";
import { toast } from "sonner";
import {
  Package,
  ShoppingBag,
  Truck,
  CheckCircle2,
  MessageCircle,
  Search,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { waLink } from "@/components/bymoor/WhatsAppFloat";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [{ title: "Track Orders & Shipment History | Bymoor Coffee" }],
  }),
  component: OrdersPage,
});

const ORDER_STEPS = [
  "Order Confirmed",
  "Roasting & Packing",
  "Dispatched from Chikmagalur",
  "Delivered",
];

function OrdersPage() {
  const { orders, user, setActiveOrder, addToCart } = useShop();
  const [lookupQuery, setLookupQuery] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [remoteOrders, setRemoteOrders] = useState<BackendOrderSummary[]>([]);
  const [searchedOnce, setSearchedOnce] = useState(false);

  useEffect(() => {
    if (user?.email) {
      void fetchOrdersByEmailFromApi(user.email).then((list) => {
        if (list.length > 0) setRemoteOrders(list);
      });
    }
  }, [user?.email]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupQuery.trim();
    if (!q) return;

    setLookupLoading(true);
    setSearchedOnce(true);

    if (q.includes("@")) {
      const found = await fetchOrdersByEmailFromApi(q);
      setRemoteOrders(found);
    } else {
      const single = await fetchOrderByNumberFromApi(q);
      setRemoteOrders(single ? [single] : []);
    }

    setLookupLoading(false);
  };

  const handleReorder = (order: Order) => {
    let added = 0;
    for (const item of order.items) {
      const prod = PRODUCTS.find((p) => p.id === item.productId || p.name === item.name);
      if (prod) {
        addToCart(prod, item.weight, item.grind as GrindType, item.quantity, false);
        added++;
      }
    }
    if (added > 0) {
      toast.success(`Re-added ${added} blend(s) from ${order.orderNumber} to your cart!`);
    }
  };

  return (
    <PageShell topPadding>
      <section className="bg-espresso py-14 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <span className="eyebrow inline-flex items-center gap-2 text-accent">
            <Package className="size-3.5" /> Customer Order Portal
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold">
            My Coffee Orders &amp; Tracking
          </h1>
          <p className="mt-2 text-sm text-cream/75 max-w-2xl">
            Follow your freshly roasted Chikmagalur batches from our roastery straight to your doorstep, or look up any order by Order ID or email.
          </p>

          {/* Track by Order Number or Email (Levista-style order lookup) */}
          <form
            onSubmit={handleLookup}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 size-4 text-cream/50" />
              <input
                type="text"
                value={lookupQuery}
                onChange={(e) => setLookupQuery(e.target.value)}
                placeholder="Enter Order ID (BYM-...) or Email address"
                className="w-full rounded-full border border-accent/30 bg-cream/10 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-cream/45 focus:border-accent focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="rounded-full bg-accent px-6 py-3 text-xs sm:text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 disabled:opacity-60 shrink-0"
            >
              {lookupLoading ? "Searching..." : "Track Order"}
            </button>
          </form>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-5 lg:px-10 space-y-10">
          {/* Remote PostgreSQL Lookup / Synced Account Results */}
          {(searchedOnce || remoteOrders.length > 0) && (
            <div className="rounded-3xl border border-accent/30 bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">
                  {searchedOnce
                    ? `Server Tracking Results (${remoteOrders.length})`
                    : `Synced Account Orders (${remoteOrders.length})`}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {searchedOnce ? `Query: ${lookupQuery}` : user?.email}
                </span>
              </div>
              {remoteOrders.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No matching order found on the server for "{lookupQuery}". Check your browser session orders below or contact us on WhatsApp.
                </p>
              ) : (
                <div className="space-y-4">
                  {remoteOrders.map((ord) => {
                    const liveTrackUrl = getCourierTrackingUrl(ord.courierPartner, ord.trackingNumber);
                    return (
                      <div
                        key={ord.id}
                        className="rounded-2xl border border-border bg-background p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-mono font-bold text-foreground">
                            {ord.orderNumber}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {ord.customerName} · {ord.items.map((i) => `${i.name} (${i.weight}) ×${i.quantity}`).join(", ")}
                          </p>
                          <p className="text-xs text-accent mt-1 font-semibold">
                            Est. Delivery: {ord.estimatedDeliveryDate}
                            {ord.courierPartner ? ` · ${ord.courierPartner}` : ""}
                            {ord.trackingNumber ? ` · AWB: ${ord.trackingNumber}` : ""}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {liveTrackUrl && (
                            <a
                              href={liveTrackUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3.5 py-1.5 text-xs font-bold text-cream hover:bg-primary transition-colors"
                            >
                              Track Live ({ord.courierPartner || "Courier"})
                              <ExternalLink className="size-3.5 text-accent" />
                            </a>
                          )}
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                            {ord.orderStatus}
                          </span>
                          <span className="font-mono font-bold text-secondary dark:text-gold">
                            ₹{ord.total}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {orders.length === 0 ? (
            <div className="rounded-[2rem] border border-border bg-card p-12 text-center space-y-4">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Package className="size-8 stroke-1" />
              </div>
              <h2 className="font-display text-2xl font-bold">No Orders Placed Yet</h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Explore our Chikmagalur single-origin filter blends, instant coffee, and brassware combos to place your first order.
              </p>
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-bold text-accent-foreground shadow-gold"
              >
                <ShoppingBag className="size-4" /> Browse Coffee Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
                const activeIdx = Math.max(
                  0,
                  ORDER_STEPS.findIndex((s) =>
                    order.status.toLowerCase().includes((s.split(" ")[0] ?? "").toLowerCase())
                  )
                );

                return (
                  <div
                    key={order.id}
                    className="rounded-3xl border border-border bg-card p-6 sm:p-7 space-y-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                      <div>
                        <span className="text-xs text-muted-foreground">Order Number</span>
                        <p className="font-mono text-lg font-bold text-foreground">
                          {order.orderNumber}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                          <Truck className="size-3.5" /> {order.status}
                        </span>
                        <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent uppercase">
                          {order.paymentMethod} · {order.paymentStatus}
                        </span>
                      </div>
                    </div>

                    {/* Progress Stepper */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      {ORDER_STEPS.map((step, idx) => {
                        const completed = idx <= activeIdx;
                        return (
                          <div
                            key={step}
                            className={`rounded-xl border p-3 text-xs flex items-center gap-2 ${
                              completed
                                ? "border-accent/50 bg-accent/10 text-foreground font-semibold"
                                : "border-border bg-background text-muted-foreground"
                            }`}
                          >
                            <CheckCircle2
                              className={`size-4 shrink-0 ${
                                completed ? "text-accent" : "text-muted-foreground/40"
                              }`}
                            />
                            <span>{step}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-border/60">
                      {order.items.map((item, i) => (
                        <div key={i} className="py-3 flex items-center justify-between gap-4 text-sm">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="size-12 rounded-xl object-cover border border-border"
                            />
                            <div>
                              <p className="font-semibold text-foreground">{item.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {item.weight} · {item.grind} × {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono font-bold">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-xs">
                      <div className="text-muted-foreground">
                        Delivering to{" "}
                        <strong className="text-foreground">
                          {order.shippingAddress.fullName}, {order.shippingAddress.city} -{" "}
                          {order.shippingAddress.pincode}
                        </strong>{" "}
                        · Est. {order.estimatedDeliveryDate}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-xl font-bold text-secondary dark:text-gold mr-1">
                          Total: ₹{order.total}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-bold text-accent-foreground hover:brightness-105 transition-all"
                        >
                          <RefreshCw className="size-3.5" /> Reorder
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveOrder(order)}
                          className="rounded-full border border-border px-4 py-2 font-semibold hover:border-accent hover:text-accent transition-colors"
                        >
                          View Receipt
                        </button>
                        <a
                          href={waLink(`Hi Bymoor Coffee! Checking status for Order ${order.orderNumber}.`)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="size-3.5" /> Support
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
