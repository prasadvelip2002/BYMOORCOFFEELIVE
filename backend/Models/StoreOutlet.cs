using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BymoorCoffee.Api.Models
{
    [Table("store_outlets")]
    public class StoreOutlet
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(150)]
        [Column("name")]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        [Column("outlet_type")]
        public string OutletType { get; set; } = "Experience Cafe"; // 'Roastery Flagship' | 'Experience Cafe' | 'Retail Stockist'

        [Required]
        [MaxLength(100)]
        [Column("city")]
        public string City { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        [Column("state")]
        public string State { get; set; } = string.Empty;

        [Required]
        [MaxLength(300)]
        [Column("address")]
        public string Address { get; set; } = string.Empty;

        [MaxLength(30)]
        [Column("phone")]
        public string Phone { get; set; } = string.Empty;

        [MaxLength(100)]
        [Column("hours")]
        public string Hours { get; set; } = "7:00 AM – 9:30 PM";

        [Column("is_active")]
        public bool IsActive { get; set; } = true;
    }
}
