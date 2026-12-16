"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import Link from "next/link";
import {
  ARTICLES,
  CATEGORIES,
  FEATURED_ARTICLES,
  HERO_ARTICLE,
  MOST_READ_ARTICLES,
} from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import { BreakingTicker } from "@/components/news/BreakingTicker";
import { CategorySelector } from "@/components/news/CategorySelector";
import { HeroArticle } from "@/components/news/HeroArticle";
import { FeaturedStoryCard } from "@/components/news/FeaturedStoryCard";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import { HorizontalNewsCard } from "@/components/news/HorizontalNewsCard";
import { NewsletterCard } from "@/components/news/NewsletterCard";
import {
  HeroSkeleton,
  HorizontalCardSkeleton,
  StandardCardSkeleton,
} from "@/components/news/CardSkeleton";
import { AdSlot } from "@/components/news/AdSlot";
import { RightRail } from "@/components/layout/RightRail";
import type { CategorySlug } from "@/types/news";

export default function HomePage() {
  const { activeCategory, setActiveCategory } = usePortal();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleCategoryChange = (slug: CategorySlug) => {
    if (slug === activeCategory) return;
    setActiveCategory(slug);
  };

  const triggerEditionRefresh = () => {
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 450);
  };

  const activeCategoryMeta = CATEGORIES.find((c) => c.slug === activeCategory);

  const standardGridArticles = useMemo(() => {
    const excludeIds = new Set([
      HERO_ARTICLE.id,
      ...FEATURED_ARTICLES.map((f) => f.id),
    ]);
    return ARTICLES.filter((a) => !excludeIds.has(a.id)).slice(0, 6);
  }, []);

  const latestFeedArticles = useMemo(() => {
    const usedIds = new Set([
      HERO_ARTICLE.id,
      ...FEATURED_ARTICLES.map((f) => f.id),
      ...standardGridArticles.map((s) => s.id),
    ]);
    return ARTICLES.filter((a) => !usedIds.has(a.id)).slice(0, 5);
  }, [standardGridArticles]);

  const designScienceSpotlight = useMemo(() => {
    return ARTICLES.filter(
      (a) => a.category === "design" || a.category === "science"
    ).slice(0, 3);
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeCategory === "all") return ARTICLES;
    return ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-6">
      {/* Top Breaking Ticker */}
      <BreakingTicker />

      {/* Sticky Category Selector */}
      <CategorySelector
        activeCategory={activeCategory}
        onSelect={handleCategoryChange}
        sticky
      />

      {/* Main Content + Sticky Right Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_296px] xl:grid-cols-[1fr_320px] min-[1440px]:grid-cols-[1fr_340px] gap-6 xl:gap-8 items-start">
        {/* Main Editorial Canvas */}
        <div className="min-w-0 space-y-8">
          {isRefreshing ? (
            <div className="space-y-6">
              <HeroSkeleton />
              <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-6">
                <StandardCardSkeleton />
                <StandardCardSkeleton />
                <StandardCardSkeleton />
              </div>
              <div className="space-y-4">
                <HorizontalCardSkeleton />
                <HorizontalCardSkeleton />
              </div>
            </div>
          ) : activeCategory === "all" ? (
            <>
              {/* Hero Lead Story */}
              <HeroArticle article={HERO_ARTICLE} />

              {/* Featured 2-Up Stories */}
              <section aria-label="Featured stories" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="type-h2 text-[var(--text-primary)]">
                    Featured Dispatches
                  </h2>
                  <button
                    type="button"
                    onClick={triggerEditionRefresh}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Refresh Feed</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {FEATURED_ARTICLES.map((article, idx) => (
                    <FeaturedStoryCard
                      key={article.id}
                      article={article}
                      index={idx}
                    />
                  ))}
                </div>
              </section>

              {/* Leaderboard Ad Space */}
              <AdSlot variant="leaderboard" />

              {/* Mobile-Only Swipeable Trending Carousel (design.md §11) */}
              <section
                aria-label="Trending stories carousel"
                className="md:hidden space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h2 className="type-h2 text-[var(--text-primary)]">
                    Trending Now
                  </h2>
                  <span className="type-meta text-[var(--text-muted)]">
                    Swipe →
                  </span>
                </div>
                <div className="no-scrollbar flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-1">
                  {MOST_READ_ARTICLES.map((article, idx) => (
                    <div
                      key={article.id}
                      className="w-[82vw] max-w-[330px] shrink-0 snap-start"
                    >
                      <StandardNewsCard article={article} index={idx} />
                    </div>
                  ))}
                </div>
              </section>

              {/* Multi-Column Standard News Grid */}
              <section aria-label="Top stories" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="type-h2 text-[var(--text-primary)]">
                    Top Stories
                  </h2>
                  <Link
                    href="/explore"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:opacity-80"
                  >
                    <span>All desks</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-6">
                  {standardGridArticles.map((article, idx) => (
                    <StandardNewsCard
                      key={article.id}
                      article={article}
                      index={idx}
                    />
                  ))}
                </div>
              </section>

              {/* Latest News Chronological Horizontal Feed */}
              <section
                aria-label="Latest news feed"
                className="deferred-band space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="type-h2 text-[var(--text-primary)]">
                    Latest Dispatch
                  </h2>
                  <span className="type-meta text-[var(--text-muted)]">
                    Updated continuously
                  </span>
                </div>

                <div className="space-y-3.5">
                  {latestFeedArticles.map((article, idx) => (
                    <HorizontalNewsCard
                      key={article.id}
                      article={article}
                      index={idx}
                    />
                  ))}
                </div>
              </section>

              {/* In-Feed Native Ad Space */}
              <AdSlot variant="infeed" />

              {/* Category Spotlight Band */}
              <section
                aria-label="Design and Science spotlight"
                className="deferred-band space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="type-kicker text-[var(--accent-primary)]">
                      Weekend Essay Spotlight
                    </p>
                    <h2 className="type-h2 text-[var(--text-primary)]">
                      Science &amp; Design Craft
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("design")}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:opacity-80"
                  >
                    <span>Design desk</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-6">
                  {designScienceSpotlight.map((article, idx) => (
                    <StandardNewsCard
                      key={article.id}
                      article={article}
                      index={idx}
                    />
                  ))}
                </div>
              </section>

              {/* Full Editorial Newsletter Module */}
              <NewsletterCard variant="editorial" />
            </>
          ) : (
            /* Filtered Category View */
            <div className="space-y-6">
              <div className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <p className="type-kicker text-[var(--accent-primary)]">
                    Desk Dispatch
                  </p>
                  <h1 className="type-h1 text-[var(--text-primary)]">
                    {activeCategoryMeta?.label}
                  </h1>
                  <p className="type-ui text-[var(--text-secondary)]">
                    {activeCategoryMeta?.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCategoryChange("all")}
                  className="self-start sm:self-center shrink-0 rounded-full bg-[var(--bg-sunken)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Back to All
                </button>
              </div>

              {filteredArticles[0] && (
                <HeroArticle article={filteredArticles[0]} />
              )}

              {filteredArticles.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-6">
                  {filteredArticles.slice(1).map((article, idx) => (
                    <StandardNewsCard
                      key={article.id}
                      article={article}
                      index={idx}
                    />
                  ))}
                </div>
              )}

              <NewsletterCard variant="editorial" />
            </div>
          )}
        </div>

        {/* Sticky Right Rail (Stacks cleanly below main feed on mobile/tablet) */}
        <RightRail onSelectCategory={handleCategoryChange} />
      </div>
    </div>
  );
}
