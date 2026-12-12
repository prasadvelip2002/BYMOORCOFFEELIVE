using System;
using System.Linq;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Dtos;
using BymoorCoffee.Api.Models;
using BymoorCoffee.Api.Services;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly INotificationService _notifications;
        private readonly IShippingService _shipping;
        private readonly IWhatsAppService _whatsApp;

        public OrdersController(
            AppDbContext db,
            INotificationService notifications,
            IShippingService shipping,
            IWhatsAppService whatsApp)
        {
            _db = db;
            _notifications = notifications;
            _shipping = shipping;
            _whatsApp = whatsApp;
        }

        // POST: /api/orders
        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderRequest req)
        {
            if (!ModelState.IsValid || req.Items == null || !req.Items.Any())
            {
                return BadRequest(new { message = "Invalid order data or empty items." });
            }

            // Validate item pricing against PostgreSQL product catalog whenever SKU/product exists
            var dbProducts = await _db.Products.Include(p => p.Variants).ToListAsync();
            var validatedItems = req.Items.Select(i =>
            {
                var qty = Math.Max(1, i.Quantity);
                Guid.TryParse(i.ProductId, out var parsedProdId);
                var matchedProduct = dbProducts.FirstOrDefault(p =>
                    (parsedProdId != Guid.Empty && p.Id == parsedProdId) ||
                    p.Name.Equals(i.Name?.Trim(), StringComparison.OrdinalIgnoreCase));
                var matchedVariant = matchedProduct?.Variants.FirstOrDefault(v =>
                    v.Weight.Equals(i.Weight?.Trim(), StringComparison.OrdinalIgnoreCase));

                var unitPrice = matchedVariant != null ? matchedVariant.Price : Math.Max(1m, i.Price);
                var unitMrp = matchedVariant != null ? matchedVariant.Mrp : Math.Max(unitPrice, i.Mrp);

                return new OrderItem
                {
                    ProductId = matchedProduct?.Id ?? (parsedProdId != Guid.Empty ? parsedProdId : null),
                    Name = matchedProduct?.Name ?? i.Name,
                    Weight = matchedVariant?.Weight ?? i.Weight,
                    Grind = i.Grind,
                    Price = unitPrice,
                    Mrp = unitMrp,
                    Quantity = qty,
                    ImageUrl = i.ImageUrl
                };
            }).ToList();

            var orderNumber = !string.IsNullOrWhiteSpace(req.OrderNumber)
                ? req.OrderNumber.Trim()
                : $"BYM-{DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString()[^6..]}-{new Random().Next(100, 999)}";
            
            decimal subtotal = validatedItems.Sum(i => i.Price * i.Quantity);
            decimal mrpTotal = validatedItems.Sum(i => i.Mrp * i.Quantity);
            decimal itemDiscount = mrpTotal > subtotal ? mrpTotal - subtotal : 0;

            decimal couponDiscount = 0;
            var code = req.CouponCode?.Trim().ToUpperInvariant();
            if (code == "FESTIVE35" && subtotal >= 400)
                couponDiscount = Math.Round(subtotal * 0.10m, MidpointRounding.AwayFromZero);
            else if (code == "FIRSTSIP" && subtotal >= 500)
                couponDiscount = Math.Round(subtotal * 0.15m, MidpointRounding.AwayFromZero);
            else if (code == "CHIKMAGALUR" && subtotal >= 999)
                couponDiscount = Math.Round(subtotal * 0.20m, MidpointRounding.AwayFromZero);

            decimal discount = itemDiscount + couponDiscount;
            bool isTrialOnly = validatedItems.Count > 0 && validatedItems.All(i =>
                !string.IsNullOrEmpty(i.Weight) &&
                i.Weight.Contains("trial", StringComparison.OrdinalIgnoreCase));
            decimal shippingFee = (subtotal >= 499 || isTrialOnly) ? 0 : 50;
            decimal total = Math.Max(0, subtotal - couponDiscount + shippingFee);

            var estDate = DateTime.UtcNow.AddDays(4).ToString("ddd, d MMM");
            Guid? parsedUserId = Guid.TryParse(req.UserId, out var uId) ? uId : null;
            var cleanMethod = (req.PaymentMethod ?? "cod").Trim().ToLowerInvariant();
            var initialPaymentStatus = cleanMethod == "cod"
                ? "Pending"
                : (!string.IsNullOrWhiteSpace(req.RazorpayPaymentId) && req.PaymentStatus == "Paid"
                    ? "Paid"
                    : (req.PaymentStatus == "Verification Pending" ? "Verification Pending" : "Pending"));

            var customerEmail = !string.IsNullOrWhiteSpace(req.UserEmail)
                ? req.UserEmail.Trim().ToLowerInvariant()
                : (req.Address.Email ?? string.Empty).Trim().ToLowerInvariant();

            var order = new Order
            {
                OrderNumber = orderNumber,
                UserId = parsedUserId,
                CustomerName = req.Address.FullName,
                CustomerEmail = customerEmail,
                CustomerPhone = req.Address.Phone,
                ShippingAddressJson = JsonSerializer.Serialize(req.Address),
                Subtotal = subtotal,
                Discount = discount,
                ShippingFee = shippingFee,
                CouponCode = req.CouponCode,
                Total = total,
                PaymentMethod = cleanMethod,
                PaymentStatus = initialPaymentStatus,
                RazorpayPaymentId = req.RazorpayPaymentId,
                OrderStatus = "Order Confirmed",
                EstimatedDeliveryDate = estDate,
                Items = validatedItems
            };

            _db.Orders.Add(order);
            await _db.SaveChangesAsync();
            await _notifications.SendOrderConfirmationAsync(order);

            return Ok(order);
        }

        // GET: /api/orders/{orderNumber}
        [HttpGet("{orderNumber}")]
        public async Task<IActionResult> GetOrderByNumber(string orderNumber)
        {
            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.OrderNumber == orderNumber);

            if (order == null) return NotFound(new { message = "Order not found." });
            return Ok(order);
        }

        // GET: /api/orders/user/{email}
        [HttpGet("user/{email}")]
        public async Task<IActionResult> GetUserOrders(string email)
        {
            var cleanEmail = (email ?? string.Empty).Trim().ToLowerInvariant();
            if (string.IsNullOrEmpty(cleanEmail))
                return Ok(Array.Empty<Order>());

            var matchedUserIds = await _db.Users
                .Where(u => u.Email.ToLower() == cleanEmail)
                .Select(u => u.Id)
                .ToListAsync();

            var orders = await _db.Orders
                .Include(o => o.Items)
                .Where(o =>
                    o.CustomerEmail.ToLower() == cleanEmail ||
                    (o.UserId != null && matchedUserIds.Contains(o.UserId.Value)))
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();

            return Ok(orders);
        }

        // GET: /api/orders (Admin list all)
        [AdminAuthorize]
        [HttpGet]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _db.Orders
                .Include(o => o.Items)
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();

            return Ok(orders);
        }

        // PATCH: /api/orders/{id}/status (Admin update status)
        [AdminAuthorize]
        [HttpPatch("{id:guid}/status")]
        public async Task<IActionResult> UpdateOrderStatus(Guid id, [FromBody] UpdateStatusDto req)
        {
            var order = await _db.Orders.Include(o => o.Items).FirstOrDefaultAsync(o => o.Id == id);
            if (order == null) return NotFound();

            order.OrderStatus = req.Status;
            if (!string.IsNullOrEmpty(req.TrackingNumber)) order.TrackingNumber = req.TrackingNumber;
            if (!string.IsNullOrEmpty(req.CourierPartner)) order.CourierPartner = req.CourierPartner;

            await _db.SaveChangesAsync();
            await _notifications.SendOrderStatusUpdateAsync(order);
            return Ok(order);
        }

        // POST: /api/orders/{id}/dispatch (Admin confirm dispatch + Shiprocket/Delhivery booking + auto WhatsApp tracking notify)
        [AdminAuthorize]
        [HttpPost("{id:guid}/dispatch")]
        public async Task<IActionResult> DispatchOrder(Guid id, [FromBody] DispatchOrderDto req)
        {
            var order = await _db.Orders.Include(o => o.Items).FirstOrDefaultAsync(o => o.Id == id);
            if (order == null) return NotFound(new { message = "Order not found." });

            var booking = await _shipping.CreateOrAttachShipmentAsync(
                order,
                req.CourierPartner,
                req.TrackingNumber);

            if (!string.IsNullOrWhiteSpace(booking.CourierPartner))
                order.CourierPartner = booking.CourierPartner;
            if (!string.IsNullOrWhiteSpace(booking.TrackingNumber))
                order.TrackingNumber = booking.TrackingNumber;

            order.OrderStatus = string.IsNullOrWhiteSpace(req.TargetStatus)
                ? "Dispatched from Chikmagalur"
                : req.TargetStatus.Trim();

            await _db.SaveChangesAsync();

            var trackingUrl = !string.IsNullOrWhiteSpace(req.CustomTrackingUrl)
                ? req.CustomTrackingUrl.Trim()
                : _shipping.BuildTrackingUrl(order.CourierPartner, order.TrackingNumber, req.FrontendBaseUrl);

            await _notifications.SendOrderStatusUpdateAsync(order);
            var waResult = await _whatsApp.SendDispatchNotificationAsync(order, trackingUrl);

            return Ok(new
            {
                order,
                trackingUrl,
                courierAutoBooked = booking.CourierAutoBooked,
                bookingNote = booking.Note,
                whatsAppAutoSent = waResult.AutoSent,
                whatsAppRedirectUrl = waResult.WhatsAppUrl
            });
        }
    }

    public class UpdateStatusDto
    {
        public string Status { get; set; } = string.Empty;
        public string? TrackingNumber { get; set; }
        public string? CourierPartner { get; set; }
    }

    public class DispatchOrderDto
    {
        public string? CourierPartner { get; set; }
        public string? TrackingNumber { get; set; }
        public string? CustomTrackingUrl { get; set; }
        public string? TargetStatus { get; set; }
        public string? FrontendBaseUrl { get; set; }
    }
}
