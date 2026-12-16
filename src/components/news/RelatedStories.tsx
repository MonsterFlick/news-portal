"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, type PanInfo } from "framer-motion";
import type { Article } from "@/types/news";
import { motionTokens } from "@/lib/motion";
import { StandardNewsCard } from "./StandardNewsCard";

interface RelatedStoriesProps {
  articles: Article[];
  categoryLabel: string;
}

export function RelatedStories({ articles, categoryLabel }: RelatedStoriesProps) {
  const [mobileIndex, setMobileIndex] = useState(0);
  const total = articles.length;

  if (total === 0) return null;

  const handlePrev = () =>
    setMobileIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () =>
    setMobileIndex((prev) => (prev + 1) % total);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (total <= 1) return;
    if (info.offset.x < -45 || info.velocity.x < -280) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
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

      {/* Mobile: Continuous horizontal slide track (no blink/fade on-off) */}
      <div className="md:hidden space-y-4">
        <div className="overflow-hidden">
          <motion.div
            animate={{ x: `-${mobileIndex * 100}%` }}
            transition={{ duration: 0.34, ease: motionTokens.easeOutExpo }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            className="flex touch-pan-y select-none"
          >
            {articles.map((article, idx) => (
              <div key={article.id} className="w-full shrink-0">
                <StandardNewsCard article={article} index={idx} />
              </div>
            ))}
          </motion.div>
        </div>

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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] active:scale-95 transition-transform"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next related story"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] active:scale-95 transition-transform"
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
