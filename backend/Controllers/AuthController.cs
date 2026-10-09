using System;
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
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;

        public AuthController(AppDbContext db)
        {
            _db = db;
        }

        // POST: /api/auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] AuthRequest req)
        {
            if (string.IsNullOrEmpty(req.Email)) return BadRequest(new { message = "Email is required." });

            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == req.Email.ToLower());

            if (user == null)
            {
                // Create user automatically on first login if not registered
                user = new User
                {
                    Name = req.Name ?? req.Email.Split('@')[0],
                    Email = req.Email.ToLower(),
                    Phone = req.Phone ?? "9108553083",
                    Role = "Customer"
                };
                _db.Users.Add(user);
                await _db.SaveChangesAsync();
            }

            return Ok(new
            {
                id = user.Id,
                name = user.Name,
                email = user.Email,
                phone = user.Phone,
                role = user.Role,
                token = $"sim_jwt_{user.Id}_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}"
            });
        }

        // POST: /api/auth/register
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] AuthRequest req)
        {
            if (string.IsNullOrEmpty(req.Email)) return BadRequest(new { message = "Email is required." });

            var exists = await _db.Users.AnyAsync(u => u.Email.ToLower() == req.Email.ToLower());
            if (exists) return BadRequest(new { message = "Email is already registered." });

            var user = new User
            {
                Name = req.Name ?? req.Email.Split('@')[0],
                Email = req.Email.ToLower(),
                Phone = req.Phone,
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
    }
}
