"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, getCategoryCounts } from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import type { CategorySlug } from "@/types/news";
import { cn } from "@/lib/utils";

interface PopularCategoriesProps {
  onSelectCategory?: (slug: CategorySlug) => void;
}

export function PopularCategories({ onSelectCategory }: PopularCategoriesProps) {
  const { activeCategory, setActiveCategory } = usePortal();
  const counts = getCategoryCounts();

  const handleSelect = (slug: CategorySlug) => {
    setActiveCategory(slug);
    onSelectCategory?.(slug);
  };

  return (
    <section
      aria-label="Popular categories"
      className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] p-5 border border-[var(--border-subtle)]"
      style={{ boxShadow: "var(--shadow-card), var(--highlight-inner)" }}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
        <h3 className="type-h4 text-[var(--text-primary)]">Sections</h3>
        <span className="type-meta text-[var(--text-muted)]">7 desks</span>
      </div>

      <ul className="mt-3 space-y-1.5">
        {CATEGORIES.filter((c) => c.slug !== "all").map((cat) => {
          const count = counts[cat.slug as Exclude<CategorySlug, "all">];
          const isActive = activeCategory === cat.slug;
          return (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => handleSelect(cat.slug)}
                className={cn(
                  "w-full flex items-center justify-between rounded-[var(--radius-md)] px-3 py-2 text-left transition-colors",
                  isActive
                    ? "bg-[var(--accent-tint)] text-[var(--accent-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-sunken)] hover:text-[var(--text-primary)]"
                )}
              >
                <span className="type-ui font-medium">{cat.label}</span>
                <span className="inline-flex items-center gap-1.5 type-meta text-[var(--text-muted)]">
                  <span style={{ fontFamily: "var(--font-mono)" }}>{count}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
