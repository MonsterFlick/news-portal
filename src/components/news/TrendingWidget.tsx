"use client";

import React from "react";
import Link from "next/link";
import { Flame } from "lucide-react";
import { MOST_READ_ARTICLES } from "@/data/mockNews";
import { formatReadCount } from "@/lib/utils";
import { EditorialImage } from "./EditorialImage";

export function TrendingWidget() {
  return (
    <section
      aria-label="Most read stories"
      className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] p-5 border border-[var(--border-subtle)]"
      style={{ boxShadow: "var(--shadow-card), var(--highlight-inner)" }}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Flame
            aria-hidden="true"
            className="h-[18px] w-[18px]"
            style={{ color: "var(--status-breaking)" }}
          />
          <h3 className="type-h4 text-[var(--text-primary)]">Most Read</h3>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 type-kicker"
          style={{
            backgroundColor: "var(--status-breaking-bg)",
            color: "var(--status-breaking)",
          }}
        >
          Live
        </span>
      </div>

      <ol className="divide-y divide-[var(--border-subtle)]">
        {MOST_READ_ARTICLES.map((article, idx) => {
          const rankNum = String(idx + 1).padStart(2, "0");
          const isTop = idx === 0;
          const showThumb = idx < 3;

          return (
            <li key={article.id} className="py-3 first:pt-3.5 last:pb-1">
              <Link
                href={`/article/${article.slug}`}
                className="group flex items-start gap-3 rounded-[var(--radius-sm)] focus-visible:outline-none"
              >
                <span
                  className={
                    isTop
                      ? "text-lg font-bold leading-none pt-0.5 bg-clip-text text-transparent shrink-0"
                      : "text-lg font-bold leading-none pt-0.5 text-[var(--text-subtle)] shrink-0"
                  }
                  style={{
                    fontFamily: "var(--font-mono)",
                    ...(isTop ? { backgroundImage: "var(--accent-gradient)" } : {}),
                  }}
                >
                  {rankNum}
                </span>

                <div className="flex-1 min-w-0 space-y-1">
                  <span className="type-kicker text-[var(--accent-primary)] block">
                    {article.category}
                  </span>
                  <h4 className="type-h4 text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent-primary)] transition-colors">
                    {article.title}
                  </h4>
                  <p className="type-meta text-[var(--text-muted)]">
                    {formatReadCount(article.readCount)}
                  </p>
                </div>

                {showThumb && (
                  <div className="shrink-0 h-12 w-12 overflow-hidden rounded-[var(--radius-xs)]">
                    <EditorialImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      className="h-full w-full"
                    />
                  </div>
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
