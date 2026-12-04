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
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public ProductsController(AppDbContext db)
        {
            _db = db;
        }

        // GET: /api/products?includeInactive=true
        [HttpGet]
        public async Task<IActionResult> GetProducts([FromQuery] string? category, [FromQuery] bool includeInactive = false)
        {
            var query = _db.Products
                .Include(p => p.Variants)
                .AsQueryable();

            if (!includeInactive)
            {
                query = query.Where(p => p.IsActive);
            }

            if (!string.IsNullOrEmpty(category) && category != "all")
            {
                query = query.Where(p => p.Category == category);
            }

            var products = await query.OrderByDescending(p => p.CreatedAt).ToListAsync();
            return Ok(products);
        }

        // GET: /api/products/{slug}
        [HttpGet("{slug}")]
        public async Task<IActionResult> GetProductBySlug(string slug)
        {
            var product = await _db.Products
                .Include(p => p.Variants)
                .FirstOrDefaultAsync(p => p.Slug == slug && p.IsActive);

            if (product == null) return NotFound(new { message = "Product not found" });
            return Ok(product);
        }

        // POST: /api/products (Admin)
        [HttpPost]
        public async Task<IActionResult> CreateProduct([FromBody] Product product)
        {
            _db.Products.Add(product);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetProductBySlug), new { slug = product.Slug }, product);
        }

        // PATCH: /api/products/{id}/toggle-active (Admin)
        [HttpPatch("{id:guid}/toggle-active")]
        public async Task<IActionResult> ToggleActive(Guid id)
        {
            var product = await _db.Products.FindAsync(id);
            if (product == null) return NotFound();
            product.IsActive = !product.IsActive;
            await _db.SaveChangesAsync();
            return Ok(product);
        }
    }
}
