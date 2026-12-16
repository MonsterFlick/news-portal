import React from "react";

export function StandardCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 shadow-[var(--shadow-card)] flex flex-col"
    >
      <div className="skeleton-shimmer rounded-[var(--radius-md)] aspect-[16/10] w-full" />
      <div className="px-2 pt-4 pb-2 space-y-3">
        <div className="flex items-center justify-between">
          <div className="skeleton-shimmer h-5 w-20 rounded-full" />
          <div className="skeleton-shimmer h-4 w-14 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="skeleton-shimmer h-5 w-full rounded-md" />
          <div className="skeleton-shimmer h-5 w-4/5 rounded-md" />
        </div>
        <div className="space-y-1.5">
          <div className="skeleton-shimmer h-3.5 w-full rounded-md" />
          <div className="skeleton-shimmer h-3.5 w-2/3 rounded-md" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <div className="skeleton-shimmer h-6 w-6 rounded-full" />
            <div className="skeleton-shimmer h-3.5 w-24 rounded-md" />
          </div>
          <div className="skeleton-shimmer h-9 w-9 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function HorizontalCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 shadow-[var(--shadow-card)] flex flex-row-reverse sm:flex-row items-center gap-4"
    >
      <div className="skeleton-shimmer shrink-0 rounded-[var(--radius-sm)] h-[84px] w-[84px] sm:h-[90px] sm:w-[120px]" />
      <div className="flex-1 space-y-2">
        <div className="skeleton-shimmer h-3.5 w-20 rounded-full" />
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
        <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
        <div className="skeleton-shimmer h-3 w-32 rounded-md" />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-0 lg:p-6 shadow-[var(--shadow-card)] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6 lg:min-h-[420px]">
        <div className="skeleton-shimmer lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:rounded-[var(--radius-lg)]" />
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="skeleton-shimmer h-4 w-28 rounded-full" />
            <div className="skeleton-shimmer h-9 w-full rounded-lg" />
            <div className="skeleton-shimmer h-9 w-5/6 rounded-lg" />
            <div className="skeleton-shimmer h-5 w-full rounded-md" />
            <div className="skeleton-shimmer h-5 w-3/4 rounded-md" />
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
            <div className="skeleton-shimmer h-8 w-40 rounded-full" />
            <div className="skeleton-shimmer h-10 w-10 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
