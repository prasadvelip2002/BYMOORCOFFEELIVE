using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BymoorCoffee.Api.Models
{
    [Table("products")]
    public class Product
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(200)]
        [Column("name")]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(200)]
        [Column("slug")]
        public string Slug { get; set; } = string.Empty;

        [MaxLength(255)]
        [Column("subtitle")]
        public string Subtitle { get; set; } = string.Empty;

        [Column("description")]
        public string Description { get; set; } = string.Empty;

        [MaxLength(50)]
        [Column("category")]
        public string Category { get; set; } = "signature";

        [MaxLength(50)]
        [Column("roast_level")]
        public string RoastLevel { get; set; } = "Medium-Dark Roast";

        [MaxLength(50)]
        [Column("elevation")]
        public string Elevation { get; set; } = "4,000 ft";

        [MaxLength(100)]
        [Column("origin")]
        public string Origin { get; set; } = "Chikmagalur, Karnataka";

        [MaxLength(100)]
        [Column("blend_ratio")]
        public string BlendRatio { get; set; } = "80% Arabica, 20% Chicory";

        [Column("notes")]
        public List<string> Notes { get; set; } = new();

        [Column("available_grinds")]
        public List<string> AvailableGrinds { get; set; } = new();

        [Required]
        [Column("image_url")]
        public string ImageUrl { get; set; } = string.Empty;

        [MaxLength(50)]
        [Column("badge")]
        public string Badge { get; set; } = string.Empty;

        [Column("rating")]
        public decimal Rating { get; set; } = 4.9m;

        [Column("reviews_count")]
        public int ReviewsCount { get; set; } = 100;

        [Column("is_active")]
        public bool IsActive { get; set; } = true;

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public List<ProductVariant> Variants { get; set; } = new();
    }

    [Table("product_variants")]
    public class ProductVariant
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Column("product_id")]
        public Guid ProductId { get; set; }

        [Required]
        [MaxLength(50)]
        [Column("weight")]
        public string Weight { get; set; } = string.Empty;

        [Column("price")]
        public decimal Price { get; set; }

        [Column("mrp")]
        public decimal Mrp { get; set; }

        [Column("stock_quantity")]
        public int StockQuantity { get; set; } = 100;

        [MaxLength(50)]
        [Column("sku")]
        public string Sku { get; set; } = string.Empty;
    }
}
