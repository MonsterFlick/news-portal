"use client";

import React from "react";
import Link from "next/link";
import { Moon, Search, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { usePortal } from "@/context/PortalContext";

export function EditorialMasthead() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { openSearch } = usePortal();

  return (
    <header className="hidden md:flex h-14 items-center justify-between gap-4 mb-4">
      <div className="flex items-center gap-3 min-w-0">
        <Link
          href="/"
          className="text-xl font-bold tracking-[-0.03em] text-[var(--text-primary)] hover:opacity-85 transition-opacity"
        >
          MERIDIAN
        </Link>
        <span aria-hidden="true" className="h-4 w-px bg-[var(--border-default)]" />
        <p className="type-meta text-[var(--text-muted)] truncate">
          Wednesday, Dec 16, 2026 · Global Edition
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={openSearch}
          className="inline-flex h-10 items-center gap-3 rounded-full bg-[var(--bg-surface)] px-4 text-sm text-[var(--text-muted)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-default)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Search className="h-4 w-4 text-[var(--accent-primary)]" />
          <span className="hidden lg:inline">Search stories, topics…</span>
          <span className="lg:hidden">Search</span>
          <kbd
            className="rounded-[var(--radius-xs)] bg-[var(--bg-sunken)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:bg-[var(--bg-surface-hover)] transition-colors"
        >
          {mounted && theme === "dark" ? (
            <Sun className="h-[18px] w-[18px]" />
          ) : (
            <Moon className="h-[18px] w-[18px]" />
          )}
        </button>
      </div>
    </header>
  );
}
