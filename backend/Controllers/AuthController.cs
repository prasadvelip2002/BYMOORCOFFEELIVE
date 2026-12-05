using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Dtos;
using BymoorCoffee.Api.Models;
using BymoorCoffee.Api.Services;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _config;
        private readonly IAdminAuthService _adminAuth;
        private readonly IPasswordResetStore _resetStore;
        private readonly INotificationService _notifications;
        private readonly IHostEnvironment _env;

        public AuthController(
            AppDbContext db,
            IConfiguration config,
            IAdminAuthService adminAuth,
            IPasswordResetStore resetStore,
            INotificationService notifications,
            IHostEnvironment env)
        {
            _db = db;
            _config = config;
            _adminAuth = adminAuth;
            _resetStore = resetStore;
            _notifications = notifications;
            _env = env;
        }

        // POST: /api/auth/admin-verify
        [HttpPost("admin-verify")]
        public IActionResult VerifyAdminCredentials([FromBody] AdminVerifyRequest req)
        {
            var expectedEmail = (_config["Admin:Email"] ?? "admin@bymoorcoffee.com").Trim().ToLowerInvariant();
            var expectedPassword = _config["Admin:Password"] ?? "BymoorAdmin@2026";
            var emailMatch = !string.IsNullOrWhiteSpace(req.Email) && req.Email.Trim().ToLowerInvariant() == expectedEmail;
            var passwordMatch = !string.IsNullOrWhiteSpace(req.Password) && req.Password.Trim() == expectedPassword;

            if (emailMatch && passwordMatch)
            {
                var adminName = "Bymoor Store Admin";
                var token = _adminAuth.IssueToken(expectedEmail, adminName);
                return Ok(new
                {
                    authorized = true,
                    adminName,
                    email = expectedEmail,
                    token
                });
            }
            return Unauthorized(new { authorized = false, message = "Invalid admin credentials. Please verify your Admin Email and Password." });
        }

        // POST: /api/auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] AuthRequest req)
        {
            if (string.IsNullOrWhiteSpace(req.Email))
                return BadRequest(new { message = "Email is required." });

            var cleanEmail = req.Email.Trim().ToLowerInvariant();
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == cleanEmail);

            if (req.IsGoogleSignIn)
            {
                if (user == null)
                {
                    user = new User
                    {
                        Name = string.IsNullOrWhiteSpace(req.Name) ? cleanEmail.Split('@')[0] : req.Name.Trim(),
                        Email = cleanEmail,
                        Phone = req.Phone?.Trim(),
                        Role = "Customer"
                    };
                    _db.Users.Add(user);
                    await _db.SaveChangesAsync();
                }
            }
            else
            {
                if (user == null)
                    return Unauthorized(new { message = "Account not found. Please create an account first." });

                if (!string.IsNullOrEmpty(user.PasswordHash))
                {
                    if (string.IsNullOrWhiteSpace(req.Password) || !BCrypt.Net.BCrypt.Verify(req.Password, user.PasswordHash))
                        return Unauthorized(new { message = "Incorrect email or password." });
                }
            }

            return Ok(new
            {
                id = user.Id,
                name = user.Name,
                email = user.Email,
                phone = user.Phone,
                role = user.Role,
                token = $"bymoor_{user.Id}_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}"
            });
        }

        // POST: /api/auth/register
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] AuthRequest req)
        {
            if (string.IsNullOrWhiteSpace(req.Email))
                return BadRequest(new { message = "Email is required." });

            if (string.IsNullOrWhiteSpace(req.Password) || req.Password.Length < 6)
                return BadRequest(new { message = "Password must be at least 6 characters." });

            var cleanEmail = req.Email.Trim().ToLowerInvariant();
            var exists = await _db.Users.AnyAsync(u => u.Email.ToLower() == cleanEmail);
            if (exists) return BadRequest(new { message = "Email is already registered. Please sign in." });

            var user = new User
            {
                Name = string.IsNullOrWhiteSpace(req.Name) ? cleanEmail.Split('@')[0] : req.Name.Trim(),
                Email = cleanEmail,
                Phone = req.Phone?.Trim(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
                Role = "Customer"
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            return Ok(new
            {
                id = user.Id,
                name = user.Name,
                email = user.Email,
                phone = user.Phone,
                role = user.Role
            });
        }

        // POST: /api/auth/forgot-password
        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest req)
        {
            if (string.IsNullOrWhiteSpace(req.Email))
                return BadRequest(new { message = "Please enter your account email address." });

            var cleanEmail = req.Email.Trim().ToLowerInvariant();
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == cleanEmail);

            // Always return uniform success message for privacy
            if (user == null)
            {
                return Ok(new
                {
                    sent = true,
                    message = "If an account exists for that email, a 6-digit verification code has been issued."
                });
            }

            var code = _resetStore.GenerateCode(cleanEmail);
            await _notifications.SendPasswordResetCodeAsync(user.Email, user.Name, code);

            return Ok(new
            {
                sent = true,
                message = _notifications.IsEmailConfigured
                    ? "We have sent a 6-digit reset code to your email."
                    : "Reset code generated! Check server logs or use the verification code below in dev mode.",
                devPreviewCode = (!_notifications.IsEmailConfigured && _env.IsDevelopment()) ? code : null
            });
        }

        // POST: /api/auth/reset-password
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest req)
        {
            if (string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Code))
                return BadRequest(new { message = "Email and verification code are required." });

            if (string.IsNullOrWhiteSpace(req.NewPassword) || req.NewPassword.Length < 6)
                return BadRequest(new { message = "New password must be at least 6 characters." });

            var cleanEmail = req.Email.Trim().ToLowerInvariant();
            if (!_resetStore.VerifyAndConsumeCode(cleanEmail, req.Code))
                return BadRequest(new { message = "Invalid or expired verification code." });

            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == cleanEmail);
            if (user == null)
                return NotFound(new { message = "Account not found." });

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.NewPassword);
            await _db.SaveChangesAsync();

            return Ok(new
            {
                reset = true,
                message = "Password updated successfully. You can now sign in."
            });
        }
    }

    public class AdminVerifyRequest
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class ForgotPasswordRequest
    {
        public string Email { get; set; } = string.Empty;
    }

    public class ResetPasswordRequest
    {
        public string Email { get; set; } = string.Empty;
        public string Code { get; set; } = string.Empty;
        public string NewPassword { get; set; } = string.Empty;
    }
}
