"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import type { Article } from "@/types/news";
import { motionTokens } from "@/lib/motion";
import { StandardNewsCard } from "./StandardNewsCard";

interface RelatedStoriesProps {
  articles: Article[];
  categoryLabel: string;
}

export function RelatedStories({ articles, categoryLabel }: RelatedStoriesProps) {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = articles.length;

  if (total === 0) return null;

  const currentArticle = articles[mobileIndex % total];

  const handlePrev = () => {
    setDirection(-1);
    setMobileIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setMobileIndex((prev) => (prev + 1) % total);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (total <= 1) return;
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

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

      {/* Mobile: Single full-width card with Drag/Swipe + Arrow switcher */}
      <div className="md:hidden space-y-4 overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={currentArticle.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
            transition={{ duration: 0.22, ease: motionTokens.easeOutExpo }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            className="touch-pan-y select-none"
          >
            <StandardNewsCard article={currentArticle} index={0} />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <div className="flex items-center justify-between px-1">
            <span
              className="type-meta text-[var(--text-muted)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {String(mobileIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")} · Swipe or tap
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous related story"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] active:scale-95 transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next related story"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] active:scale-95 transition-all"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tablet & Desktop: 2-col / 3-col Grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, idx) => (
          <StandardNewsCard key={article.id} article={article} index={idx} />
        ))}
      </div>
    </section>
  );
}
