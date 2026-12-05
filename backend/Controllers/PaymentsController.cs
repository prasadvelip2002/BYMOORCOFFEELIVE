using System;
using System.IO;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Dtos;
using BymoorCoffee.Api.Services;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController : ControllerBase
    {
        private readonly IRazorpayService _razorpay;
        private readonly AppDbContext _db;

        public PaymentsController(IRazorpayService razorpay, AppDbContext db)
        {
            _razorpay = razorpay;
            _db = db;
        }

        // GET: /api/payments/key
        [HttpGet("key")]
        public IActionResult GetKey()
        {
            return Ok(new { keyId = _razorpay.GetKeyId() });
        }

        // POST: /api/payments/create-razorpay-order
        [HttpPost("create-razorpay-order")]
        public IActionResult CreateRazorpayOrder([FromBody] CreateRazorpayOrderRequest req)
        {
            if (req.Amount <= 0) return BadRequest(new { message = "Invalid payment amount." });

            var razorpayOrderId = _razorpay.CreateOrder(req.Amount, req.OrderNumber);
            return Ok(new
            {
                orderId = razorpayOrderId,
                amount = req.Amount,
                currency = "INR",
                keyId = _razorpay.GetKeyId()
            });
        }

        // POST: /api/payments/verify-signature
        [HttpPost("verify-signature")]
        public async Task<IActionResult> VerifySignature([FromBody] RazorpayVerifyRequest req)
        {
            var isValid = _razorpay.VerifySignature(req.RazorpayOrderId, req.RazorpayPaymentId, req.RazorpaySignature);

            if (!isValid)
            {
                return BadRequest(new { message = "Payment signature verification failed." });
            }

            // Update order in PostgreSQL
            var order = await _db.Orders.FirstOrDefaultAsync(o => o.OrderNumber == req.OrderNumber);
            if (order != null)
            {
                order.PaymentStatus = "Paid";
                order.RazorpayOrderId = req.RazorpayOrderId;
                order.RazorpayPaymentId = req.RazorpayPaymentId;
                order.OrderStatus = "Order Confirmed";
                await _db.SaveChangesAsync();
            }

            return Ok(new
            {
                success = true,
                message = "Payment verified successfully.",
                paymentId = req.RazorpayPaymentId
            });
        }

        // POST: /api/payments/webhook (Razorpay Server-to-Server Webhook)
        [HttpPost("webhook")]
        public async Task<IActionResult> RazorpayWebhook()
        {
            using var reader = new StreamReader(Request.Body);
            var rawPayload = await reader.ReadToEndAsync();
            var signature = Request.Headers["X-Razorpay-Signature"].ToString();

            if (!_razorpay.VerifyWebhookSignature(rawPayload, signature))
            {
                return Unauthorized(new { message = "Invalid webhook signature." });
            }

            try
            {
                using var doc = JsonDocument.Parse(rawPayload);
                var root = doc.RootElement;
                var evt = root.TryGetProperty("event", out var evtEl) ? evtEl.GetString() : null;
                if (evt == "payment.captured" || evt == "order.paid")
                {
                    if (root.TryGetProperty("payload", out var payloadEl) &&
                        payloadEl.TryGetProperty("payment", out var paymentWrap) &&
                        paymentWrap.TryGetProperty("entity", out var entityEl))
                    {
                        var rzpOrderId = entityEl.TryGetProperty("order_id", out var oidEl) ? oidEl.GetString() : null;
                        var rzpPaymentId = entityEl.TryGetProperty("id", out var pidEl) ? pidEl.GetString() : null;

                        if (!string.IsNullOrWhiteSpace(rzpOrderId))
                        {
                            var order = await _db.Orders.FirstOrDefaultAsync(o => o.RazorpayOrderId == rzpOrderId);
                            if (order != null && order.PaymentStatus != "Paid")
                            {
                                order.PaymentStatus = "Paid";
                                if (!string.IsNullOrWhiteSpace(rzpPaymentId))
                                    order.RazorpayPaymentId = rzpPaymentId;
                                await _db.SaveChangesAsync();
                            }
                        }
                    }
                }
            }
            catch
            {
                return BadRequest(new { message = "Malformed webhook payload." });
            }

            return Ok(new { received = true });
        }
    }
}
