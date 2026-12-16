"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/data/mockNews";
import type { CategorySlug } from "@/types/news";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CategorySelectorProps {
  activeCategory: CategorySlug;
  onSelect: (category: CategorySlug) => void;
  sticky?: boolean;
  className?: string;
}

const GAP_PX = 6;
const ARROWS_RESERVE_PX = 76; // Left + Right 32px arrows + spacing

export function CategorySelector({
  activeCategory,
  onSelect,
  sticky = true,
  className,
}: CategorySelectorProps) {
  const layoutGroupId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [pillWidths, setPillWidths] = useState<number[]>([]);
  const [startIndex, setStartIndex] = useState(0);

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const width = el.clientWidth;
    const widths = CATEGORIES.map(
      (_, idx) => measureRefs.current[idx]?.offsetWidth ?? 72
    );
    setContainerWidth(width);
    setPillWidths(widths);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const raf = requestAnimationFrame(measure);
    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [measure]);

  const { fitsAll, visibleEndIndex } = useMemo(() => {
    if (containerWidth <= 0 || pillWidths.length === 0) {
      return { fitsAll: true, visibleEndIndex: CATEGORIES.length };
    }

    const totalWidth =
      pillWidths.reduce((sum, w) => sum + w, 0) +
      GAP_PX * Math.max(0, pillWidths.length - 1) +
      16;

    if (totalWidth <= containerWidth) {
      return { fitsAll: true, visibleEndIndex: CATEGORIES.length };
    }

    const available = Math.max(80, containerWidth - ARROWS_RESERVE_PX);
    let used = 0;
    let end = startIndex;

    for (let i = startIndex; i < pillWidths.length; i++) {
      const nextCost = pillWidths[i] + (i > startIndex ? GAP_PX : 0);
      if (used + nextCost <= available || i === startIndex) {
        used += nextCost;
        end = i + 1;
      } else {
        break;
      }
    }

    return { fitsAll: false, visibleEndIndex: end };
  }, [containerWidth, pillWidths, startIndex]);

  const effectiveStart = fitsAll ? 0 : Math.min(startIndex, CATEGORIES.length - 1);
  const visibleCategories = CATEGORIES.slice(effectiveStart, visibleEndIndex);
  const canGoPrev = !fitsAll && effectiveStart > 0;
  const canGoNext = !fitsAll && visibleEndIndex < CATEGORIES.length;

  const handlePrev = () => {
    if (!canGoPrev) return;
    const available = Math.max(80, containerWidth - ARROWS_RESERVE_PX);
    let used = 0;
    let nextStart = effectiveStart;
    for (let i = effectiveStart - 1; i >= 0; i--) {
      const cost = pillWidths[i] + (i < effectiveStart - 1 ? GAP_PX : 0);
      if (used + cost <= available || i === effectiveStart - 1) {
        used += cost;
        nextStart = i;
      } else {
        break;
      }
    }
    setStartIndex(nextStart);
  };

  const handleNext = () => {
    if (!canGoNext) return;
    setStartIndex(visibleEndIndex);
  };

  return (
    <div
      className={cn(
        sticky && "sticky top-[62px] md:top-3 z-20 py-1.5 -mx-4 px-4 md:mx-0 md:px-0",
        className
      )}
    >
      <div
        ref={containerRef}
        className={cn(
          "relative flex items-center justify-between overflow-hidden rounded-full p-1 gap-1",
          sticky
            ? "glass-chrome"
            : "bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]"
        )}
      >
        {/* Invisible Measurement Row for Exact Whole-Pill Fitting */}
        <div
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-x-0 top-0 overflow-hidden flex items-center gap-1.5 whitespace-nowrap"
        >
          {CATEGORIES.map((category, idx) => (
            <span
              key={category.slug}
              ref={(node) => {
                measureRefs.current[idx] = node;
              }}
              className="shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold"
            >
              {category.label}
            </span>
          ))}
        </div>

        {/* Left Arrow (Only when overflowing) */}
        {!fitsAll && (
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Previous categories"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sunken)] text-[var(--text-primary)] transition-opacity hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)] disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        {/* Whole-Pill Track */}
        <div
          role="tablist"
          aria-label="News categories"
          className={cn(
            "flex items-center gap-1.5 py-0.5 flex-1 min-w-0",
            fitsAll ? "px-1 justify-start" : "justify-center"
          )}
        >
          {visibleCategories.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelect(category.slug)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-[13px] transition-colors whitespace-nowrap min-h-[36px]",
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`activeCategoryPill-${layoutGroupId}`}
                    transition={motionTokens.springSnappy}
                    className="absolute inset-0 rounded-full shadow-[0_4px_14px_rgba(37,99,235,0.28)]"
                    style={{ background: "var(--accent-gradient)" }}
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Arrow (Only when overflowing) */}
        {!fitsAll && (
          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Next categories"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sunken)] text-[var(--text-primary)] transition-opacity hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)] disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
