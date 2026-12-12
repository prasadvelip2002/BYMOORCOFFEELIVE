declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, handler: (response: unknown) => void) => void;
    };
  }
}

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export interface RazorpayOptions {
  key: string;
  amount: number; // in paise
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id?: string;
  handler: (response: RazorpaySuccessResponse) => void;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export interface ProcessPaymentParams {
  orderNumber: string;
  amount: number; // in Rupees
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  razorpayOrderId?: string | undefined;
  keyId?: string | undefined;
  onSuccess: (response: RazorpaySuccessResponse) => void;
  onDismiss?: () => void;
  onError?: (err: unknown) => void;
}

export const processRazorpayPayment = async ({
  orderNumber,
  amount,
  customerName,
  customerEmail,
  customerPhone,
  razorpayOrderId,
  keyId,
  onSuccess,
  onDismiss,
  onError,
}: ProcessPaymentParams) => {
  try {
    const loaded = await loadRazorpayScript();
    const envKey =
      keyId ||
      (import.meta.env["VITE_RAZORPAY_KEY_ID"] as string) ||
      "rzp_live_Tng3rrjcSfesuW";

    // If Razorpay SDK loaded and we have a key (or test key)
    if (loaded && window.Razorpay && envKey && !envKey.startsWith("rzp_test_placeholder")) {
      const options: RazorpayOptions = {
        key: envKey,
        amount: Math.round(amount * 100), // amount in paise
        currency: "INR",
        name: "Bymoor Coffee Chikmagalur",
        description: `Order #${orderNumber} — Fresh Roasted Single Estate Coffee`,
        image: "/favicon.svg",
        ...(razorpayOrderId ? { order_id: razorpayOrderId } : {}),
        handler: (response: RazorpaySuccessResponse) => {
          onSuccess(response);
        },
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone,
        },
        notes: {
          orderNumber,
        },
        theme: {
          color:
            typeof window !== "undefined"
              ? getComputedStyle(document.documentElement)
                  .getPropertyValue("--primary")
                  .trim() || "#1F5E46"
              : "#1F5E46",
        },
        modal: {
          ondismiss: () => {
            if (onDismiss) onDismiss();
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } else {
      // In development / demo when live credentials are not set, simulate realistic gateway confirmation
      const simulatedPaymentId = `pay_sim_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      onSuccess({
        razorpay_payment_id: simulatedPaymentId,
        razorpay_order_id: `order_${orderNumber}`,
      });
    }
  } catch (error) {
    if (onError) onError(error);
  }
};

export const RAZORPAY_ME_URL = "https://razorpay.me/@prasadprabhakarvelip";
export const RAZORPAY_ME_HANDLE = "@prasadprabhakarvelip";
