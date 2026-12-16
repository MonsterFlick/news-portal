"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import type { Author } from "@/types/news";
import { cn } from "@/lib/utils";

interface AuthorChipProps {
  author: Author;
  variant?: "inline" | "header" | "media";
  className?: string;
}

export function AuthorChip({
  author,
  variant = "inline",
  className,
}: AuthorChipProps) {
  const [imgError, setImgError] = useState(false);

  const isHeader = variant === "header";
  const isMedia = variant === "media";

  return (
    <div className={cn("flex items-center gap-2.5 min-w-0", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full flex items-center justify-center font-semibold",
          isHeader
            ? "h-11 w-11 text-xs ring-2 ring-[var(--accent-primary)] ring-offset-2 ring-offset-[var(--bg-surface)]"
            : "h-6 w-6 text-[10px] border border-[var(--border-subtle)]",
          isMedia
            ? "bg-white/20 text-white"
            : "bg-[var(--accent-tint)] text-[var(--accent-primary)]"
        )}
      >
        {!imgError ? (
          <Image
            src={author.avatarUrl}
            alt={author.name}
            fill
            sizes="48px"
            onError={() => setImgError(true)}
            className="object-cover"
          />
        ) : (
          <span>{author.initials}</span>
        )}
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1">
          <span
            className={cn(
              "truncate font-semibold",
              isHeader ? "text-[15px]" : "text-xs",
              isMedia ? "text-white" : "text-[var(--text-primary)]"
            )}
          >
            {author.name}
          </span>
          {author.verified && (
            <BadgeCheck
              aria-label="Verified correspondent"
              className={cn(
                "shrink-0",
                isHeader ? "h-4 w-4" : "h-3.5 w-3.5",
                isMedia ? "text-sky-300" : "text-[var(--accent-primary)]"
              )}
            />
          )}
        </div>
        {isHeader && (
          <p className="truncate text-[13px] text-[var(--text-muted)]">
            {author.role} · {author.beat}
          </p>
        )}
      </div>
    </div>
  );
}
