using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BymoorCoffee.Api.Models
{
    [Table("orders")]
    public class Order
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(50)]
        [Column("order_number")]
        public string OrderNumber { get; set; } = string.Empty;

        [Column("user_id")]
        public Guid? UserId { get; set; }

        [Required]
        [MaxLength(150)]
        [Column("customer_name")]
        public string CustomerName { get; set; } = string.Empty;

        [MaxLength(150)]
        [Column("customer_email")]
        public string CustomerEmail { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        [Column("customer_phone")]
        public string CustomerPhone { get; set; } = string.Empty;

        // Serialized Shipping Address JSON (Pincode, City, State, Street, Flat)
        [Required]
        [Column("shipping_address_json")]
        public string ShippingAddressJson { get; set; } = string.Empty;

        [Column("subtotal")]
        public decimal Subtotal { get; set; }

        [Column("discount")]
        public decimal Discount { get; set; }

        [Column("shipping_fee")]
        public decimal ShippingFee { get; set; }

        [MaxLength(50)]
        [Column("coupon_code")]
        public string? CouponCode { get; set; }

        [Column("total")]
        public decimal Total { get; set; }

        [Required]
        [MaxLength(20)]
        [Column("payment_method")]
        public string PaymentMethod { get; set; } = "razorpay"; // 'razorpay' or 'cod'

        [Required]
        [MaxLength(20)]
        [Column("payment_status")]
        public string PaymentStatus { get; set; } = "Pending"; // 'Pending', 'Paid', 'Failed'

        [MaxLength(100)]
        [Column("razorpay_order_id")]
        public string? RazorpayOrderId { get; set; }

        [MaxLength(100)]
        [Column("razorpay_payment_id")]
        public string? RazorpayPaymentId { get; set; }

        [MaxLength(50)]
        [Column("order_status")]
        public string OrderStatus { get; set; } = "Order Confirmed"; // 'Order Confirmed', 'Roasting & Packing', 'Dispatched', 'Delivered'

        [MaxLength(100)]
        [Column("tracking_number")]
        public string? TrackingNumber { get; set; }

        [MaxLength(100)]
        [Column("courier_partner")]
        public string? CourierPartner { get; set; }

        [Column("estimated_delivery_date")]
        public string EstimatedDeliveryDate { get; set; } = string.Empty;

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public List<OrderItem> Items { get; set; } = new();
    }

    [Table("order_items")]
    public class OrderItem
    {
        [Key]
        [Column("id")]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Column("order_id")]
        public Guid OrderId { get; set; }

        [Column("product_id")]
        public Guid? ProductId { get; set; }

        [Required]
        [MaxLength(200)]
        [Column("name")]
        public string Name { get; set; } = string.Empty;

        [MaxLength(50)]
        [Column("weight")]
        public string Weight { get; set; } = string.Empty;

        [MaxLength(100)]
        [Column("grind")]
        public string Grind { get; set; } = string.Empty;

        [Column("price")]
        public decimal Price { get; set; }

        [Column("mrp")]
        public decimal Mrp { get; set; }

        [Column("quantity")]
        public int Quantity { get; set; } = 1;

        [Column("image_url")]
        public string ImageUrl { get; set; } = string.Empty;
    }
}
