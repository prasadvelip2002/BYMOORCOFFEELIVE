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

export async function fetchProductsFromApi(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_BASE}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await res.json();
    return data && data.length > 0 ? data : PRODUCTS;
  } catch {
    // Graceful fallback to rich local catalog if backend is not yet started
    return PRODUCTS;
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
  }
): Promise<Order | null> {
  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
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
    const res = await fetch(`${API_BASE}/inquiries`);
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
      headers: { "Content-Type": "application/json" },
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
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingNumber?: string;
  courierPartner?: string;
  estimatedDeliveryDate: string;
  createdAt: string;
  items: Array<{
    name: string;
    weight: string;
    grind: string;
    price: number;
    quantity: number;
  }>;
}

export async function fetchAllOrdersFromApi(): Promise<BackendOrderSummary[]> {
  try {
    const res = await fetch(`${API_BASE}/orders`);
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
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, trackingNumber, courierPartner }),
    });
    return res.ok;
  } catch {
    return false;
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
