"use client";

import React from "react";
import { Bookmark } from "lucide-react";
import { motion } from "framer-motion";
import { usePortal } from "@/context/PortalContext";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface BookmarkButtonProps {
  articleId: string;
  articleTitle?: string;
  variant?: "surface" | "media" | "large";
  className?: string;
}

export function BookmarkButton({
  articleId,
  articleTitle,
  variant = "surface",
  className,
}: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = usePortal();
  const saved = isBookmarked(articleId);

  const isMedia = variant === "media";
  const isLarge = variant === "large";

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(articleId, articleTitle);
      }}
      whileTap={{ scale: 0.88 }}
      animate={saved ? { scale: [1, 1.24, 1] } : { scale: 1 }}
      transition={{ duration: 0.3, ease: motionTokens.easeOutExpo }}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${articleTitle ?? "article"} from bookmarks`
          : `Save ${articleTitle ?? "article"} to bookmarks`
      }
      className={cn(
        "relative z-10 inline-flex items-center justify-center rounded-full transition-colors duration-150",
        "before:absolute before:-inset-1.5 before:content-['']",
        isLarge ? "h-10 w-10" : "h-9 w-9",
        isMedia
          ? saved
            ? "bg-white text-[var(--accent-primary)] shadow-sm"
            : "bg-slate-950/50 text-white backdrop-blur-md border border-white/20 hover:bg-slate-950/70"
          : saved
            ? "bg-[var(--accent-tint)] text-[var(--accent-primary)]"
            : "bg-[var(--bg-sunken)] text-[var(--text-secondary)] hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)]",
        className
      )}
    >
      <Bookmark
        className={cn(
          isLarge ? "h-[18px] w-[18px]" : "h-4 w-4",
          "stroke-[1.9] transition-transform",
          saved && "fill-current animate-bookmark-pop"
        )}
      />
    </motion.button>
  );
}
