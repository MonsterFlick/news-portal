"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Article } from "@/types/news";
import { AUTHORS } from "@/data/mockNews";
import { cardRevealVariants } from "@/lib/motion";
import { EditorialImage } from "./EditorialImage";
import { AuthorChip } from "./AuthorChip";
import { MetaTimestamp } from "./MetaTimestamp";
import { BookmarkButton } from "./BookmarkButton";

interface FeaturedStoryCardProps {
  article: Article;
  index?: number;
}

export function FeaturedStoryCard({ article, index = 0 }: FeaturedStoryCardProps) {
  const author = AUTHORS[article.authorId];

  return (
    <motion.article
      custom={index}
      variants={cardRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="group relative overflow-hidden rounded-[var(--radius-xl)] aspect-[16/10] sm:aspect-[4/3] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 hover:-translate-y-0.5"
    >
      <EditorialImage
        src={article.imageUrl}
        alt={article.imageAlt}
        className="absolute inset-0 h-full w-full"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />

      {/* Directional Bottom Scrim (design.md §3.4) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-media)" }}
      />

      {/* Top Row: Frosted Category + Bookmark */}
      <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full px-3 py-1 type-kicker bg-slate-950/50 text-white backdrop-blur-md border border-white/15">
            {article.category}
          </span>
          {article.badge === "Breaking" && (
            <span
              className="inline-flex items-center rounded-full px-2.5 py-1 type-kicker text-white"
              style={{ backgroundColor: "var(--status-breaking)" }}
            >
              Breaking
            </span>
          )}
        </div>

        <BookmarkButton
          articleId={article.id}
          articleTitle={article.title}
          variant="media"
        />
      </div>

      {/* Bottom Overlaid Editorial Block */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 space-y-2.5">
        {article.kicker && (
          <p className="type-kicker text-sky-300">{article.kicker}</p>
        )}

        <h2 className="type-h2 text-[var(--text-on-media)] line-clamp-3">
          <Link
            href={`/article/${article.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {article.title}
          </Link>
        </h2>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
          {author && <AuthorChip author={author} variant="media" />}
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <MetaTimestamp
            publishedAt={article.publishedAt}
            readingTimeMinutes={article.readingTimeMinutes}
            tone="media"
          />
        </div>
      </div>
    </motion.article>
  );
}
