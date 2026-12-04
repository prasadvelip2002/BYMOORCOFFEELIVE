import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import {
  fetchAllOrdersFromApi,
  fetchInquiriesFromApi,
  updateInquiryStatusOnApi,
  updateOrderStatusOnApi,
  type BackendOrderSummary,
} from "@/lib/api";
import type { InquiryItem, Order } from "@/types/ecommerce";
import { toast } from "sonner";
import {
  ClipboardList,
  Coffee,
  ExternalLink,
  Package,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Store & Lead Management Portal | Bymoor Coffee Admin" }],
  }),
  component: AdminDashboardPage,
});

const ORDER_STATUS_OPTIONS: Order["status"][] = [
  "Order Confirmed",
  "Roasting & Packing",
  "Dispatched from Chikmagalur",
  "Out for Delivery",
  "Delivered",
];

const INQUIRY_STATUS_OPTIONS: InquiryItem["status"][] = [
  "New",
  "Contacted",
  "Approved",
  "Archived",
];

function AdminDashboardPage() {
  const { orders: localOrders, updateLocalOrderStatus } = useShop();
  const [tab, setTab] = useState<"orders" | "inquiries" | "catalog">("orders");
  const [backendOrders, setBackendOrders] = useState<BackendOrderSummary[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<
    "all" | "franchise" | "wholesale" | "contact" | "newsletter"
  >("all");
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [ords, inqs] = await Promise.all([
      fetchAllOrdersFromApi(),
      fetchInquiriesFromApi(),
    ]);
    setBackendOrders(ords);
    setInquiries(inqs);
    setLoading(false);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleBackendOrderStatus = async (id: string, status: string) => {
    const ok = await updateOrderStatusOnApi(id, status);
    if (ok) {
      setBackendOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, orderStatus: status } : o))
      );
      toast.success(`Order status updated to "${status}"`);
    } else {
      toast.error("Could not update backend order status");
    }
  };

  const handleInquiryStatus = async (id: string, status: InquiryItem["status"]) => {
    await updateInquiryStatusOnApi(id, status);
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    toast.success(`Lead marked as "${status}"`);
  };

  const filteredInquiries = inquiries.filter(
    (i) => inquiryFilter === "all" || i.type === inquiryFilter
  );

  return (
    <PageShell topPadding>
      <section className="bg-espresso py-12 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
              <ShieldCheck className="size-3.5" /> Bymoor Operations Console
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-cream/70">
              Manage D2C orders, Franchise &amp; B2B leads, and Chikmagalur product SKUs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-5 py-2.5 text-xs font-bold text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh Data
          </button>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 space-y-8">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Active Catalog SKUs</p>
              <p className="mt-1 font-display text-3xl font-bold text-foreground">
                {PRODUCTS.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">PostgreSQL Orders</p>
              <p className="mt-1 font-display text-3xl font-bold text-accent">
                {backendOrders.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Browser Session Orders</p>
              <p className="mt-1 font-display text-3xl font-bold text-foreground">
                {localOrders.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Franchise &amp; B2B Leads</p>
              <p className="mt-1 font-display text-3xl font-bold text-secondary">
                {inquiries.length}
              </p>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex flex-wrap gap-2 border-b border-border pb-4">
            {[
              { id: "orders", label: "Orders & Fulfillment", icon: Package },
              { id: "inquiries", label: "Franchise & B2B Leads", icon: Users },
              { id: "catalog", label: "Product Catalog", icon: Coffee },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as typeof tab)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                  tab === t.id
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon className="size-4" />
                {t.label}
              </button>
            ))}
          </div>

          {/* Orders Tab */}
          {tab === "orders" && (
            <div className="space-y-6">
              {backendOrders.length > 0 && (
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold">
                      Live Database Orders (PostgreSQL)
                    </h2>
                    <span className="text-xs text-emerald-500 font-semibold">
                      Connected to .NET API
                    </span>
                  </div>
                  <div className="divide-y divide-border">
                    {backendOrders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm"
                      >
                        <div>
                          <p className="font-mono font-bold text-foreground">
                            {ord.orderNumber}{" "}
                            <span className="ml-2 text-xs font-normal text-muted-foreground">
                              by {ord.customerName} ({ord.customerPhone})
                            </span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {ord.items.map((i) => `${i.name} (${i.weight}) ×${i.quantity}`).join(", ")}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono font-bold text-secondary">
                            ₹{ord.total}
                          </span>
                          <select
                            value={ord.orderStatus}
                            onChange={(e) =>
                              void handleBackendOrderStatus(ord.id, e.target.value)
                            }
                            className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold"
                          >
                            {ORDER_STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Local session orders */}
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <h2 className="font-display text-lg font-bold">
                    Current Storefront Session Orders
                  </h2>
                </div>
                {localOrders.length === 0 ? (
                  <p className="p-8 text-center text-sm text-muted-foreground">
                    No storefront orders placed in this browser yet. Place a test order from{" "}
                    <Link to="/shop" className="text-accent underline">
                      Shop
                    </Link>{" "}
                    to see it appear here instantly.
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {localOrders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm"
                      >
                        <div>
                          <p className="font-mono font-bold text-foreground">
                            {ord.orderNumber}{" "}
                            <span className="ml-2 text-xs font-normal text-muted-foreground">
                              {ord.shippingAddress.fullName} · {ord.shippingAddress.city}
                            </span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {ord.items.map((i) => `${i.name} (${i.weight}) ×${i.quantity}`).join(", ")}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-secondary">
                            ₹{ord.total}
                          </span>
                          <select
                            value={ord.status}
                            onChange={(e) => {
                              const next = e.target.value as Order["status"];
                              updateLocalOrderStatus(ord.id, next);
                              toast.success(`Updated ${ord.orderNumber} to "${next}"`);
                            }}
                            className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold"
                          >
                            {ORDER_STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Inquiries Tab */}
          {tab === "inquiries" && (
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="px-6 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold flex items-center gap-2">
                  <ClipboardList className="size-5 text-accent" /> Franchise, Wholesale &amp; Contact Leads
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(["all", "franchise", "wholesale", "contact", "newsletter"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setInquiryFilter(f)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        inquiryFilter === f
                          ? "bg-accent text-accent-foreground"
                          : "bg-background border border-border text-muted-foreground"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <p className="p-8 text-center text-sm text-muted-foreground">
                  No inquiries yet. Submit a form on{" "}
                  <Link to="/franchise" className="text-accent underline">
                    Franchise
                  </Link>{" "}
                  or{" "}
                  <Link to="/wholesale" className="text-accent underline">
                    Wholesale
                  </Link>{" "}
                  to test lead capture.
                </p>
              ) : (
                <div className="divide-y divide-border">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase text-accent">
                            {inq.type}
                          </span>
                          <span className="font-bold text-sm text-foreground">
                            {inq.fullName}
                          </span>
                          {inq.companyOrCity && (
                            <span className="text-xs text-muted-foreground">
                              · {inq.companyOrCity} {inq.state ? `(${inq.state})` : ""}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {inq.phone} · {inq.email}
                          {inq.planOrVolume ? ` · Interest: ${inq.planOrVolume}` : ""}
                        </p>
                        {inq.message && (
                          <p className="text-xs text-foreground/85 pt-1">{inq.message}</p>
                        )}
                      </div>

                      <select
                        value={inq.status}
                        onChange={(e) =>
                          void handleInquiryStatus(
                            inq.id,
                            e.target.value as InquiryItem["status"]
                          )
                        }
                        className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold shrink-0"
                      >
                        {INQUIRY_STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Catalog Tab */}
          {tab === "catalog" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="size-16 rounded-xl object-cover border border-border shrink-0"
                    />
                    <div>
                      <span className="text-[0.65rem] font-bold uppercase text-accent">
                        {p.category} · {p.blendRatio}
                      </span>
                      <h3 className="font-display font-bold text-sm text-foreground line-clamp-2">
                        {p.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {p.variants.map((v) => (
                      <span
                        key={v.weight}
                        className="rounded-lg bg-background border border-border px-2.5 py-1 font-mono"
                      >
                        {v.weight}: ₹{v.price}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                  >
                    Open Product Page <ExternalLink className="size-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
