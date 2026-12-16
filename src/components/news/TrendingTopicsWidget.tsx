"use client";

import React from "react";
import { Hash, TrendingUp } from "lucide-react";
import { TRENDING_TOPICS } from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";

interface TrendingTopicsWidgetProps {
  onSelectTopic?: (topicLabel: string) => void;
}

export function TrendingTopicsWidget({ onSelectTopic }: TrendingTopicsWidgetProps) {
  const { setActiveCategory, openSearch } = usePortal();

  return (
    <section
      aria-label="Trending topics"
      className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] p-5 border border-[var(--border-subtle)]"
      style={{ boxShadow: "var(--shadow-card), var(--highlight-inner)" }}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-[17px] w-[17px] text-[var(--accent-primary)]" />
          <h3 className="type-h4 text-[var(--text-primary)]">Trending Topics</h3>
        </div>
        <span className="type-meta text-[var(--text-muted)]">24h velocity</span>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-2">
        {TRENDING_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => {
              if (onSelectTopic) {
                onSelectTopic(topic.label);
              } else {
                setActiveCategory(topic.category);
                openSearch();
              }
            }}
            className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 bg-[var(--bg-sunken)] hover:bg-[var(--accent-tint)] border border-[var(--border-subtle)] transition-colors"
          >
            <Hash className="h-3 w-3 text-[var(--accent-primary)]" />
            <span className="text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
              {topic.label}
            </span>
            <span
              className="text-[10px] font-semibold"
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
  );
}
