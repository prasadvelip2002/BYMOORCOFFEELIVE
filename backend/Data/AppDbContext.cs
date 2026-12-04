using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using BymoorCoffee.Api.Models;

namespace BymoorCoffee.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products => Set<Product>();
        public DbSet<ProductVariant> ProductVariants => Set<ProductVariant>();
        public DbSet<Order> Orders => Set<Order>();
        public DbSet<OrderItem> OrderItems => Set<OrderItem>();
        public DbSet<User> Users => Set<User>();
        public DbSet<Inquiry> Inquiries => Set<Inquiry>();
        public DbSet<StoreOutlet> StoreOutlets => Set<StoreOutlet>();
        public DbSet<ProductReview> ProductReviews => Set<ProductReview>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships
            modelBuilder.Entity<Product>()
                .HasMany(p => p.Variants)
                .WithOne()
                .HasForeignKey(v => v.ProductId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Order>()
                .HasMany(o => o.Items)
                .WithOne()
                .HasForeignKey(i => i.OrderId)
                .OnDelete(DeleteBehavior.Cascade);
        }

        public static void EnsureSchema(AppDbContext db)
        {
            db.Database.EnsureCreated();
            db.Database.ExecuteSqlRaw(@"
                CREATE TABLE IF NOT EXISTS inquiries (
                    id uuid PRIMARY KEY,
                    type varchar(30) NOT NULL,
                    full_name varchar(150) NOT NULL,
                    email varchar(150) NOT NULL,
                    phone varchar(30) NOT NULL,
                    company_or_city varchar(150) NOT NULL DEFAULT '',
                    state varchar(100) NOT NULL DEFAULT '',
                    plan_or_volume varchar(150) NOT NULL DEFAULT '',
                    message text NOT NULL DEFAULT '',
                    status varchar(40) NOT NULL DEFAULT 'New',
                    created_at timestamp with time zone NOT NULL DEFAULT now()
                );
                CREATE TABLE IF NOT EXISTS store_outlets (
                    id uuid PRIMARY KEY,
                    name varchar(150) NOT NULL,
                    outlet_type varchar(50) NOT NULL,
                    city varchar(100) NOT NULL,
                    state varchar(100) NOT NULL,
                    address varchar(300) NOT NULL,
                    phone varchar(30) NOT NULL DEFAULT '',
                    hours varchar(100) NOT NULL DEFAULT '7:00 AM - 9:30 PM',
                    is_active boolean NOT NULL DEFAULT true
                );
                CREATE TABLE IF NOT EXISTS product_reviews (
                    id uuid PRIMARY KEY,
                    product_slug varchar(200) NOT NULL,
                    reviewer_name varchar(120) NOT NULL,
                    reviewer_city varchar(100) NOT NULL DEFAULT 'Bengaluru',
                    rating int NOT NULL DEFAULT 5,
                    title varchar(160) NOT NULL DEFAULT '',
                    comment text NOT NULL,
                    verified_purchase boolean NOT NULL DEFAULT true,
                    created_at timestamp with time zone NOT NULL DEFAULT now()
                );
            ");
        }

        public static void SeedData(AppDbContext db)
        {
            if (!db.ProductReviews.Any())
            {
                db.ProductReviews.AddRange(
                    new ProductReview
                    {
                        ProductSlug = "bymoor-royal-reserve-filter-coffee",
                        ReviewerName = "Ananya Deshpande",
                        ReviewerCity = "Bengaluru",
                        Rating = 5,
                        Title = "Authentic Chikmagalur aroma every morning",
                        Comment = "The 80:20 decoction is thick, golden, and smells just like traditional Chikmagalur estate coffee. Zero bitterness even on the second press.",
                        VerifiedPurchase = true
                    },
                    new ProductReview
                    {
                        ProductSlug = "bymoor-royal-reserve-filter-coffee",
                        ReviewerName = "Raghavendra Kulkarni",
                        ReviewerCity = "Mysuru",
                        Rating = 5,
                        Title = "Thick froth with brass davara set",
                        Comment = "Switched from store brands to Bymoor Royal Reserve 500g. The aroma-lock zipper pouch keeps it fresh for weeks.",
                        VerifiedPurchase = true
                    },
                    new ProductReview
                    {
                        ProductSlug = "bymoor-estate-pure-arabica",
                        ReviewerName = "Vikramaditya Hegde",
                        ReviewerCity = "Mumbai",
                        Rating = 5,
                        Title = "Clean cocoa notes for black coffee",
                        Comment = "Brewed in a French press—super smooth, naturally sweet finish with zero chicory.",
                        VerifiedPurchase = true
                    },
                    new ProductReview
                    {
                        ProductSlug = "bymoor-estate-instant-coffee",
                        ReviewerName = "Sneha Nair",
                        ReviewerCity = "Chennai",
                        Rating = 5,
                        Title = "Best instant coffee for busy workdays",
                        Comment = "Dissolves instantly in hot milk or cold water without losing real roasted coffee flavor.",
                        VerifiedPurchase = true
                    }
                );
                db.SaveChanges();
            }
            if (!db.StoreOutlets.Any())
            {
                db.StoreOutlets.AddRange(
                    new StoreOutlet
                    {
                        Name = "Bymoor Coffee Roastery & Flagship Lounge",
                        OutletType = "Roastery Flagship",
                        City = "Chikkamagaluru",
                        State = "Karnataka",
                        Address = "MG Road, Near Azad Park, Chikkamagaluru 577101",
                        Phone = "+91 91085 53083",
                        Hours = "7:00 AM – 9:30 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Bymoor Degree Kaapi Experience Bar",
                        OutletType = "Experience Cafe",
                        City = "Bengaluru",
                        State = "Karnataka",
                        Address = "100 Feet Road, Indiranagar, Bengaluru 560038",
                        Phone = "+91 96320 62109",
                        Hours = "6:30 AM – 10:00 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Bymoor Heritage Filter House",
                        OutletType = "Experience Cafe",
                        City = "Mysuru",
                        State = "Karnataka",
                        Address = "D Devaraj Urs Road, Mysuru 570001",
                        Phone = "+91 91085 53083",
                        Hours = "7:00 AM – 9:00 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Bymoor Coastal Roasts & Stockist",
                        OutletType = "Retail Stockist",
                        City = "Mangaluru",
                        State = "Karnataka",
                        Address = "Balmatta Road, Hampankatta, Mangaluru 575001",
                        Phone = "+91 96320 62109",
                        Hours = "8:30 AM – 8:30 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Bymoor Mylapore Filter Counter",
                        OutletType = "Experience Cafe",
                        City = "Chennai",
                        State = "Tamil Nadu",
                        Address = "Luz Church Road, Mylapore, Chennai 600004",
                        Phone = "+91 91085 53083",
                        Hours = "6:30 AM – 9:30 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Bymoor Jubilee Roasts Partner Store",
                        OutletType = "Retail Stockist",
                        City = "Hyderabad",
                        State = "Telangana",
                        Address = "Road No. 36, Jubilee Hills, Hyderabad 500033",
                        Phone = "+91 96320 62109",
                        Hours = "8:00 AM – 9:30 PM"
                    }
                );
                db.SaveChanges();
            }

            if (db.Products.Any()) return;

            var defaultGrinds = new List<string>
            {
                "South Indian Filter (Medium-Fine)",
                "Whole Beans",
                "French Press / Cold Brew (Coarse)",
                "Espresso / Moka Pot (Fine)"
            };

            var p1 = new Product
            {
                Name = "Bymoor Royal Reserve Filter Coffee",
                Slug = "bymoor-royal-reserve-filter-coffee",
                Subtitle = "80% Arabica + 20% Chicory · The Timeless Chikmagalur Cup",
                Description = "Our most beloved flagship blend, hand-crafted from sun-dried, shade-grown Arabica beans from the misty Bababudangiri hills of Chikmagalur. Blended with 20% high-grade roasted French chicory for an intensely aromatic, thick golden decoction with zero harshness.",
                Category = "signature",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "3,900 - 4,400 ft",
                Origin = "Bababudangiri Estate, Chikmagalur",
                BlendRatio = "80% Arabica, 20% Jamnagar Chicory",
                Notes = new List<string> { "Dark Chocolate", "Nutty Caramel", "Toasted Almond" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/product-hero.jpg",
                Badge = "Festive 35% OFF",
                Rating = 4.9m,
                ReviewsCount = 248,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 210, Mrp = 320, Sku = "BYM-8020-250G" },
                    new() { Weight = "500 g", Price = 390, Mrp = 600, Sku = "BYM-8020-500G" },
                    new() { Weight = "1 kg", Price = 740, Mrp = 1180, Sku = "BYM-8020-1KG" }
                }
            };

            var p2 = new Product
            {
                Name = "Bymoor Single Estate 100% Pure Arabica",
                Slug = "bymoor-estate-pure-arabica",
                Subtitle = "100% Arabica · Zero Chicory · Estate Reserve",
                Description = "Crafted for true coffee purists. Sourced exclusively from single-origin shade trees under native silver oaks in Chikmagalur. Clean, balanced, and velvety with delicate floral aromatics and a naturally sweet cocoa finish.",
                Category = "pure-arabica",
                RoastLevel = "Medium Roast",
                Elevation = "4,200 - 4,600 ft",
                Origin = "Mullayanagiri Slopes, Chikmagalur",
                BlendRatio = "100% Plantation AAA Arabica",
                Notes = new List<string> { "Cacao Nibs", "Ripe Plum", "Honey Sweetness" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/bymoor-product.jpg",
                Badge = "Pure Estate Harvest",
                Rating = 4.9m,
                ReviewsCount = 182,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 260, Mrp = 390, Sku = "BYM-ARAB-250G" },
                    new() { Weight = "500 g", Price = 480, Mrp = 740, Sku = "BYM-ARAB-500G" },
                    new() { Weight = "1 kg", Price = 890, Mrp = 1420, Sku = "BYM-ARAB-1KG" }
                }
            };

            var p3 = new Product
            {
                Name = "Bymoor Mysore Nuggets Extra Bold (Grade AAA)",
                Slug = "bymoor-mysore-nuggets-aaa",
                Subtitle = "The Gold Standard of Indian Specialty Arabica",
                Description = "Recognized worldwide as the premier specialty bean of South India. Extra bold, screen 19 beans roasted to highlight deep baker's chocolate and toasted pecan notes.",
                Category = "specialty",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,400 ft",
                Origin = "High Bababudan Ranges, Chikmagalur",
                BlendRatio = "100% Hand-Sorted Nuggets Extra Bold",
                Notes = new List<string> { "Dark Cocoa", "Spiced Maple", "Roasted Pecans" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/gallery-roasting.jpg",
                Badge = "Specialty Grade AAA",
                Rating = 5.0m,
                ReviewsCount = 96,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 290, Mrp = 440, Sku = "BYM-MNAAA-250G" },
                    new() { Weight = "500 g", Price = 540, Mrp = 820, Sku = "BYM-MNAAA-500G" },
                    new() { Weight = "1 kg", Price = 990, Mrp = 1590, Sku = "BYM-MNAAA-1KG" }
                }
            };

            db.Products.AddRange(p1, p2, p3);
            db.SaveChanges();
        }
    }
}
