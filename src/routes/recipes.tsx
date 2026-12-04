import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/bymoor/PageShell";
import {
  BREW_RECIPES,
  BLEND_RATIO_GUIDE,
  COFFEE_JOURNAL_ARTICLES,
} from "@/data/brandContent";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Coffee,
  Flame,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/recipes")({
  head: () => ({
    meta: [
      { title: "South Indian Filter Coffee Brewing Guide, Recipes & Journal | Bymoor Coffee" },
      {
        name: "description",
        content:
          "Master authentic Chikmagalur brass filter decoction, frothy instant coffee, mocha, cold brew, and read estate coffee stories.",
      },
    ],
  }),
  component: RecipesPage,
});

function RecipesPage() {
  const [expandedArticle, setExpandedArticle] = useState<string | null>(
    COFFEE_JOURNAL_ARTICLES[0]?.id ?? null
  );

  return (
    <PageShell topPadding>
      <section className="bg-espresso py-16 text-cream border-b border-accent/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 text-center">
          <span className="eyebrow inline-flex items-center gap-2 text-accent">
            <Coffee className="size-3.5" /> The Art of South Indian Brewing
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold">
            Brewing Guides &amp; <span className="text-gold-gradient">Coffee Journal</span>
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-cream/75">
            From slow brass-filter decoction to café-style cold coffee and Chikmagalur origin stories—brew every cup like an estate roaster.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 space-y-14">
          {/* Recipes Grid */}
          <div className="grid gap-8 lg:grid-cols-2">
            {BREW_RECIPES.map((recipe) => (
              <article
                key={recipe.id}
                className="rounded-[2rem] border border-border bg-card p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:border-accent/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">
                      {recipe.method}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                      <Clock className="size-3.5 text-accent" /> {recipe.prepTime} · {recipe.difficulty}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
                    {recipe.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {recipe.description}
                  </p>

                  <div className="mt-4 rounded-xl bg-muted/50 border border-border px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
                    <span>
                      <strong className="text-foreground">Brew Ratio:</strong>{" "}
                      <span className="text-muted-foreground">{recipe.ratio}</span>
                    </span>
                    <span className="font-semibold text-accent">{recipe.recommendedBlend}</span>
                  </div>

                  <ol className="mt-5 space-y-3">
                    {recipe.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/20 font-mono text-xs font-bold text-accent">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 rounded-xl border border-accent/25 bg-accent/5 p-4 text-xs">
                  <p className="font-semibold text-accent flex items-center gap-1.5">
                    <Sparkles className="size-3.5" /> Roaster's Pro Tip
                  </p>
                  <p className="mt-1 text-muted-foreground">{recipe.proTip}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Coffee Journal / Editorial Stories (Levista Blog Pattern) */}
          <div className="space-y-6">
            <div>
              <span className="eyebrow inline-flex items-center gap-1.5 text-accent">
                <BookOpen className="size-3.5" /> Chikmagalur Coffee Journal
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Stories, Ratios &amp; Freshness Guides
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {COFFEE_JOURNAL_ARTICLES.map((article) => {
                const isOpen = expandedArticle === article.id;
                return (
                  <article
                    key={article.id}
                    className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="rounded-full bg-accent/15 px-3 py-0.5 font-bold text-accent">
                          {article.tag}
                        </span>
                        <span className="text-muted-foreground">{article.readTime}</span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {article.excerpt}
                      </p>

                      {isOpen && (
                        <div className="mt-4 space-y-3 border-t border-border pt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {article.body.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedArticle(isOpen ? null : article.id)
                      }
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                    >
                      {isOpen ? (
                        <>
                          Show Less <ChevronUp className="size-3.5" />
                        </>
                      ) : (
                        <>
                          Read Full Guide <ChevronDown className="size-3.5" />
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Ratio quick lookup */}
          <div className="rounded-[2rem] border border-border bg-card p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                  <Flame className="size-5 text-accent" /> Quick Blend Pairing Chart
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Pick the right coffee-to-chicory balance for your household preference.
                </p>
              </div>
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground"
              >
                Shop All Blends <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BLEND_RATIO_GUIDE.map((b) => (
                <Link
                  key={b.ratio}
                  to="/products/$slug"
                  params={{ slug: b.slug }}
                  className="rounded-xl border border-border bg-background p-4 hover:border-accent/50 transition-colors"
                >
                  <span className="font-mono text-sm font-bold text-accent">{b.ratio}</span>
                  <p className="mt-1 font-display font-bold text-foreground">{b.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{b.bestFor}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
