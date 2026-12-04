using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Data;
using BymoorCoffee.Api.Models;

namespace BymoorCoffee.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public ReviewsController(AppDbContext db)
        {
            _db = db;
        }

        // GET: /api/reviews/{slug}
        [HttpGet("{slug}")]
        public async Task<IActionResult> GetByProductSlug(string slug)
        {
            var reviews = await _db.ProductReviews
                .Where(r => r.ProductSlug == slug)
                .OrderByDescending(r => r.CreatedAt)
                .ToListAsync();

            return Ok(reviews);
        }

        // POST: /api/reviews
        [HttpPost]
        public async Task<IActionResult> CreateReview([FromBody] CreateReviewDto req)
        {
            if (string.IsNullOrWhiteSpace(req.ProductSlug) ||
                string.IsNullOrWhiteSpace(req.ReviewerName) ||
                string.IsNullOrWhiteSpace(req.Comment))
            {
                return BadRequest(new { message = "Product slug, reviewer name, and comment are required." });
            }

            var rating = Math.Clamp(req.Rating, 1, 5);

            var review = new ProductReview
            {
                ProductSlug = req.ProductSlug.Trim(),
                ReviewerName = req.ReviewerName.Trim(),
                ReviewerCity = string.IsNullOrWhiteSpace(req.ReviewerCity) ? "India" : req.ReviewerCity.Trim(),
                Rating = rating,
                Title = req.Title?.Trim() ?? "Fresh Estate Brew",
                Comment = req.Comment.Trim(),
                VerifiedPurchase = true,
                CreatedAt = DateTime.UtcNow
            };

            _db.ProductReviews.Add(review);
            await _db.SaveChangesAsync();

            return Ok(review);
        }
    }

    public class CreateReviewDto
    {
        public string ProductSlug { get; set; } = string.Empty;
        public string ReviewerName { get; set; } = string.Empty;
        public string? ReviewerCity { get; set; }
        public int Rating { get; set; } = 5;
        public string? Title { get; set; }
        public string Comment { get; set; } = string.Empty;
    }
}
