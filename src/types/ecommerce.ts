export type GrindType =
  | "South Indian Filter (Medium-Fine)"
  | "Whole Beans"
  | "French Press / Cold Brew (Coarse)"
  | "Espresso / Moka Pot (Fine)";

export interface ProductVariant {
  weight: string;
  price: number;
  mrp: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  notes: string[];
  roastLevel: "Medium Roast" | "Medium-Dark Roast" | "Dark Roast" | "Light-Medium Roast";
  aromaScore: number; // 1-5
  bodyScore: number;  // 1-5
  acidityScore: number; // 1-5
  elevation: string;
  origin: string;
  blendRatio: string;
  variants: ProductVariant[];
  availableGrinds: GrindType[];
  image: string;
  gallery?: string[];
  badge: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  category: "signature" | "pure-arabica" | "specialty" | "instant" | "cold-brew" | "combos";
}

export interface BrewRecipe {
  id: string;
  title: string;
  method: string;
  prepTime: string;
  difficulty: "Classic" | "Quick" | "Craft";
  ratio: string;
  recommendedBlend: string;
  description: string;
  steps: string[];
  proTip: string;
}

export interface StoreOutletItem {
  id: string;
  name: string;
  outletType: "Roastery Flagship" | "Experience Cafe" | "Retail Stockist";
  city: string;
  state: string;
  address: string;
  phone: string;
  hours: string;
}

export interface InquiryItem {
  id: string;
  type: "franchise" | "wholesale" | "contact" | "newsletter";
  fullName: string;
  email: string;
  phone: string;
  companyOrCity: string;
  state: string;
  planOrVolume: string;
  message: string;
  status: "New" | "Contacted" | "Approved" | "Archived";
  createdAt: string;
}

export interface ProductReviewItem {
  id: string;
  productSlug: string;
  reviewerName: string;
  reviewerCity: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  tag: "Coffee History" | "Brewing Guides" | "Recipes & Hacks" | "Estate & Gifting";
  date: string;
  author: string;
  readTime: string;
  image: string;
  title: string;
  excerpt: string;
  body: string[];
  recommendedSlug?: string;
}

export interface CartItem {
  cartItemId: string; // unique hash (productId + variantWeight + grind + plan)
  productId: string;
  name: string;
  weight: string;
  grind: GrindType;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
  selected?: boolean | undefined;
  purchasePlan?: "one-time" | "monthly" | undefined;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  alternatePhone?: string | undefined;
  email: string;
  pincode: string;
  flatHouse: string;
  streetArea: string;
  landmark?: string | undefined;
  city: string;
  state: string;
  addressType: "home" | "work";
}

export interface OrderItem {
  productId: string;
  name: string;
  weight: string;
  grind: string;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: OrderItem[];
  shippingAddress: DeliveryAddress;
  paymentMethod: "razorpay" | "razorpay_link" | "cod";
  paymentStatus: "paid" | "pending";
  razorpayPaymentId?: string | undefined;
  subtotal: number;
  discount: number;
  shippingFee: number;
  couponCode?: string | undefined;
  total: number;
  status: "Order Confirmed" | "Roasting & Packing" | "Dispatched from Chikmagalur" | "Out for Delivery" | "Delivered";
  trackingNumber?: string | undefined;
  courierPartner?: string | undefined;
  estimatedDeliveryDate: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrder: number;
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string | undefined;
  joinedDate: string;
}

