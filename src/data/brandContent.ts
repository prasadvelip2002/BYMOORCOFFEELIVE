import type {
  BrewRecipe,
  JournalArticle,
  ProductReviewItem,
  StoreOutletItem,
} from "@/types/ecommerce";
import packHills from "@/assets/customer/pack-hills.jpeg";
import packCloseup from "@/assets/customer/pack-closeup.jpeg";
import galleryRoasting from "@/assets/gallery-roasting.jpg";
import storyHarvest from "@/assets/story-harvest.jpg";
import heroPlantation from "@/assets/hero-plantation.jpg";

export const SHOP_CATEGORIES = [
  {
    id: "signature" as const,
    title: "Filter Coffee Blends",
    subtitle: "80:20, 70:30 & 60:40 Degree Ratios",
    badge: "Most Popular",
    image: packHills,
  },
  {
    id: "pure-arabica" as const,
    title: "100% Pure Arabica",
    subtitle: "Zero Chicory Single-Estate Lots",
    badge: "Purist Reserve",
    image: packCloseup,
  },
  {
    id: "instant" as const,
    title: "Estate Instant Coffee",
    subtitle: "Freeze-Dried Arabica Crystals",
    badge: "10-Sec Brew",
    image: storyHarvest,
  },
  {
    id: "cold-brew" as const,
    title: "Cold Brew Bags",
    subtitle: "Smooth Zero-Bitterness Steep Packs",
    badge: "Summer Hit",
    image: galleryRoasting,
  },
  {
    id: "specialty" as const,
    title: "Specialty Grade AAA",
    subtitle: "Mysore Nuggets Extra Bold",
    badge: "Screen 19",
    image: galleryRoasting,
  },
  {
    id: "combos" as const,
    title: "Brassware & Gift Kits",
    subtitle: "Pure Brass Drip Filter & Davara Sets",
    badge: "Heritage Gift",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
  },
];

export const BREW_RECIPES: BrewRecipe[] = [
  {
    id: "south-indian-brass-filter",
    title: "Authentic Chikmagalur Brass Filter Kaapi",
    method: "Traditional Brass / Steel Drip Filter",
    prepTime: "15 mins",
    difficulty: "Classic",
    ratio: "3 tbsp (24g) coffee · 120ml boiling water",
    recommendedBlend: "Bymoor Royal Reserve 80:20",
    description:
      "The timeless South Indian ritual. Slow percolation builds a thick, velvety decoction that blooms into a rich golden foam when poured between the brass davara and tumbler.",
    steps: [
      "Add 3 heaped tablespoons of Bymoor Royal Reserve (80:20) into the upper perforated chamber and lightly level with the plunger—do not press tightly.",
      "Pour 120ml of freshly boiled water (93°C) slowly in a circular motion over the plunger and cover with the lid.",
      "Let it steep undisturbed for 12–15 minutes until rich, dark first-press decoction collects in the lower chamber.",
      "Mix 35ml of hot decoction with 120ml of steaming full-cream milk and raw sugar or jaggery to taste.",
      "Pour back and forth between the davara and tumbler 4–5 times from a height to create the signature frothy crown.",
    ],
    proTip:
      "Always use the first-press decoction for morning kaapi; save any second-press for iced milk coffee later in the day.",
  },
  {
    id: "kumbakonam-degree-froth",
    title: "Temple-Town Degree Froth & Jaggery Kaapi",
    method: "High-Aeration Davara Pour",
    prepTime: "12 mins",
    difficulty: "Classic",
    ratio: "30ml decoction · 130ml rich farm milk",
    recommendedBlend: "Bymoor Degree Heritage 60:40",
    description:
      "Inspired by the degree coffee tradition—pairing thick chicory-kissed decoction with unskimmed milk and organic palm jaggery for nostalgic warmth.",
    steps: [
      "Brew a dense decoction using Bymoor Degree Heritage 60:40 with minimal water (1:4 ratio).",
      "Simmer whole farm milk until it rises once, then reduce heat to preserve natural sweetness.",
      "Dissolve 1 tsp grated palm jaggery or cane sugar directly into the warm tumbler before adding decoction.",
      "Top with steaming milk and aerate briskly with your davara set until microfoam coats the rim.",
    ],
    proTip:
      "Pre-warming the brass tumbler with hot water keeps the kaapi piping hot even after high aeration.",
  },
  {
    id: "overnight-cold-brew",
    title: "Misty Hills Spiced Cold Brew Tonic",
    method: "Cold Steep / Immersion",
    prepTime: "14 hrs steep · 2 mins serve",
    difficulty: "Quick",
    ratio: "1 Steep Bag · 250ml filtered cold water",
    recommendedBlend: "Bymoor Misty Hills Cold Brew Bags",
    description:
      "Crisp, low-acid summer refreshment highlighting the natural berry and cocoa notes of high-elevation Mullayanagiri Arabica.",
    steps: [
      "Place 1 Bymoor Cold Brew Steep Bag into a glass jar with 250ml room-temperature filtered water.",
      "Refrigerate for 12 to 16 hours depending on desired strength.",
      "Remove the steep bag gently without squeezing to keep the brew crystal-clear.",
      "Serve over clear ice with a slice of Nagpur orange peel, or splash with chilled tonic water.",
    ],
    proTip:
      "Cold brew concentrate keeps fresh in a sealed glass bottle in the refrigerator for up to 5 days.",
  },
  {
    id: "french-press-pure-arabica",
    title: "Single Estate Chikmagalur French Press",
    method: "French Press (Coarse Grind)",
    prepTime: "5 mins",
    difficulty: "Craft",
    ratio: "18g coarse coffee · 270ml water (1:15)",
    recommendedBlend: "Bymoor Single Estate 100% Pure Arabica",
    description:
      "No chicory, no milk needed—pure black coffee expression showcasing silver-oak canopy Arabica sweetness and toasted almond aromatics.",
    steps: [
      "Pre-warm your French Press carafe and add 18g of coarse-ground Bymoor 100% Pure Arabica.",
      "Pour 50ml hot water (92°C) to bloom for 35 seconds, releasing sweet roasted aromas.",
      "Add remaining 220ml water, stir gently twice, and place the lid with plunger raised.",
      "Steep for 4 minutes, press slowly and steadily, and decant immediately into warm mugs.",
    ],
    proTip:
      "Decanting immediately after pressing prevents over-extraction and keeps the finish silky smooth.",
  },
  {
    id: "frothy-cafe-cold-coffee",
    title: "Café-Style Frothy Iced Coffee",
    method: "Instant Shake / Blender",
    prepTime: "3 mins",
    difficulty: "Quick",
    ratio: "2 tsp Bymoor Instant Gold · 180ml chilled milk",
    recommendedBlend: "Bymoor Estate Freeze-Dried Instant Coffee",
    description:
      "Thick, creamy café-style cold coffee whipped in seconds using pure freeze-dried Chikmagalur Arabica crystals.",
    steps: [
      "Whisk or shake 2 tsp Bymoor Estate Instant Coffee, 1.5 tsp raw sugar, and 2 tbsp warm water until thick and caramel-colored.",
      "Fill a tall glass with 5–6 ice cubes and pour 180ml chilled full-cream or oat milk.",
      "Spoon the whipped coffee foam over the milk and dust lightly with dark cocoa.",
    ],
    proTip:
      "Using a handheld milk frother for 20 seconds creates a velvety crema layer without melting the ice.",
  },
  {
    id: "chikmagalur-hot-mocha",
    title: "Chikmagalur Spiced Hot Chocolate Mocha",
    method: "Stovetop / Café Mug",
    prepTime: "5 mins",
    difficulty: "Quick",
    ratio: "1.5 tsp Instant Gold · 15g dark chocolate · 180ml milk",
    recommendedBlend: "Bymoor Estate Freeze-Dried Instant Coffee",
    description:
      "A cozy monsoon-evening indulgence blending Chikmagalur estate coffee with melted 70% dark chocolate and a pinch of cardamom.",
    steps: [
      "Simmer 180ml milk in a small saucepan and whisk in 15g chopped dark chocolate until glossy.",
      "Dissolve 1.5 tsp Bymoor Estate Instant Coffee in 2 tbsp hot water and stir into the chocolate milk.",
      "Finish with a tiny pinch of crushed Coorg/Chikmagalur green cardamom and serve steaming hot.",
    ],
    proTip:
      "A pinch of sea salt lifts both the dark cocoa and roasted Arabica sweetness.",
  },
];

export const BLEND_RATIO_GUIDE = [
  {
    ratio: "100% Arabica",
    name: "Purist Estate Reserve",
    strength: "Balanced & Aromatic",
    bestFor: "Black coffee, French Press, Espresso & clean milk coffee",
    slug: "bymoor-estate-pure-arabica",
  },
  {
    ratio: "80 : 20",
    name: "Royal Reserve Signature",
    strength: "Rich & Velvety",
    bestFor: "Authentic Chikmagalur home filter kaapi every morning",
    slug: "bymoor-royal-reserve-filter-coffee",
  },
  {
    ratio: "70 : 30",
    name: "Classic Hotel-Style",
    strength: "Bold & Thick",
    bestFor: "Strong morning kick that cuts smoothly through rich milk",
    slug: "bymoor-classic-traditional-70-30",
  },
  {
    ratio: "60 : 40",
    name: "Degree Heritage Blend",
    strength: "Syrupy & Smooth",
    bestFor: "Traditional frothy davara-tumbler degree coffee & jaggery brews",
    slug: "bymoor-degree-heritage-60-40",
  },
];

export const FALLBACK_OUTLETS: StoreOutletItem[] = [
  {
    id: "out-ckm",
    name: "Bymoor Coffee Roastery & Flagship Lounge",
    outletType: "Roastery Flagship",
    city: "Chikkamagaluru",
    state: "Karnataka",
    address: "MG Road, Near Azad Park, Chikkamagaluru 577101",
    phone: "+91 91085 53083",
    hours: "7:00 AM – 9:30 PM",
  },
  {
    id: "out-blr",
    name: "Bymoor Degree Kaapi Experience Bar",
    outletType: "Experience Cafe",
    city: "Bengaluru",
    state: "Karnataka",
    address: "100 Feet Road, Indiranagar, Bengaluru 560038",
    phone: "+91 96320 62109",
    hours: "6:30 AM – 10:00 PM",
  },
  {
    id: "out-mys",
    name: "Bymoor Heritage Filter House",
    outletType: "Experience Cafe",
    city: "Mysuru",
    state: "Karnataka",
    address: "D Devaraj Urs Road, Mysuru 570001",
    phone: "+91 91085 53083",
    hours: "7:00 AM – 9:00 PM",
  },
  {
    id: "out-mng",
    name: "Bymoor Coastal Roasts & Stockist",
    outletType: "Retail Stockist",
    city: "Mangaluru",
    state: "Karnataka",
    address: "Balmatta Road, Hampankatta, Mangaluru 575001",
    phone: "+91 96320 62109",
    hours: "8:30 AM – 8:30 PM",
  },
  {
    id: "out-chn",
    name: "Bymoor Mylapore Filter Counter",
    outletType: "Experience Cafe",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "Luz Church Road, Mylapore, Chennai 600004",
    phone: "+91 91085 53083",
    hours: "6:30 AM – 9:30 PM",
  },
  {
    id: "out-hyd",
    name: "Bymoor Jubilee Roasts Partner Store",
    outletType: "Retail Stockist",
    city: "Hyderabad",
    state: "Telangana",
    address: "Road No. 36, Jubilee Hills, Hyderabad 500033",
    phone: "+91 96320 62109",
    hours: "8:00 AM – 9:30 PM",
  },
];

export const MARKETPLACE_PARTNERS = [
  { name: "Amazon India", badge: "Prime Fulfilled", tag: "Pan-India Delivery" },
  { name: "Flipkart", badge: "Assured", tag: "Top Rated" },
  { name: "Blinkit", badge: "10-Min Delivery", tag: "Select Metros" },
  { name: "Zepto", badge: "Quick Commerce", tag: "Bengaluru · Chennai" },
  { name: "Swiggy Instamart", badge: "Express", tag: "South India" },
  { name: "BigBasket", badge: "Gourmet Store", tag: "Monthly Staples" },
];

export const FRANCHISE_MODELS = [
  {
    name: "Bymoor Kaapi Kiosk",
    area: "100 – 180 sq. ft.",
    investment: "₹4.5L – ₹6.5L",
    idealFor: "Tech parks, metro stations, malls & hospital corridors",
    highlights: [
      "Zero royalty on coffee decoction sales for first 6 months",
      "Turnkey brass filter brewing station & branded signage",
      "3-day barista & decoction consistency training",
      "Direct estate supply of 80:20 & 70:30 roasts",
    ],
  },
  {
    name: "Bymoor Express Degree Cafe",
    area: "300 – 550 sq. ft.",
    investment: "₹9.5L – ₹13L",
    idealFor: "High streets, residential hubs & college neighborhoods",
    highlights: [
      "Full filter kaapi, cold brew & South Indian snacks menu",
      "Retail counter selling 250g/500g Bymoor pouches",
      "Complete POS, packaging & digital marketing launch kit",
      "Dedicated Chikmagalur supply chain manager",
    ],
  },
  {
    name: "Bymoor Flagship Roastery Lounge",
    area: "900 – 1,400 sq. ft.",
    investment: "₹18L – ₹25L",
    idealFor: "Premier city hubs & boutique lifestyle districts",
    highlights: [
      "Live small-batch aroma roasting & manual pour-over bar",
      "Dedicated retail wall for specialty Grade AAA & brassware",
      "Territory exclusivity & corporate gifting hub rights",
      "Architect-designed Chikmagalur estate interior blueprint",
    ],
  },
];

export const ESTATE_INFRASTRUCTURE_STATS = [
  { value: "4,200+ ft", label: "Bababudangiri Elevation" },
  { value: "100%", label: "Shade-Grown Under Silver Oak" },
  { value: "600+ MT", label: "Annual Roasting & Processing Capacity" },
  { value: "24 Hours", label: "Roast-to-Dispatch Turnaround" },
];

export const COFFEE_JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "jrn-1",
    slug: "birthplace-of-indian-coffee-bababudangiri-chikmagalur",
    tag: "Coffee History",
    date: "Dec 02, 2026",
    author: "Bymoor Heritage Desk",
    readTime: "5 min read",
    image: heroPlantation,
    recommendedSlug: "bymoor-royal-reserve-filter-coffee",
    title: "From Seven Seeds to Every Home: The History of Chikkamagaluru Coffee",
    excerpt:
      "Overview: Indian coffee began in the 17th century on the misty slopes of Bababudangiri in Chikkamagaluru—evolving from sacred courtyard trees into South India's beloved filter kaapi ritual...",
    body: [
      "The story of Indian coffee is inseparable from Chikkamagaluru. In the late 1670s, the revered Sufi saint Hazrat Dada Hayath Mir Qalandar—popularly known as Baba Budan—returned from a pilgrimage to Yemen carrying seven raw coffee seeds tucked inside his robe, planting them in the misty hills of Chandragiri (now Bababudangiri) in Karnataka.",
      "By the 19th century, shaded mountain estates across Chikkamagaluru and the Western Ghats began cultivating high-grown Arabica under a canopy of silver oak, wild pepper, and cardamom. Unlike sun-baked monocultures elsewhere in the world, Chikkamagaluru's monsoon microclimate slowed cherry ripening, locking rich cocoa, nutty caramel, and floral sweetness into every bean.",
      "As coffee culture moved from estates into South Indian temple towns, households perfected the slow-drip metal filter and the iconic brass davara-tumbler pour—turning Chikkamagaluru harvest into an everyday celebration of warmth and togetherness.",
    ],
  },
  {
    id: "jrn-2",
    slug: "evolution-of-south-indian-filter-coffee-powder",
    tag: "Coffee History",
    date: "Nov 30, 2026",
    author: "Bymoor Roastery Team",
    readTime: "4 min read",
    image: packHills,
    recommendedSlug: "bymoor-degree-heritage-60-40",
    title: "From Streets to Homes: The Evolution of Filter Coffee Powder & Degree Kaapi",
    excerpt:
      "Overview: How South Indian coffee houses, salinometer-tested 'degree' milk, and traditional brass drip filters shaped the unmistakable aroma of morning kaapi...",
    body: [
      "Long before cafés existed on high streets, early South Indian coffee pioneers in temple towns and railway junctions tested milk purity with a lactometer—checking its 'degrees' so every cup poured thick, creamy, and unadulterated. That tradition gave birth to the cherished name 'Degree Coffee'.",
      "Roastmasters soon discovered that blending freshly roasted Chikkamagaluru Arabica with Jamnagar roasted chicory created a darker, velvety decoction that held its aroma even when whipped briskly between a brass davara and tumbler.",
      "Today, Bymoor Coffee preserves that exact heritage—small-batch roasting in Chikkamagaluru and nitrogen-flushing every pouch within hours of grinding so your kitchen smells just like a morning coffee house.",
    ],
  },
  {
    id: "jrn-3",
    slug: "how-to-choose-coffee-chicory-ratio",
    tag: "Brewing Guides",
    date: "Nov 28, 2026",
    author: "Prasad Velip · Master Taster",
    readTime: "4 min read",
    image: galleryRoasting,
    recommendedSlug: "bymoor-royal-reserve-filter-coffee",
    title: "Chikmagalur Coffee Powder: How to Choose 100%, 80:20, 70:30, or 60:40",
    excerpt:
      "Overview: Walk into any store and you will see numbers like 80:20 and 70:30 on coffee packs. Here is how each coffee-to-chicory ratio changes crema, strength, and sweetness...",
    body: [
      "In South Indian filter coffee, the ratio of roasted coffee beans to roasted chicory root determines both decoction viscosity and flavor balance.",
      "An 80:20 blend (Bymoor Royal Reserve) is the golden all-rounder: 80% high-elevation Arabica leads with dark chocolate and toasted almond aromatics, while 20% chicory adds velvet crema.",
      "Choose 70:30 or 60:40 if you love thick, hotel-style degree kaapi with full-cream milk, or step up to 100% Pure Arabica if you enjoy black coffee, French Press, or delicate clean milk brews.",
    ],
  },
  {
    id: "jrn-4",
    slug: "how-to-use-indian-brass-coffee-filter",
    tag: "Brewing Guides",
    date: "Nov 26, 2026",
    author: "Bymoor Brew Lab",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
    recommendedSlug: "heritage-brass-filter-set-combo",
    title: "How to Use a Traditional Indian Brass Coffee Filter for Authentic Decoction",
    excerpt:
      "Overview: Brewing authentic decoction at home takes just 15 minutes—learn the exact powder depth, water temperature, and pressing secret that prevents clogged filters...",
    body: [
      "The classic two-chamber South Indian filter looks simple, yet two small mistakes—pressing the powder too hard or using boiling water straight off a rolling boil—can choke the drip or scorch delicate oils.",
      "Add 3 heaped tablespoons of medium-fine filter grind into the upper chamber, tap gently to level, and rest the umbrella plunger lightly on top without forcing it down.",
      "Pour 120ml of 93°C hot water in slow circles, cover with the lid, and wait 12–15 minutes. Pour the dark, syrupy first-press decoction into steaming hot milk and aerate with your davara for a rich frothy crown.",
    ],
  },
  {
    id: "jrn-5",
    slug: "best-premium-instant-and-cold-coffee-recipes",
    tag: "Recipes & Hacks",
    date: "Nov 22, 2026",
    author: "Bymoor Cafe Kitchen",
    readTime: "4 min read",
    image: packCloseup,
    recommendedSlug: "bymoor-estate-instant-coffee",
    title: "6 Easy Café-Style Coffee Recipes You Can Make at Home in 5 Minutes",
    excerpt:
      "Overview: From whipped frothy iced coffee and Chikmagalur cardamom mocha to overnight cold brew tonic—turn your kitchen into a specialty coffee bar...",
    body: [
      "You don't need an expensive espresso machine to enjoy café-quality beverages at home. With Bymoor Freeze-Dried Instant Crystals or Cold Brew Steep Bags, barista drinks take under five minutes.",
      "For Café-Style Frothy Cold Coffee, whisk 2 tsp Bymoor Instant Gold with sugar and 2 tbsp warm water until thick and glossy, then pour over iced milk.",
      "For monsoon evenings, melt 15g dark chocolate into simmering milk with a pinch of crushed cardamom and stir in 1.5 tsp Bymoor Instant Coffee for an aromatic Chikmagalur Hot Mocha.",
    ],
  },
  {
    id: "jrn-6",
    slug: "best-coffee-in-chikmagalur-for-home-and-gifting",
    tag: "Estate & Gifting",
    date: "Nov 18, 2026",
    author: "Bymoor Curation Team",
    readTime: "3 min read",
    image: storyHarvest,
    recommendedSlug: "bymoor-mysore-nuggets-aaa",
    title: "Best Coffee in Chikkamagaluru for Home Brewing & Festive Gifting",
    excerpt:
      "Overview: Whether you are visiting the misty coffee hills or ordering online, discover why Grade AAA Mysore Nuggets and Brass Filter Gift Kits top every coffee lover's list...",
    body: [
      "Chikkamagaluru's elevation above 4,000 feet produces India's prized specialty export—Mysore Nuggets Extra Bold (Grade AAA)—uniform screen 19 beans celebrated globally for smooth baker's chocolate crema.",
      "For festive gifting, housewarmings, and corporate hampers, pairing a 500g aroma-lock pouch of Royal Reserve with a heavy-gauge pure brass filter and davara-tumbler set creates a keepsake used every single morning.",
      "All Bymoor pouches include a one-way aroma valve and re-sealable zipper so your gift stays estate-fresh from the Western Ghats to any doorstep in India.",
    ],
  },
];

export const SEEDED_REVIEWS: Record<string, ProductReviewItem[]> = {
  "bymoor-royal-reserve-filter-coffee": [
    {
      id: "rev-1",
      productSlug: "bymoor-royal-reserve-filter-coffee",
      reviewerName: "Ananya Deshpande",
      reviewerCity: "Bengaluru",
      rating: 5,
      title: "Authentic Chikmagalur aroma every morning",
      comment:
        "The 80:20 decoction is thick, golden, and smells just like traditional Chikmagalur estate coffee. Zero bitterness even on the second press.",
      verifiedPurchase: true,
      createdAt: "2026-10-18T08:30:00Z",
    },
    {
      id: "rev-2",
      productSlug: "bymoor-royal-reserve-filter-coffee",
      reviewerName: "Raghavendra Kulkarni",
      reviewerCity: "Mysuru",
      rating: 5,
      title: "Thick froth with brass davara set",
      comment:
        "Switched from supermarket brands to Bymoor Royal Reserve 500g. The aroma-lock zipper pouch keeps it estate-fresh for weeks.",
      verifiedPurchase: true,
      createdAt: "2026-10-25T11:15:00Z",
    },
  ],
  "bymoor-estate-pure-arabica": [
    {
      id: "rev-3",
      productSlug: "bymoor-estate-pure-arabica",
      reviewerName: "Vikramaditya Hegde",
      reviewerCity: "Mumbai",
      rating: 5,
      title: "Clean cocoa notes for black coffee",
      comment:
        "Brewed in a French press—super smooth, naturally sweet finish with zero chicory.",
      verifiedPurchase: true,
      createdAt: "2026-11-02T09:00:00Z",
    },
  ],
  "bymoor-estate-instant-coffee": [
    {
      id: "rev-4",
      productSlug: "bymoor-estate-instant-coffee",
      reviewerName: "Sneha Nair",
      reviewerCity: "Chennai",
      rating: 5,
      title: "Best instant coffee for busy workdays",
      comment:
        "Dissolves instantly in hot milk or cold water without losing real roasted coffee flavor.",
      verifiedPurchase: true,
      createdAt: "2026-11-10T14:20:00Z",
    },
  ],
};
