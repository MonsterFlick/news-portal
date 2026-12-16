"use client";

import React from "react";
import { Search } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { TrendingTopicsWidget } from "@/components/news/TrendingTopicsWidget";
import { TrendingWidget } from "@/components/news/TrendingWidget";
import { PopularCategories } from "@/components/news/PopularCategories";
import { NewsletterCard } from "@/components/news/NewsletterCard";
import { AdSlot } from "@/components/news/AdSlot";
import type { CategorySlug } from "@/types/news";

interface RightRailProps {
  onSelectCategory?: (slug: CategorySlug) => void;
}

export function RightRail({ onSelectCategory }: RightRailProps) {
  const { openSearch } = usePortal();

  return (
    <aside
      aria-label="Trending and highlights"
      className="space-y-6 lg:sticky lg:top-6 lg:self-start"
    >
      {/* Compact Search Pill Trigger */}
      <button
        type="button"
        onClick={openSearch}
        className="hidden lg:flex w-full h-11 items-center justify-between rounded-full bg-[var(--bg-surface)] px-4 text-sm text-[var(--text-muted)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] hover:text-[var(--text-primary)] transition-colors"
      >
        <span className="flex items-center gap-2.5">
          <Search className="h-4 w-4 text-[var(--accent-primary)]" />
          <span>Quick search…</span>
        </span>
        <kbd
          className="rounded-[var(--radius-xs)] bg-[var(--bg-sunken)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          ⌘K
        </kbd>
      </button>

      <div id="trending" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
        <TrendingTopicsWidget />
        <TrendingWidget />
      </div>

      {/* Right Rail Ad Space (300x250) */}
      <AdSlot variant="sidebar" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
        <PopularCategories onSelectCategory={onSelectCategory} />
        <NewsletterCard variant="compact" />
      </div>
    </aside>
  );
}
