using System;
using System.Collections.Generic;
using Microsoft.Extensions.Configuration;
using Razorpay.Api;

namespace BymoorCoffee.Api.Services
{
    public interface IRazorpayService
    {
        string CreateOrder(decimal amountInRupees, string orderNumber);
        bool VerifySignature(string orderId, string paymentId, string signature);
        string GetKeyId();
    }

    public class RazorpayService : IRazorpayService
    {
        private readonly string _keyId;
        private readonly string _keySecret;

        public RazorpayService(IConfiguration config)
        {
            _keyId = config["Razorpay:KeyId"] ?? "rzp_test_placeholder";
            _keySecret = config["Razorpay:KeySecret"] ?? "rzp_secret_placeholder";
        }

        public string GetKeyId() => _keyId;

        public string CreateOrder(decimal amountInRupees, string orderNumber)
        {
            // If placeholder or in test simulation without keys
            if (string.IsNullOrEmpty(_keyId) || _keyId.StartsWith("rzp_test_placeholder"))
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
            if (string.IsNullOrEmpty(_keySecret) || _keySecret.StartsWith("rzp_secret_placeholder"))
            {
                return true; // allow simulation in dev/test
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
    }
}
