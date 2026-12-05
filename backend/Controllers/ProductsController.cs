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
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IAdminAuthService _adminAuth;

        public ProductsController(AppDbContext db, IAdminAuthService adminAuth)
        {
            _db = db;
            _adminAuth = adminAuth;
        }

        // GET: /api/products?includeInactive=true
        [HttpGet]
        public async Task<IActionResult> GetProducts([FromQuery] string? category, [FromQuery] bool includeInactive = false)
        {
            var isAdmin = _adminAuth.ValidateAuthorizationHeader(Request.Headers["Authorization"].ToString(), out _);
            var query = _db.Products
                .Include(p => p.Variants)
                .AsQueryable();

            if (!includeInactive || !isAdmin)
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
        [AdminAuthorize]
        [HttpPost]
        public async Task<IActionResult> CreateProduct([FromBody] Product product)
        {
            if (string.IsNullOrWhiteSpace(product.Name) || string.IsNullOrWhiteSpace(product.Slug))
            {
                return BadRequest(new { message = "Product name and slug are required." });
            }

            var cleanSlug = product.Slug.Trim().ToLowerInvariant();
            if (await _db.Products.AnyAsync(p => p.Slug == cleanSlug))
            {
                return Conflict(new { message = $"A product with slug '{cleanSlug}' already exists." });
            }

            product.Id = Guid.NewGuid();
            product.Slug = cleanSlug;
            product.CreatedAt = DateTime.UtcNow;

            if (product.Variants != null)
            {
                foreach (var v in product.Variants)
                {
                    v.Id = Guid.NewGuid();
                    v.ProductId = product.Id;
                    if (string.IsNullOrWhiteSpace(v.Sku))
                    {
                        v.Sku = $"{cleanSlug.ToUpperInvariant()}-{v.Weight.Replace(" ", "").ToUpperInvariant()}";
                    }
                }
            }

            _db.Products.Add(product);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetProductBySlug), new { slug = product.Slug }, product);
        }

        // PUT: /api/products/{id} (Admin)
        [AdminAuthorize]
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateProduct(Guid id, [FromBody] Product updated)
        {
            var existing = await _db.Products
                .Include(p => p.Variants)
                .FirstOrDefaultAsync(p => p.Id == id);
            if (existing == null) return NotFound(new { message = "Product not found." });

            if (string.IsNullOrWhiteSpace(updated.Name) || string.IsNullOrWhiteSpace(updated.Slug))
                return BadRequest(new { message = "Product name and slug are required." });

            var cleanSlug = updated.Slug.Trim().ToLowerInvariant();
            if (cleanSlug != existing.Slug && await _db.Products.AnyAsync(p => p.Slug == cleanSlug && p.Id != id))
                return Conflict(new { message = $"Another product already uses slug '{cleanSlug}'." });

            existing.Name = updated.Name.Trim();
            existing.Slug = cleanSlug;
            existing.Subtitle = updated.Subtitle;
            existing.Description = updated.Description;
            existing.Category = updated.Category;
            existing.RoastLevel = updated.RoastLevel;
            existing.Elevation = updated.Elevation;
            existing.Origin = updated.Origin;
            existing.BlendRatio = updated.BlendRatio;
            existing.Notes = updated.Notes ?? existing.Notes;
            existing.AvailableGrinds = updated.AvailableGrinds ?? existing.AvailableGrinds;
            existing.ImageUrl = updated.ImageUrl;
            existing.Badge = updated.Badge;

            if (updated.Variants != null && updated.Variants.Any())
            {
                _db.ProductVariants.RemoveRange(existing.Variants);
                existing.Variants = updated.Variants.Select(v => new ProductVariant
                {
                    Id = Guid.NewGuid(),
                    ProductId = existing.Id,
                    Weight = v.Weight.Trim(),
                    Price = v.Price,
                    Mrp = v.Mrp,
                    Sku = string.IsNullOrWhiteSpace(v.Sku)
                        ? $"{cleanSlug.ToUpperInvariant()}-{v.Weight.Replace(" ", "").ToUpperInvariant()}"
                        : v.Sku
                }).ToList();
            }

            await _db.SaveChangesAsync();
            return Ok(existing);
        }

        // PATCH: /api/products/{id}/toggle-active (Admin)
        [AdminAuthorize]
        [HttpPatch("{id:guid}/toggle-active")]
        public async Task<IActionResult> ToggleActive(Guid id)
        {
            var product = await _db.Products.FindAsync(id);
            if (product == null) return NotFound();
            product.IsActive = !product.IsActive;
            await _db.SaveChangesAsync();
            return Ok(product);
        }

        // DELETE: /api/products/{id} (Admin)
        [AdminAuthorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> DeleteProduct(Guid id)
        {
            var product = await _db.Products
                .Include(p => p.Variants)
                .FirstOrDefaultAsync(p => p.Id == id);
            if (product == null) return NotFound(new { message = "Product not found." });

            _db.Products.Remove(product);
            await _db.SaveChangesAsync();
            return Ok(new { deleted = true, id });
        }
    }
}
