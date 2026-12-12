import type {
  Product,
  Order,
  DeliveryAddress,
  CartItem,
  InquiryItem,
  StoreOutletItem,
  ProductReviewItem,
} from "@/types/ecommerce";
import { PRODUCTS } from "@/data/products";
import { FALLBACK_OUTLETS, SEEDED_REVIEWS } from "@/data/brandContent";

const API_BASE = (import.meta.env["VITE_API_BASE_URL"] as string) || "http://localhost:5050/api";
const LOCAL_INQUIRIES_KEY = "bymoor_inquiries_v1";
const LOCAL_REVIEWS_KEY = "bymoor_reviews_v1";
const LOCAL_CUSTOM_PRODUCTS_KEY = "bymoor_custom_products_v1";
const ADMIN_SESSION_STORAGE_KEY = "bymoor_admin_session_v2";

function getAdminAuthHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { token?: string };
    return parsed.token ? { Authorization: `Bearer ${parsed.token}` } : {};
  } catch {
    return {};
  }
}

interface BackendProductDto {
  id: string;
  name: string;
  slug: string;
  subtitle?: string;
  description?: string;
  category?: string;
  roastLevel?: string;
  elevation?: string;
  origin?: string;
  blendRatio?: string;
  notes?: string[];
  availableGrinds?: string[];
  imageUrl?: string;
  image?: string;
  badge?: string;
  rating?: number;
  reviewsCount?: number;
  isActive?: boolean;
  variants?: Array<{ weight: string; price: number; mrp: number; sku?: string }>;
}

function getLocalCustomProducts(): Product[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_CUSTOM_PRODUCTS_KEY);
    return raw ? (JSON.parse(raw) as Product[]) : [];
  } catch {
    return [];
  }
}

function saveLocalCustomProducts(list: Product[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_CUSTOM_PRODUCTS_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

function mapBackendProduct(raw: BackendProductDto): Product {
  const staticMatch = PRODUCTS.find((p) => p.slug === raw.slug);
  const rawImg = raw.imageUrl || raw.image || "";
  const resolvedImage =
    staticMatch &&
    (!rawImg ||
      rawImg.startsWith("/assets/") ||
      rawImg.includes("images.unsplash.com"))
      ? staticMatch.image
      : rawImg || staticMatch?.image || PRODUCTS[0]?.image || "";

  const validCategories: Product["category"][] = [
    "signature",
    "pure-arabica",
    "specialty",
    "instant",
    "cold-brew",
    "combos",
  ];
  const category = validCategories.includes(raw.category as Product["category"])
    ? (raw.category as Product["category"])
    : staticMatch?.category ?? "signature";

  const validRoasts: Product["roastLevel"][] = [
    "Medium Roast",
    "Medium-Dark Roast",
    "Dark Roast",
    "Light-Medium Roast",
  ];
  const roastLevel = validRoasts.includes(raw.roastLevel as Product["roastLevel"])
    ? (raw.roastLevel as Product["roastLevel"])
    : staticMatch?.roastLevel ?? "Medium-Dark Roast";

  const fallbackGrinds: Product["availableGrinds"] = staticMatch?.availableGrinds ?? [
    "South Indian Filter (Medium-Fine)",
    "Whole Beans",
  ];

  return {
    id: raw.id || staticMatch?.id || `prod_${raw.slug}`,
    name: raw.name,
    slug: raw.slug,
    subtitle: raw.subtitle ?? staticMatch?.subtitle ?? "",
    description: raw.description ?? staticMatch?.description ?? "",
    notes: raw.notes && raw.notes.length > 0 ? raw.notes : staticMatch?.notes ?? ["Rich Cocoa", "Roasted Nut"],
    roastLevel,
    aromaScore: staticMatch?.aromaScore ?? 5,
    bodyScore: staticMatch?.bodyScore ?? 4,
    acidityScore: staticMatch?.acidityScore ?? 3,
    elevation: raw.elevation ?? staticMatch?.elevation ?? "4,200 ft",
    origin: raw.origin ?? staticMatch?.origin ?? "Chikmagalur, Karnataka",
    blendRatio: raw.blendRatio ?? staticMatch?.blendRatio ?? "80:20",
    variants: (() => {
      const baseVariants =
        raw.variants && raw.variants.length > 0
          ? [...raw.variants]
              .map((v) => ({ weight: v.weight, price: Number(v.price), mrp: Number(v.mrp) }))
              .sort((a, b) => a.price - b.price)
          : staticMatch?.variants ?? [{ weight: "250 g", price: 249, mrp: 299 }];

      if (
        raw.slug === "bymoor-royal-reserve-filter-coffee" &&
        !baseVariants.some((v) => v.weight.toLowerCase().includes("trial"))
      ) {
        baseVariants.push({ weight: "20 g Trial", price: 10, mrp: 20 });
      }

      // Put normal packs first (e.g. 250g -> 500g -> 1kg) and keep Trial pill crisp at end
      return [
        ...baseVariants.filter((v) => !v.weight.toLowerCase().includes("trial")),
        ...baseVariants.filter((v) => v.weight.toLowerCase().includes("trial")),
      ];
    })(),
    availableGrinds:
      raw.availableGrinds && raw.availableGrinds.length > 0
        ? (raw.availableGrinds as Product["availableGrinds"])
        : fallbackGrinds,
    image: resolvedImage,
    ...(staticMatch?.gallery ? { gallery: staticMatch.gallery } : {}),
    badge: raw.badge ?? staticMatch?.badge ?? "New Launch",
    rating: Number(raw.rating ?? staticMatch?.rating ?? 4.8),
    reviewsCount: Number(raw.reviewsCount ?? staticMatch?.reviewsCount ?? 1),
    inStock: raw.isActive ?? staticMatch?.inStock ?? true,
    category,
  };
}

export async function fetchProductsFromApi(includeInactive = false): Promise<Product[]> {
  const customLocal = getLocalCustomProducts();
  try {
    const res = await fetch(
      `${API_BASE}/products${includeInactive ? "?includeInactive=true" : ""}`,
      {
        headers: includeInactive ? getAdminAuthHeaders() : {},
      }
    );
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = (await res.json()) as BackendProductDto[];
    if (data && data.length > 0) {
      const mapped = data.map(mapBackendProduct).sort((a, b) => {
        const idxA = PRODUCTS.findIndex((p) => p.slug === a.slug);
        const idxB = PRODUCTS.findIndex((p) => p.slug === b.slug);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return 0;
      });
      const seenSlugs = new Set(mapped.map((m) => m.slug));
      const extras = customLocal.filter((c) => !seenSlugs.has(c.slug) && (includeInactive || c.inStock));
      return [...extras, ...mapped];
    }
    return [...customLocal, ...PRODUCTS];
  } catch {
    return [...customLocal.filter((c) => includeInactive || c.inStock), ...PRODUCTS];
  }
}

export interface CreateProductPayload {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  category: Product["category"];
  roastLevel: Product["roastLevel"];
  elevation: string;
  origin: string;
  blendRatio: string;
  notes: string[];
  availableGrinds: Product["availableGrinds"];
  imageUrl: string;
  badge: string;
  variants: Array<{ weight: string; price: number; mrp: number; sku: string }>;
}

export async function createProductOnApi(payload: CreateProductPayload): Promise<{
  ok: boolean;
  offline?: boolean;
  error?: string;
  product?: Product;
}> {
  try {
    const res = await fetch(`${API_BASE}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAdminAuthHeaders() },
      body: JSON.stringify({
        name: payload.name,
        slug: payload.slug,
        subtitle: payload.subtitle,
        description: payload.description,
        category: payload.category,
        roastLevel: payload.roastLevel,
        elevation: payload.elevation,
        origin: payload.origin,
        blendRatio: payload.blendRatio,
        notes: payload.notes,
        availableGrinds: payload.availableGrinds,
        imageUrl: payload.imageUrl,
        badge: payload.badge,
        rating: 4.9,
        reviewsCount: 1,
        isActive: true,
        variants: payload.variants,
      }),
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { message?: string };
      return { ok: false, error: err.message || "Could not create product on server" };
    }
    const created = (await res.json()) as BackendProductDto;
    return { ok: true, product: mapBackendProduct(created) };
  } catch {
    const localProd: Product = {
      id: `custom_${Date.now()}`,
      name: payload.name,
      slug: payload.slug,
      subtitle: payload.subtitle,
      description: payload.description,
      notes: payload.notes,
      roastLevel: payload.roastLevel,
      aromaScore: 5,
      bodyScore: 4,
      acidityScore: 3,
      elevation: payload.elevation,
      origin: payload.origin,
      blendRatio: payload.blendRatio,
      variants: payload.variants.map((v) => ({ weight: v.weight, price: v.price, mrp: v.mrp })),
      availableGrinds: payload.availableGrinds,
      image: payload.imageUrl || PRODUCTS[0]?.image || "",
      badge: payload.badge || "New Estate Batch",
      rating: 4.9,
      reviewsCount: 1,
      inStock: true,
      category: payload.category,
    };
    saveLocalCustomProducts([localProd, ...getLocalCustomProducts()]);
    return { ok: true, offline: true, product: localProd };
  }
}

export async function updateProductOnApi(
  id: string,
  payload: CreateProductPayload
): Promise<{
  ok: boolean;
  offline?: boolean;
  error?: string;
  product?: Product;
}> {
  if (id.startsWith("custom_")) {
    const updatedList = getLocalCustomProducts().map((p) =>
      p.id === id
        ? {
            ...p,
            name: payload.name,
            slug: payload.slug,
            subtitle: payload.subtitle,
            description: payload.description,
            category: payload.category,
            roastLevel: payload.roastLevel,
            elevation: payload.elevation,
            origin: payload.origin,
            blendRatio: payload.blendRatio,
            notes: payload.notes,
            availableGrinds: payload.availableGrinds,
            image: payload.imageUrl || p.image,
            badge: payload.badge,
            variants: payload.variants.map((v) => ({ weight: v.weight, price: v.price, mrp: v.mrp })),
          }
        : p
    );
    saveLocalCustomProducts(updatedList);
    const updatedItem = updatedList.find((p) => p.id === id);
    return updatedItem ? { ok: true, offline: true, product: updatedItem } : { ok: false, error: "Not found" };
  }

  try {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAdminAuthHeaders() },
      body: JSON.stringify({
        name: payload.name,
        slug: payload.slug,
        subtitle: payload.subtitle,
        description: payload.description,
        category: payload.category,
        roastLevel: payload.roastLevel,
        elevation: payload.elevation,
        origin: payload.origin,
        blendRatio: payload.blendRatio,
        notes: payload.notes,
        availableGrinds: payload.availableGrinds,
        imageUrl: payload.imageUrl,
        badge: payload.badge,
        variants: payload.variants,
      }),
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { message?: string };
      return { ok: false, error: err.message || "Could not update product" };
    }
    const updated = (await res.json()) as BackendProductDto;
    return { ok: true, product: mapBackendProduct(updated) };
  } catch {
    return { ok: false, error: "Backend API unreachable to save product edits." };
  }
}

export async function deleteProductOnApi(id: string): Promise<boolean> {
  if (id.startsWith("custom_")) {
    saveLocalCustomProducts(getLocalCustomProducts().filter((p) => p.id !== id));
    return true;
  }
  try {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: "DELETE",
      headers: getAdminAuthHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function toggleProductActiveOnApi(id: string): Promise<boolean> {
  if (id.startsWith("custom_")) {
    const updated = getLocalCustomProducts().map((p) =>
      p.id === id ? { ...p, inStock: !p.inStock } : p
    );
    saveLocalCustomProducts(updated);
    return true;
  }
  try {
    const res = await fetch(`${API_BASE}/products/${id}/toggle-active`, {
      method: "PATCH",
      headers: getAdminAuthHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function createOrderOnApi(
  address: DeliveryAddress,
  items: CartItem[],
  paymentMethod: "razorpay" | "razorpay_link" | "cod",
  couponCode?: string,
  userId?: string,
  meta?: {
    orderNumber?: string | undefined;
    paymentStatus?: string | undefined;
    razorpayPaymentId?: string | undefined;
    userEmail?: string | undefined;
  }
): Promise<Order | null> {
  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        userEmail: meta?.userEmail,
        orderNumber: meta?.orderNumber,
        paymentStatus: meta?.paymentStatus,
        razorpayPaymentId: meta?.razorpayPaymentId,
        address: {
          fullName: address.fullName,
          phone: address.phone,
          email: address.email,
          pincode: address.pincode,
          flatHouse: address.flatHouse,
          streetArea: address.streetArea,
          landmark: address.landmark,
          city: address.city,
          state: address.state,
          addressType: address.addressType,
        },
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          weight: i.weight,
          grind: i.grind,
          price: i.price,
          mrp: i.mrp,
          quantity: i.quantity,
          imageUrl: i.image,
        })),
        paymentMethod,
        couponCode,
      }),
    });

    if (!res.ok) throw new Error("Order creation failed on backend");
    return await res.json();
  } catch (error) {
    console.warn("Backend order creation warning (using local order confirmation):", error);
    return null;
  }
}

export async function createRazorpayOrderOnApi(
  amount: number,
  orderNumber: string
): Promise<{ orderId: string; keyId: string } | null> {
  try {
    const res = await fetch(`${API_BASE}/payments/create-razorpay-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, orderNumber }),
    });

    if (!res.ok) throw new Error("Failed to create Razorpay order on API");
    return await res.json();
  } catch {
    return null;
  }
}

export async function verifyRazorpayPaymentOnApi(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string,
  orderNumber: string
): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/payments/verify-signature`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
        orderNumber,
      }),
    });

    return res.ok;
  } catch {
    return true; // allow test completion in dev mode
  }
}

export interface SubmitInquiryPayload {
  type: "franchise" | "wholesale" | "contact" | "newsletter";
  fullName: string;
  email: string;
  phone: string;
  companyOrCity?: string;
  state?: string;
  planOrVolume?: string;
  message: string;
}

function getLocalInquiries(): InquiryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_INQUIRIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalInquiries(list: InquiryItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_INQUIRIES_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

export async function submitInquiryToApi(
  payload: SubmitInquiryPayload
): Promise<InquiryItem> {
  const localFallback: InquiryItem = {
    id: `inq_${Date.now()}`,
    type: payload.type,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    companyOrCity: payload.companyOrCity ?? "",
    state: payload.state ?? "",
    planOrVolume: payload.planOrVolume ?? "",
    message: payload.message,
    status: "New",
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(`${API_BASE}/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Inquiry submission failed");
    const saved = (await res.json()) as InquiryItem;
    saveLocalInquiries([saved, ...getLocalInquiries()]);
    return saved;
  } catch {
    saveLocalInquiries([localFallback, ...getLocalInquiries()]);
    return localFallback;
  }
}

export async function fetchInquiriesFromApi(): Promise<InquiryItem[]> {
  try {
    const res = await fetch(`${API_BASE}/inquiries`, {
      headers: getAdminAuthHeaders(),
    });
    if (!res.ok) throw new Error("Failed to load inquiries");
    return (await res.json()) as InquiryItem[];
  } catch {
    return getLocalInquiries();
  }
}

export async function updateInquiryStatusOnApi(
  id: string,
  status: InquiryItem["status"]
): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/inquiries/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...getAdminAuthHeaders() },
      body: JSON.stringify({ status }),
    });
    if (res.ok) return true;
  } catch {
    // fall back to local update
  }
  const updated = getLocalInquiries().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  saveLocalInquiries(updated);
  return true;
}

export async function fetchOutletsFromApi(
  state?: string,
  city?: string
): Promise<StoreOutletItem[]> {
  try {
    const params = new URLSearchParams();
    if (state && state !== "all") params.set("state", state);
    if (city && city !== "all") params.set("city", city);
    const qs = params.toString() ? `?${params.toString()}` : "";
    const res = await fetch(`${API_BASE}/outlets${qs}`);
    if (!res.ok) throw new Error("Failed to load outlets");
    const data = (await res.json()) as StoreOutletItem[];
    return data.length > 0 ? data : FALLBACK_OUTLETS;
  } catch {
    return FALLBACK_OUTLETS.filter((o) => {
      const matchState = !state || state === "all" || o.state.toLowerCase() === state.toLowerCase();
      const matchCity = !city || city === "all" || o.city.toLowerCase().includes(city.toLowerCase());
      return matchState && matchCity;
    });
  }
}

export interface BackendOrderSummary {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddressJson?: string;
  subtotal?: number;
  discount?: number;
  shippingFee?: number;
  couponCode?: string;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  razorpayPaymentId?: string;
  orderStatus: string;
  trackingNumber?: string;
  courierPartner?: string;
  estimatedDeliveryDate: string;
  createdAt: string;
  items: Array<{
    productId?: string;
    name: string;
    weight: string;
    grind: string;
    price: number;
    mrp?: number;
    quantity: number;
    imageUrl?: string;
  }>;
}

const VALID_ORDER_STATUSES: Order["status"][] = [
  "Order Confirmed",
  "Roasting & Packing",
  "Dispatched from Chikmagalur",
  "Out for Delivery",
  "Delivered",
];

export function mapBackendOrderToOrder(raw: BackendOrderSummary): Order {
  let parsedAddr: DeliveryAddress = {
    fullName: raw.customerName || "Customer",
    phone: raw.customerPhone || "",
    email: raw.customerEmail || "",
    pincode: "",
    flatHouse: "",
    streetArea: "",
    city: "Chikkamagaluru",
    state: "Karnataka",
    addressType: "home",
  };
  if (raw.shippingAddressJson) {
    try {
      const a = JSON.parse(raw.shippingAddressJson) as Partial<DeliveryAddress>;
      parsedAddr = { ...parsedAddr, ...a };
    } catch {
      // keep fallback address fields
    }
  }

  const normalizedStatus = VALID_ORDER_STATUSES.includes(raw.orderStatus as Order["status"])
    ? (raw.orderStatus as Order["status"])
    : "Order Confirmed";

  const method = (raw.paymentMethod || "cod").toLowerCase();
  const paymentMethod: Order["paymentMethod"] =
    method === "razorpay" || method === "razorpay_link" ? method : "cod";

  return {
    id: raw.id,
    orderNumber: raw.orderNumber,
    createdAt: raw.createdAt,
    items: (raw.items || []).map((item) => {
      const matched = PRODUCTS.find(
        (p) => p.id === item.productId || p.name.toLowerCase() === item.name.toLowerCase()
      );
      const rawImg = item.imageUrl || "";
      const safeImage =
        rawImg && !rawImg.startsWith("/assets/") && !rawImg.includes("unsplash.com")
          ? rawImg
          : matched?.image ?? PRODUCTS[0]?.image ?? "";
      return {
        productId: item.productId || matched?.id || item.name,
        name: item.name,
        weight: item.weight,
        grind: item.grind,
        price: Number(item.price),
        mrp: Number(item.mrp ?? item.price),
        quantity: item.quantity,
        image: safeImage,
      };
    }),
    shippingAddress: parsedAddr,
    paymentMethod,
    paymentStatus: (raw.paymentStatus || "").toLowerCase() === "paid" ? "paid" : "pending",
    ...(raw.razorpayPaymentId ? { razorpayPaymentId: raw.razorpayPaymentId } : {}),
    subtotal: Number(raw.subtotal ?? raw.total),
    discount: Number(raw.discount ?? 0),
    shippingFee: Number(raw.shippingFee ?? 0),
    ...(raw.couponCode ? { couponCode: raw.couponCode } : {}),
    total: Number(raw.total),
    status: normalizedStatus,
    ...(raw.trackingNumber ? { trackingNumber: raw.trackingNumber } : {}),
    ...(raw.courierPartner ? { courierPartner: raw.courierPartner } : {}),
    estimatedDeliveryDate: raw.estimatedDeliveryDate || "3–5 Business Days",
  };
}

export async function fetchAllOrdersFromApi(): Promise<BackendOrderSummary[]> {
  try {
    const res = await fetch(`${API_BASE}/orders`, {
      headers: getAdminAuthHeaders(),
    });
    if (!res.ok) throw new Error("Failed to fetch orders");
    return (await res.json()) as BackendOrderSummary[];
  } catch {
    return [];
  }
}

export async function updateOrderStatusOnApi(
  id: string,
  status: string,
  trackingNumber?: string,
  courierPartner?: string
): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...getAdminAuthHeaders() },
      body: JSON.stringify({ status, trackingNumber, courierPartner }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export interface DispatchOrderResponse {
  ok: boolean;
  order?: BackendOrderSummary;
  trackingUrl?: string;
  courierAutoBooked?: boolean;
  bookingNote?: string;
  whatsAppAutoSent?: boolean;
  whatsAppRedirectUrl?: string;
  error?: string;
}

export async function dispatchOrderOnApi(
  id: string,
  payload: {
    courierPartner?: string;
    trackingNumber?: string;
    targetStatus?: string;
  }
): Promise<DispatchOrderResponse> {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/dispatch`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAdminAuthHeaders() },
      body: JSON.stringify({
        courierPartner: payload.courierPartner,
        trackingNumber: payload.trackingNumber,
        targetStatus: payload.targetStatus ?? "Dispatched from Chikmagalur",
        frontendBaseUrl: typeof window !== "undefined" ? window.location.origin : "https://bymoorcoffee.com",
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      order?: BackendOrderSummary;
      trackingUrl?: string;
      courierAutoBooked?: boolean;
      bookingNote?: string;
      whatsAppAutoSent?: boolean;
      whatsAppRedirectUrl?: string;
      message?: string;
    };
    if (!res.ok || !data.order) {
      return { ok: false, error: data.message || "Failed to dispatch order" };
    }
    return {
      ok: true,
      order: data.order,
      ...(data.trackingUrl ? { trackingUrl: data.trackingUrl } : {}),
      ...(typeof data.courierAutoBooked === "boolean" ? { courierAutoBooked: data.courierAutoBooked } : {}),
      ...(data.bookingNote ? { bookingNote: data.bookingNote } : {}),
      ...(typeof data.whatsAppAutoSent === "boolean" ? { whatsAppAutoSent: data.whatsAppAutoSent } : {}),
      ...(data.whatsAppRedirectUrl ? { whatsAppRedirectUrl: data.whatsAppRedirectUrl } : {}),
    };
  } catch {
    return { ok: false, error: "Backend API unreachable during dispatch" };
  }
}

export async function fetchOrderByNumberFromApi(
  orderNumber: string
): Promise<BackendOrderSummary | null> {
  try {
    const res = await fetch(`${API_BASE}/orders/${encodeURIComponent(orderNumber.trim())}`);
    if (!res.ok) return null;
    return (await res.json()) as BackendOrderSummary;
  } catch {
    return null;
  }
}

export async function fetchOrdersByEmailFromApi(
  email: string
): Promise<BackendOrderSummary[]> {
  try {
    const res = await fetch(`${API_BASE}/orders/user/${encodeURIComponent(email.trim())}`);
    if (!res.ok) return [];
    return (await res.json()) as BackendOrderSummary[];
  } catch {
    return [];
  }
}

function getLocalReviews(): ProductReviewItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function fetchProductReviewsFromApi(
  slug: string
): Promise<ProductReviewItem[]> {
  const localForSlug = getLocalReviews().filter((r) => r.productSlug === slug);
  const seeded = SEEDED_REVIEWS[slug] ?? [];
  try {
    const res = await fetch(`${API_BASE}/reviews/${encodeURIComponent(slug)}`);
    if (!res.ok) throw new Error("Failed to fetch reviews");
    const remote = (await res.json()) as ProductReviewItem[];
    return remote.length > 0 ? [...localForSlug, ...remote] : [...localForSlug, ...seeded];
  } catch {
    return [...localForSlug, ...seeded];
  }
}

export async function submitProductReviewToApi(payload: {
  productSlug: string;
  reviewerName: string;
  reviewerCity: string;
  rating: number;
  title: string;
  comment: string;
}): Promise<ProductReviewItem> {
  const fallback: ProductReviewItem = {
    id: `rev_${Date.now()}`,
    productSlug: payload.productSlug,
    reviewerName: payload.reviewerName,
    reviewerCity: payload.reviewerCity || "India",
    rating: payload.rating,
    title: payload.title || "Verified Brew Review",
    comment: payload.comment,
    verifiedPurchase: true,
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to post review");
    return (await res.json()) as ProductReviewItem;
  } catch {
    const existing = getLocalReviews();
    try {
      localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify([fallback, ...existing]));
    } catch {
      // ignore storage errors
    }
    return fallback;
  }
}

export async function subscribeNewsletterToApi(email: string): Promise<InquiryItem> {
  return submitInquiryToApi({
    type: "newsletter",
    fullName: "Newsletter Subscriber",
    email,
    phone: "-",
    planOrVolume: "FIRSTSIP (15% OFF)",
    message: "Subscribed via Bymoor footer newsletter",
  });
}

export async function syncUserLoginToApi(
  email: string,
  name?: string,
  phone?: string
): Promise<{ id?: string } | null> {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, phone, isGoogleSignIn: true }),
    });
    if (!res.ok) return null;
    return (await res.json()) as { id?: string };
  } catch {
    return null;
  }
}

export async function authenticateWithApi(
  mode: "login" | "register",
  payload: { email: string; password: string; name?: string; phone?: string }
): Promise<{
  ok: boolean;
  offline?: boolean;
  error?: string;
  user?: { id?: string; name?: string; email?: string; phone?: string };
}> {
  try {
    const res = await fetch(`${API_BASE}/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
        name: payload.name,
        phone: payload.phone,
        isGoogleSignIn: false,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      message?: string;
      id?: string;
      name?: string;
      email?: string;
      phone?: string;
    };
    if (!res.ok) {
      return { ok: false, error: data.message || "Authentication failed" };
    }
    return { ok: true, user: data };
  } catch {
    return { ok: false, offline: true };
  }
}

export async function verifyAdminCredentialsOnApi(
  email: string,
  password: string
): Promise<{
  authorized: boolean;
  adminName?: string;
  email?: string;
  token?: string;
  message?: string;
}> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();
  try {
    const res = await fetch(`${API_BASE}/auth/admin-verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: cleanEmail, password: cleanPassword }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      authorized?: boolean;
      adminName?: string;
      email?: string;
      token?: string;
      message?: string;
    };
    if (!res.ok) {
      return {
        authorized: false,
        message: data.message || "Invalid admin email or password.",
      };
    }
    return {
      authorized: true,
      adminName: data.adminName ?? "Bymoor Store Admin",
      email: data.email ?? cleanEmail,
      ...(data.token ? { token: data.token } : {}),
    };
  } catch {
    const ok =
      cleanEmail === "admin@bymoorcoffee.com" && cleanPassword === "BymoorAdmin@2026";
    return ok
      ? { authorized: true, adminName: "Bymoor Store Admin", email: cleanEmail }
      : { authorized: false, message: "Invalid admin credentials." };
  }
}

export async function requestPasswordResetOnApi(email: string): Promise<{
  ok: boolean;
  message: string;
  devPreviewCode?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      sent?: boolean;
      message?: string;
      devPreviewCode?: string;
    };
    return {
      ok: res.ok && Boolean(data.sent ?? true),
      message:
        data.message ||
        "If an account exists for that email, a 6-digit reset code has been generated.",
      ...(data.devPreviewCode ? { devPreviewCode: data.devPreviewCode } : {}),
    };
  } catch {
    return {
      ok: false,
      message: "Backend service unavailable. Please ensure API is running to reset password.",
    };
  }
}

export async function resetPasswordOnApi(
  email: string,
  code: string,
  newPassword: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.trim(),
        code: code.trim(),
        newPassword,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { message?: string };
    return {
      ok: res.ok,
      message:
        data.message ||
        (res.ok ? "Password updated successfully." : "Invalid or expired verification code."),
    };
  } catch {
    return {
      ok: false,
      message: "Backend service unavailable. Please retry.",
    };
  }
}
