import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import { PRODUCTS } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import {
  fetchProductReviewsFromApi,
  fetchProductsFromApi,
  submitProductReviewToApi,
} from "@/lib/api";
import type { GrindType, Product, ProductReviewItem } from "@/types/ecommerce";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Coffee,
  Flame,
  Heart,
  MapPin,
  MessageSquarePlus,
  Minus,
  Mountain,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const prod = PRODUCTS.find((p) => p.slug === params.slug);
    return {
      meta: [
        { title: prod ? `${prod.name} | Bymoor Coffee` : "Coffee Blend | Bymoor Coffee" },
        {
          name: "description",
          content: prod?.description ?? "Authentic Chikmagalur estate coffee by Bymoor Coffee.",
        },
      ],
    };
  },
  component: ProductDetailPage,
});

function ScoreMeter({ label, score }: { label: string; score: number }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className="font-mono font-bold text-foreground">{score}/5</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full ${
              i < score ? "bg-accent" : "bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);
  const product = catalog.find((p) => p.slug === slug);
  const { addToCart, buyNow, toggleWishlist, isInWishlist } = useShop();

  useEffect(() => {
    void fetchProductsFromApi().then(setCatalog);
  }, []);

  const [selectedWeight, setSelectedWeight] = useState(
    product?.variants[0]?.weight ?? "500 g"
  );
  const [selectedGrind, setSelectedGrind] = useState<GrindType>(
    product?.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)"
  );
  const [purchasePlan, setPurchasePlan] = useState<"one-time" | "monthly">("one-time");
  const [qty, setQty] = useState(1);

  const [reviews, setReviews] = useState<ProductReviewItem[]>([]);
  const [reviewRating, setReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedWeight(product.variants[0]?.weight ?? "500 g");
    setSelectedGrind(
      product.availableGrinds[0] ?? "South Indian Filter (Medium-Fine)"
    );
    void fetchProductReviewsFromApi(product.slug).then(setReviews);
  }, [product?.slug]);

  if (!product) {
    return (
      <PageShell topPadding>
        <div className="mx-auto max-w-3xl px-5 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">Blend Not Found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The coffee blend you requested could not be found.
          </p>
          <Link
            to="/shop"
            search={{}}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground"
          >
            <ArrowLeft className="size-4" /> Back to Shop
          </Link>
        </div>
      </PageShell>
    );
  }

  const fallbackVariant = product.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
  const currentVariant =
    product.variants.find((v) => v.weight === selectedWeight) ?? fallbackVariant;
  const effectivePrice =
    purchasePlan === "monthly"
      ? Math.round(currentVariant.price * 0.9)
      : currentVariant.price;
  const discountPct = Math.round(
    ((currentVariant.mrp - effectivePrice) / currentVariant.mrp) * 100
  );
  const inWishlist = isInWishlist(product.id);
  const related = catalog.filter((p) => p.id !== product.id).slice(0, 3);

  const totalReviewCount = Math.max(product.reviewsCount, reviews.length);
  const avgRating =
    reviews.length > 0
      ? Number(
          (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        )
      : product.rating;

  const handleReviewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSubmittingReview(true);
    const created = await submitProductReviewToApi({
      productSlug: product.slug,
      reviewerName: String(fd.get("reviewerName") || ""),
      reviewerCity: String(fd.get("reviewerCity") || ""),
      rating: reviewRating,
      title: String(fd.get("title") || ""),
      comment: String(fd.get("comment") || ""),
    });
    setReviews((prev) => [created, ...prev]);
    setSubmittingReview(false);
    e.currentTarget.reset();
    toast.success("Thank you! Your coffee review has been published.");
  };

  return (
    <PageShell topPadding>
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-10 lg:py-14">
        <Link
          to="/shop"
          search={{}}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-accent transition-colors"
        >
          <ArrowLeft className="size-3.5" /> Back to All Coffees
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14 items-start">
          {/* Image */}
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-foreground shadow-gold">
              {product.badge}
            </span>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle Wishlist"
              className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-card/90 text-foreground backdrop-blur-sm shadow-md hover:scale-105 transition-transform"
            >
              <Heart className={`size-5 ${inWishlist ? "fill-rose-500 text-rose-500" : ""}`} />
            </button>
          </div>

          {/* Info & Purchase Controls */}
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1 font-semibold text-accent">
                  <Flame className="size-3.5" /> {product.roastLevel}
                </span>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
                >
                  <Star className="size-3.5 fill-accent" /> {avgRating} ({totalReviewCount} reviews)
                </a>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-foreground">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-secondary">
                {product.subtitle}
              </p>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-3 rounded-2xl border border-border bg-card p-5">
              <span className="font-display text-4xl font-bold text-secondary">
                ₹{effectivePrice}
              </span>
              <span className="text-base text-muted-foreground line-through">
                ₹{currentVariant.mrp}
              </span>
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-accent">
                Save {discountPct}%
              </span>
              <span className="ml-auto text-xs text-muted-foreground">
                Inclusive of all taxes
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {/* Flavor notes */}
            <div className="flex flex-wrap gap-2">
              {product.notes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-foreground"
                >
                  {note}
                </span>
              ))}
            </div>

            {/* Weight Selection */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                1. Choose Pack Size
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.weight}
                    type="button"
                    onClick={() => setSelectedWeight(v.weight)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all border ${
                      currentVariant.weight === v.weight
                        ? "border-accent bg-accent text-accent-foreground shadow-sm"
                        : "border-border bg-card text-foreground hover:border-accent/50"
                    }`}
                  >
                    {v.weight} · ₹{v.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Grind Selection */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                2. Select Grind Type
              </span>
              <select
                value={selectedGrind}
                onChange={(e) => setSelectedGrind(e.target.value as GrindType)}
                className="w-full rounded-xl border border-border bg-card py-3 px-4 text-sm text-foreground focus:border-accent focus:outline-none"
              >
                {product.availableGrinds.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Subscribe & Save vs One-Time (Levista replenishment feature) */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                3. Purchase Frequency
              </span>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPurchasePlan("one-time")}
                  className={`rounded-xl border p-3.5 text-left transition-all ${
                    purchasePlan === "one-time"
                      ? "border-accent bg-accent/10"
                      : "border-border bg-card hover:border-accent/40"
                  }`}
                >
                  <p className="text-xs font-bold text-foreground">One-Time Purchase</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-secondary">
                    ₹{currentVariant.price}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setPurchasePlan("monthly")}
                  className={`rounded-xl border p-3.5 text-left transition-all ${
                    purchasePlan === "monthly"
                      ? "border-accent bg-accent/10"
                      : "border-border bg-card hover:border-accent/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-foreground flex items-center gap-1">
                      <RefreshCw className="size-3 text-accent" /> Monthly Estate Refill
                    </p>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.6rem] font-bold text-emerald-500">
                      +10% OFF
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm font-bold text-secondary">
                    ₹{Math.round(currentVariant.price * 0.9)} / month
                  </p>
                </button>
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center rounded-full border border-border bg-card px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2 text-muted-foreground hover:text-foreground"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-2 text-muted-foreground hover:text-foreground"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(product, currentVariant.weight, selectedGrind, qty, true, purchasePlan)
                }
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-background py-3.5 px-6 text-sm font-bold text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <ShoppingBag className="size-4" /> Add to Cart
              </button>

              <button
                type="button"
                onClick={() =>
                  buyNow(product, currentVariant.weight, selectedGrind, qty, purchasePlan)
                }
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full bg-accent py-3.5 px-6 text-sm font-bold text-accent-foreground shadow-gold hover:brightness-105 transition-all"
              >
                <Zap className="size-4" /> Buy Now
              </button>
            </div>

            {/* Tasting Profile & Estate Specs */}
            <div className="grid gap-6 sm:grid-cols-2 rounded-2xl border border-border bg-card p-6">
              <div className="space-y-3">
                <p className="eyebrow text-accent">Cup Profile</p>
                <ScoreMeter label="Aroma" score={product.aromaScore} />
                <ScoreMeter label="Body & Decoction" score={product.bodyScore} />
                <ScoreMeter label="Acidity" score={product.acidityScore} />
              </div>

              <div className="space-y-3 text-xs">
                <p className="eyebrow text-accent">Estate Provenance</p>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="size-4 text-accent shrink-0" />
                  <span><strong className="text-foreground">Origin:</strong> {product.origin}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Mountain className="size-4 text-accent shrink-0" />
                  <span><strong className="text-foreground">Elevation:</strong> {product.elevation}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Coffee className="size-4 text-accent shrink-0" />
                  <span><strong className="text-foreground">Ratio:</strong> {product.blendRatio}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Truck className="size-4 text-accent shrink-0" />
                  <span><strong className="text-foreground">Dispatch:</strong> Roasted &amp; shipped within 24 hrs</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <ShieldCheck className="size-4 text-accent shrink-0" />
                  <span><strong className="text-foreground">Payment:</strong> Razorpay UPI / Cards &amp; COD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Customer Reviews Section (Levista Product-Page Pattern) */}
        <section id="reviews" className="mt-20 border-t border-border pt-14">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <div className="space-y-6">
              <div>
                <span className="eyebrow text-accent">Verified Buyer Feedback</span>
                <h2 className="mt-2 font-display text-3xl font-bold">
                  Customer Reviews ({totalReviewCount})
                </h2>
                <div className="mt-3 flex items-center gap-3">
                  <span className="font-display text-5xl font-bold text-accent">
                    {avgRating}
                  </span>
                  <div>
                    <div className="flex gap-1 text-accent">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-4 fill-accent" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Based on verified Chikmagalur roast orders
                    </p>
                  </div>
                </div>
              </div>

              {/* Write a Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="rounded-3xl border border-border bg-card p-6 space-y-4"
              >
                <h3 className="font-display text-lg font-bold flex items-center gap-2">
                  <MessageSquarePlus className="size-4 text-accent" /> Write a Review
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-0.5"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`size-5 ${
                          star <= reviewRating
                            ? "fill-accent text-accent"
                            : "text-muted-foreground/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    name="reviewerName"
                    type="text"
                    placeholder="Your Name *"
                    className="rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:border-accent focus:outline-none"
                  />
                  <input
                    name="reviewerCity"
                    type="text"
                    placeholder="City (e.g. Bengaluru)"
                    className="rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:border-accent focus:outline-none"
                  />
                </div>
                <input
                  required
                  name="title"
                  type="text"
                  placeholder="Review headline (e.g. Rich golden decoction!)"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:border-accent focus:outline-none"
                />
                <textarea
                  required
                  name="comment"
                  rows={3}
                  placeholder="Share how you brew it and what you loved about the aroma & taste..."
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full rounded-full bg-accent py-2.5 px-5 text-xs font-bold text-accent-foreground shadow-gold hover:brightness-105 disabled:opacity-60"
                >
                  {submittingReview ? "Publishing..." : "Submit Verified Review"}
                </button>
              </form>
            </div>

            <div className="space-y-4">
              {reviews.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                  Be the first to review <strong>{product.name}</strong>!
                </div>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-border bg-card p-6 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-accent">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`size-3.5 ${
                              i < rev.rating ? "fill-accent" : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[0.65rem] font-bold text-emerald-500">
                          <CheckCircle2 className="size-3" /> Verified Buyer
                        </span>
                      )}
                    </div>
                    <h4 className="font-display font-bold text-foreground">{rev.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{rev.comment}</p>
                    <p className="text-xs text-muted-foreground pt-1">
                      <strong className="text-foreground">{rev.reviewerName}</strong> · {rev.reviewerCity}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        <div className="mt-20 border-t border-border pt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              More From Chikmagalur Estates
            </h2>
            <Link to="/recipes" className="text-xs font-semibold text-accent hover:underline">
              How to Brew Filter Coffee →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((item) => {
              const v = item.variants[0] ?? { weight: "500 g", price: 390, mrp: 600 };
              return (
                <Link
                  key={item.id}
                  to="/products/$slug"
                  params={{ slug: item.slug }}
                  className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/50 transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/10] w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-5">
                    <span className="text-[0.65rem] font-bold uppercase tracking-wider text-accent">
                      {item.blendRatio}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-bold text-secondary">₹{v.price}</span>
                      <span className="text-xs text-muted-foreground line-through">₹{v.mrp}</span>
                      <span className="ml-auto inline-flex items-center gap-1 text-[0.7rem] text-emerald-500 font-semibold">
                        <Check className="size-3" /> In Stock
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
