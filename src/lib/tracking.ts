export const COURIER_PARTNERS = [
  { value: "auto", label: "Auto (Shiprocket / Delhivery API)" },
  { value: "Delhivery", label: "Delhivery" },
  { value: "Shiprocket", label: "Shiprocket" },
  { value: "BlueDart", label: "BlueDart" },
  { value: "DTDC", label: "DTDC" },
  { value: "India Post", label: "India Post" },
] as const;

export function getCourierTrackingUrl(
  courierPartner?: string | null,
  trackingNumber?: string | null
): string | null {
  const awb = trackingNumber?.trim();
  if (!awb) return null;

  const partner = (courierPartner ?? "").toLowerCase();
  if (partner.includes("delhivery")) {
    return `https://www.delhivery.com/track/package/${encodeURIComponent(awb)}`;
  }
  if (partner.includes("shiprocket")) {
    return `https://shiprocket.co/tracking/${encodeURIComponent(awb)}`;
  }
  if (partner.includes("bluedart")) {
    return `https://www.bluedart.com/tracking/${encodeURIComponent(awb)}`;
  }
  if (partner.includes("dtdc")) {
    return `https://www.dtdc.in/tracking/tracking_results.asp?Ttype=awb_no&strCnno=${encodeURIComponent(awb)}`;
  }
  if (partner.includes("india post")) {
    return "https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx";
  }

  return `https://shiprocket.co/tracking/${encodeURIComponent(awb)}`;
}

export function buildCustomerDispatchWhatsAppUrl(params: {
  customerPhone: string;
  customerName: string;
  orderNumber: string;
  total: number;
  orderStatus: string;
  estimatedDeliveryDate: string;
  courierPartner?: string | null | undefined;
  trackingNumber?: string | null | undefined;
  customTrackingUrl?: string | null | undefined;
}): string {
  const digits = params.customerPhone.replace(/\D/g, "").slice(-10);
  const trackingUrl =
    params.customTrackingUrl ||
    getCourierTrackingUrl(params.courierPartner, params.trackingNumber) ||
    `${typeof window !== "undefined" ? window.location.origin : "https://bymoorcoffee.com"}/orders`;

  const courierLine = params.courierPartner ? `\nCourier Partner: ${params.courierPartner}` : "";
  const awbLine = params.trackingNumber ? `\nAWB Tracking ID: ${params.trackingNumber}` : "";

  const message =
    `Namaskara ${params.customerName}! ☕\n\n` +
    `Your Bymoor Coffee order *#${params.orderNumber}* (₹${params.total}) is *${params.orderStatus}*!` +
    courierLine +
    awbLine +
    `\nEstimated Delivery: ${params.estimatedDeliveryDate}` +
    `\n\nTrack your parcel live:\n${trackingUrl}`;

  return `https://wa.me/91${digits}?text=${encodeURIComponent(message)}`;
}
