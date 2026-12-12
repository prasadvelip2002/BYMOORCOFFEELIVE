using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace BymoorCoffee.Api.Dtos
{
    public class CreateOrderItemDto
    {
        public string? ProductId { get; set; }
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public string Weight { get; set; } = string.Empty;
        [Required] public string Grind { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public decimal Mrp { get; set; }
        public int Quantity { get; set; } = 1;
        public string ImageUrl { get; set; } = string.Empty;
    }

    public class DeliveryAddressDto
    {
        [Required] public string FullName { get; set; } = string.Empty;
        [Required] public string Phone { get; set; } = string.Empty;
        public string? Email { get; set; }
        [Required] public string Pincode { get; set; } = string.Empty;
        [Required] public string FlatHouse { get; set; } = string.Empty;
        [Required] public string StreetArea { get; set; } = string.Empty;
        public string? Landmark { get; set; }
        [Required] public string City { get; set; } = string.Empty;
        [Required] public string State { get; set; } = string.Empty;
        public string AddressType { get; set; } = "home";
    }

    public class CreateOrderRequest
    {
        public string? UserId { get; set; }
        public string? UserEmail { get; set; }
        public string? OrderNumber { get; set; }
        public string? PaymentStatus { get; set; }
        public string? RazorpayPaymentId { get; set; }
        [Required] public DeliveryAddressDto Address { get; set; } = new();
        [Required] public List<CreateOrderItemDto> Items { get; set; } = new();
        public string PaymentMethod { get; set; } = "razorpay"; // 'razorpay', 'razorpay_link', or 'cod'
        public string? CouponCode { get; set; }
    }

    public class CreateRazorpayOrderRequest
    {
        [Required] public decimal Amount { get; set; } // in Rupees
        [Required] public string OrderNumber { get; set; } = string.Empty;
    }

    public class RazorpayVerifyRequest
    {
        [Required] public string RazorpayOrderId { get; set; } = string.Empty;
        [Required] public string RazorpayPaymentId { get; set; } = string.Empty;
        [Required] public string RazorpaySignature { get; set; } = string.Empty;
        [Required] public string OrderNumber { get; set; } = string.Empty;
    }

    public class AuthRequest
    {
        [Required] public string Email { get; set; } = string.Empty;
        public string? Name { get; set; }
        public string? Phone { get; set; }
        public string? Password { get; set; }
        public bool IsGoogleSignIn { get; set; } = false;
    }
}
