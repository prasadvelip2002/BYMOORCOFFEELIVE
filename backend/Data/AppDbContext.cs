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

            var royal = db.Products.Include(p => p.Variants)
                .FirstOrDefault(p => p.Slug == "bymoor-royal-reserve-filter-coffee");
            if (royal != null && !royal.Variants.Any(v => v.Weight == "20 g Trial"))
            {
                royal.Variants.Add(new ProductVariant
                {
                    ProductId = royal.Id,
                    Weight = "20 g Trial",
                    Price = 10,
                    Mrp = 20,
                    Sku = "BYM-8020-20G-TRIAL"
                });
                db.SaveChanges();
            }

            if (db.Products.Count() >= 9) return;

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
                    new() { Weight = "1 kg", Price = 740, Mrp = 1180, Sku = "BYM-8020-1KG" },
                    new() { Weight = "20 g Trial", Price = 10, Mrp = 20, Sku = "BYM-8020-20G-TRIAL" }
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

            var p4 = new Product
            {
                Name = "Bymoor Classic Traditional 70:30",
                Slug = "bymoor-classic-traditional-70-30",
                Subtitle = "70% Coffee + 30% Chicory · Strong Morning Kick",
                Description = "Crafted for lovers of the robust, thick Hotel-Style South Indian filter kaapi.",
                Category = "signature",
                RoastLevel = "Dark Roast",
                Elevation = "3,800 ft",
                Origin = "Chikmagalur Foothills",
                BlendRatio = "70% Coffee, 30% Chicory",
                Notes = new List<string> { "Bold Roast", "Caramelized Sugar", "Molasses" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/story-harvest.jpg",
                Badge = "Strong & Bold",
                Rating = 4.8m,
                ReviewsCount = 134,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 180, Mrp = 280, Sku = "BYM-7030-250G" },
                    new() { Weight = "500 g", Price = 330, Mrp = 520, Sku = "BYM-7030-500G" },
                    new() { Weight = "1 kg", Price = 620, Mrp = 990, Sku = "BYM-7030-1KG" }
                }
            };

            var p5 = new Product
            {
                Name = "Bymoor Togetherness Family Mega Pack",
                Slug = "bymoor-togetherness-family-pack",
                Subtitle = "1 KG (2 × 500g Fresh-Sealed Zip Pouches)",
                Description = "Our best value offering designed for daily coffee loving households.",
                Category = "signature",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,000 ft",
                Origin = "Chikmagalur Valley",
                BlendRatio = "80% Arabica, 20% Chicory",
                Notes = new List<string> { "Dark Chocolate", "Smooth Cream", "Roasted Nut" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/product-hero.jpg",
                Badge = "Best Value Pack",
                Rating = 5.0m,
                ReviewsCount = 312,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "1 kg (2 × 500g)", Price = 720, Mrp = 1190, Sku = "BYM-FAM-1KG" },
                    new() { Weight = "2 kg (4 × 500g)", Price = 1390, Mrp = 2350, Sku = "BYM-FAM-2KG" }
                }
            };

            var p6 = new Product
            {
                Name = "Chikmagalur Heritage Brass Filter & Dabarah Set + 500g Coffee",
                Slug = "heritage-brass-filter-set-combo",
                Subtitle = "Authentic Pure Brass Brewing Set + Royal Reserve 500g",
                Description = "Heavy-gauge pure polished brass traditional South Indian drip filter, brass dabarah & tumbler + 500g Royal Reserve.",
                Category = "combos",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,100 ft",
                Origin = "Chikmagalur Heritage Craft",
                BlendRatio = "Brass Kit + 80:20 Blend",
                Notes = new List<string> { "Traditional Heritage", "Long-Lasting Heavy Brass", "Festive Gifting" },
                AvailableGrinds = new List<string> { "South Indian Filter (Medium-Fine)", "Whole Beans" },
                ImageUrl = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
                Badge = "Heritage Gift Box",
                Rating = 4.9m,
                ReviewsCount = 78,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "Kit + 500g Coffee", Price = 1290, Mrp = 1899, Sku = "BYM-BRASS-500G" },
                    new() { Weight = "Kit + 1kg Coffee", Price = 1590, Mrp = 2399, Sku = "BYM-BRASS-1KG" }
                }
            };

            var p7 = new Product
            {
                Name = "Bymoor Degree Heritage 60:40 Filter Blend",
                Slug = "bymoor-degree-heritage-60-40",
                Subtitle = "60% Coffee + 40% Chicory · Velvety Smooth Temple-Town Style",
                Description = "Balanced 60:40 roast-and-ground blend crafted for thick, syrupy decoction.",
                Category = "signature",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "3,700 ft",
                Origin = "Chikmagalur & Hassan Estates",
                BlendRatio = "60% Coffee, 40% Roasted Chicory",
                Notes = new List<string> { "Sweet Caramel", "Creamy Malt", "Warm Spice" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/story-harvest.jpg",
                Badge = "Degree Classic",
                Rating = 4.8m,
                ReviewsCount = 164,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 165, Mrp = 250, Sku = "BYM-6040-250G" },
                    new() { Weight = "500 g", Price = 299, Mrp = 470, Sku = "BYM-6040-500G" },
                    new() { Weight = "1 kg", Price = 560, Mrp = 890, Sku = "BYM-6040-1KG" }
                }
            };

            var p8 = new Product
            {
                Name = "Bymoor Estate Freeze-Dried Instant Coffee",
                Slug = "bymoor-estate-instant-coffee",
                Subtitle = "100% Pure Chikmagalur Arabica Crystals · Ready in 10 Seconds",
                Description = "Micro-ground freeze-dried crystals crafted from shade-grown Chikmagalur Arabica.",
                Category = "instant",
                RoastLevel = "Medium Roast",
                Elevation = "4,100 ft",
                Origin = "Chikmagalur Estate Reserve",
                BlendRatio = "100% Pure Freeze-Dried Arabica",
                Notes = new List<string> { "Velvet Cocoa", "Roasted Hazelnut", "Clean Finish" },
                AvailableGrinds = new List<string> { "Whole Beans" },
                ImageUrl = "/assets/bymoor-product.jpg",
                Badge = "Instant Gold",
                Rating = 4.8m,
                ReviewsCount = 118,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "100 g Glass Jar", Price = 285, Mrp = 420, Sku = "BYM-INST-100G" },
                    new() { Weight = "200 g Refill Pouch", Price = 495, Mrp = 750, Sku = "BYM-INST-200G" }
                }
            };

            var p9 = new Product
            {
                Name = "Bymoor Misty Hills Cold Brew Steep Bags",
                Slug = "bymoor-misty-hills-cold-brew",
                Subtitle = "12 Nitro-Sealed Steep Pouches · Zero Bitterness",
                Description = "Coarse-ground 100% Chikmagalur Arabica packed in biodegradable steep bags.",
                Category = "cold-brew",
                RoastLevel = "Light-Medium Roast",
                Elevation = "4,300 ft",
                Origin = "Mullayanagiri Shade Lots",
                BlendRatio = "100% Single Origin Arabica",
                Notes = new List<string> { "Dark Berry", "Milk Chocolate", "Citrus Zest" },
                AvailableGrinds = new List<string> { "French Press / Cold Brew (Coarse)" },
                ImageUrl = "/assets/gallery-roasting.jpg",
                Badge = "Summer Favorite",
                Rating = 4.9m,
                ReviewsCount = 89,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "Box of 12 Bags", Price = 340, Mrp = 499, Sku = "BYM-CB-12" },
                    new() { Weight = "Box of 24 Bags", Price = 640, Mrp = 950, Sku = "BYM-CB-24" }
                }
            };

            var allCatalog = new[] { p1, p2, p3, p4, p5, p6, p7, p8, p9 };
            var existingSlugs = db.Products.Select(p => p.Slug).ToHashSet();
            var missing = allCatalog.Where(p => !existingSlugs.Contains(p.Slug)).ToList();
            if (missing.Count > 0)
            {
                db.Products.AddRange(missing);
                db.SaveChanges();
            }
        }
    }
}
