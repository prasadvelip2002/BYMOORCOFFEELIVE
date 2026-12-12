import React, { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import type { DeliveryAddress } from "@/types/ecommerce";
import { processRazorpayPayment, RAZORPAY_ME_URL } from "@/lib/razorpay";
import {
  createRazorpayOrderOnApi,
  verifyRazorpayPaymentOnApi,
} from "@/lib/api";
import {
  X,
  MapPin,
  CheckCircle2,
  CreditCard,
  Banknote,
  ShieldCheck,
  Truck,
  ArrowRight,
  ArrowLeft,
  Lock,
  Phone,
  User,
  Home,
  Building,
  Loader2,
  Smartphone,
  ExternalLink,
  QrCode,
  Trash2,
  Plus,
  Minus,
} from "lucide-react";
import { toast } from "sonner";

const INDIAN_STATES = [
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Andhra Pradesh",
  "Telangana",
  "Maharashtra",
  "Goa",
  "Delhi",
  "Gujarat",
  "Rajasthan",
  "West Bengal",
  "Punjab",
  "Haryana",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Odisha",
  "Bihar",
  "Assam",
  "Other",
];

export function CheckoutModal() {
  const {
    cart,
    selectedCartItems,
    selectedItemsCount,
    isCheckoutOpen,
    setIsCheckoutOpen,
    savedAddress,
    saveAddress,
    updateQuantity,
    removeFromCart,
    toggleCartItemSelected,
    setAllCartSelected,
    subtotal,
    mrpTotal,
    discount,
    couponDiscount,
    shippingFee,
    total,
    totalSavings,
    appliedCoupon,
    user,
    createOrder,
  } = useShop();

  const allSelected = cart.length > 0 && selectedCartItems.length === cart.length;

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Address, 2: Summary, 3: Payment
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "razorpay_link" | "cod">("razorpay");

  const [formData, setFormData] = useState<DeliveryAddress>({
    fullName: "",
    phone: "",
    alternatePhone: "",
    email: "",
    pincode: "",
    flatHouse: "",
    streetArea: "",
    landmark: "",
    city: "",
    state: "Karnataka",
    addressType: "home",
  });

  useEffect(() => {
    if (savedAddress) {
      setFormData(savedAddress);
    } else if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
      }));
    }
  }, [savedAddress, user]);

  if (!isCheckoutOpen) return null;

  if (!user) {
    return null;
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.fullName.trim()) {
      toast.error("Please enter your full name");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    if (!formData.pincode.trim() || formData.pincode.length !== 6) {
      toast.error("Please enter a valid 6-digit Pincode");
      return;
    }
    if (!formData.flatHouse.trim() || !formData.streetArea.trim()) {
      toast.error("Please enter complete delivery address details");
      return;
    }
    if (!formData.city.trim()) {
      toast.error("Please enter your city");
      return;
    }

    saveAddress(formData);
    setStep(2);
  };

  const handlePaymentSubmit = async () => {
    if (selectedCartItems.length === 0) {
      toast.error("Please select at least 1 item to pay");
      return;
    }

    setIsProcessing(true);

    if (paymentMethod === "razorpay") {
      const tempOrderNumber = `BYM-${Date.now().toString().slice(-6)}`;
      const rzpOrder = await createRazorpayOrderOnApi(total, tempOrderNumber);

      await processRazorpayPayment({
        orderNumber: tempOrderNumber,
        amount: total,
        customerName: formData.fullName,
        customerEmail: formData.email || "customer@bymoorcoffee.com",
        customerPhone: formData.phone,
        razorpayOrderId: rzpOrder?.orderId,
        keyId: rzpOrder?.keyId,
        onSuccess: async (response) => {
          if (
            response.razorpay_order_id &&
            response.razorpay_signature
          ) {
            await verifyRazorpayPaymentOnApi(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature,
              tempOrderNumber
            );
          }
          setIsProcessing(false);
          const placedOrder = createOrder(
            formData,
            "razorpay",
            response.razorpay_payment_id
          );
          toast.success("Payment Received & Order Confirmed!", {
            description: `Order #${placedOrder.orderNumber}`,
          });
        },
        onDismiss: () => {
          setIsProcessing(false);
          toast.info("Payment was cancelled. You can retry anytime.");
        },
        onError: (err) => {
          setIsProcessing(false);
          console.error(err);
          toast.error("Payment failed. Please try again or choose Cash on Delivery.");
        },
      });
    } else if (paymentMethod === "razorpay_link") {
      // Direct Razorpay.me Payment
      const paymentRefId = `pay_link_${Date.now()}`;
      try {
        window.open(RAZORPAY_ME_URL, "_blank");
      } catch {
        // Fallback if popup blocked
      }
      setIsProcessing(false);
      const placedOrder = createOrder(formData, "razorpay_link", paymentRefId);
      toast.success("Order Placed! Please complete payment on Razorpay.me 🎉", {
        description: `Order #${placedOrder.orderNumber} · Amount: ₹${total}`,
      });
    } else {
      // Cash on Delivery
      setTimeout(() => {
        setIsProcessing(false);
        const placedOrder = createOrder(formData, "cod");
        toast.success("Order Placed Successfully! (Cash on Delivery)", {
          description: `Order #${placedOrder.orderNumber}`,
        });
      }, 700);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity"
        onClick={() => {
          if (!isProcessing) setIsCheckoutOpen(false);
        }}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border">
          {/* Header */}
          <div className="shrink-0 flex items-center justify-between border-b border-border bg-background px-5 sm:px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Lock className="size-4" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">Secure Checkout</h3>
                <p className="text-xs text-muted-foreground">
                  Bymoor Chikmagalur Coffee pan-India fulfillment
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCheckoutOpen(false)}
              disabled={isProcessing}
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-50"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Flipkart-like Step Progress */}
          <div className="shrink-0 grid grid-cols-3 border-b border-border bg-espresso/5 text-xs font-semibold">
            <button
              onClick={() => !isProcessing && setStep(1)}
              className={`flex items-center justify-center gap-2 py-3 px-2 border-b-2 transition-all ${
                step === 1
                  ? "border-accent text-accent bg-accent/5"
                  : step > 1
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <span className="flex size-5 items-center justify-center rounded-full border border-current text-[0.65rem]">
                {step > 1 ? "✓" : "1"}
              </span>
              <span className="hidden sm:inline">Delivery Address</span>
              <span className="sm:hidden">Address</span>
            </button>

            <button
              onClick={() => !isProcessing && savedAddress && setStep(2)}
              disabled={!savedAddress}
              className={`flex items-center justify-center gap-2 py-3 px-2 border-b-2 transition-all ${
                step === 2
                  ? "border-accent text-accent bg-accent/5"
                  : step > 2
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-muted-foreground opacity-60"
              }`}
            >
              <span className="flex size-5 items-center justify-center rounded-full border border-current text-[0.65rem]">
                {step > 2 ? "✓" : "2"}
              </span>
              <span className="hidden sm:inline">Order Summary</span>
              <span className="sm:hidden">Summary</span>
            </button>

            <button
              onClick={() => !isProcessing && savedAddress && setStep(3)}
              disabled={!savedAddress}
              className={`flex items-center justify-center gap-2 py-3 px-2 border-b-2 transition-all ${
                step === 3
                  ? "border-accent text-accent bg-accent/5"
                  : "border-transparent text-muted-foreground opacity-60"
              }`}
            >
              <span className="flex size-5 items-center justify-center rounded-full border border-current text-[0.65rem]">
                3
              </span>
              <span>Payment</span>
            </button>
          </div>

          <div className="overflow-y-auto flex-1">

          {/* Step 1: Delivery Address */}
          {step === 1 && (
            <form onSubmit={handleAddressSubmit} className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base font-bold flex items-center gap-2">
                  <MapPin className="size-4 text-accent" /> Enter Delivery Address
                </h4>
                <span className="text-xs text-muted-foreground">Deliver to pan-India</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="size-4 absolute left-3 top-3 text-muted-foreground" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Ramesh Hegde"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    10-Digit Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="size-4 absolute left-3 top-3 text-muted-foreground" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    Email Address (For Invoice)
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. ramesh@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    6-Digit Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    maxLength={6}
                    placeholder="e.g. 577101 or 560001"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    Flat, House no., Building, Company, Apartment *
                  </label>
                  <input
                    type="text"
                    name="flatHouse"
                    required
                    placeholder="Flat 302, Coffee Blossom Apts"
                    value={formData.flatHouse}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    Area, Street, Sector, Village *
                  </label>
                  <input
                    type="text"
                    name="streetArea"
                    required
                    placeholder="MG Road, Indira Nagar"
                    value={formData.streetArea}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    Town / City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="e.g. Bengaluru / Chikmagalur"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-muted-foreground">
                    State *
                  </label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background py-2.5 px-3 text-sm focus:border-accent focus:outline-none"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Address Type */}
              <div className="pt-2">
                <label className="block text-xs font-semibold mb-2 text-muted-foreground">
                  Address Type
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                    <input
                      type="radio"
                      name="addressType"
                      value="home"
                      checked={formData.addressType === "home"}
                      onChange={() =>
                        setFormData((p) => ({ ...p, addressType: "home" }))
                      }
                      className="accent-accent"
                    />
                    <Home className="size-3.5 text-muted-foreground" /> Home (All Day Delivery)
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                    <input
                      type="radio"
                      name="addressType"
                      value="work"
                      checked={formData.addressType === "work"}
                      onChange={() =>
                        setFormData((p) => ({ ...p, addressType: "work" }))
                      }
                      className="accent-accent"
                    />
                    <Building className="size-3.5 text-muted-foreground" /> Work (10 AM - 6 PM)
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground hover:bg-secondary transition-colors"
                >
                  <span>Deliver Here & Continue</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Order Summary */}
          {step === 2 && (
            <div className="p-4 sm:p-6 space-y-5">
              {/* Deliver to card */}
              <div className="flex items-start justify-between p-3.5 rounded-2xl border border-border bg-background">
                <div className="text-xs space-y-0.5">
                  <div className="flex items-center gap-2 font-bold text-foreground text-sm">
                    <span>Deliver to: {formData.fullName}</span>
                    <span className="rounded-full bg-secondary/15 dark:bg-gold/15 px-2 py-0.5 text-[0.65rem] text-secondary dark:text-gold font-semibold uppercase">
                      {formData.addressType}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {formData.flatHouse}, {formData.streetArea}, {formData.city},{" "}
                    {formData.state} - {formData.pincode}
                  </p>
                  <p className="text-muted-foreground font-medium">
                    Mobile: +91 {formData.phone}
                  </p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-secondary dark:text-gold hover:underline shrink-0"
                >
                  Change
                </button>
              </div>

              {/* Select / Unselect / Remove Items Header */}
              <div className="flex items-center justify-between rounded-xl border border-border bg-muted/45 px-3.5 py-2 text-xs">
                <label className="flex items-center gap-2 font-semibold text-foreground cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => setAllCartSelected(e.target.checked)}
                    className="size-4 rounded accent-primary cursor-pointer"
                  />
                  <span>
                    Select items to pay ({selectedCartItems.length}/{cart.length})
                  </span>
                </label>
                <span className="text-[0.68rem] text-muted-foreground hidden sm:inline">
                  Unchecked items remain in Cart
                </span>
              </div>

              {/* Items List with Checkboxes, Qty & Delete */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const isSelected = item.selected !== false;
                  return (
                  <div
                    key={item.cartItemId}
                    className={`flex items-center gap-2.5 sm:gap-3 p-2.5 rounded-xl border text-xs transition-all ${
                      isSelected
                        ? "border-border bg-card"
                        : "border-border/50 bg-muted/30 opacity-60"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleCartItemSelected(item.cartItemId)}
                      aria-label={`Select ${item.name}`}
                      className="size-4 rounded accent-primary cursor-pointer shrink-0"
                    />
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-12 sm:size-14 rounded-lg object-cover border border-border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="font-semibold text-foreground truncate">
                          {item.name}
                        </h5>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-muted-foreground hover:text-destructive transition-colors shrink-0 p-0.5"
                          title="Remove from cart"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                      <p className="text-muted-foreground text-[0.7rem] truncate">
                        {item.weight} • {item.grind}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <div className="flex items-center border border-border rounded-full bg-background">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            aria-label="Decrease quantity"
                            className="size-6 flex items-center justify-center text-muted-foreground hover:text-foreground rounded-l-full"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-6 text-center text-[0.72rem] font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            aria-label="Increase quantity"
                            className="size-6 flex items-center justify-center text-muted-foreground hover:text-foreground rounded-r-full"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-bold text-foreground">
                            ₹{item.price * item.quantity}
                          </span>
                          <span className="text-[0.68rem] text-muted-foreground line-through">
                            ₹{item.mrp * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>

              {/* Price Details */}
              <div className="rounded-2xl border border-border bg-background p-4 space-y-2 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Price ({selectedItemsCount} selected items)</span>
                  <span className="line-through">₹{mrpTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-accent font-semibold">
                    <span>Coupon Savings</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>
                    {shippingFee === 0 ? (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        FREE
                      </span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-bold text-sm text-foreground">
                  <span>Total Amount</span>
                  <span className="font-display text-base text-secondary dark:text-gold">₹{total}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="size-3.5" /> Back to Address
                </button>
                <button
                  type="button"
                  disabled={selectedItemsCount === 0}
                  onClick={() => setStep(3)}
                  className="flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span>
                    {selectedItemsCount === 0
                      ? "Select at least 1 item"
                      : `Continue to Payment (${selectedItemsCount})`}
                  </span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="p-4 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-base font-bold flex items-center gap-2">
                  <CreditCard className="size-4 text-accent" /> Select Payment Method
                </h4>
                <div className="flex items-center gap-1 text-xs font-bold text-secondary dark:text-gold">
                  <span>Amount to Pay:</span>
                  <span className="font-display text-base">₹{total}</span>
                </div>
              </div>

              {/* Payment Options */}
              <div className="space-y-3">
                {/* Razorpay Option */}
                <label
                  className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === "razorpay"
                      ? "border-accent bg-accent/5 ring-1 ring-accent"
                      : "border-border bg-background hover:border-accent/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay"
                    checked={paymentMethod === "razorpay"}
                    onChange={() => setPaymentMethod("razorpay")}
                    className="mt-1 accent-accent"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground">
                        Razorpay Secure Gateway (Recommended)
                      </span>
                      <span className="rounded bg-accent/20 px-2 py-0.5 text-[0.65rem] font-bold text-accent uppercase">
                        Instant
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      UPI (Google Pay, PhonePe, Paytm), Credit & Debit Cards, Net Banking, EMI, Wallets.
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-[0.7rem] text-emerald-600 dark:text-emerald-400 font-medium">
                      <ShieldCheck className="size-3.5" /> In-Site Popup · 256-bit Encrypted · RBI Approved
                    </div>
                  </div>
                </label>

                {/* Razorpay.me Direct UPI Link Option */}
                <label
                  className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === "razorpay_link"
                      ? "border-accent bg-accent/5 ring-1 ring-accent"
                      : "border-border bg-background hover:border-accent/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay_link"
                    checked={paymentMethod === "razorpay_link"}
                    onChange={() => setPaymentMethod("razorpay_link")}
                    className="mt-1 accent-accent"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground flex items-center gap-1.5">
                        <Smartphone className="size-4 text-accent" />
                        Bymoor Verified UPI Payment Link
                      </span>
                      <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[0.65rem] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                        KYC Verified
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Pay directly via Google Pay, PhonePe, Paytm or BHIM UPI on our verified Razorpay merchant page.
                    </p>
                  </div>
                </label>

                {/* Cash on Delivery Option */}
                <label
                  className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === "cod"
                      ? "border-accent bg-accent/5 ring-1 ring-accent"
                      : "border-border bg-background hover:border-accent/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="mt-1 accent-accent"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground">
                        Cash on Delivery (COD)
                      </span>
                      <Banknote className="size-4 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Pay via Cash or UPI QR Code directly to the delivery courier upon doorstep package arrival.
                    </p>
                  </div>
                </label>
              </div>

              {/* Delivery guarantee info */}
              <div className="rounded-xl bg-espresso/5 border border-border p-3 text-xs flex items-center gap-3">
                <Truck className="size-5 text-accent shrink-0" />
                <div className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Express Pan-India Shipping:</span>{" "}
                  Your freshly roasted beans will be sealed and dispatched directly from our Chikmagalur estate facility.
                </div>
              </div>

              {/* Pay Now Button */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={isProcessing}
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground disabled:opacity-50"
                >
                  <ArrowLeft className="size-3.5" /> Back to Summary
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handlePaymentSubmit}
                  className="flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-secondary transition-all shadow-md disabled:opacity-75"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Processing Payment...</span>
                    </>
                  ) : paymentMethod === "razorpay" ? (
                    <>
                      <span>Pay ₹{total} via Razorpay Gateway</span>
                      <ArrowRight className="size-4" />
                    </>
                  ) : paymentMethod === "razorpay_link" ? (
                    <>
                      <span>Pay ₹{total} via Bymoor UPI Link</span>
                      <ExternalLink className="size-4" />
                    </>
                  ) : (
                    <>
                      <span>Confirm COD Order (₹{total})</span>
                      <CheckCircle2 className="size-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
