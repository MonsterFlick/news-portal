"use client";

import React from "react";
import { Check, Moon, Settings, Sparkles, Sun, User } from "lucide-react";
import { CATEGORIES } from "@/data/mockNews";
import { useTheme } from "@/context/ThemeContext";
import { usePortal } from "@/context/PortalContext";
import { NewsletterCard } from "@/components/news/NewsletterCard";
import type { CategorySlug } from "@/types/news";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { theme, setTheme } = useTheme();
  const { bookmarks, preferredCategories, togglePreferredCategory } = usePortal();

  return (
    <div className="w-full space-y-6 lg:space-y-8">
      {/* Reader Header — Flush with Masthead */}
      <section className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <div
            className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white shadow-md"
            style={{ background: "var(--accent-gradient)" }}
          >
            <User className="h-7 w-7" />
          </div>
          <div className="min-w-0 space-y-1">
            <p className="type-kicker text-[var(--accent-primary)]">
              Subscriber Edition
            </p>
            <h1 className="type-h1 text-[var(--text-primary)]">
              Reader Profile &amp; Settings
            </h1>
            <p className="type-ui text-[var(--text-secondary)]">
              Customize your reading surface, followed editorial desks, and morning digest.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 shrink-0 items-center gap-4 rounded-[var(--radius-lg)] bg-[var(--bg-sunken)] px-5 py-3.5 border border-[var(--border-subtle)] self-start md:self-center">
          <div className="pr-4 border-r border-[var(--border-default)]">
            <p className="type-meta text-[var(--text-muted)]">Saved</p>
            <p
              className="text-xl font-bold text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {bookmarks.length}
            </p>
          </div>
          <div>
            <p className="type-meta text-[var(--text-muted)]">Desks</p>
            <p
              className="text-xl font-bold text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {preferredCategories.length}
            </p>
          </div>
        </div>
      </section>

      {/* Balanced 2-Column Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Theme Appearance Picker */}
        <section className="lg:col-span-6 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-[var(--accent-primary)]" />
              <h2 className="type-h3 text-[var(--text-primary)]">Reading Surface</h2>
            </div>
            <p className="type-ui text-[var(--text-secondary)]">
              Switch instantly between light paper clarity and dark editorial obsidian.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={cn(
                "flex items-center justify-between rounded-[var(--radius-lg)] p-4 border text-left transition-colors",
                theme === "light"
                  ? "border-[var(--accent-primary)] bg-[var(--accent-tint)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-sunken)] hover:border-[var(--border-default)]"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm">
                  <Sun className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="type-h4 text-[var(--text-primary)] truncate">
                    Light Paper
                  </p>
                  <p className="type-meta text-[var(--text-muted)] truncate">
                    Alabaster &amp; white
                  </p>
                </div>
              </div>
              {theme === "light" && (
                <Check className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={cn(
                "flex items-center justify-between rounded-[var(--radius-lg)] p-4 border text-left transition-colors",
                theme === "dark"
                  ? "border-[var(--accent-primary)] bg-[var(--accent-tint)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-sunken)] hover:border-[var(--border-default)]"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#13161F] text-slate-100 border border-white/10 shadow-sm">
                  <Moon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="type-h4 text-[var(--text-primary)] truncate">
                    Dark Obsidian
                  </p>
                  <p className="type-meta text-[var(--text-muted)] truncate">
                    Low-glare slate
                  </p>
                </div>
              </div>
              {theme === "dark" && (
                <Check className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              )}
            </button>
          </div>
        </section>

        {/* Followed Beats */}
        <section className="lg:col-span-6 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
              <h2 className="type-h3 text-[var(--text-primary)]">
                Followed Editorial Desks
              </h2>
            </div>
            <p className="type-ui text-[var(--text-secondary)]">
              Select the beats prioritized in your morning briefing and reading list.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.filter((c) => c.slug !== "all").map((cat) => {
              const slug = cat.slug as Exclude<CategorySlug, "all">;
              const selected = preferredCategories.includes(slug);
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => togglePreferredCategory(slug)}
                  aria-pressed={selected}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)]"
                      : "bg-[var(--bg-sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                  style={selected ? { background: "var(--accent-gradient)" } : undefined}
                >
                  {selected && <Check className="h-3.5 w-3.5" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Newsletter Status */}
      <NewsletterCard variant="editorial" />
    </div>
  );
}
