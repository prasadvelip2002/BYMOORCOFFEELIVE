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
  badge: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  category: "signature" | "pure-arabica" | "specialty" | "combos";
}

export interface CartItem {
  cartItemId: string; // unique hash (productId + variantWeight + grind)
  productId: string;
  name: string;
  weight: string;
  grind: GrindType;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  alternatePhone?: string;
  email: string;
  pincode: string;
  flatHouse: string;
  streetArea: string;
  landmark?: string;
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
  paymentMethod: "razorpay" | "cod";
  paymentStatus: "paid" | "pending";
  razorpayPaymentId?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  couponCode?: string;
  total: number;
  status: "Order Confirmed" | "Roasting & Packing" | "Dispatched from Chikmagalur" | "Out for Delivery" | "Delivered";
  estimatedDeliveryDate: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrder: number;
  description: string;
}
