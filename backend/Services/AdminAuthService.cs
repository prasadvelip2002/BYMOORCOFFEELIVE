using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace BymoorCoffee.Api.Services
{
    public interface IAdminAuthService
    {
        string IssueToken(string email, string adminName);
        bool ValidateAuthorizationHeader(string? authorizationHeader, out string? email);
    }

    public class AdminAuthService : IAdminAuthService
    {
        private readonly byte[] _secretKey;

        public AdminAuthService(IConfiguration config)
        {
            var configuredSecret = config["Admin:JwtSecret"];
            if (string.IsNullOrWhiteSpace(configuredSecret))
            {
                var fallbackPass = config["Admin:Password"] ?? "BymoorAdmin@2026";
                configuredSecret = $"bymoor-admin-hmac-key::{fallbackPass}::chikmagalur";
            }
            _secretKey = SHA256.HashData(Encoding.UTF8.GetBytes(configuredSecret));
        }

        public string IssueToken(string email, string adminName)
        {
            var payload = new
            {
                sub = email.Trim().ToLowerInvariant(),
                name = adminName,
                role = "Admin",
                exp = DateTimeOffset.UtcNow.AddHours(12).ToUnixTimeSeconds()
            };
            var payloadBytes = Encoding.UTF8.GetBytes(JsonSerializer.Serialize(payload));
            var payloadEncoded = Base64UrlEncode(payloadBytes);
            var sigBytes = Sign(payloadEncoded);
            return $"{payloadEncoded}.{Base64UrlEncode(sigBytes)}";
        }

        public bool ValidateAuthorizationHeader(string? authorizationHeader, out string? email)
        {
            email = null;
            if (string.IsNullOrWhiteSpace(authorizationHeader) ||
                !authorizationHeader.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            var token = authorizationHeader["Bearer ".Length..].Trim();
            var parts = token.Split('.');
            if (parts.Length != 2) return false;

            var payloadEncoded = parts[0];
            byte[] providedSig;
            try
            {
                providedSig = Base64UrlDecode(parts[1]);
            }
            catch
            {
                return false;
            }

            var expectedSig = Sign(payloadEncoded);
            if (!CryptographicOperations.FixedTimeEquals(providedSig, expectedSig))
                return false;

            try
            {
                var json = Encoding.UTF8.GetString(Base64UrlDecode(payloadEncoded));
                using var doc = JsonDocument.Parse(json);
                var root = doc.RootElement;
                if (!root.TryGetProperty("role", out var roleEl) || roleEl.GetString() != "Admin")
                    return false;
                if (!root.TryGetProperty("exp", out var expEl) || expEl.GetInt64() < DateTimeOffset.UtcNow.ToUnixTimeSeconds())
                    return false;
                email = root.TryGetProperty("sub", out var subEl) ? subEl.GetString() : null;
                return true;
            }
            catch
            {
                return false;
            }
        }

        private byte[] Sign(string payloadEncoded)
        {
            using var hmac = new HMACSHA256(_secretKey);
            return hmac.ComputeHash(Encoding.UTF8.GetBytes(payloadEncoded));
        }

        private static string Base64UrlEncode(byte[] input) =>
            Convert.ToBase64String(input).TrimEnd('=').Replace('+', '-').Replace('/', '_');

        private static byte[] Base64UrlDecode(string input)
        {
            var padded = input.Replace('-', '+').Replace('_', '/');
            switch (padded.Length % 4)
            {
                case 2: padded += "=="; break;
                case 3: padded += "="; break;
            }
            return Convert.FromBase64String(padded);
        }
    }

    [AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
    public class AdminAuthorizeAttribute : Attribute, IAuthorizationFilter
    {
        public void OnAuthorization(AuthorizationFilterContext context)
        {
            var authService = context.HttpContext.RequestServices.GetService<IAdminAuthService>();
            var authHeader = context.HttpContext.Request.Headers["Authorization"].ToString();
            if (authService == null || !authService.ValidateAuthorizationHeader(authHeader, out _))
            {
                context.Result = new UnauthorizedObjectResult(new
                {
                    authorized = false,
                    message = "Admin authentication token required or expired. Please sign in at /admin."
                });
            }
        }
    }

    public interface IPasswordResetStore
    {
        string GenerateCode(string email);
        bool VerifyAndConsumeCode(string email, string code);
    }

    public class PasswordResetStore : IPasswordResetStore
    {
        private readonly ConcurrentDictionary<string, (string Code, DateTime ExpiresAt)> _codes = new();

        public string GenerateCode(string email)
        {
            var key = email.Trim().ToLowerInvariant();
            var code = RandomNumberGenerator.GetInt32(100000, 999999).ToString();
            _codes[key] = (code, DateTime.UtcNow.AddMinutes(15));
            return code;
        }

        public bool VerifyAndConsumeCode(string email, string code)
        {
            var key = email.Trim().ToLowerInvariant();
            if (!_codes.TryGetValue(key, out var entry)) return false;
            if (entry.ExpiresAt < DateTime.UtcNow)
            {
                _codes.TryRemove(key, out _);
                return false;
            }
            if (!string.Equals(entry.Code, code.Trim(), StringComparison.Ordinal))
                return false;

            _codes.TryRemove(key, out _);
            return true;
        }
    }
}
