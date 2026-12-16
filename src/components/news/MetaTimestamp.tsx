"use client";

import React from "react";
import { Clock } from "lucide-react";
import { cn, formatEditorialDate, formatExactTimestamp } from "@/lib/utils";

interface MetaTimestampProps {
  publishedAt: string;
  readingTimeMinutes?: number;
  showClockIcon?: boolean;
  tone?: "default" | "media";
  className?: string;
}

export function MetaTimestamp({
  publishedAt,
  readingTimeMinutes,
  showClockIcon = false,
  tone = "default",
  className,
}: MetaTimestampProps) {
  const relative = formatEditorialDate(publishedAt);
  const exact = formatExactTimestamp(publishedAt);

  return (
    <div
      className={cn(
        "type-meta flex items-center gap-1.5 whitespace-nowrap",
        tone === "media" ? "text-white/80" : "text-[var(--text-muted)]",
        className
      )}
    >
      <time dateTime={publishedAt} title={exact}>
        {relative}
      </time>
      {typeof readingTimeMinutes === "number" && (
        <>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            {showClockIcon && (
              <Clock
                aria-hidden="true"
                className="h-3.5 w-3.5 stroke-[1.75] hidden sm:inline-block"
              />
            )}
            <span>{readingTimeMinutes} min read</span>
          </span>
        </>
      )}
    </div>
  );
}
