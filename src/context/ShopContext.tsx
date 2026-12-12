import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CartItem, Product, DeliveryAddress, Order, Coupon, GrindType, UserProfile } from "@/types/ecommerce";
import { AVAILABLE_COUPONS, PRODUCTS } from "@/data/products";
import {
  createOrderOnApi,
  fetchOrdersByEmailFromApi,
  fetchProductsFromApi,
  mapBackendOrderToOrder,
  syncUserLoginToApi,
} from "@/lib/api";
import { toast } from "sonner";

interface ShopContextType {
  cart: CartItem[];
  selectedCartItems: CartItem[];
  wishlist: string[]; // product IDs or slugs
  wishlistProducts: Product[];
  catalogProducts: Product[];
  savedAddress: DeliveryAddress | null;
  orders: Order[];
  isOrdersLoading: boolean;
  appliedCoupon: Coupon | null;
  user: UserProfile | null;
  theme: "dark" | "light";
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isCheckoutOpen: boolean;
  isAuthModalOpen: boolean;
  isSearchModalOpen: boolean;
  isOrdersOpen: boolean;
  activeOrder: Order | null;
  quickViewProduct: Product | null;
  
  // Actions
  addToCart: (
    product: Product,
    variantWeight: string,
    grind: GrindType,
    quantity?: number,
    openDrawer?: boolean,
    purchasePlan?: "one-time" | "monthly"
  ) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  toggleCartItemSelected: (cartItemId: string) => void;
  setAllCartSelected: (selected: boolean) => void;
  clearCart: () => void;
  refreshUserOrders: () => Promise<void>;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  saveAddress: (address: DeliveryAddress) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  createOrder: (
    address: DeliveryAddress,
    paymentMethod: "razorpay" | "razorpay_link" | "cod",
    paymentId?: string
  ) => Order;
  updateLocalOrderStatus: (orderId: string, status: Order["status"]) => void;
  login: (email: string, name?: string, phone?: string) => void;
  logout: () => void;
  toggleTheme: () => void;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsAuthModalOpen: (open: boolean) => void;
  setIsSearchModalOpen: (open: boolean) => void;
  setIsOrdersOpen: (open: boolean) => void;
  setActiveOrder: (order: Order | null) => void;
  setQuickViewProduct: (product: Product | null) => void;
  buyNow: (
    product: Product,
    variantWeight: string,
    grind: GrindType,
    quantity?: number,
    purchasePlan?: "one-time" | "monthly"
  ) => void;

  // Computed
  totalItemsCount: number;
  selectedItemsCount: number;
  subtotal: number;
  mrpTotal: number;
  discount: number;
  couponDiscount: number;
  shippingFee: number;
  total: number;
  totalSavings: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const CART_STORAGE_KEY = "bymoor_cart_v1";
const WISHLIST_STORAGE_KEY = "bymoor_wishlist_v1";
const ADDRESS_STORAGE_KEY = "bymoor_address_v1";
const ORDERS_STORAGE_KEY = "bymoor_orders_v1";
const USER_STORAGE_KEY = "bymoor_user_v2";
const THEME_STORAGE_KEY = "bymoor_theme_v2";

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedAddress, setSavedAddress] = useState<DeliveryAddress | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = localStorage.getItem(ADDRESS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [pendingPurchase, setPendingPurchase] = useState<{
    mode: "cart" | "buyNow";
    product: Product;
    variantWeight: string;
    grind: GrindType;
    quantity: number;
    openDrawer: boolean;
    purchasePlan: "one-time" | "monthly";
  } | null>(null);

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "light";
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
      return "light"; // Bright Levista-inspired light storefront default
    } catch {
      return "light";
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(PRODUCTS);
  const [isOrdersLoading, setIsOrdersLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const hasOpenOverlay = Boolean(
    isCartOpen ||
      isWishlistOpen ||
      isCheckoutOpen ||
      isAuthModalOpen ||
      isSearchModalOpen ||
      isOrdersOpen ||
      activeOrder ||
      quickViewProduct
  );
  const hasOpenOverlayRef = useRef(hasOpenOverlay);
  hasOpenOverlayRef.current = hasOpenOverlay;
  const closingFromPopstateRef = useRef(false);
  const overlaySentinelPathRef = useRef<string | null>(null);

  // Close open drawers/modals when mobile hardware/gesture Back button is pressed
  // instead of exiting the application.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onPopState = () => {
      if (!hasOpenOverlayRef.current) return;
      closingFromPopstateRef.current = true;
      overlaySentinelPathRef.current = null;
      setIsCartOpen(false);
      setIsWishlistOpen(false);
      setIsCheckoutOpen(false);
      setIsAuthModalOpen(false);
      setIsSearchModalOpen(false);
      setIsOrdersOpen(false);
      setActiveOrder(null);
      setQuickViewProduct(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const currentUrl = window.location.pathname + window.location.search;
    if (hasOpenOverlay) {
      if (!window.history.state?.__bymoorOverlay) {
        overlaySentinelPathRef.current = currentUrl;
        window.history.pushState(
          { ...(window.history.state ?? {}), __bymoorOverlay: true },
          ""
        );
      }
      closingFromPopstateRef.current = false;
      return;
    }

    if (
      !closingFromPopstateRef.current &&
      window.history.state?.__bymoorOverlay &&
      overlaySentinelPathRef.current === currentUrl
    ) {
      overlaySentinelPathRef.current = null;
      window.history.back();
    } else {
      closingFromPopstateRef.current = false;
      overlaySentinelPathRef.current = null;
    }
  }, [hasOpenOverlay]);

  // Keep catalog synced with backend API & local custom products so Wishlist
  // resolves both static products, live DB UUIDs, and admin-created items.
  useEffect(() => {
    void fetchProductsFromApi().then(setCatalogProducts);
  }, []);

  const refreshUserOrders = async () => {
    const email = user?.email?.trim();
    if (!email) return;
    setIsOrdersLoading(true);
    try {
      const remote = await fetchOrdersByEmailFromApi(email);
      if (remote.length > 0) {
        const mapped = remote.map(mapBackendOrderToOrder);
        setOrders((prev) => {
          const remoteNums = new Set(mapped.map((m) => m.orderNumber));
          const localOnly = prev.filter((o) => !remoteNums.has(o.orderNumber));
          return [...mapped, ...localOnly].sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      }
    } finally {
      setIsOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      void refreshUserOrders();
    }
  }, [user?.email]);

  useEffect(() => {
    if ((isOrdersOpen || isAuthModalOpen) && user?.email) {
      void refreshUserOrders();
    }
  }, [isOrdersOpen, isAuthModalOpen, user?.email]);

  useEffect(() => {
    if (isWishlistOpen) {
      void fetchProductsFromApi().then(setCatalogProducts);
    }
  }, [isWishlistOpen]);

  // Sync theme to HTML class
  useEffect(() => {
    try {
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      console.error(e);
    }
  }, [theme]);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    if (savedAddress) {
      try {
        const key = user?.email
          ? `${ADDRESS_STORAGE_KEY}_${user.email.toLowerCase()}`
          : ADDRESS_STORAGE_KEY;
        localStorage.setItem(key, JSON.stringify(savedAddress));
      } catch (e) {
        console.error(e);
      }
    }
  }, [savedAddress, user?.email]);

  useEffect(() => {
    try {
      const key = user?.email
        ? `${ORDERS_STORAGE_KEY}_${user.email.toLowerCase()}`
        : ORDERS_STORAGE_KEY;
      localStorage.setItem(key, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders, user?.email]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const login = (email: string, name?: string, phone?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const defaultName = cleanEmail.split("@")[0] ?? "User";
    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name: name || defaultName,
      email: cleanEmail,
      phone: phone?.trim() || undefined,
      joinedDate: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
    };
    setUser(newUser);

    // Load user-specific orders & address when switching accounts
    if (typeof window !== "undefined") {
      try {
        const userOrders = localStorage.getItem(`${ORDERS_STORAGE_KEY}_${cleanEmail}`);
        setOrders(userOrders ? JSON.parse(userOrders) : []);
        const userAddr = localStorage.getItem(`${ADDRESS_STORAGE_KEY}_${cleanEmail}`);
        setSavedAddress(userAddr ? JSON.parse(userAddr) : null);
      } catch {
        setOrders([]);
        setSavedAddress(null);
      }
    }

    setIsAuthModalOpen(false);
    toast.success(`Welcome, ${newUser.name}!`, {
      description: `Signed in as ${cleanEmail}`,
    });

    if (pendingPurchase) {
      const p = pendingPurchase;
      setPendingPurchase(null);
      executeAddToCart(
        p.product,
        p.variantWeight,
        p.grind,
        p.quantity,
        p.mode === "cart" ? p.openDrawer : false,
        p.purchasePlan
      );
      if (p.mode === "buyNow") {
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
      }
    }

    // Persist customer profile to PostgreSQL backend asynchronously
    void syncUserLoginToApi(cleanEmail, newUser.name, newUser.phone).then((res) => {
      if (res?.id) {
        setUser((prev) => (prev && prev.email === cleanEmail ? { ...prev, id: res.id! } : prev));
      }
    });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setOrders([]);
    setSavedAddress(null);
    setPendingPurchase(null);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    toast.info("Signed out successfully");
  };

  // Calculations (totals apply strictly to selected Cart items so customers can pick & pay selectively)
  const selectedCartItems = cart.filter((item) => item.selected !== false);
  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const selectedItemsCount = selectedCartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = selectedCartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const mrpTotal = selectedCartItems.reduce((acc, item) => acc + item.mrp * item.quantity, 0);

  const couponDiscount = appliedCoupon ? Math.round((subtotal * appliedCoupon.discountPercent) / 100) : 0;
  const isTrialSampleOnly =
    selectedCartItems.length > 0 &&
    selectedCartItems.every((item) => item.weight.toLowerCase().includes("trial"));
  const shippingFee = subtotal === 0 || subtotal >= 499 || isTrialSampleOnly ? 0 : 50;
  const total = Math.max(0, subtotal - couponDiscount + shippingFee);
  const discount = mrpTotal > subtotal ? mrpTotal - subtotal : 0;
  const totalSavings = discount + couponDiscount;

  const executeAddToCart = (
    product: Product,
    variantWeight: string,
    grind: GrindType,
    quantity: number = 1,
    openDrawer: boolean = true,
    purchasePlan: "one-time" | "monthly" = "one-time"
  ) => {
    const fallbackVariant = product.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
    const variant = product.variants.find((v) => v.weight === variantWeight) ?? fallbackVariant;
    const unitPrice =
      purchasePlan === "monthly" ? Math.round(variant.price * 0.9) : variant.price;
    const cartItemId = `${product.id}_${variant.weight}_${grind}_${purchasePlan}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity, selected: true }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          productId: product.id,
          name:
            purchasePlan === "monthly"
              ? `${product.name} (Monthly Refill)`
              : product.name,
          weight: variant.weight,
          grind,
          price: unitPrice,
          mrp: variant.mrp,
          quantity,
          image: product.image,
          selected: true,
          purchasePlan,
        },
      ];
    });

    toast.success(`Added ${product.name} (${variant.weight}) to cart`, {
      description: `₹${unitPrice} · ${purchasePlan === "monthly" ? "Monthly Refill (10% Extra OFF)" : grind}`,
      action: {
        label: "View Cart",
        onClick: () => setIsCartOpen(true),
      },
    });

    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const addToCart = (
    product: Product,
    variantWeight: string,
    grind: GrindType,
    quantity: number = 1,
    openDrawer: boolean = true,
    purchasePlan: "one-time" | "monthly" = "one-time"
  ) => {
    if (!user) {
      setPendingPurchase({
        mode: "cart",
        product,
        variantWeight,
        grind,
        quantity,
        openDrawer,
        purchasePlan,
      });
      toast.info("Please sign in to add items to your cart");
      setIsAuthModalOpen(true);
      return;
    }

    executeAddToCart(product, variantWeight, grind, quantity, openDrawer, purchasePlan);
  };

  const buyNow = (
    product: Product,
    variantWeight: string,
    grind: GrindType,
    quantity: number = 1,
    purchasePlan: "one-time" | "monthly" = "one-time"
  ) => {
    if (!user) {
      setPendingPurchase({
        mode: "buyNow",
        product,
        variantWeight,
        grind,
        quantity,
        openDrawer: false,
        purchasePlan,
      });
      toast.info("Please sign in to buy this product");
      setIsAuthModalOpen(true);
      return;
    }

    executeAddToCart(product, variantWeight, grind, quantity, false, purchasePlan);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    toast.info("Item removed from cart");
  };

  const toggleCartItemSelected = (cartItemId: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, selected: item.selected === false }
          : item
      )
    );
  };

  const setAllCartSelected = (selected: boolean) => {
    setCart((prev) => prev.map((item) => ({ ...item, selected })));
  };

  const clearCart = () => {
    setCart([]);
  };

  const wishlistProducts = catalogProducts.filter(
    (p) => wishlist.includes(p.id) || wishlist.includes(p.slug)
  );

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id) || prev.includes(product.slug);
      if (exists) {
        toast.info(`Removed ${product.name} from Wishlist`);
        return prev.filter((id) => id !== product.id && id !== product.slug);
      } else {
        toast.success(`Added to Wishlist!`, {
          description: product.name,
        });
        return [...prev, product.slug];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    if (wishlist.includes(productId)) return true;
    const match = catalogProducts.find((p) => p.id === productId || p.slug === productId);
    return match ? wishlist.includes(match.id) || wishlist.includes(match.slug) : false;
  };

  const saveAddress = (address: DeliveryAddress) => {
    setSavedAddress(address);
    toast.success("Delivery address saved successfully");
  };

  const applyCoupon = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find((c) => c.code.toUpperCase() === trimmed);
    if (!found) {
      toast.error("Invalid coupon code", {
        description: "Please check the coupon code and try again.",
      });
      return false;
    }

    if (subtotal < found.minOrder) {
      toast.error(`Minimum order of ₹${found.minOrder} required`, {
        description: `Add ₹${found.minOrder - subtotal} more to apply ${found.code}.`,
      });
      return false;
    }

    setAppliedCoupon(found);
    toast.success(`Coupon ${found.code} applied!`, {
      description: `You saved ${found.discountPercent}% on this order!`,
    });
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.info("Coupon removed");
  };

  const createOrder = (
    address: DeliveryAddress,
    paymentMethod: "razorpay" | "razorpay_link" | "cod",
    paymentId?: string
  ): Order => {
    const orderNumber = `BYM-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date();
    
    // Estimated delivery in 3 to 5 business days
    const estDate = new Date();
    estDate.setDate(estDate.getDate() + 3);
    const estimatedDeliveryDate = estDate.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

    const itemsToOrder = selectedCartItems.length > 0 ? selectedCartItems : cart;

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber,
      createdAt: now.toISOString(),
      items: itemsToOrder.map((i) => ({
        productId: i.productId,
        name: i.name,
        weight: i.weight,
        grind: i.grind,
        price: i.price,
        mrp: i.mrp,
        quantity: i.quantity,
        image: i.image,
      })),
      shippingAddress: address,
      paymentMethod,
      paymentStatus: paymentMethod === "razorpay" ? "paid" : "pending",
      razorpayPaymentId: paymentId ?? undefined,
      subtotal,
      discount: totalSavings,
      shippingFee,
      couponCode: appliedCoupon?.code ?? undefined,
      total,
      status: "Order Confirmed",
      estimatedDeliveryDate,
    };

    const snapshotCart = [...itemsToOrder];
    const snapshotCoupon = appliedCoupon?.code;

    setOrders((prev) => [newOrder, ...prev]);
    saveAddress(address);
    // Keep any unchecked/unselected items in cart for later
    setCart((prev) => prev.filter((item) => item.selected === false));
    setAppliedCoupon(null);
    setActiveOrder(newOrder);
    setIsCheckoutOpen(false);

    // Sync order to .NET + PostgreSQL backend asynchronously
    void createOrderOnApi(
      address,
      snapshotCart,
      paymentMethod,
      snapshotCoupon,
      user?.id,
      {
        orderNumber: newOrder.orderNumber,
        paymentStatus: newOrder.paymentStatus === "paid" ? "Paid" : "Pending",
        razorpayPaymentId: paymentId,
        userEmail: user?.email,
      }
    );

    return newOrder;
  };

  const updateLocalOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId || o.orderNumber === orderId ? { ...o, status } : o))
    );
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        selectedCartItems,
        wishlist,
        wishlistProducts,
        catalogProducts,
        savedAddress,
        orders,
        isOrdersLoading,
        appliedCoupon,
        user,
        theme,
        isCartOpen,
        isWishlistOpen,
        isCheckoutOpen,
        isAuthModalOpen,
        isSearchModalOpen,
        isOrdersOpen,
        activeOrder,
        quickViewProduct,
        addToCart,
        buyNow,
        updateQuantity,
        removeFromCart,
        toggleCartItemSelected,
        setAllCartSelected,
        clearCart,
        refreshUserOrders,
        toggleWishlist,
        isInWishlist,
        saveAddress,
        applyCoupon,
        removeCoupon,
        createOrder,
        updateLocalOrderStatus,
        login,
        logout,
        toggleTheme,
        setIsCartOpen,
        setIsWishlistOpen,
        setIsCheckoutOpen,
        setIsAuthModalOpen,
        setIsSearchModalOpen,
        setIsOrdersOpen,
        setActiveOrder,
        setQuickViewProduct,
        totalItemsCount,
        selectedItemsCount,
        subtotal,
        mrpTotal,
        discount,
        couponDiscount,
        shippingFee,
        total,
        totalSavings,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
}
