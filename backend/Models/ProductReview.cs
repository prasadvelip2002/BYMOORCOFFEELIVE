using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BymoorCoffee.Api.Models
{
    [Table("product_reviews")]
    public class ProductReview
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(200)]
        [Column("product_slug")]
        public string ProductSlug { get; set; } = string.Empty;

        [Required]
        [MaxLength(120)]
        [Column("reviewer_name")]
        public string ReviewerName { get; set; } = string.Empty;

        [MaxLength(100)]
        [Column("reviewer_city")]
        public string ReviewerCity { get; set; } = "Bengaluru";

        [Range(1, 5)]
        [Column("rating")]
        public int Rating { get; set; } = 5;

        [MaxLength(160)]
        [Column("title")]
        public string Title { get; set; } = string.Empty;

        [Required]
        [Column("comment")]
        public string Comment { get; set; } = string.Empty;

        [Column("verified_purchase")]
        public bool VerifiedPurchase { get; set; } = true;

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
