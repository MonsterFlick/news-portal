"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Share2 } from "lucide-react";
import type { Article } from "@/types/news";
import { AUTHORS, CATEGORIES } from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import { ReadingProgress } from "./ReadingProgress";
import { AuthorChip } from "./AuthorChip";
import { MetaTimestamp } from "./MetaTimestamp";
import { BookmarkButton } from "./BookmarkButton";
import { EditorialImage } from "./EditorialImage";
import { RelatedStories } from "./RelatedStories";
import { NewsletterCard } from "./NewsletterCard";
import { AdSlot } from "./AdSlot";
import { TrendingWidget } from "./TrendingWidget";

interface ArticleDetailClientProps {
  article: Article;
  related: Article[];
}

export function ArticleDetailClient({
  article,
  related,
}: ArticleDetailClientProps) {
  const { pushToast } = usePortal();
  const author = AUTHORS[article.authorId];
  const categoryLabel =
    CATEGORIES.find((c) => c.slug === article.category)?.label ??
    article.category;

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      pushToast("Article link copied", "success");
    } catch {
      pushToast("Link ready to share", "info");
    }
  };

  return (
    <>
      <ReadingProgress />

      {/* Full-Width Editorial Reading Grid + Sticky Right Rail with Ad Spaces */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_296px] xl:grid-cols-[1fr_320px] min-[1440px]:grid-cols-[1fr_340px] gap-8 items-start">
        <article className="min-w-0">
          {/* Back Breadcrumb */}
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Front Page</span>
            </Link>

            <span className="inline-flex items-center rounded-full px-3 py-1 type-kicker bg-[var(--accent-tint)] text-[var(--accent-primary)]">
              {categoryLabel}
            </span>
          </div>

          {/* Article Header */}
          <header className="space-y-5">
            {article.kicker && (
              <p
                className="type-kicker bg-clip-text text-transparent inline-block"
                style={{ backgroundImage: "var(--accent-gradient)" }}
              >
                {article.kicker}
              </p>
            )}

            <h1 className="type-display text-[var(--text-primary)]">
              {article.title}
            </h1>

            <p className="type-lead text-[var(--text-secondary)] max-w-3xl">
              {article.excerpt}
            </p>

            {/* Author + Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[var(--border-subtle)]">
              <div className="space-y-1.5">
                {author && <AuthorChip author={author} variant="header" />}
                <MetaTimestamp
                  publishedAt={article.publishedAt}
                  readingTimeMinutes={article.readingTimeMinutes}
                  showClockIcon
                />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share article"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
                <BookmarkButton
                  articleId={article.id}
                  articleTitle={article.title}
                  variant="large"
                />
              </div>
            </div>
          </header>

          {/* Hero Photography */}
          <figure className="my-8 space-y-2.5">
            <div className="overflow-hidden rounded-[var(--radius-xl)] aspect-[16/10] shadow-[var(--shadow-card)]">
              <EditorialImage
                src={article.imageUrl}
                alt={article.imageAlt}
                priority
                className="h-full w-full"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="type-meta text-[var(--text-muted)] px-1">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          {/* Long-Form Prose (comfortable 72ch column inside main editorial surface) */}
          <div className="max-w-[72ch] space-y-6">
            {article.bodyParagraphs.slice(0, 2).map((paragraph, idx) => (
              <p key={idx} className="type-prose">
                {paragraph}
              </p>
            ))}

            {/* Styled Pull Quote */}
            <blockquote className="my-8 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
              <p
                className="type-h2 bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--accent-gradient)" }}
              >
                &ldquo;{article.pullQuote}&rdquo;
              </p>
            </blockquote>

            {article.bodyParagraphs.slice(2).map((paragraph, idx) => (
              <p key={idx + 2} className="type-prose">
                {paragraph}
              </p>
            ))}

            {/* Tags */}
            <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--bg-sunken)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* In-Feed Ad Space */}
          <div className="mt-10">
            <AdSlot variant="infeed" />
          </div>

          {/* Newsletter */}
          <div className="mt-10">
            <NewsletterCard variant="editorial" />
          </div>
        </article>

        {/* Sticky Right Rail on Large Screens (Ads + Most Read + Newsletter) */}
        <aside
          aria-label="Article sidebar"
          className="space-y-6 lg:sticky lg:top-6 lg:self-start"
        >
          <AdSlot variant="sidebar" />
          <TrendingWidget />
          <NewsletterCard variant="compact" />
        </aside>
      </div>

      {/* Full-Width Continue Reading Section */}
      <RelatedStories articles={related} categoryLabel={categoryLabel} />
    </>
  );
}
