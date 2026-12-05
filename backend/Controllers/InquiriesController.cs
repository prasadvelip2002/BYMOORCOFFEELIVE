using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Models;
using BymoorCoffee.Api.Services;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class InquiriesController : ControllerBase
    {
        private readonly AppDbContext _db;

        public InquiriesController(AppDbContext db)
        {
            _db = db;
        }

        // GET: /api/inquiries?type=franchise
        [AdminAuthorize]
        [HttpGet]
        public async Task<IActionResult> GetInquiries([FromQuery] string? type)
        {
            var query = _db.Inquiries.AsQueryable();
            if (!string.IsNullOrWhiteSpace(type) && type != "all")
            {
                query = query.Where(i => i.Type == type);
            }

            var list = await query.OrderByDescending(i => i.CreatedAt).ToListAsync();
            return Ok(list);
        }

        // POST: /api/inquiries
        [HttpPost]
        public async Task<IActionResult> CreateInquiry([FromBody] CreateInquiryDto req)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var inquiry = new Inquiry
            {
                Type = string.IsNullOrWhiteSpace(req.Type) ? "contact" : req.Type.Trim().ToLowerInvariant(),
                FullName = req.FullName.Trim(),
                Email = req.Email.Trim(),
                Phone = req.Phone.Trim(),
                CompanyOrCity = req.CompanyOrCity?.Trim() ?? string.Empty,
                State = req.State?.Trim() ?? string.Empty,
                PlanOrVolume = req.PlanOrVolume?.Trim() ?? string.Empty,
                Message = req.Message?.Trim() ?? string.Empty,
                Status = "New",
                CreatedAt = DateTime.UtcNow
            };

            _db.Inquiries.Add(inquiry);
            await _db.SaveChangesAsync();

            return Ok(inquiry);
        }

        // PATCH: /api/inquiries/{id}/status
        [AdminAuthorize]
        [HttpPatch("{id:guid}/status")]
        public async Task<IActionResult> UpdateInquiryStatus(Guid id, [FromBody] UpdateInquiryStatusDto req)
        {
            var inquiry = await _db.Inquiries.FindAsync(id);
            if (inquiry == null) return NotFound(new { message = "Inquiry not found." });

            if (!string.IsNullOrWhiteSpace(req.Status))
            {
                inquiry.Status = req.Status.Trim();
                await _db.SaveChangesAsync();
            }

            return Ok(inquiry);
        }
    }

    public class CreateInquiryDto
    {
        public string Type { get; set; } = "contact";
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string? CompanyOrCity { get; set; }
        public string? State { get; set; }
        public string? PlanOrVolume { get; set; }
        public string? Message { get; set; }
    }

    public class UpdateInquiryStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }
}
