"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BREAKING_ALERTS } from "@/data/mockNews";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function BreakingTicker() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (paused || dismissed || BREAKING_ALERTS.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % BREAKING_ALERTS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, dismissed]);

  if (dismissed) return null;

  const current = BREAKING_ALERTS[index];

  const prevAlert = () =>
    setIndex((prev) => (prev - 1 + BREAKING_ALERTS.length) % BREAKING_ALERTS.length);
  const nextAlert = () =>
    setIndex((prev) => (prev + 1) % BREAKING_ALERTS.length);

  return (
    <section
      aria-label="Breaking news ticker"
      aria-live="polite"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex h-9 md:h-10 w-full items-center gap-2.5 rounded-full bg-[var(--bg-surface)] px-2 md:px-2.5 border border-[var(--border-subtle)] shadow-[var(--shadow-card)]"
    >
      {/* Live Pulsing Pill */}
      <span
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 h-6 type-kicker"
        style={{
          backgroundColor: "var(--status-breaking-bg)",
          color: "var(--status-breaking)",
        }}
      >
        <span className="relative flex h-2 w-2">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: "var(--status-breaking)" }}
          />
          <span
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ backgroundColor: "var(--status-breaking)" }}
          />
        </span>
        <span>{current.label}</span>
      </span>

      {/* Animated Headline Track */}
      <div className="relative flex-1 overflow-hidden h-6 flex items-center min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: motionTokens.easeOutExpo }}
            className="flex items-center gap-2 min-w-0 w-full"
          >
            <Link
              href={`/article/${current.slug}`}
              className="type-ui font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors truncate"
            >
              {current.headline}
            </Link>
            <span
              className="hidden sm:inline-block shrink-0 text-xs text-[var(--text-muted)] tabular-nums"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {current.timeAgo}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step & Dismiss Controls */}
      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={prevAlert}
          aria-label="Previous breaking alert"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={nextAlert}
          aria-label="Next breaking alert"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss breaking news ticker"
          className={cn(
            "hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-full",
            "text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--text-primary)] transition-colors"
          )}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
