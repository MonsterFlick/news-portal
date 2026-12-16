"use client";

import React from "react";
import Link from "next/link";
import type { Article } from "@/types/news";
import { AUTHORS } from "@/data/mockNews";
import { EditorialImage } from "./EditorialImage";
import { AuthorChip } from "./AuthorChip";
import { MetaTimestamp } from "./MetaTimestamp";
import { BookmarkButton } from "./BookmarkButton";

interface StandardNewsCardProps {
  article: Article;
  index?: number;
}

export function StandardNewsCard({ article }: StandardNewsCardProps) {
  const author = AUTHORS[article.authorId];

  return (
    <article
      data-cursor="read"
      className="news-card-surface group relative flex flex-col p-3"
    >
      {/* Concentric Inset Media (12px outer pad -> 14px radius) */}
      <div className="relative overflow-hidden rounded-[var(--radius-md)] aspect-[16/10]">
        <EditorialImage
          src={article.imageUrl}
          alt={article.imageAlt}
          className="h-full w-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-1.5 gap-3">
        <div className="space-y-2.5">
          {/* Row 1: Category Pill + Reading Time */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full px-2.5 py-1 type-kicker bg-[var(--accent-tint)] text-[var(--accent-primary)]">
              {article.category}
            </span>
            <span
              className="type-meta text-[var(--text-muted)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {article.readingTimeMinutes}m read
            </span>
          </div>

          {/* Row 2: Title (3-line clamp) */}
          <h3 className="type-h3 text-[var(--text-primary)] line-clamp-3">
            <Link
              href={`/article/${article.slug}`}
              className="editorial-link-underline after:absolute after:inset-0 focus-visible:outline-none group-hover:text-[var(--accent-primary)]"
            >
              {article.title}
            </Link>
          </h3>

          {/* Row 3: Excerpt (2-line clamp) */}
          <p className="type-ui text-[var(--text-secondary)] line-clamp-2">
            {article.excerpt}
          </p>
        </div>

        {/* Row 4: Hairline Footer */}
        <div className="relative z-10 flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
          <div className="min-w-0 flex items-center gap-2">
            {author && <AuthorChip author={author} variant="inline" />}
            <span aria-hidden="true" className="text-[var(--text-muted)] text-xs">
              ·
            </span>
            <MetaTimestamp publishedAt={article.publishedAt} />
          </div>

          <BookmarkButton
            articleId={article.id}
            articleTitle={article.title}
            variant="surface"
          />
        </div>
      </div>
    </article>
  );
}
