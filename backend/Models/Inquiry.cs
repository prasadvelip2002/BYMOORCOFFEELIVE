using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BymoorCoffee.Api.Models
{
    [Table("inquiries")]
    public class Inquiry
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(30)]
        [Column("type")]
        public string Type { get; set; } = "contact"; // 'franchise' | 'wholesale' | 'contact'

        [Required]
        [MaxLength(150)]
        [Column("full_name")]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [MaxLength(150)]
        [Column("email")]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(30)]
        [Column("phone")]
        public string Phone { get; set; } = string.Empty;

        [MaxLength(150)]
        [Column("company_or_city")]
        public string CompanyOrCity { get; set; } = string.Empty;

        [MaxLength(100)]
        [Column("state")]
        public string State { get; set; } = string.Empty;

        [MaxLength(150)]
        [Column("plan_or_volume")]
        public string PlanOrVolume { get; set; } = string.Empty;

        [Column("message")]
        public string Message { get; set; } = string.Empty;

        [MaxLength(40)]
        [Column("status")]
        public string Status { get; set; } = "New"; // 'New' | 'Contacted' | 'Approved' | 'Archived'

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
