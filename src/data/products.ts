import type { Product, Coupon, GrindType } from "@/types/ecommerce";
import singlePack1 from "@/assets/customer/single-pack1.png";
import packHills from "@/assets/customer/pack-hills.jpeg";
import packCloseup from "@/assets/customer/pack-closeup.jpeg";
import bymoorPouchStudio from "@/assets/customer/bymoor-pouch-studio.jpg";
import bymoorPairStudio from "@/assets/products/bymoor-pair-studio.jpg";
import bymoorTrioStudio from "@/assets/products/bymoor-trio-studio.jpg";
import instantJarStudio from "@/assets/products/instant-jar-studio.jpg";
import coldBrewStudio from "@/assets/products/cold-brew-studio.jpg";
import brassFilterStudio from "@/assets/products/brass-filter-studio.jpg";
import chikmagalurEstate from "@/assets/estate/chikmagalur-misty-estate.jpg";
import filterKaapiPour from "@/assets/recipes/filter-kaapi-pour.jpg";
import icedCoffeeMocha from "@/assets/recipes/iced-coffee-mocha.jpg";
import artisanRoasting from "@/assets/blogs/artisan-drum-roasting.jpg";
import coffeeGrindMethods from "@/assets/blogs/coffee-grind-methods.jpg";

export const DEFAULT_GRINDS: GrindType[] = [
  "South Indian Filter (Medium-Fine)",
  "Whole Beans",
  "French Press / Cold Brew (Coarse)",
  "Espresso / Moka Pot (Fine)",
];

export const PRODUCTS: Product[] = [
  {
    id: "bymoor-royal-80-20",
    name: "Bymoor Royal Reserve Filter Coffee",
    slug: "bymoor-royal-reserve-filter-coffee",
    subtitle: "80% Arabica + 20% Chicory · The Timeless Chikmagalur Cup",
    description:
      "Our most beloved flagship blend, hand-crafted from sun-dried, shade-grown Arabica beans from the misty Bababudangiri hills of Chikmagalur. Blended with 20% high-grade roasted French chicory for an intensely aromatic, thick golden decoction with zero harshness.",
    notes: ["Dark Chocolate", "Nutty Caramel", "Toasted Almond"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "3,900 - 4,400 ft",
    origin: "Bababudangiri Estate, Chikmagalur",
    blendRatio: "80% Arabica, 20% Jamnagar Chicory",
    variants: [
      { weight: "250 g", price: 210, mrp: 320 },
      { weight: "500 g", price: 390, mrp: 600 },
      { weight: "1 kg", price: 740, mrp: 1180 },
      { weight: "20 g Trial", price: 10, mrp: 20 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: bymoorPouchStudio,
    badge: "Festive 35% OFF",
    rating: 4.9,
    reviewsCount: 248,
    inStock: true,
    category: "signature",
  },
  {
    id: "bymoor-pure-arabica",
    name: "Bymoor Single Estate 100% Pure Arabica",
    slug: "bymoor-estate-pure-arabica",
    subtitle: "100% Arabica · Zero Chicory · Estate Reserve",
    description:
      "Crafted for true coffee purists. Sourced exclusively from single-origin shade trees under native silver oaks in Chikmagalur. Clean, balanced, and velvety with delicate floral aromatics and a naturally sweet cocoa finish.",
    notes: ["Cacao Nibs", "Ripe Plum", "Honey Sweetness"],
    roastLevel: "Medium Roast",
    aromaScore: 5,
    bodyScore: 4,
    acidityScore: 3,
    elevation: "4,200 - 4,600 ft",
    origin: "Mullayanagiri Slopes, Chikmagalur",
    blendRatio: "100% Plantation AAA Arabica",
    variants: [
      { weight: "250 g", price: 260, mrp: 390 },
      { weight: "500 g", price: 480, mrp: 740 },
      { weight: "1 kg", price: 890, mrp: 1420 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: bymoorPairStudio,
    badge: "Pure Estate Harvest",
    rating: 4.9,
    reviewsCount: 182,
    inStock: true,
    category: "pure-arabica",
  },
  {
    id: "bymoor-mysore-nuggets",
    name: "Bymoor Mysore Nuggets Extra Bold (Grade AAA)",
    slug: "bymoor-mysore-nuggets-aaa",
    subtitle: "The Gold Standard of Indian Specialty Arabica",
    description:
      "Recognized worldwide as the premier specialty bean of South India. Extra bold, perfectly uniform screen 19 beans roasted to highlight deep baker's chocolate and toasted pecan notes. Unmatched crema in espresso and smooth decoction in traditional filter.",
    notes: ["Dark Cocoa", "Spiced Maple", "Roasted Pecans"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,400 ft",
    origin: "High Bababudan Ranges, Chikmagalur",
    blendRatio: "100% Hand-Sorted Nuggets Extra Bold",
    variants: [
      { weight: "250 g", price: 290, mrp: 440 },
      { weight: "500 g", price: 540, mrp: 820 },
      { weight: "1 kg", price: 990, mrp: 1590 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: bymoorTrioStudio,
    badge: "Specialty Grade AAA",
    rating: 5.0,
    reviewsCount: 96,
    inStock: true,
    category: "specialty",
  },
  {
    id: "bymoor-classic-70-30",
    name: "Bymoor Classic Traditional 70:30",
    slug: "bymoor-classic-traditional-70-30",
    subtitle: "70% Coffee + 30% Chicory · Strong Morning Kick",
    description:
      "Crafted for lovers of the robust, thick 'Hotel-Style' South Indian filter kaapi. Bold body and thick crema that cuts gracefully through rich milk and jaggery or sugar.",
    notes: ["Bold Roast", "Caramelized Sugar", "Molasses"],
    roastLevel: "Dark Roast",
    aromaScore: 4,
    bodyScore: 5,
    acidityScore: 1,
    elevation: "3,800 ft",
    origin: "Chikmagalur Foothills",
    blendRatio: "70% Coffee, 30% Chicory",
    variants: [
      { weight: "250 g", price: 180, mrp: 280 },
      { weight: "500 g", price: 330, mrp: 520 },
      { weight: "1 kg", price: 620, mrp: 990 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: bymoorPouchStudio,
    badge: "Strong & Bold",
    rating: 4.8,
    reviewsCount: 134,
    inStock: true,
    category: "signature",
  },
  {
    id: "bymoor-togetherness-pack",
    name: "Bymoor Togetherness Family Mega Pack",
    slug: "bymoor-togetherness-family-pack",
    subtitle: "1 KG (2 × 500g Fresh-Sealed Zip Pouches)",
    description:
      "Our best value offering designed for daily coffee loving households. Contains two 500g nitrogen-flushed, one-way aroma valve pouches so your second pack stays estate-fresh until the first is enjoyed.",
    notes: ["Dark Chocolate", "Smooth Cream", "Roasted Nut"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,000 ft",
    origin: "Chikmagalur Valley",
    blendRatio: "80% Arabica, 20% Chicory",
    variants: [
      { weight: "1 kg (2 × 500g)", price: 720, mrp: 1190 },
      { weight: "2 kg (4 × 500g)", price: 1390, mrp: 2350 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: bymoorPairStudio,
    badge: "Best Value Pack",
    rating: 5.0,
    reviewsCount: 312,
    inStock: true,
    category: "signature",
  },
  {
    id: "bymoor-brass-combo-kit",
    name: "Chikmagalur Heritage Brass Filter & Dabarah Set + 500g Coffee",
    slug: "heritage-brass-filter-set-combo",
    subtitle: "Authentic Pure Brass Brewing Set + Royal Reserve 500g",
    description:
      "Experience the royal Karnataka tradition. Includes a heavy-gauge pure polished brass traditional South Indian drip filter (Size 2 - brews 2-4 cups), brass dabarah & tumbler, plus a 500g pack of freshly roasted Bymoor Royal Reserve.",
    notes: ["Traditional Heritage", "Long-Lasting Heavy Brass", "Festive Gifting"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 5,
    bodyScore: 5,
    acidityScore: 2,
    elevation: "4,100 ft",
    origin: "Chikmagalur Heritage Craft",
    blendRatio: "Brass Kit + 80:20 Blend",
    variants: [
      { weight: "Kit + 500g Coffee", price: 1290, mrp: 1899 },
      { weight: "Kit + 1kg Coffee", price: 1590, mrp: 2399 },
    ],
    availableGrinds: [
      "South Indian Filter (Medium-Fine)",
      "Whole Beans",
    ],
    image: brassFilterStudio,
    badge: "Heritage Gift Box",
    rating: 4.9,
    reviewsCount: 78,
    inStock: true,
    category: "combos",
  },
  {
    id: "bymoor-degree-60-40",
    name: "Bymoor Degree Heritage 60:40 Filter Blend",
    slug: "bymoor-degree-heritage-60-40",
    subtitle: "60% Coffee + 40% Chicory · Velvety Smooth Temple-Town Style",
    description:
      "Inspired by classic South Indian degree coffee houses. A balanced 60:40 roast-and-ground blend crafted to yield a thick, syrupy decoction that pairs effortlessly with farm-fresh frothy milk.",
    notes: ["Sweet Caramel", "Creamy Malt", "Warm Spice"],
    roastLevel: "Medium-Dark Roast",
    aromaScore: 4,
    bodyScore: 5,
    acidityScore: 1,
    elevation: "3,700 ft",
    origin: "Chikmagalur & Hassan Estates",
    blendRatio: "60% Coffee, 40% Roasted Chicory",
    variants: [
      { weight: "250 g", price: 165, mrp: 250 },
      { weight: "500 g", price: 299, mrp: 470 },
      { weight: "1 kg", price: 560, mrp: 890 },
    ],
    availableGrinds: DEFAULT_GRINDS,
    image: bymoorTrioStudio,
    badge: "Degree Classic",
    rating: 4.8,
    reviewsCount: 164,
    inStock: true,
    category: "signature",
  },
  {
    id: "bymoor-instant-gold",
    name: "Bymoor Estate Freeze-Dried Instant Coffee",
    slug: "bymoor-estate-instant-coffee",
    subtitle: "100% Pure Chikmagalur Arabica Crystals · Ready in 10 Seconds",
    description:
      "Micro-ground freeze-dried crystals crafted from shade-grown Chikmagalur Arabica. Locks in fresh-roasted estate aromatics without preservatives, delivering an effortless cup at work or while travelling.",
    notes: ["Velvet Cocoa", "Roasted Hazelnut", "Clean Finish"],
    roastLevel: "Medium Roast",
    aromaScore: 5,
    bodyScore: 4,
    acidityScore: 2,
    elevation: "4,100 ft",
    origin: "Chikmagalur Estate Reserve",
    blendRatio: "100% Pure Freeze-Dried Arabica",
    variants: [
      { weight: "100 g Glass Jar", price: 285, mrp: 420 },
      { weight: "200 g Refill Pouch", price: 495, mrp: 750 },
    ],
    availableGrinds: ["Whole Beans"],
    image: instantJarStudio,
    badge: "Instant Gold",
    rating: 4.8,
    reviewsCount: 118,
    inStock: true,
    category: "instant",
  },
  {
    id: "bymoor-cold-brew-bags",
    name: "Bymoor Misty Hills Cold Brew Steep Bags",
    slug: "bymoor-misty-hills-cold-brew",
    subtitle: "12 Nitro-Sealed Steep Pouches · Zero Bitterness",
    description:
      "Coarse-ground 100% Chikmagalur Arabica packed in biodegradable steep bags. Drop one pouch into chilled water overnight for a naturally sweet, smooth cold brew concentrate with notes of dark berries and chocolate.",
    notes: ["Dark Berry", "Milk Chocolate", "Citrus Zest"],
    roastLevel: "Light-Medium Roast",
    aromaScore: 5,
    bodyScore: 3,
    acidityScore: 4,
    elevation: "4,300 ft",
    origin: "Mullayanagiri Shade Lots",
    blendRatio: "100% Single Origin Arabica",
    variants: [
      { weight: "Box of 12 Bags", price: 340, mrp: 499 },
      { weight: "Box of 24 Bags", price: 640, mrp: 950 },
    ],
    availableGrinds: ["French Press / Cold Brew (Coarse)"],
    image: coldBrewStudio,
    badge: "Summer Favorite",
    rating: 4.9,
    reviewsCount: 89,
    inStock: true,
    category: "cold-brew",
  },
];

export interface ProductGallerySlide {
  url: string;
  label: string;
}

/** Returns 4 deduplicated product angles (front, detail/pack, brew cup, estate/roast) for Flipkart-style galleries. */
export function getProductGallery(product: Product): ProductGallerySlide[] {
  const candidatesByCategory: Record<Product["category"], ProductGallerySlide[]> = {
    signature: [
      { url: product.image, label: "Front Pack" },
      { url: packCloseup, label: "Aroma Pouch" },
      { url: filterKaapiPour, label: "Brewed Kaapi" },
      { url: chikmagalurEstate, label: "Estate Origin" },
    ],
    "pure-arabica": [
      { url: product.image, label: "Front Pack" },
      { url: singlePack1, label: "500g Pouch" },
      { url: artisanRoasting, label: "Small-Batch Roast" },
      { url: chikmagalurEstate, label: "Mullayanagiri Estate" },
    ],
    specialty: [
      { url: product.image, label: "Estate Trio" },
      { url: singlePack1, label: "Single Pack" },
      { url: artisanRoasting, label: "AAA Drum Roast" },
      { url: coffeeGrindMethods, label: "Grind Profiles" },
    ],
    instant: [
      { url: product.image, label: "Crystal Jar" },
      { url: singlePack1, label: "Refill Pouch" },
      { url: artisanRoasting, label: "Freeze-Dried Roast" },
      { url: chikmagalurEstate, label: "Chikmagalur Hills" },
    ],
    "cold-brew": [
      { url: product.image, label: "Steep Box" },
      { url: icedCoffeeMocha, label: "Overnight Pour" },
      { url: coffeeGrindMethods, label: "Coarse Grind" },
      { url: packCloseup, label: "Nitro-Sealed Lots" },
    ],
    combos: [
      { url: product.image, label: "Brass Filter Set" },
      { url: filterKaapiPour, label: "Frothy Kaapi" },
      { url: singlePack1, label: "500g Blend Pack" },
      { url: packHills, label: "Estate Crafted" },
    ],
  };

  const extraPool: ProductGallerySlide[] = [
    { url: packHills, label: "Estate Pack" },
    { url: packCloseup, label: "Close-up" },
    { url: filterKaapiPour, label: "Brewed Cup" },
    { url: singlePack1, label: "Front Pack" },
    { url: artisanRoasting, label: "Drum Roast" },
    { url: chikmagalurEstate, label: "Coffee Estate" },
  ];

  const customSlides: ProductGallerySlide[] = (product.gallery ?? []).map((url, idx) => ({
    url,
    label: idx === 0 ? "Front View" : `View ${idx + 1}`,
  }));

  const combined = [...customSlides, ...candidatesByCategory[product.category], ...extraPool];
  const unique: ProductGallerySlide[] = [];
  const seen = new Set<string>();

  for (const slide of combined) {
    if (!slide.url || seen.has(slide.url)) continue;
    seen.add(slide.url);
    unique.push(slide);
    if (unique.length === 4) break;
  }

  return unique;
}

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: "FESTIVE35",
    discountPercent: 10,
    minOrder: 400,
    description: "Extra 10% OFF on Festive orders above ₹400",
  },
  {
    code: "FIRSTSIP",
    discountPercent: 15,
    minOrder: 500,
    description: "15% Welcome discount for new coffee connoisseurs",
  },
  {
    code: "CHIKMAGALUR",
    discountPercent: 20,
    minOrder: 999,
    description: "Flat 20% OFF on orders above ₹999",
  },
];
