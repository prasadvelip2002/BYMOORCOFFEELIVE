using System;
using System.Linq;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Dtos;
using BymoorCoffee.Api.Models;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _db;

        public OrdersController(AppDbContext db)
        {
            _db = db;
        }

        // POST: /api/orders
        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderRequest req)
        {
            if (!ModelState.IsValid || req.Items == null || !req.Items.Any())
            {
                return BadRequest(new { message = "Invalid order data or empty items." });
            }

            var orderNumber = !string.IsNullOrWhiteSpace(req.OrderNumber)
                ? req.OrderNumber.Trim()
                : $"BYM-{DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString()[^6..]}-{new Random().Next(100, 999)}";
            
            decimal subtotal = req.Items.Sum(i => i.Price * i.Quantity);
            decimal mrpTotal = req.Items.Sum(i => i.Mrp * i.Quantity);
            decimal discount = mrpTotal > subtotal ? mrpTotal - subtotal : 0;
            decimal shippingFee = subtotal >= 499 ? 0 : 50;
            decimal total = subtotal + shippingFee;

            var estDate = DateTime.UtcNow.AddDays(4).ToString("ddd, d MMM");
            Guid? parsedUserId = Guid.TryParse(req.UserId, out var uId) ? uId : null;

            var order = new Order
            {
                OrderNumber = orderNumber,
                UserId = parsedUserId,
                CustomerName = req.Address.FullName,
                CustomerEmail = req.Address.Email ?? string.Empty,
                CustomerPhone = req.Address.Phone,
                ShippingAddressJson = JsonSerializer.Serialize(req.Address),
                Subtotal = subtotal,
                Discount = discount,
                ShippingFee = shippingFee,
                CouponCode = req.CouponCode,
                Total = total,
                PaymentMethod = req.PaymentMethod,
                PaymentStatus = !string.IsNullOrWhiteSpace(req.PaymentStatus)
                    ? req.PaymentStatus
                    : (req.PaymentMethod == "cod" ? "Pending" : "Pending"),
                RazorpayPaymentId = req.RazorpayPaymentId,
                OrderStatus = "Order Confirmed",
                EstimatedDeliveryDate = estDate,
                Items = req.Items.Select(i => new OrderItem
                {
                    ProductId = Guid.TryParse(i.ProductId, out var pId) ? pId : null,
                    Name = i.Name,
                    Weight = i.Weight,
                    Grind = i.Grind,
                    Price = i.Price,
                    Mrp = i.Mrp,
                    Quantity = i.Quantity,
                    ImageUrl = i.ImageUrl
                }).ToList()
            };

            _db.Orders.Add(order);
            await _db.SaveChangesAsync();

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
            var orders = await _db.Orders
                .Include(o => o.Items)
                .Where(o => o.CustomerEmail.ToLower() == email.ToLower())
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();

            return Ok(orders);
        }

        // GET: /api/orders (Admin list all)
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
        [HttpPatch("{id:guid}/status")]
        public async Task<IActionResult> UpdateOrderStatus(Guid id, [FromBody] UpdateStatusDto req)
        {
            var order = await _db.Orders.FindAsync(id);
            if (order == null) return NotFound();

            order.OrderStatus = req.Status;
            if (!string.IsNullOrEmpty(req.TrackingNumber)) order.TrackingNumber = req.TrackingNumber;
            if (!string.IsNullOrEmpty(req.CourierPartner)) order.CourierPartner = req.CourierPartner;

            await _db.SaveChangesAsync();
            return Ok(order);
        }
    }

    public class UpdateStatusDto
    {
        public string Status { get; set; } = string.Empty;
        public string? TrackingNumber { get; set; }
        public string? CourierPartner { get; set; }
    }
}
