"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Compass, Hash, Search } from "lucide-react";
import {
  ARTICLES,
  CATEGORIES,
  TRENDING_TOPICS,
  getCategoryCounts,
} from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import { CategorySelector } from "@/components/news/CategorySelector";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import type { CategorySlug } from "@/types/news";

export default function ExplorePage() {
  const router = useRouter();
  const { setActiveCategory, openSearch } = usePortal();
  const [selectedDesk, setSelectedDesk] = useState<CategorySlug>("all");
  const counts = getCategoryCounts();

  const deskArticles = useMemo(() => {
    if (selectedDesk === "all") return ARTICLES.slice(0, 9);
    return ARTICLES.filter((a) => a.category === selectedDesk);
  }, [selectedDesk]);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-[var(--accent-primary)]">
            <Compass className="h-4 w-4" />
            <span className="type-kicker">Explore Meridian</span>
          </div>
          <h1 className="type-h1 text-[var(--text-primary)]">
            Desks, Deep Dives &amp; Emerging Signals
          </h1>
          <p className="type-ui text-[var(--text-secondary)]">
            Browse curated reporting across seven editorial desks or jump straight to fast-moving topics.
          </p>
        </div>

        <button
          type="button"
          onClick={openSearch}
          className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)] hover:opacity-95 transition-opacity self-start md:self-center"
          style={{ background: "var(--accent-gradient)" }}
        >
          <Search className="h-4 w-4" />
          <span>Search Archive</span>
        </button>
      </section>

      {/* Editorial Desks Matrix */}
      <section id="categories" aria-label="Editorial desks" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="type-h2 text-[var(--text-primary)]">Editorial Desks</h2>
          <span className="type-meta text-[var(--text-muted)]">
            {ARTICLES.length} published dispatches
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-[1440px]:grid-cols-4 gap-4">
          {CATEGORIES.filter((c) => c.slug !== "all").map((cat) => {
            const count = counts[cat.slug as Exclude<CategorySlug, "all">];
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.slug);
                  router.push("/");
                }}
                className="news-card-surface group text-left p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full px-2.5 py-1 type-kicker bg-[var(--accent-tint)] text-[var(--accent-primary)]">
                      {count} stories
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="type-h3 text-[var(--text-primary)]">{cat.label}</h3>
                  <p className="type-ui text-[var(--text-secondary)] line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trending Signals */}
      <section aria-label="Trending signals" className="space-y-4">
        <h2 className="type-h2 text-[var(--text-primary)]">Trending Signals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TRENDING_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedDesk(topic.category)}
              className="flex items-center justify-between rounded-[var(--radius-lg)] bg-[var(--bg-surface)] px-4 py-3.5 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] transition-colors text-left"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Hash className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span className="type-h4 text-[var(--text-primary)] truncate">
                    {topic.label}
                  </span>
                </div>
                <p className="type-meta text-[var(--text-muted)] capitalize mt-0.5">
                  {topic.category} · {topic.storyCount} stories
                </p>
              </div>
              <span
                className="text-xs font-semibold shrink-0 ml-2"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--status-success)",
                }}
              >
                {topic.velocity}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Filterable Catalog */}
      <section aria-label="Curated stories" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="type-h2 text-[var(--text-primary)]">Curated Archive</h2>
        </div>

        <CategorySelector
          activeCategory={selectedDesk}
          onSelect={setSelectedDesk}
          sticky={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-6">
          {deskArticles.map((article, idx) => (
            <StandardNewsCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
