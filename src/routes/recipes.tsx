import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import {
  BREW_RECIPES,
  BLEND_RATIO_GUIDE,
  COFFEE_JOURNAL_ARTICLES,
} from "@/data/brandContent";
import type { JournalArticle } from "@/types/ecommerce";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Coffee,
  Flame,
  History,
  Sparkles,
  User,
  X,
} from "lucide-react";

export const Route = createFileRoute("/recipes")({
  head: () => ({
    meta: [
      { title: "Blogs, Coffee History & Brewing Recipes | Bymoor Coffee" },
      {
        name: "description",
        content:
          "Read Chikkamagaluru coffee history, South Indian filter coffee guides, coffee-to-chicory ratio comparisons, and home brewing recipes.",
      },
    ],
  }),
  component: RecipesPage,
});

const BLOG_TAGS = [
  "All",
  "Coffee History",
  "Brewing Guides",
  "Recipes & Hacks",
  "Estate & Gifting",
] as const;

const COFFEE_TIMELINE = [
  {
    era: "1670s",
    title: "Seven Seeds in Bababudangiri",
    text: "Saint Baba Budan plants seven Yemen coffee seeds in the hills of Chikkamagaluru—giving birth to Indian coffee.",
  },
  {
    era: "1840s",
    title: "Shade-Grown Canopy Estates",
    text: "Plantations flourish under silver oak, pepper, and cardamom canopies across the Western Ghats.",
  },
  {
    era: "1920s",
    title: "Brass Filter & Degree Kaapi",
    text: "South Indian households pair slow-drip brass filters and davara-tumblers with rich estate-roasted chicory blends.",
  },
  {
    era: "Today",
    title: "Bymoor Fresh-Roasted Dispatch",
    text: "Small-batch roasted in Chikkamagaluru and nitrogen-sealed for 24-hour pan-India delivery.",
  },
];

function RecipesPage() {
  const [selectedTag, setSelectedTag] =
    useState<(typeof BLOG_TAGS)[number]>("All");
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );

  const visibleArticles =
    selectedTag === "All"
      ? COFFEE_JOURNAL_ARTICLES
      : COFFEE_JOURNAL_ARTICLES.filter((a) => a.tag === selectedTag);

  return (
    <PageShell topPadding>
      {/* Top Banner (Levista Blog Header Style) */}
      <section className="bg-[#0E382E] py-14 sm:py-16 text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-[#D9A441]">
            <BookOpen className="size-3.5" /> BLOGS &amp; BREWING GUIDES
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold">
            Our Blogs &amp; Chikkamagaluru Coffee Stories
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xs sm:text-base text-white/80">
            Explore the 350-year history of Indian coffee in Chikkamagaluru, master traditional brass filter decoctions, and discover café-style home recipes.
          </p>
        </div>
      </section>

      {/* OUR BLOGS — Levista-Inspired Illustrated Grid */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-[#1F5E46]">OUR BLOGS</span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-foreground">
                Stories, Coffee History &amp; Brew Guides
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap">
              {BLOG_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedTag === tag
                      ? "bg-[#1F5E46] text-white shadow-sm"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-[#1F5E46]/40"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-lg hover:border-[#1F5E46]/40"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="relative block w-full aspect-[16/10] overflow-hidden bg-muted text-left"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#1F5E46] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white shadow-sm">
                      {article.tag}
                    </span>
                  </button>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between text-[0.72rem] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3.5 text-[#1F5E46]" /> Date: {article.date}
                      </span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3
                      onClick={() => setActiveArticle(article)}
                      className="mt-2.5 font-display text-lg sm:text-xl font-bold text-foreground group-hover:text-[#1F5E46] transition-colors cursor-pointer line-clamp-2"
                    >
                      {article.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-border/60 flex items-center justify-between">
                  <span className="text-[0.72rem] text-muted-foreground truncate">
                    By {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1F5E46] hover:underline shrink-0"
                  >
                    Read Blog <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Chikkamagaluru Coffee Heritage Timeline */}
      <section className="bg-[#FBF5EC] dark:bg-card py-14 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="eyebrow inline-flex items-center gap-1.5 text-[#1F5E46]">
              <History className="size-3.5" /> Coffee Heritage Timeline
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-foreground">
              350+ Years of Chikkamagaluru Coffee Legacy
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {COFFEE_TIMELINE.map((step) => (
              <div
                key={step.era}
                className="rounded-2xl border border-border bg-background p-4 sm:p-6 space-y-2"
              >
                <span className="inline-block rounded-full bg-[#F3E9DB] px-3 py-1 font-mono text-xs font-bold text-[#1F5E46]">
                  {step.era}
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Brewing Recipes */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-12">
          <div>
            <span className="eyebrow inline-flex items-center gap-1.5 text-[#1F5E46]">
              <Coffee className="size-3.5" /> Home Brewing Guides
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-foreground">
              Step-by-Step Filter, Cold Brew &amp; Café Recipes
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {BREW_RECIPES.map((recipe) => (
              <article
                key={recipe.id}
                className="rounded-2xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-[#1F5E46]/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F3E9DB] px-3 py-1 text-xs font-bold text-[#1F5E46]">
                      {recipe.method}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                      <Clock className="size-3.5 text-[#1F5E46]" /> {recipe.prepTime} · {recipe.difficulty}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-foreground">
                    {recipe.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {recipe.description}
                  </p>

                  <div className="mt-4 rounded-xl bg-muted border border-border px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
                    <span>
                      <strong className="text-foreground">Brew Ratio:</strong>{" "}
                      <span className="text-muted-foreground">{recipe.ratio}</span>
                    </span>
                    <span className="font-semibold text-[#1F5E46]">{recipe.recommendedBlend}</span>
                  </div>

                  <ol className="mt-5 space-y-3">
                    {recipe.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#F3E9DB] font-mono text-xs font-bold text-[#1F5E46]">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 rounded-xl border border-[#1F5E46]/20 bg-[#F3E9DB]/60 dark:bg-muted p-4 text-xs">
                  <p className="font-semibold text-[#1F5E46] flex items-center gap-1.5">
                    <Sparkles className="size-3.5" /> Roaster's Pro Tip
                  </p>
                  <p className="mt-1 text-muted-foreground">{recipe.proTip}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Ratio quick lookup */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                  <Flame className="size-5 text-[#1F5E46]" /> Quick Blend Pairing Chart
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Pick the right coffee-to-chicory balance for your household preference.
                </p>
              </div>
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F5E46] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0E382E]"
              >
                Shop All Blends <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {BLEND_RATIO_GUIDE.map((b) => (
                <Link
                  key={b.ratio}
                  to="/products/$slug"
                  params={{ slug: b.slug }}
                  className="rounded-xl border border-border bg-background p-4 hover:border-[#1F5E46]/50 transition-colors"
                >
                  <span className="font-mono text-sm font-bold text-[#1F5E46]">{b.ratio}</span>
                  <p className="mt-1 font-display font-bold text-foreground">{b.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{b.bestFor}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Blog Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveArticle(null)}
          />
          <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
            <article className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-card border border-border shadow-2xl">
              <div className="relative aspect-[16/9] w-full bg-muted">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <X className="size-5" />
                </button>
                <span className="absolute left-4 bottom-4 rounded-full bg-[#1F5E46] px-3.5 py-1 text-xs font-bold text-white">
                  {activeArticle.tag}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5 text-[#1F5E46]" /> {activeArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <User className="size-3.5 text-[#1F5E46]" /> {activeArticle.author}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5 text-[#1F5E46]" /> {activeArticle.readTime}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {activeArticle.title}
                </h2>

                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground pt-2">
                  {activeArticle.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  {activeArticle.recommendedSlug && (
                    <Link
                      to="/products/$slug"
                      params={{ slug: activeArticle.recommendedSlug }}
                      onClick={() => setActiveArticle(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1F5E46] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0E382E]"
                    >
                      Shop Featured Blend <ArrowRight className="size-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold hover:bg-muted"
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}
    </PageShell>
  );
}
