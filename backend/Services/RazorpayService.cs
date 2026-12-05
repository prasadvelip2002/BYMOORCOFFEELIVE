using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using Razorpay.Api;

namespace BymoorCoffee.Api.Services
{
    public interface IRazorpayService
    {
        string CreateOrder(decimal amountInRupees, string orderNumber);
        bool VerifySignature(string orderId, string paymentId, string signature);
        bool VerifyWebhookSignature(string rawPayload, string providedSignature);
        string GetKeyId();
    }

    public class RazorpayService : IRazorpayService
    {
        private readonly string _keyId;
        private readonly string _keySecret;
        private readonly string _webhookSecret;
        private readonly bool _isDevelopment;

        public RazorpayService(IConfiguration config, IHostEnvironment env)
        {
            _keyId = config["Razorpay:KeyId"] ?? "rzp_test_placeholder";
            _keySecret = config["Razorpay:KeySecret"] ?? "YOUR_RAZORPAY_KEY_SECRET";
            _webhookSecret = config["Razorpay:WebhookSecret"] ?? _keySecret;
            _isDevelopment = env.IsDevelopment();
        }

        public string GetKeyId() => _keyId;

        private bool IsPlaceholderSecret =>
            string.IsNullOrWhiteSpace(_keySecret) ||
            _keySecret.StartsWith("rzp_secret_placeholder", StringComparison.OrdinalIgnoreCase) ||
            _keySecret == "YOUR_RAZORPAY_KEY_SECRET";

        public string CreateOrder(decimal amountInRupees, string orderNumber)
        {
            // If placeholder or in dev simulation without keys
            if (string.IsNullOrEmpty(_keyId) || _keyId.StartsWith("rzp_test_placeholder") || IsPlaceholderSecret)
            {
                return $"order_sim_{orderNumber}_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";
            }

            var client = new RazorpayClient(_keyId, _keySecret);

            var options = new Dictionary<string, object>
            {
                { "amount", (long)(amountInRupees * 100) }, // in paise
                { "currency", "INR" },
                { "receipt", orderNumber },
                { "payment_capture", 1 }
            };

            var order = client.Order.Create(options);
            return order["id"].ToString() ?? string.Empty;
        }

        public bool VerifySignature(string orderId, string paymentId, string signature)
        {
            if (IsPlaceholderSecret)
            {
                // Only permit dev simulation in Development environment
                return _isDevelopment && !string.IsNullOrWhiteSpace(paymentId);
            }

            try
            {
                var attributes = new Dictionary<string, string>
                {
                    { "razorpay_order_id", orderId },
                    { "razorpay_payment_id", paymentId },
                    { "razorpay_signature", signature }
                };

                Utils.verifyPaymentSignature(attributes);
                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool VerifyWebhookSignature(string rawPayload, string providedSignature)
        {
            if (string.IsNullOrWhiteSpace(_webhookSecret) ||
                _webhookSecret == "YOUR_RAZORPAY_KEY_SECRET" ||
                string.IsNullOrWhiteSpace(providedSignature))
            {
                return false;
            }

            try
            {
                using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(_webhookSecret));
                var hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(rawPayload));
                var expectedHex = Convert.ToHexString(hash).ToLowerInvariant();
                return CryptographicOperations.FixedTimeEquals(
                    Encoding.UTF8.GetBytes(expectedHex),
                    Encoding.UTF8.GetBytes(providedSignature.Trim().ToLowerInvariant()));
            }
            catch
            {
                return false;
            }
        }
    }
}
