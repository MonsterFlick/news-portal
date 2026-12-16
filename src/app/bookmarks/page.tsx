"use client";

import React, { useMemo } from "react";
import { Bookmark, Trash2 } from "lucide-react";
import { ARTICLES } from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import { EmptyState } from "@/components/news/EmptyState";

export default function BookmarksPage() {
  const { bookmarks, clearBookmarks } = usePortal();

  const savedArticles = useMemo(() => {
    const map = new Map(ARTICLES.map((a) => [a.id, a]));
    return bookmarks
      .map((id) => map.get(id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [bookmarks]);

  return (
    <div className="space-y-8">
      <section className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[var(--accent-primary)]">
            <Bookmark className="h-4 w-4" />
            <span className="type-kicker">Reading List</span>
          </div>
          <h1 className="type-h1 text-[var(--text-primary)]">Saved Stories</h1>
          <p className="type-ui text-[var(--text-secondary)]">
            Your curated dispatches, stored locally for calm, offline-ready reading.
          </p>
        </div>

        {savedArticles.length > 0 && (
          <button
            type="button"
            onClick={clearBookmarks}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[var(--bg-sunken)] px-4 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--status-breaking)] transition-colors self-start sm:self-center"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All ({savedArticles.length})</span>
          </button>
        )}
      </section>

      {savedArticles.length === 0 ? (
        <div className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
          <EmptyState
            icon={Bookmark}
            title="No saved stories yet"
            description="Tap the bookmark icon on any dispatch to build your personal weekend reading edition."
            actionLabel="Explore Top Stories"
            actionHref="/"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-6">
          {savedArticles.map((article, idx) => (
            <StandardNewsCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
