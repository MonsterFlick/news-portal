"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Bookmark, Compass, Home, Moon, Settings, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, getCategoryCounts } from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import { useTheme } from "@/context/ThemeContext";
import { motionTokens } from "@/lib/motion";
import type { CategorySlug } from "@/types/news";

export function MobileDrawer() {
  const router = useRouter();
  const {
    isDrawerOpen,
    closeDrawer,
    activeCategory,
    setActiveCategory,
    bookmarks,
  } = usePortal();
  const { theme, toggleTheme } = useTheme();
  const counts = getCategoryCounts();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isDrawerOpen, closeDrawer]);

  const handleCategoryPick = (slug: CategorySlug) => {
    setActiveCategory(slug);
    closeDrawer();
    router.push("/");
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-60 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          <motion.aside
            data-lenis-prevent
            aria-label="Mobile sections drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={motionTokens.springSnappy}
            className="glass-heavy fixed top-0 left-0 bottom-0 w-[84vw] max-w-[320px] overflow-y-auto p-5 flex flex-col justify-between rounded-r-[var(--radius-2xl)]"
            style={{ paddingTop: "max(20px, env(safe-area-inset-top))" }}
          >
            <div className="space-y-6">
              {/* Top Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-[10px] text-sm font-bold text-white"
                    style={{ background: "var(--accent-gradient)" }}
                  >
                    M
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      MERIDIAN
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Global Digital Edition
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-sunken)] text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Primary Routes */}
              <div className="space-y-1">
                <Link
                  href="/"
                  onClick={closeDrawer}
                  className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-sunken)]"
                >
                  <Home className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>Front Page</span>
                </Link>
                <Link
                  href="/explore"
                  onClick={closeDrawer}
                  className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-sunken)]"
                >
                  <Compass className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>Explore Topics</span>
                </Link>
                <Link
                  href="/bookmarks"
                  onClick={closeDrawer}
                  className="flex items-center justify-between rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-sunken)]"
                >
                  <span className="flex items-center gap-3">
                    <Bookmark className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>Bookmarks</span>
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-xs font-semibold bg-[var(--accent-tint)] text-[var(--accent-primary)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {bookmarks.length}
                  </span>
                </Link>
              </div>

              {/* Desks / Categories */}
              <div>
                <p className="px-3 mb-2 type-kicker text-[var(--text-muted)]">
                  Editorial Desks
                </p>
                <div className="space-y-1">
                  {CATEGORIES.filter((c) => c.slug !== "all").map((cat) => {
                    const isActive = activeCategory === cat.slug;
                    const count = counts[cat.slug as Exclude<CategorySlug, "all">];
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategoryPick(cat.slug)}
                        className={`w-full flex items-center justify-between rounded-[var(--radius-md)] px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? "bg-[var(--accent-tint)] text-[var(--accent-primary)] font-semibold"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-sunken)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                          <span style={{ fontFamily: "var(--font-mono)" }}>{count}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="pt-4 mt-6 border-t border-[var(--border-subtle)] space-y-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-between rounded-[var(--radius-md)] bg-[var(--bg-sunken)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <span className="flex items-center gap-2.5">
                  {theme === "dark" ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-[var(--accent-primary)]" />
                  )}
                  <span>{theme === "dark" ? "Light Theme" : "Dark Theme"}</span>
                </span>
                <span className="type-kicker text-[var(--text-muted)]">Switch</span>
              </button>

              <Link
                href="/profile"
                onClick={closeDrawer}
                className="flex w-full items-center gap-2.5 rounded-[var(--radius-md)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-sunken)]"
              >
                <Settings className="h-4 w-4" />
                <span>Preferences &amp; Profile</span>
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
