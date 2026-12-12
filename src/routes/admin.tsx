import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import {
  createProductOnApi,
  deleteProductOnApi,
  dispatchOrderOnApi,
  fetchAllOrdersFromApi,
  fetchInquiriesFromApi,
  fetchProductsFromApi,
  toggleProductActiveOnApi,
  updateInquiryStatusOnApi,
  updateOrderStatusOnApi,
  updateProductOnApi,
  verifyAdminCredentialsOnApi,
  type BackendOrderSummary,
} from "@/lib/api";
import {
  buildCustomerDispatchWhatsAppUrl,
  COURIER_PARTNERS,
  getCourierTrackingUrl,
} from "@/lib/tracking";
import type { GrindType, InquiryItem, Order, Product } from "@/types/ecommerce";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Coffee,
  CreditCard,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  IndianRupee,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  PlusCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Truck,
  Users,
  X,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Operations & KPI Portal | Bymoor Coffee Admin" }],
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

const ALL_GRINDS: GrindType[] = [
  "South Indian Filter (Medium-Fine)",
  "Whole Beans",
  "French Press / Cold Brew (Coarse)",
  "Espresso / Moka Pot (Fine)",
];

const CATEGORY_OPTIONS: Array<{ value: Product["category"]; label: string }> = [
  { value: "signature", label: "Signature Filter Blends" },
  { value: "pure-arabica", label: "100% Pure Arabica" },
  { value: "specialty", label: "Specialty Single-Estate" },
  { value: "instant", label: "Rich Instant Coffee" },
  { value: "cold-brew", label: "Cold Brew Packs" },
  { value: "combos", label: "Gift & Tasting Combos" },
];

const ROAST_OPTIONS: Product["roastLevel"][] = [
  "Light-Medium Roast",
  "Medium Roast",
  "Medium-Dark Roast",
  "Dark Roast",
];

const ADMIN_SESSION_KEY = "bymoor_admin_session_v2";
const CHART_COLORS = [
  "var(--gold)",
  "var(--primary)",
  "var(--coffee)",
  "var(--sand)",
  "var(--espresso)",
  "var(--accent)",
];

interface AdminSession {
  email: string;
  adminName: string;
  token?: string;
}

function readStoredAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    return raw ? (JSON.parse(raw) as AdminSession) : null;
  } catch {
    return null;
  }
}

function slugifyName(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AdminDashboardPage() {
  const { orders: localOrders, updateLocalOrderStatus } = useShop();
  const [adminSession, setAdminSession] = useState<AdminSession | null>(() =>
    readStoredAdminSession()
  );

  // Admin credential sign-in state
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [verifying, setVerifying] = useState(false);

  // Dashboard tabs & data
  const [tab, setTab] = useState<"overview" | "orders" | "inquiries" | "catalog">("overview");
  const [backendOrders, setBackendOrders] = useState<BackendOrderSummary[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(PRODUCTS);
  const [loading, setLoading] = useState(false);

  // Order & Inquiry filters + dispatch inputs
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>("all");
  const [dispatchCourierMap, setDispatchCourierMap] = useState<Record<string, string>>({});
  const [dispatchAwbMap, setDispatchAwbMap] = useState<Record<string, string>>({});
  const [dispatchingId, setDispatchingId] = useState<string | null>(null);
  const [inquiryFilter, setInquiryFilter] = useState<
    "all" | "franchise" | "wholesale" | "contact" | "newsletter"
  >("all");

  // Add / Edit Product modal / panel state
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [prodName, setProdName] = useState("");
  const [prodSlug, setProdSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [prodSubtitle, setProdSubtitle] = useState("");
  const [prodDescription, setProdDescription] = useState("");
  const [prodCategory, setProdCategory] = useState<Product["category"]>("signature");
  const [prodRoast, setProdRoast] = useState<Product["roastLevel"]>("Medium-Dark Roast");
  const [prodOrigin, setProdOrigin] = useState("Chikmagalur, Karnataka");
  const [prodElevation, setProdElevation] = useState("4,200 ft");
  const [prodBlendRatio, setProdBlendRatio] = useState("80:20 Arabica-Chicory");
  const [prodBadge, setProdBadge] = useState("Fresh Estate Launch");
  const [prodNotesText, setProdNotesText] = useState("Dark Cocoa, Roasted Almond, Caramel");
  const [prodImageUrl, setProdImageUrl] = useState<string>(PRODUCTS[0]?.image ?? "");
  const [prodGrinds, setProdGrinds] = useState<GrindType[]>([
    "South Indian Filter (Medium-Fine)",
    "Whole Beans",
  ]);
  const [prodVariants, setProdVariants] = useState<
    Array<{ weight: string; price: string; mrp: string }>
  >([
    { weight: "250 g", price: "249", mrp: "299" },
    { weight: "500 g", price: "469", mrp: "560" },
  ]);

  const loadData = async () => {
    setLoading(true);
    const [ords, inqs, prods] = await Promise.all([
      fetchAllOrdersFromApi(),
      fetchInquiriesFromApi(),
      fetchProductsFromApi(true),
    ]);
    setBackendOrders(ords);
    setInquiries(inqs);
    setCatalogProducts(prods);
    setLoading(false);
  };

  useEffect(() => {
    if (adminSession) {
      void loadData();
    }
  }, [adminSession]);

  // Unified orders view (deduplicated across PostgreSQL + local session by orderNumber)
  const unifiedOrders = useMemo(() => {
    const seen = new Set(backendOrders.map((o) => o.orderNumber));
    const localOnly = localOrders
      .filter((o) => !seen.has(o.orderNumber))
      .map((o) => ({
        orderNumber: o.orderNumber,
        total: o.total,
        orderStatus: o.status,
        paymentMethod: o.paymentMethod,
        paymentStatus: o.paymentStatus,
        createdAt: o.createdAt,
      }));
    return [
      ...backendOrders.map((o) => ({
        orderNumber: o.orderNumber,
        total: Number(o.total),
        orderStatus: o.orderStatus,
        paymentMethod: o.paymentMethod,
        paymentStatus: o.paymentStatus,
        createdAt: o.createdAt,
      })),
      ...localOnly,
    ];
  }, [backendOrders, localOrders]);

  // KPI metrics + chart datasets
  const kpis = useMemo(() => {
    const totalRevenue = unifiedOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const totalOrders = unifiedOrders.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    const paidOrders = unifiedOrders.filter(
      (o) => o.paymentStatus.toLowerCase() === "paid"
    ).length;
    const codOrders = unifiedOrders.filter(
      (o) => o.paymentMethod.toLowerCase() === "cod"
    ).length;
    const onlineOrders = totalOrders - codOrders;
    const deliveredOrders = unifiedOrders.filter(
      (o) => o.orderStatus === "Delivered"
    ).length;
    const activeSkus = catalogProducts.filter((p) => p.inStock).length;
    const newLeads = inquiries.filter((i) => i.status === "New").length;

    // Status distribution for BarChart
    const statusData = ORDER_STATUS_OPTIONS.map((status) => {
      const count = unifiedOrders.filter((o) => o.orderStatus === status).length;
      const shortLabel =
        status === "Order Confirmed"
          ? "Confirmed"
          : status === "Roasting & Packing"
            ? "Roasting"
            : status === "Dispatched from Chikmagalur"
              ? "Dispatched"
              : status === "Out for Delivery"
                ? "Out/Transit"
                : "Delivered";
      return { name: shortLabel, orders: count };
    });

    // Payment method split for PieChart
    const paymentSplit = [
      { name: "Online / UPI", value: onlineOrders },
      { name: "Cash on Delivery", value: codOrders },
    ].filter((d) => d.value > 0);

    // Revenue trend grouped by date (last 7 active days, fallback cleanly if empty)
    const dayMap = new Map<string, { date: string; revenue: number; orders: number }>();
    [...unifiedOrders]
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .forEach((ord) => {
        const dt = new Date(ord.createdAt);
        const label = Number.isNaN(dt.getTime())
          ? "Today"
          : dt.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
        const existing = dayMap.get(label) ?? { date: label, revenue: 0, orders: 0 };
        existing.revenue += Number(ord.total || 0);
        existing.orders += 1;
        dayMap.set(label, existing);
      });
    const revenueTrend = Array.from(dayMap.values()).slice(-7);

    // Catalog mix by category for PieChart
    const categoryMix = CATEGORY_OPTIONS.map((cat) => ({
      name: cat.label.split(" ")[0] ?? cat.label,
      value: catalogProducts.filter((p) => p.category === cat.value).length,
    })).filter((c) => c.value > 0);

    return {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      paidOrders,
      codOrders,
      onlineOrders,
      deliveredOrders,
      activeSkus,
      newLeads,
      statusData,
      paymentSplit,
      revenueTrend,
      categoryMix,
    };
  }, [unifiedOrders, catalogProducts, inquiries]);

  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    const res = await verifyAdminCredentialsOnApi(adminEmail, adminPassword);
    setVerifying(false);
    if (res.authorized) {
      const session: AdminSession = {
        email: res.email ?? adminEmail.trim().toLowerCase(),
        adminName: res.adminName ?? "Bymoor Store Admin",
        ...(res.token ? { token: res.token } : {}),
      };
      sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
      setAdminSession(session);
      setAdminPassword("");
      toast.success(`Welcome back, ${session.adminName}`);
    } else {
      toast.error(res.message ?? "Invalid admin credentials");
    }
  };

  const handleAdminSignOut = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAdminSession(null);
    toast.success("Signed out of Admin Portal");
  };

  const handleBackendOrderStatus = async (id: string, status: string) => {
    if (status === "Dispatched from Chikmagalur") {
      await handleDispatchAndNotify(id, status);
      return;
    }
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

  const handleDispatchAndNotify = async (id: string, targetStatus = "Dispatched from Chikmagalur") => {
    const existing = backendOrders.find((o) => o.id === id);
    const courierPartner = dispatchCourierMap[id] ?? existing?.courierPartner ?? "auto";
    const trackingNumber = (dispatchAwbMap[id] ?? existing?.trackingNumber ?? "").trim();

    setDispatchingId(id);
    const res = await dispatchOrderOnApi(id, {
      courierPartner,
      trackingNumber,
      targetStatus,
    });
    setDispatchingId(null);

    if (!res.ok || !res.order) {
      toast.error(res.error ?? "Could not dispatch order.");
      return;
    }

    setBackendOrders((prev) => prev.map((o) => (o.id === id ? res.order! : o)));

    if (res.whatsAppAutoSent) {
      toast.success(
        res.courierAutoBooked
          ? `Booked ${res.order.courierPartner} (${res.order.trackingNumber}) & auto-sent WhatsApp tracking link!`
          : `Dispatched #${res.order.orderNumber} & auto-sent WhatsApp tracking link to customer!`
      );
    } else if (res.whatsAppRedirectUrl) {
      const opened = window.open(res.whatsAppRedirectUrl, "_blank", "noopener,noreferrer");
      if (opened) {
        toast.success(
          res.courierAutoBooked
            ? `Booked ${res.order.courierPartner} AWB ${res.order.trackingNumber}! WhatsApp opened with tracking link.`
            : `Order marked Dispatched! WhatsApp opened with tracking message.`
        );
      } else {
        toast.success(`Order #${res.order.orderNumber} dispatched! Click to send WhatsApp tracking link:`, {
          duration: 10000,
          action: {
            label: "Send WhatsApp",
            onClick: () => window.open(res.whatsAppRedirectUrl, "_blank", "noopener,noreferrer"),
          },
        });
      }
    }
  };

  const handleInquiryStatus = async (id: string, status: InquiryItem["status"]) => {
    await updateInquiryStatusOnApi(id, status);
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    toast.success(`Lead marked as "${status}"`);
  };

  const handleToggleProductActive = async (product: Product) => {
    const ok = await toggleProductActiveOnApi(product.id);
    if (ok) {
      setCatalogProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, inStock: !p.inStock } : p))
      );
      toast.success(
        `${product.name} marked as ${product.inStock ? "Paused / Hidden" : "Active on Storefront"}`
      );
    } else {
      toast.error("Failed to update product availability");
    }
  };

  const toggleGrindSelection = (grind: GrindType) => {
    setProdGrinds((prev) =>
      prev.includes(grind) ? prev.filter((g) => g !== grind) : [...prev, grind]
    );
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = prodName.trim();
    const cleanSlug = slugifyName(prodSlug || prodName);
    if (!cleanName || !cleanSlug) {
      toast.error("Please enter a valid coffee product name.");
      return;
    }
    if (prodGrinds.length === 0) {
      toast.error("Select at least one grind option.");
      return;
    }
    const parsedVariants = prodVariants
      .map((v) => ({
        weight: v.weight.trim(),
        price: Number(v.price),
        mrp: Number(v.mrp),
        sku: `${cleanSlug.toUpperCase()}-${v.weight.trim().replace(/\s+/g, "").toUpperCase()}`,
      }))
      .filter((v) => v.weight && v.price > 0 && v.mrp >= v.price);

    if (parsedVariants.length === 0) {
      toast.error("Add at least one valid pack size where MRP >= Selling Price.");
      return;
    }

    const notesList = prodNotesText
      .split(",")
      .map((n) => n.trim())
      .filter(Boolean);

    setSavingProduct(true);
    const payload = {
      name: cleanName,
      slug: cleanSlug,
      subtitle: prodSubtitle.trim() || `${prodOrigin} • Freshly Roasted`,
      description:
        prodDescription.trim() ||
        `Small-batch ${cleanName} sourced from high-altitude Chikmagalur estates and roasted fresh to order.`,
      category: prodCategory,
      roastLevel: prodRoast,
      elevation: prodElevation.trim() || "4,200 ft",
      origin: prodOrigin.trim() || "Chikmagalur, Karnataka",
      blendRatio: prodBlendRatio.trim() || "100% Arabica",
      notes: notesList.length > 0 ? notesList : ["Rich Cocoa", "Roasted Nut"],
      availableGrinds: prodGrinds,
      imageUrl: prodImageUrl.trim() || PRODUCTS[0]?.image || "",
      badge: prodBadge.trim() || "New Estate Batch",
      variants: parsedVariants,
    };

    const result = editingProductId
      ? await updateProductOnApi(editingProductId, payload)
      : await createProductOnApi(payload);
    setSavingProduct(false);

    if (!result.ok || !result.product) {
      toast.error(result.error ?? "Failed to save coffee product.");
      return;
    }

    if (editingProductId) {
      setCatalogProducts((prev) =>
        prev.map((p) => (p.id === editingProductId ? result.product! : p))
      );
      toast.success(`${result.product.name} updated successfully!`);
    } else {
      setCatalogProducts((prev) => [result.product!, ...prev]);
      toast.success(
        result.offline
          ? `${result.product.name} saved locally and added to Storefront!`
          : `${result.product.name} published live to Storefront & PostgreSQL!`
      );
    }

    setShowAddForm(false);
    setEditingProductId(null);
    setProdName("");
    setProdSlug("");
    setSlugTouched(false);
    setProdSubtitle("");
    setProdDescription("");
  };

  const startEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setProdName(p.name);
    setProdSlug(p.slug);
    setSlugTouched(true);
    setProdSubtitle(p.subtitle);
    setProdDescription(p.description);
    setProdCategory(p.category);
    setProdRoast(p.roastLevel);
    setProdOrigin(p.origin);
    setProdElevation(p.elevation);
    setProdBlendRatio(p.blendRatio);
    setProdBadge(p.badge);
    setProdNotesText(p.notes.join(", "));
    setProdImageUrl(p.image);
    setProdGrinds(p.availableGrinds);
    setProdVariants(
      p.variants.map((v) => ({
        weight: v.weight,
        price: String(v.price),
        mrp: String(v.mrp),
      }))
    );
    setShowAddForm(true);
  };

  const handleDeleteProduct = async (p: Product) => {
    if (!window.confirm(`Delete "${p.name}" from the store catalog? This cannot be undone.`)) {
      return;
    }
    const ok = await deleteProductOnApi(p.id);
    if (ok) {
      setCatalogProducts((prev) => prev.filter((item) => item.id !== p.id));
      toast.success(`Deleted ${p.name}`);
    } else {
      toast.error("Could not delete seeded product (or admin session expired). Try pausing stock instead.");
    }
  };

  const handleExportOrdersCsv = () => {
    const rows = [
      ["Order Number", "Date", "Customer Name", "Phone", "Email", "Items", "Payment Method", "Payment Status", "Order Status", "Total INR"],
      ...backendOrders.map((o) => [
        o.orderNumber,
        new Date(o.createdAt).toLocaleString("en-IN"),
        o.customerName,
        o.customerPhone,
        o.customerEmail,
        o.items.map((i) => `${i.name} (${i.weight}) x${i.quantity}`).join(" | "),
        o.paymentMethod,
        o.paymentStatus,
        o.orderStatus,
        String(o.total),
      ]),
    ];
    if (rows.length <= 1 && localOrders.length > 0) {
      localOrders.forEach((o) =>
        rows.push([
          o.orderNumber,
          new Date(o.createdAt).toLocaleString("en-IN"),
          o.shippingAddress.fullName,
          o.shippingAddress.phone,
          o.shippingAddress.email,
          o.items.map((i) => `${i.name} (${i.weight}) x${i.quantity}`).join(" | "),
          o.paymentMethod,
          o.paymentStatus,
          o.status,
          String(o.total),
        ])
      );
    }
    if (rows.length <= 1) {
      toast.info("No orders available to export yet.");
      return;
    }
    const csvContent = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bymoor-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Orders exported to CSV!");
  };

  if (!adminSession) {
    return (
      <PageShell topPadding>
        <div className="mx-auto max-w-md px-5 py-20">
          <form
            onSubmit={handleAdminSignIn}
            className="rounded-3xl border border-border bg-card p-8 shadow-2xl space-y-5"
          >
            <div className="text-center space-y-2">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-espresso text-accent shadow-md">
                <ShieldCheck className="size-7" />
              </div>
              <span className="inline-block rounded-full bg-accent/15 px-3 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-accent">
                Authorized Personnel Only
              </span>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Bymoor Admin Portal
              </h1>
              <p className="text-xs text-muted-foreground">
                Sign in with your dedicated Bymoor administrator credentials to track revenue KPIs,
                fulfill orders, and publish new coffee SKUs.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@bymoorcoffee.com"
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Admin Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter administrator password"
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-11 text-sm focus:border-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={verifying}
              className="w-full rounded-full bg-espresso py-3.5 px-6 text-sm font-bold text-cream hover:bg-primary transition-colors disabled:opacity-60 shadow-lg"
            >
              {verifying ? "Verifying Credentials..." : "Sign In to Operations Console"}
            </button>
          </form>
        </div>
      </PageShell>
    );
  }

  const filteredBackendOrders = backendOrders.filter((ord) => {
    const q = orderSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ord.orderNumber.toLowerCase().includes(q) ||
      ord.customerName.toLowerCase().includes(q) ||
      ord.customerPhone.includes(q);
    const matchesStatus = orderStatusFilter === "all" || ord.orderStatus === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredLocalOrders = localOrders.filter((ord) => {
    const q = orderSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ord.orderNumber.toLowerCase().includes(q) ||
      ord.shippingAddress.fullName.toLowerCase().includes(q) ||
      ord.shippingAddress.phone.includes(q);
    const matchesStatus = orderStatusFilter === "all" || ord.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredInquiries = inquiries.filter(
    (i) => inquiryFilter === "all" || i.type === inquiryFilter
  );

  return (
    <PageShell topPadding>
      {/* Top Executive Header */}
      <section className="bg-espresso py-10 text-cream border-b border-accent/25">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
                <ShieldCheck className="size-3.5" /> Bymoor Operations Console
              </span>
              <span className="rounded-full bg-cream/10 px-2.5 py-0.5 text-[0.65rem] font-medium text-cream/85">
                Signed in as {adminSession.email}
              </span>
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Executive KPI &amp; Store Management
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-cream/75">
              Track live revenue performance, dispatch customer orders, follow up leads, and publish new Chikmagalur blends.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setTab("catalog");
                setShowAddForm(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground hover:opacity-95 shadow-md transition-opacity"
            >
              <PlusCircle className="size-4" />
              Add New Product
            </button>
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-4 py-2.5 text-xs font-bold text-cream hover:bg-cream/20 transition-colors"
            >
              <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleAdminSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/40 bg-red-500/15 px-4 py-2.5 text-xs font-bold text-red-200 hover:bg-red-500/25 transition-colors"
            >
              <LogOut className="size-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 space-y-8">
          {/* Primary Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-border pb-4">
            {[
              { id: "overview", label: "KPI Dashboard", icon: BarChart3 },
              { id: "orders", label: `Orders (${kpis.totalOrders})`, icon: Package },
              { id: "catalog", label: `Catalog & Add Item (${catalogProducts.length})`, icon: Coffee },
              { id: "inquiries", label: `Leads (${inquiries.length})`, icon: Users },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as typeof tab)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                  tab === t.id
                    ? "bg-espresso text-cream shadow-sm"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon className="size-4" />
                {t.label}
              </button>
            ))}
          </div>

          {/* ======================== KPI DASHBOARD TAB ======================== */}
          {tab === "overview" && (
            <div className="space-y-8">
              {/* Top 6 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Gross Revenue</p>
                    <p className="mt-1 font-display text-3xl font-bold text-foreground">
                      ₹{kpis.totalRevenue.toLocaleString("en-IN")}
                    </p>
                    <p className="mt-1.5 text-[0.72rem] text-emerald-600 font-medium">
                      {kpis.paidOrders} prepaid · {kpis.codOrders} COD orders
                    </p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <IndianRupee className="size-5" />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Avg. Order Value (AOV)</p>
                    <p className="mt-1 font-display text-3xl font-bold text-foreground">
                      ₹{kpis.avgOrderValue.toLocaleString("en-IN")}
                    </p>
                    <p className="mt-1.5 text-[0.72rem] text-muted-foreground">
                      Across {kpis.totalOrders} total orders
                    </p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                    <TrendingUp className="size-5" />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Fulfillment Health</p>
                    <p className="mt-1 font-display text-3xl font-bold text-foreground">
                      {kpis.deliveredOrders}/{kpis.totalOrders}
                    </p>
                    <p className="mt-1.5 text-[0.72rem] text-muted-foreground">
                      Delivered vs active pipeline
                    </p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700">
                    <Truck className="size-5" />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Live Storefront SKUs</p>
                    <p className="mt-1 font-display text-3xl font-bold text-foreground">
                      {kpis.activeSkus}{" "}
                      <span className="text-sm font-normal text-muted-foreground">
                        / {catalogProducts.length}
                      </span>
                    </p>
                    <p className="mt-1.5 text-[0.72rem] text-accent font-semibold">
                      Add new roast anytime from Catalog
                    </p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Coffee className="size-5" />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Payment Preference</p>
                    <p className="mt-1 font-display text-3xl font-bold text-foreground">
                      {kpis.totalOrders > 0
                        ? `${Math.round((kpis.onlineOrders / kpis.totalOrders) * 100)}% Online`
                        : "—"}
                    </p>
                    <p className="mt-1.5 text-[0.72rem] text-muted-foreground">
                      Razorpay / Direct UPI vs COD
                    </p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600">
                    <CreditCard className="size-5" />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Franchise &amp; B2B Leads</p>
                    <p className="mt-1 font-display text-3xl font-bold text-secondary dark:text-gold">
                      {inquiries.length}
                    </p>
                    <p className="mt-1.5 text-[0.72rem] text-amber-700 dark:text-amber-400 font-semibold">
                      {kpis.newLeads} awaiting first callback
                    </p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-secondary/15 dark:bg-gold/15 text-secondary dark:text-gold">
                    <Users className="size-5" />
                  </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Trend Chart */}
                <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-display text-lg font-bold text-foreground">
                        Revenue Performance
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Daily gross order value (INR) across live orders
                      </p>
                    </div>
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-[0.65rem] font-bold uppercase text-accent">
                      Live Telemetry
                    </span>
                  </div>

                  {kpis.revenueTrend.length === 0 ? (
                    <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-dashed border-border text-center px-4">
                      <BarChart3 className="size-8 text-muted-foreground/50 mb-2" />
                      <p className="text-sm font-medium text-muted-foreground">
                        Revenue trend chart populates automatically as customer orders arrive.
                      </p>
                    </div>
                  ) : (
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={kpis.revenueTrend}>
                          <defs>
                            <linearGradient id="bymoorGoldFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--gold)" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="var(--gold)" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip
                            formatter={(val) => [`₹${Number(val ?? 0).toLocaleString("en-IN")}`, "Revenue"]}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="var(--gold)"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#bymoorGoldFill)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>

                {/* Payment & Category Split */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Catalog Category Mix
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Distribution of SKUs by coffee range
                    </p>
                  </div>
                  <div className="h-52 w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={kpis.categoryMix}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={78}
                          paddingAngle={3}
                        >
                          {kpis.categoryMix.map((_, idx) => (
                            <Cell
                              key={idx}
                              fill={CHART_COLORS[idx % CHART_COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip formatter={(val) => [`${val ?? 0} SKUs`, "Products"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {kpis.categoryMix.map((item, idx) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted-foreground"
                      >
                        <span
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                        />
                        {item.name} ({item.value})
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Orders Funnel Bar Chart + Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-foreground">
                    Orders Pipeline by Stage
                  </h2>
                  <p className="text-xs text-muted-foreground mb-4">
                    Monitor Confirmed → Roasting → Dispatched → Delivered backlog
                  </p>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={kpis.statusData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="orders" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between space-y-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Quick Owner Actions
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      Jump directly to day-to-day store workflows.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setTab("catalog");
                        setShowAddForm(true);
                      }}
                      className="w-full flex items-center justify-between rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-left text-xs font-bold text-foreground hover:bg-accent/20 transition-colors"
                    >
                      <span>+ Add New Coffee Product</span>
                      <PlusCircle className="size-4 text-accent" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab("orders")}
                      className="w-full flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left text-xs font-bold text-foreground hover:border-accent transition-colors"
                    >
                      <span>Dispatch &amp; Update Order Status</span>
                      <Package className="size-4 text-muted-foreground" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab("inquiries")}
                      className="w-full flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left text-xs font-bold text-foreground hover:border-accent transition-colors"
                    >
                      <span>Review Franchise &amp; Wholesale Leads</span>
                      <Users className="size-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================== ORDERS TAB ======================== */}
          {tab === "orders" && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
                <div className="relative flex-1 w-full sm:w-auto sm:min-w-[220px]">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search by Order # (e.g. BYM-), customer name, or phone..."
                    className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-xs focus:border-accent focus:outline-none"
                  />
                </div>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-semibold"
                >
                  <option value="all">All Statuses</option>
                  {ORDER_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleExportOrdersCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-xs font-bold text-foreground hover:bg-accent/20 transition-colors"
                >
                  <Download className="size-3.5 text-accent" /> Export CSV
                </button>
              </div>

              {filteredBackendOrders.length > 0 && (
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold">
                      Live Database Orders (PostgreSQL)
                    </h2>
                    <span className="text-xs text-emerald-600 font-semibold">
                      Connected to .NET API
                    </span>
                  </div>
                  <div className="divide-y divide-border">
                    {filteredBackendOrders.map((ord) => {
                      const trackUrl = getCourierTrackingUrl(ord.courierPartner, ord.trackingNumber);
                      const waDispatchUrl = buildCustomerDispatchWhatsAppUrl({
                        customerPhone: ord.customerPhone,
                        customerName: ord.customerName,
                        orderNumber: ord.orderNumber,
                        total: ord.total,
                        orderStatus: ord.orderStatus,
                        estimatedDeliveryDate: ord.estimatedDeliveryDate,
                        courierPartner: dispatchCourierMap[ord.id] && dispatchCourierMap[ord.id] !== "auto"
                          ? dispatchCourierMap[ord.id]
                          : ord.courierPartner,
                        trackingNumber: dispatchAwbMap[ord.id] || ord.trackingNumber,
                      });
                      const currentCourier = dispatchCourierMap[ord.id] ?? ord.courierPartner ?? "auto";
                      const currentAwb = dispatchAwbMap[ord.id] ?? ord.trackingNumber ?? "";

                      return (
                        <div key={ord.id} className="p-5 space-y-3 text-sm">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                              <p className="font-mono font-bold text-foreground">
                                {ord.orderNumber}{" "}
                                <span className="ml-2 text-xs font-normal text-muted-foreground">
                                  by {ord.customerName} ({ord.customerPhone}) · {ord.paymentMethod.toUpperCase()}
                                </span>
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {ord.items.map((i) => `${i.name} (${i.weight}) ×${i.quantity}`).join(", ")}
                              </p>
                              {ord.trackingNumber && (
                                <p className="mt-1 inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                  <Truck className="size-3.5" />
                                  {ord.courierPartner || "Courier"} · AWB: <span className="font-mono">{ord.trackingNumber}</span>
                                  {trackUrl && (
                                    <a
                                      href={trackUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="underline text-accent hover:text-foreground"
                                    >
                                      Open Tracker ↗
                                    </a>
                                  )}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-mono font-bold text-secondary dark:text-gold">
                                ₹{ord.total}
                              </span>
                              <a
                                href={waDispatchUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                              >
                                <MessageCircle className="size-3.5" /> WhatsApp Customer
                              </a>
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

                          {/* Delhivery / Shiprocket Dispatch & Auto-Notify Bar */}
                          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-background/70 p-3">
                            <span className="text-[0.68rem] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                              Dispatch Courier:
                            </span>
                            <select
                              value={currentCourier}
                              onChange={(e) =>
                                setDispatchCourierMap((prev) => ({
                                  ...prev,
                                  [ord.id]: e.target.value,
                                }))
                              }
                              className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-semibold"
                            >
                              {COURIER_PARTNERS.map((c) => (
                                <option key={c.value} value={c.value}>
                                  {c.label}
                                </option>
                              ))}
                            </select>
                            <input
                              type="text"
                              value={currentAwb}
                              onChange={(e) =>
                                setDispatchAwbMap((prev) => ({
                                  ...prev,
                                  [ord.id]: e.target.value,
                                }))
                              }
                              placeholder="Enter AWB / Waybill (or auto via Shiprocket/Delhivery)"
                              className="flex-1 w-full sm:w-auto sm:min-w-[200px] rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-mono focus:border-accent focus:outline-none"
                            />
                            <button
                              type="button"
                              disabled={dispatchingId === ord.id}
                              onClick={() => void handleDispatchAndNotify(ord.id)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-1.5 text-xs font-bold text-cream hover:bg-primary disabled:opacity-60 transition-colors"
                            >
                              <Truck className="size-3.5 text-accent" />
                              {dispatchingId === ord.id
                                ? "Dispatching..."
                                : "Confirm & Dispatch + Notify"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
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
                {filteredLocalOrders.length === 0 ? (
                  <p className="p-8 text-center text-sm text-muted-foreground">
                    No matching storefront orders in this browser session. Place a test order from{" "}
                    <Link to="/shop" search={{}} className="text-accent underline">
                      Shop
                    </Link>{" "}
                    to see it appear here.
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {filteredLocalOrders.map((ord) => (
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
                          <span className="font-mono font-bold text-secondary dark:text-gold">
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

          {/* ======================== INQUIRIES TAB ======================== */}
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

          {/* ======================== CATALOG & ADD ITEM TAB ======================== */}
          {tab === "catalog" && (
            <div className="space-y-6">
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    Coffee Product Catalog ({catalogProducts.length} SKUs)
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    New blends added here sync directly to PostgreSQL and appear live in the storefront Shop.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (showAddForm) {
                      setShowAddForm(false);
                      setEditingProductId(null);
                    } else {
                      setEditingProductId(null);
                      setProdName("");
                      setProdSlug("");
                      setSlugTouched(false);
                      setShowAddForm(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-bold text-cream hover:bg-primary transition-colors"
                >
                  {showAddForm ? <X className="size-4" /> : <Plus className="size-4" />}
                  {showAddForm ? "Close Form" : "Add New Coffee Item"}
                </button>
              </div>

              {/* Add / Edit Product Form */}
              {showAddForm && (
                <form
                  onSubmit={handleCreateProduct}
                  className="rounded-3xl border-2 border-accent/35 bg-card p-6 lg:p-8 shadow-xl space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <div>
                      <span className="eyebrow text-accent">
                        {editingProductId ? "Edit Catalog SKU" : "Catalog Publisher"}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {editingProductId ? `Update "${prodName}"` : "Publish New Coffee Blend"}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={prodName}
                        onChange={(e) => {
                          const v = e.target.value;
                          setProdName(v);
                          if (!slugTouched) setProdSlug(slugifyName(v));
                        }}
                        placeholder="e.g. Baba Budan Reserve Peaberry"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        URL Slug *
                      </label>
                      <input
                        type="text"
                        required
                        value={prodSlug}
                        onChange={(e) => {
                          setSlugTouched(true);
                          setProdSlug(slugifyName(e.target.value));
                        }}
                        placeholder="baba-budan-reserve-peaberry"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-mono focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Short Subtitle
                      </label>
                      <input
                        type="text"
                        value={prodSubtitle}
                        onChange={(e) => setProdSubtitle(e.target.value)}
                        placeholder="e.g. Single-Estate AA Peaberry"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Category *
                      </label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value as Product["category"])}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Roast Level
                      </label>
                      <select
                        value={prodRoast}
                        onChange={(e) => setProdRoast(e.target.value as Product["roastLevel"])}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                      >
                        {ROAST_OPTIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Blend Ratio
                      </label>
                      <input
                        type="text"
                        value={prodBlendRatio}
                        onChange={(e) => setProdBlendRatio(e.target.value)}
                        placeholder="100% Arabica / 80:20"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Estate Origin
                      </label>
                      <input
                        type="text"
                        value={prodOrigin}
                        onChange={(e) => setProdOrigin(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Elevation
                      </label>
                      <input
                        type="text"
                        value={prodElevation}
                        onChange={(e) => setProdElevation(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Highlight Badge
                      </label>
                      <input
                        type="text"
                        value={prodBadge}
                        onChange={(e) => setProdBadge(e.target.value)}
                        placeholder="Bestseller / New Harvest"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Description & Tasting Notes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Tasting Notes (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={prodNotesText}
                        onChange={(e) => setProdNotesText(e.target.value)}
                        placeholder="Dark Cocoa, Roasted Hazelnut, Jaggery"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Product Image URL (or pick preset below)
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          value={prodImageUrl}
                          onChange={(e) => setProdImageUrl(e.target.value)}
                          placeholder="https://... or /assets/..."
                          className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                        />
                        {prodImageUrl && (
                          <img
                            src={prodImageUrl}
                            alt="Preview"
                            className="size-11 rounded-xl object-cover border border-border shrink-0"
                          />
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {PRODUCTS.slice(0, 4).map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => setProdImageUrl(preset.image)}
                            className="rounded-lg border border-border bg-background px-2.5 py-1 text-[0.65rem] font-medium hover:border-accent"
                          >
                            Use {preset.name.split(" ").slice(0, 2).join(" ")} Photo
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Product Story / Description
                    </label>
                    <textarea
                      rows={2}
                      value={prodDescription}
                      onChange={(e) => setProdDescription(e.target.value)}
                      placeholder="Describe the roast profile, Estate heritage, and ideal brewing method..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                    />
                  </div>

                  {/* Pack Sizes & Pricing */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Pack Variants &amp; Pricing (₹)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setProdVariants((prev) => [
                            ...prev,
                            { weight: "1 kg", price: "899", mrp: "1050" },
                          ])
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-accent/40 px-3 py-1 text-xs font-bold text-accent hover:bg-accent/10"
                      >
                        <Plus className="size-3" /> Add Pack Size
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {prodVariants.map((variant, idx) => (
                        <div
                          key={idx}
                          className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-background p-3"
                        >
                          <input
                            type="text"
                            required
                            value={variant.weight}
                            onChange={(e) =>
                              setProdVariants((prev) =>
                                prev.map((v, i) =>
                                  i === idx ? { ...v, weight: e.target.value } : v
                                )
                              )
                            }
                            placeholder="Weight (250 g)"
                            className="w-24 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold"
                          />
                          <input
                            type="number"
                            required
                            min={1}
                            value={variant.price}
                            onChange={(e) =>
                              setProdVariants((prev) =>
                                prev.map((v, i) =>
                                  i === idx ? { ...v, price: e.target.value } : v
                                )
                              )
                            }
                            placeholder="Price ₹"
                            className="w-24 rounded-lg border border-border px-2.5 py-1.5 text-xs font-mono"
                          />
                          <input
                            type="number"
                            required
                            min={1}
                            value={variant.mrp}
                            onChange={(e) =>
                              setProdVariants((prev) =>
                                prev.map((v, i) =>
                                  i === idx ? { ...v, mrp: e.target.value } : v
                                )
                              )
                            }
                            placeholder="MRP ₹"
                            className="w-24 rounded-lg border border-border px-2.5 py-1.5 text-xs font-mono"
                          />
                          {prodVariants.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setProdVariants((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="ml-auto text-xs text-red-500 hover:underline"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Available Grinds */}
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Available Grind Options
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ALL_GRINDS.map((grind) => {
                        const active = prodGrinds.includes(grind);
                        return (
                          <button
                            key={grind}
                            type="button"
                            onClick={() => toggleGrindSelection(grind)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "bg-primary text-primary-foreground"
                                : "border border-border bg-background text-muted-foreground"
                            }`}
                          >
                            <CheckCircle2 className="size-3.5" />
                            {grind}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 border-t border-border pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false);
                        setEditingProductId(null);
                      }}
                      className="rounded-full border border-border px-5 py-2.5 text-xs font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingProduct}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-xs font-bold text-accent-foreground hover:opacity-95 disabled:opacity-60"
                    >
                      <PlusCircle className="size-4" />
                      {savingProduct
                        ? "Saving..."
                        : editingProductId
                          ? "Save Product Changes"
                          : "Publish Product to Store"}
                    </button>
                  </div>
                </form>
              )}

              {/* Catalog Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {catalogProducts.map((p) => (
                  <div
                    key={p.id}
                    className={`rounded-2xl border bg-card p-5 flex flex-col justify-between gap-4 transition-opacity ${
                      p.inStock ? "border-border" : "border-amber-500/40 opacity-75"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="size-16 rounded-xl object-cover border border-border shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[0.65rem] font-bold uppercase text-accent truncate">
                            {p.category} · {p.blendRatio}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase ${
                              p.inStock
                                ? "bg-emerald-500/15 text-emerald-700"
                                : "bg-amber-500/15 text-amber-700"
                            }`}
                          >
                            {p.inStock ? "Live" : "Paused"}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-sm text-foreground line-clamp-2 mt-0.5">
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

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                      <Link
                        to="/products/$slug"
                        params={{ slug: p.slug }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                      >
                        View <ExternalLink className="size-3" />
                      </Link>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditProduct(p)}
                          title="Edit product"
                          className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[0.7rem] font-semibold hover:border-accent transition-colors"
                        >
                          <Pencil className="size-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleToggleProductActive(p)}
                          className="rounded-full border border-border bg-background px-2.5 py-1 text-[0.7rem] font-semibold hover:border-accent transition-colors"
                        >
                          {p.inStock ? "Pause" : "Activate"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteProduct(p)}
                          title="Delete product"
                          className="inline-flex items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 p-1.5 text-red-600 hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
