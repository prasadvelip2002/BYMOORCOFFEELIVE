using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using BymoorCoffee.Api.Models;

namespace BymoorCoffee.Api.Services
{
    public record ShipmentBookingResult(
        bool CourierAutoBooked,
        string? CourierPartner,
        string? TrackingNumber,
        string Note);

    public record WhatsAppDispatchResult(
        bool AutoSent,
        string WhatsAppUrl,
        string MessageText);

    public interface IShippingService
    {
        Task<ShipmentBookingResult> CreateOrAttachShipmentAsync(
            Order order,
            string? requestedCourier,
            string? requestedTrackingNumber);

        string BuildTrackingUrl(string? courierPartner, string? trackingNumber, string? frontendBaseUrl = null);
    }

    public interface IWhatsAppService
    {
        Task<WhatsAppDispatchResult> SendDispatchNotificationAsync(Order order, string trackingUrl);
    }

    public class ShippingService : IShippingService
    {
        private readonly IHttpClientFactory _httpFactory;
        private readonly IConfiguration _config;

        public ShippingService(IHttpClientFactory httpFactory, IConfiguration config)
        {
            _httpFactory = httpFactory;
            _config = config;
        }

        public string BuildTrackingUrl(string? courierPartner, string? trackingNumber, string? frontendBaseUrl = null)
        {
            var awb = trackingNumber?.Trim();
            var fallbackBase = string.IsNullOrWhiteSpace(frontendBaseUrl)
                ? "https://bymoorcoffee.com"
                : frontendBaseUrl.TrimEnd('/');

            if (string.IsNullOrWhiteSpace(awb))
            {
                return $"{fallbackBase}/orders";
            }

            var partner = (courierPartner ?? "").Trim().ToLowerInvariant();
            if (partner.Contains("delhivery"))
                return $"https://www.delhivery.com/track/package/{Uri.EscapeDataString(awb)}";
            if (partner.Contains("shiprocket"))
                return $"https://shiprocket.co/tracking/{Uri.EscapeDataString(awb)}";
            if (partner.Contains("bluedart"))
                return $"https://www.bluedart.com/tracking/{Uri.EscapeDataString(awb)}";
            if (partner.Contains("dtdc"))
                return $"https://www.dtdc.in/tracking/tracking_results.asp?Ttype=awb_no&strCnno={Uri.EscapeDataString(awb)}";
            if (partner.Contains("india post"))
                return "https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx";

            return $"https://shiprocket.co/tracking/{Uri.EscapeDataString(awb)}";
        }

        public async Task<ShipmentBookingResult> CreateOrAttachShipmentAsync(
            Order order,
            string? requestedCourier,
            string? requestedTrackingNumber)
        {
            // 1. If admin explicitly supplied an AWB / tracking number, attach immediately
            if (!string.IsNullOrWhiteSpace(requestedTrackingNumber))
            {
                var courier = string.IsNullOrWhiteSpace(requestedCourier) || requestedCourier == "auto"
                    ? "Delhivery"
                    : requestedCourier.Trim();
                return new ShipmentBookingResult(false, courier, requestedTrackingNumber.Trim(), "Manual AWB attached");
            }

            // 2. If Shiprocket API credentials are configured, create order via Shiprocket API
            var srEmail = _config["Shipping:ShiprocketEmail"];
            var srPass = _config["Shipping:ShiprocketPassword"];
            var preferredProvider = (_config["Shipping:Provider"] ?? requestedCourier ?? "").Trim().ToLowerInvariant();

            if (!string.IsNullOrWhiteSpace(srEmail) && !string.IsNullOrWhiteSpace(srPass) &&
                (string.IsNullOrEmpty(preferredProvider) || preferredProvider.Contains("shiprocket") || preferredProvider == "auto"))
            {
                var srResult = await TryCreateShiprocketOrderAsync(order, srEmail, srPass);
                if (srResult != null) return srResult;
            }

            // 3. If Delhivery API token is configured, fetch waybill + create manifest
            var delhiveryToken = _config["Shipping:DelhiveryToken"];
            if (!string.IsNullOrWhiteSpace(delhiveryToken) &&
                (string.IsNullOrEmpty(preferredProvider) || preferredProvider.Contains("delhivery") || preferredProvider == "auto"))
            {
                var dlResult = await TryCreateDelhiveryShipmentAsync(order, delhiveryToken);
                if (dlResult != null) return dlResult;
            }

            // 4. Preserve existing AWB/courier if order already had one, otherwise mark courier partner if selected
            var finalCourier = !string.IsNullOrWhiteSpace(requestedCourier) && requestedCourier != "auto"
                ? requestedCourier.Trim()
                : order.CourierPartner;

            return new ShipmentBookingResult(
                false,
                finalCourier,
                order.TrackingNumber,
                "Dispatched (no Shiprocket/Delhivery API keys configured yet)");
        }

        private async Task<ShipmentBookingResult?> TryCreateShiprocketOrderAsync(Order order, string email, string password)
        {
            try
            {
                var client = _httpFactory.CreateClient();
                var loginRes = await client.PostAsync(
                    "https://apiv2.shiprocket.in/v1/external/auth/login",
                    new StringContent(JsonSerializer.Serialize(new { email, password }), Encoding.UTF8, "application/json"));

                if (!loginRes.IsSuccessStatusCode) return null;

                using var loginDoc = JsonDocument.Parse(await loginRes.Content.ReadAsStringAsync());
                var token = loginDoc.RootElement.TryGetProperty("token", out var tokEl) ? tokEl.GetString() : null;
                if (string.IsNullOrWhiteSpace(token)) return null;

                var addr = ParseAddress(order.ShippingAddressJson);
                var payload = new
                {
                    order_id = order.OrderNumber,
                    order_date = order.CreatedAt.ToString("yyyy-MM-dd HH:mm"),
                    pickup_location = _config["Shipping:ShiprocketPickupLocation"] ?? "Primary",
                    billing_customer_name = order.CustomerName,
                    billing_last_name = "",
                    billing_address = $"{addr.FlatHouse}, {addr.StreetArea}".Trim(',', ' '),
                    billing_city = addr.City,
                    billing_pincode = addr.Pincode,
                    billing_state = addr.State,
                    billing_country = "India",
                    billing_email = string.IsNullOrWhiteSpace(order.CustomerEmail) ? "orders@bymoorcoffee.com" : order.CustomerEmail,
                    billing_phone = order.CustomerPhone.Length >= 10 ? order.CustomerPhone[^10..] : order.CustomerPhone,
                    shipping_is_billing = true,
                    order_items = order.Items.Select(i => new
                    {
                        name = $"{i.Name} ({i.Weight})",
                        sku = $"{i.Name.Replace(" ", "-").ToUpperInvariant()}-{i.Weight.Replace(" ", "").ToUpperInvariant()}",
                        units = Math.Max(1, i.Quantity),
                        selling_price = i.Price
                    }),
                    payment_method = order.PaymentMethod.Equals("cod", StringComparison.OrdinalIgnoreCase) ? "COD" : "Prepaid",
                    sub_total = order.Total,
                    length = 22,
                    breadth = 16,
                    height = 10,
                    weight = 0.5
                };

                var req = new HttpRequestMessage(HttpMethod.Post, "https://apiv2.shiprocket.in/v1/external/orders/create/adhoc");
                req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
                req.Content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");

                var createRes = await client.SendAsync(req);
                if (!createRes.IsSuccessStatusCode) return null;

                using var createDoc = JsonDocument.Parse(await createRes.Content.ReadAsStringAsync());
                var awb = createDoc.RootElement.TryGetProperty("awb_code", out var awbEl) ? awbEl.GetString() : null;
                var shipmentId = createDoc.RootElement.TryGetProperty("shipment_id", out var sidEl) ? sidEl.ToString() : null;
                var courierName = createDoc.RootElement.TryGetProperty("courier_name", out var cnEl) && !string.IsNullOrWhiteSpace(cnEl.GetString())
                    ? cnEl.GetString()
                    : "Shiprocket";

                return new ShipmentBookingResult(
                    true,
                    courierName,
                    !string.IsNullOrWhiteSpace(awb) ? awb : shipmentId,
                    "Auto-booked via Shiprocket API");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[Shiprocket Notice]: {ex.Message}");
                return null;
            }
        }

        private async Task<ShipmentBookingResult?> TryCreateDelhiveryShipmentAsync(Order order, string token)
        {
            try
            {
                var client = _httpFactory.CreateClient();
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Token", token);

                var waybillRes = await client.GetAsync("https://track.delhivery.com/waybill/api/bulk/json/?count=1");
                if (!waybillRes.IsSuccessStatusCode) return null;
                var waybillRaw = (await waybillRes.Content.ReadAsStringAsync()).Trim('"', ' ', '\n', '\r', '[', ']');
                if (string.IsNullOrWhiteSpace(waybillRaw)) return null;

                var addr = ParseAddress(order.ShippingAddressJson);
                var manifestObj = new
                {
                    pickup_location = new
                    {
                        name = _config["Shipping:DelhiveryPickupLocation"] ?? "Bymoor Chikmagalur Roastery"
                    },
                    shipments = new[]
                    {
                        new
                        {
                            name = order.CustomerName,
                            add = $"{addr.FlatHouse}, {addr.StreetArea}".Trim(',', ' '),
                            pin = addr.Pincode,
                            city = addr.City,
                            state = addr.State,
                            country = "India",
                            phone = order.CustomerPhone.Length >= 10 ? order.CustomerPhone[^10..] : order.CustomerPhone,
                            order = order.OrderNumber,
                            payment_mode = order.PaymentMethod.Equals("cod", StringComparison.OrdinalIgnoreCase) ? "COD" : "Prepaid",
                            cod_amount = order.PaymentMethod.Equals("cod", StringComparison.OrdinalIgnoreCase) ? order.Total : 0m,
                            waybill = waybillRaw,
                            products_desc = string.Join(", ", order.Items.Select(i => $"{i.Name} x{i.Quantity}"))
                        }
                    }
                };

                var form = new Dictionary<string, string>
                {
                    { "format", "json" },
                    { "data", JsonSerializer.Serialize(manifestObj) }
                };

                var cmuRes = await client.PostAsync("https://track.delhivery.com/api/cmu/create.json", new FormUrlEncodedContent(form));
                if (!cmuRes.IsSuccessStatusCode) return null;

                return new ShipmentBookingResult(true, "Delhivery", waybillRaw, "Auto-booked via Delhivery API");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[Delhivery Notice]: {ex.Message}");
                return null;
            }
        }

        private static (string FlatHouse, string StreetArea, string City, string State, string Pincode) ParseAddress(string json)
        {
            try
            {
                using var doc = JsonDocument.Parse(json);
                var r = doc.RootElement;
                string GetProp(string name)
                {
                    foreach (var prop in r.EnumerateObject())
                    {
                        if (prop.Name.Equals(name, StringComparison.OrdinalIgnoreCase))
                            return prop.Value.GetString() ?? "";
                    }
                    return "";
                }
                return (GetProp("flatHouse"), GetProp("streetArea"), GetProp("city"), GetProp("state"), GetProp("pincode"));
            }
            catch
            {
                return ("", "", "Bengaluru", "Karnataka", "560001");
            }
        }
    }

    public class WhatsAppService : IWhatsAppService
    {
        private readonly IHttpClientFactory _httpFactory;
        private readonly IConfiguration _config;

        public WhatsAppService(IHttpClientFactory httpFactory, IConfiguration config)
        {
            _httpFactory = httpFactory;
            _config = config;
        }

        public async Task<WhatsAppDispatchResult> SendDispatchNotificationAsync(Order order, string trackingUrl)
        {
            var digits = new string(order.CustomerPhone.Where(char.IsDigit).ToArray());
            var phone10 = digits.Length >= 10 ? digits[^10..] : digits;
            var e164 = $"91{phone10}";

            var courierLine = !string.IsNullOrWhiteSpace(order.CourierPartner)
                ? $"\nCourier Partner: {order.CourierPartner}"
                : "";
            var awbLine = !string.IsNullOrWhiteSpace(order.TrackingNumber)
                ? $"\nAWB Tracking ID: {order.TrackingNumber}"
                : "";

            var messageText =
                $"Namaskara {order.CustomerName}! ☕\n\n" +
                $"Your Bymoor Coffee order *#{order.OrderNumber}* (₹{order.Total:N0}) has been *{order.OrderStatus}* from Chikmagalur!" +
                courierLine +
                awbLine +
                $"\nEstimated Delivery: {order.EstimatedDeliveryDate}" +
                $"\n\nTrack your parcel live:\n{trackingUrl}";

            var waRedirectUrl = $"https://wa.me/{e164}?text={Uri.EscapeDataString(messageText)}";

            var accessToken = _config["WhatsApp:AccessToken"];
            var phoneNumberId = _config["WhatsApp:PhoneNumberId"];
            if (!string.IsNullOrWhiteSpace(accessToken) && !string.IsNullOrWhiteSpace(phoneNumberId))
            {
                try
                {
                    var client = _httpFactory.CreateClient();
                    var req = new HttpRequestMessage(
                        HttpMethod.Post,
                        $"https://graph.facebook.com/v20.0/{phoneNumberId}/messages");
                    req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
                    var body = new
                    {
                        messaging_product = "whatsapp",
                        to = e164,
                        type = "text",
                        text = new { preview_url = true, body = messageText }
                    };
                    req.Content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");
                    var res = await client.SendAsync(req);
                    if (res.IsSuccessStatusCode)
                    {
                        return new WhatsAppDispatchResult(true, waRedirectUrl, messageText);
                    }
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"[WhatsApp Cloud Notice]: {ex.Message}");
                }
            }

            return new WhatsAppDispatchResult(false, waRedirectUrl, messageText);
        }
    }
}
