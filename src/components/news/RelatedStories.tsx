"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/types/news";
import { StandardNewsCard } from "./StandardNewsCard";

interface RelatedStoriesProps {
  articles: Article[];
  categoryLabel: string;
}

export function RelatedStories({ articles, categoryLabel }: RelatedStoriesProps) {
  return (
    <section
      aria-label="Continue reading"
      className="mt-12 pt-10 border-t border-[var(--border-subtle)]"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="type-h2 text-[var(--text-primary)]">Continue Reading</h2>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:opacity-80 transition-opacity"
        >
          <span>View all in {categoryLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Mobile: horizontal snap carousel (82vw); Tablet: 2-col; Desktop: 3-col */}
      <div className="no-scrollbar flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
        {articles.map((article, idx) => (
          <div
            key={article.id}
            className="w-[82vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <StandardNewsCard article={article} index={idx} />
          </div>
        ))}
      </div>
    </section>
  );
}
