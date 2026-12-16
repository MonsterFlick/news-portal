"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Article } from "@/types/news";
import { AUTHORS } from "@/data/mockNews";
import { cardRevealVariants } from "@/lib/motion";
import { EditorialImage } from "./EditorialImage";
import { MetaTimestamp } from "./MetaTimestamp";
import { BookmarkButton } from "./BookmarkButton";

interface HorizontalNewsCardProps {
  article: Article;
  index?: number;
}

export function HorizontalNewsCard({ article, index = 0 }: HorizontalNewsCardProps) {
  const author = AUTHORS[article.authorId];

  return (
    <motion.article
      custom={index}
      variants={cardRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="news-card-surface group relative flex flex-row-reverse sm:flex-row items-center gap-4 p-3.5 sm:p-4"
    >
      {/* Thumbnail: Right on Mobile (84x84), Left on Desktop (120x90) */}
      <div className="relative shrink-0 overflow-hidden rounded-[var(--radius-sm)] h-[84px] w-[84px] sm:h-[90px] sm:w-[120px]">
        <EditorialImage
          src={article.imageUrl}
          alt={article.imageAlt}
          className="h-full w-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="type-kicker text-[var(--accent-primary)]">
            {article.category}
          </span>
          {article.kicker && (
            <>
              <span aria-hidden="true" className="text-[var(--text-subtle)] text-[10px]">
                ·
              </span>
              <span className="hidden sm:inline type-kicker text-[var(--text-muted)] truncate">
                {article.kicker}
              </span>
            </>
          )}
        </div>

        <h4 className="type-h4 text-[var(--text-primary)] line-clamp-2">
          <Link
            href={`/article/${article.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-[var(--accent-primary)] transition-colors duration-200"
          >
            {article.title}
          </Link>
        </h4>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5">
          {author && (
            <span className="type-meta font-semibold text-[var(--text-secondary)]">
              {author.name}
            </span>
          )}
          <span aria-hidden="true" className="text-[var(--text-subtle)] text-xs">
            ·
          </span>
          <MetaTimestamp
            publishedAt={article.publishedAt}
            readingTimeMinutes={article.readingTimeMinutes}
          />
        </div>
      </div>

      {/* Bookmark */}
      <div className="relative z-10 hidden sm:block shrink-0">
        <BookmarkButton
          articleId={article.id}
          articleTitle={article.title}
          variant="surface"
        />
      </div>
    </motion.article>
  );
}
