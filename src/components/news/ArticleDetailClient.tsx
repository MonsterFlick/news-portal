"use client";

import React, { useState } from "react";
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
import {
  ArticleReaderToolbar,
  CopyablePullQuote,
  InlineArticlePoll,
  KeyTakeawaysCard,
  ReaderReactionsStrip,
  type ProseSize,
} from "./ArticleInteractive";
import { cn } from "@/lib/utils";

interface ArticleDetailClientProps {
  article: Article;
  related: Article[];
}

export function ArticleDetailClient({
  article,
  related,
}: ArticleDetailClientProps) {
  const { pushToast } = usePortal();
  const [proseSize, setProseSize] = useState<ProseSize>("md");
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

  const proseSizeClass =
    proseSize === "sm"
      ? "text-[15.5px] leading-[1.68]"
      : proseSize === "lg"
        ? "text-[19px] leading-[1.76]"
        : "type-prose";

  const defaultPoll = article.poll ?? {
    question: `How significant is this shift for ${categoryLabel.toLowerCase()} over the next five years?`,
    options: [
      { id: "transformative", label: "Transformative — reshapes industry standards", votes: 312 },
      { id: "incremental", label: "Steady — meaningful incremental progress", votes: 184 },
      { id: "early", label: "Too early — requires commercial proof", votes: 76 },
    ],
  };

  return (
    <>
      <ReadingProgress />

      {/* Full-Width Editorial Reading Grid + Sticky Right Rail with Ad Spaces */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_312px] 2xl:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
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
              <p className="type-kicker text-[var(--accent-primary)]">
                {article.kicker}
              </p>
            )}

            <h1 className="font-editorial text-[2.25rem] sm:text-[2.85rem] lg:text-[3.25rem] leading-[1.06] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              {article.title}
            </h1>

            <p className="type-lead text-[var(--text-secondary)]">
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

          {/* Interactive Reader Toolbar (Audio Dispatch + Font Size) */}
          <ArticleReaderToolbar
            readingTimeMinutes={article.readingTimeMinutes}
            proseSize={proseSize}
            onChangeSize={setProseSize}
          />

          {/* Hero Photography */}
          <figure className="my-6 space-y-2.5">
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

          {/* Interactive Key Takeaways */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <KeyTakeawaysCard items={article.keyTakeaways} />
          )}

          {/* Long-Form Segregated Editorial Sections */}
          <div className="w-full space-y-8">
            {article.sections && article.sections.length > 0 ? (
              article.sections.map((section, sIdx) => (
                <section
                  key={section.heading}
                  className={cn(
                    "space-y-5",
                    sIdx > 0 && "pt-8 border-t border-[var(--border-subtle)]"
                  )}
                >
                  <h2 className="font-editorial text-[1.5rem] sm:text-[1.75rem] font-semibold tracking-[-0.018em] text-[var(--text-primary)]">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className={cn(
                        "text-[var(--text-prose-color)]",
                        proseSizeClass,
                        sIdx === 0 && pIdx === 0 && "editorial-dropcap"
                      )}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {sIdx === 0 && (
                    <CopyablePullQuote
                      quote={article.pullQuote}
                      authorName={author?.name}
                      onCopied={() =>
                        pushToast("Quote copied to clipboard", "success")
                      }
                    />
                  )}

                  {sIdx === 1 && (
                    <InlineArticlePoll
                      question={defaultPoll.question}
                      options={defaultPoll.options}
                    />
                  )}
                </section>
              ))
            ) : (
              <>
                {article.bodyParagraphs.slice(0, 2).map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={cn(
                      "text-[var(--text-prose-color)]",
                      proseSizeClass,
                      idx === 0 && "editorial-dropcap"
                    )}
                  >
                    {paragraph}
                  </p>
                ))}

                <CopyablePullQuote
                  quote={article.pullQuote}
                  authorName={author?.name}
                  onCopied={() =>
                    pushToast("Quote copied to clipboard", "success")
                  }
                />

                {article.bodyParagraphs.slice(2, 4).map((paragraph, idx) => (
                  <p
                    key={idx + 2}
                    className={cn(
                      "text-[var(--text-prose-color)]",
                      proseSizeClass
                    )}
                  >
                    {paragraph}
                  </p>
                ))}

                <InlineArticlePoll
                  question={defaultPoll.question}
                  options={defaultPoll.options}
                />

                {article.bodyParagraphs.slice(4).map((paragraph, idx) => (
                  <p
                    key={idx + 4}
                    className={cn(
                      "text-[var(--text-prose-color)]",
                      proseSizeClass
                    )}
                  >
                    {paragraph}
                  </p>
                ))}
              </>
            )}

            {/* Reader Reactions & Tags */}
            <ReaderReactionsStrip />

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
          <div className="mt-10 w-full">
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
