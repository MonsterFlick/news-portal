"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Article } from "@/types/news";
import { AUTHORS } from "@/data/mockNews";
import { motionTokens } from "@/lib/motion";
import { EditorialImage } from "./EditorialImage";
import { AuthorChip } from "./AuthorChip";
import { MetaTimestamp } from "./MetaTimestamp";
import { BookmarkButton } from "./BookmarkButton";

interface HeroArticleProps {
  article: Article;
}

export function HeroArticle({ article }: HeroArticleProps) {
  const author = AUTHORS[article.authorId];
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Clamped subtle parallax on desktop (>= 1024px handled via md:transform)
  const imageY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <motion.article
      ref={containerRef}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.44, ease: motionTokens.easeOutExpo }}
      className="group relative rounded-[var(--radius-xl)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300 overflow-hidden p-0 lg:p-6"
      style={{ boxShadow: "var(--shadow-card), var(--highlight-inner)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6 items-stretch lg:min-h-[420px]">
        {/* Media Column (7 cols on Desktop) */}
        <div className="relative lg:col-span-7 overflow-hidden lg:rounded-[var(--radius-lg)] aspect-[16/10] lg:aspect-auto">
          <motion.div
            style={{ y: imageY }}
            className="h-full w-full scale-[1.05] transition-transform duration-500 ease-out group-hover:scale-[1.075]"
          >
            <EditorialImage
              src={article.imageUrl}
              alt={article.imageAlt}
              priority
              className="h-full w-full"
            />
          </motion.div>

          {/* Subtle vignette for floating pill legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/20"
          />

          {/* Floating Frosted Category + Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full px-3 py-1 type-kicker bg-slate-950/55 text-white backdrop-blur-md border border-white/15">
              {article.category}
            </span>
            {article.badge && (
              <span
                className="inline-flex items-center rounded-full px-3 py-1 type-kicker text-white shadow-sm"
                style={{ background: "var(--accent-gradient)" }}
              >
                {article.badge}
              </span>
            )}
          </div>
        </div>

        {/* Editorial Column (5 cols on Desktop) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-6 lg:py-3 lg:pl-2 lg:pr-2 gap-6">
          <div className="space-y-3.5">
            {article.kicker && (
              <p
                className="type-kicker bg-clip-text text-transparent inline-block"
                style={{ backgroundImage: "var(--accent-gradient)" }}
              >
                {article.kicker}
              </p>
            )}

            <h1 className="type-display text-[var(--text-primary)] line-clamp-3">
              <Link
                href={`/article/${article.slug}`}
                className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-[var(--accent-primary)] transition-colors duration-200"
              >
                {article.title}
              </Link>
            </h1>

            <p className="type-lead text-[var(--text-secondary)] line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          {/* Author & Actions Footer */}
          <div className="relative z-10 flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="min-w-0 space-y-1">
              {author && <AuthorChip author={author} variant="inline" />}
              <MetaTimestamp
                publishedAt={article.publishedAt}
                readingTimeMinutes={article.readingTimeMinutes}
                showClockIcon
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <BookmarkButton
                articleId={article.id}
                articleTitle={article.title}
                variant="large"
              />
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-sunken)] text-[var(--text-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-colors"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
