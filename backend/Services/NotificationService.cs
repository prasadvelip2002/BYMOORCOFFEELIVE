using System;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using BymoorCoffee.Api.Models;

namespace BymoorCoffee.Api.Services
{
    public interface INotificationService
    {
        bool IsEmailConfigured { get; }
        Task SendOrderConfirmationAsync(Order order);
        Task SendOrderStatusUpdateAsync(Order order);
        Task SendPasswordResetCodeAsync(string email, string name, string code);
    }

    public class NotificationService : INotificationService
    {
        private readonly string? _host;
        private readonly int _port;
        private readonly string? _user;
        private readonly string? _pass;
        private readonly string _from;

        public NotificationService(IConfiguration config)
        {
            _host = config["Smtp:Host"];
            _port = int.TryParse(config["Smtp:Port"], out var p) ? p : 587;
            _user = config["Smtp:User"];
            _pass = config["Smtp:Pass"];
            _from = config["Smtp:From"] ?? "orders@bymoorcoffee.com";
        }

        public bool IsEmailConfigured =>
            !string.IsNullOrWhiteSpace(_host) &&
            !string.IsNullOrWhiteSpace(_user) &&
            !string.IsNullOrWhiteSpace(_pass);

        public Task SendOrderConfirmationAsync(Order order)
        {
            if (string.IsNullOrWhiteSpace(order.CustomerEmail)) return Task.CompletedTask;
            var subject = $"Bymoor Coffee Order Confirmed: #{order.OrderNumber}";
            var body =
                $"Namaskara {order.CustomerName},\n\n" +
                $"Thank you for your order #{order.OrderNumber} totaling ₹{order.Total:N0} ({order.PaymentMethod.ToUpperInvariant()}).\n" +
                $"Status: {order.OrderStatus}\nEstimated Delivery: {order.EstimatedDeliveryDate}\n\n" +
                "Freshly roasted in Chikmagalur estates.\n— Team Bymoor Coffee";
            return SendEmailInternalAsync(order.CustomerEmail, subject, body);
        }

        public Task SendOrderStatusUpdateAsync(Order order)
        {
            if (string.IsNullOrWhiteSpace(order.CustomerEmail)) return Task.CompletedTask;
            var subject = $"Order #{order.OrderNumber} Update: {order.OrderStatus}";
            var trackingNote = string.IsNullOrWhiteSpace(order.TrackingNumber)
                ? ""
                : $"\nCourier: {order.CourierPartner ?? "Express Partner"} · Tracking: {order.TrackingNumber}";
            var body =
                $"Namaskara {order.CustomerName},\n\n" +
                $"Your Bymoor Coffee order #{order.OrderNumber} is now: {order.OrderStatus}.{trackingNote}\n" +
                $"Estimated Delivery: {order.EstimatedDeliveryDate}\n\n— Team Bymoor Coffee";
            return SendEmailInternalAsync(order.CustomerEmail, subject, body);
        }

        public Task SendPasswordResetCodeAsync(string email, string name, string code)
        {
            var subject = "Bymoor Coffee — Password Reset Verification Code";
            var body =
                $"Namaskara {name},\n\n" +
                $"Your 6-digit password reset code is: {code}\n" +
                "This code expires in 15 minutes. If you did not request this, you can safely ignore this email.\n\n— Team Bymoor Coffee";
            return SendEmailInternalAsync(email, subject, body);
        }

        private async Task SendEmailInternalAsync(string toEmail, string subject, string body)
        {
            if (!IsEmailConfigured)
            {
                Console.WriteLine($"[Notification Preview] To: {toEmail} | Subject: {subject}\n{body}\n---");
                return;
            }

            try
            {
                using var client = new SmtpClient(_host!, _port)
                {
                    EnableSsl = true,
                    Credentials = new NetworkCredential(_user, _pass)
                };
                using var mail = new MailMessage(_from, toEmail, subject, body);
                await client.SendMailAsync(mail);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[Notification Warning] Email delivery skipped for {toEmail}: {ex.Message}");
            }
        }
    }
}
