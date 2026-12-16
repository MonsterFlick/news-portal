"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock, Hash, Search, User, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ARTICLES, AUTHORS, TRENDING_TOPICS } from "@/data/mockNews";
import { usePortal } from "@/context/PortalContext";
import { motionTokens } from "@/lib/motion";
import { EditorialImage } from "@/components/news/EditorialImage";
import { EmptyState } from "@/components/news/EmptyState";
import { cn, formatEditorialDate } from "@/lib/utils";

type SearchFilter = "all" | "articles" | "authors" | "topics";

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === trimmed.toLowerCase() ? (
          <mark
            key={idx}
            className="rounded-[3px] bg-[var(--accent-tint)] px-0.5 text-[var(--accent-primary)] font-semibold"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function SearchCommandModal() {
  const router = useRouter();
  const {
    isSearchOpen,
    closeSearch,
    recentSearches,
    addRecentSearch,
    setActiveCategory,
  } = usePortal();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleClose = useCallback(() => {
    setQuery("");
    setFilter("all");
    setActiveIndex(0);
    closeSearch();
  }, [closeSearch]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [isSearchOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedArticles = useMemo(() => {
    if (!normalizedQuery) return [];
    if (filter === "authors" || filter === "topics") return [];
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.excerpt.toLowerCase().includes(normalizedQuery) ||
        a.category.toLowerCase().includes(normalizedQuery) ||
        a.tags.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        (AUTHORS[a.authorId]?.name.toLowerCase().includes(normalizedQuery) ?? false)
    ).slice(0, 6);
  }, [normalizedQuery, filter]);

  const matchedAuthors = useMemo(() => {
    if (!normalizedQuery) return [];
    if (filter === "articles" || filter === "topics") return [];
    return Object.values(AUTHORS)
      .filter(
        (author) =>
          author.name.toLowerCase().includes(normalizedQuery) ||
          author.beat.toLowerCase().includes(normalizedQuery) ||
          author.role.toLowerCase().includes(normalizedQuery)
      )
      .slice(0, 4);
  }, [normalizedQuery, filter]);

  const matchedTopics = useMemo(() => {
    if (!normalizedQuery) return [];
    if (filter === "articles" || filter === "authors") return [];
    return TRENDING_TOPICS.filter(
      (topic) =>
        topic.label.toLowerCase().includes(normalizedQuery) ||
        topic.category.toLowerCase().includes(normalizedQuery)
    ).slice(0, 5);
  }, [normalizedQuery, filter]);

  const navigableUrls = useMemo(() => {
    return matchedArticles.map((a) => `/article/${a.slug}`);
  }, [matchedArticles]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowDown" && navigableUrls.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % navigableUrls.length);
      } else if (e.key === "ArrowUp" && navigableUrls.length > 0) {
        e.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + navigableUrls.length) % navigableUrls.length
        );
      } else if (e.key === "Enter" && navigableUrls[activeIndex]) {
        e.preventDefault();
        addRecentSearch(query);
        const dest = navigableUrls[activeIndex];
        handleClose();
        router.push(dest);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [
    isSearchOpen,
    handleClose,
    navigableUrls,
    activeIndex,
    query,
    addRecentSearch,
    router,
  ]);

  const hasAnyResults =
    matchedArticles.length > 0 ||
    matchedAuthors.length > 0 ||
    matchedTopics.length > 0;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search editorial stories"
          className="fixed inset-0 z-60 flex items-start justify-center sm:pt-[11vh] sm:px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={motionTokens.springSnappy}
            className="glass-heavy relative z-10 flex h-full w-full flex-col sm:h-auto sm:max-h-[76vh] sm:max-w-[640px] sm:rounded-[var(--radius-2xl)] overflow-hidden"
          >
            {/* Input Header */}
            <div className="flex h-[60px] shrink-0 items-center gap-3 px-5 border-b border-[var(--border-subtle)]">
              <Search className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search stories, correspondents, or topics…"
                className="flex-1 bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-sunken)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="sm:hidden text-sm font-medium text-[var(--accent-primary)]"
              >
                Cancel
              </button>
              <kbd
                onClick={handleClose}
                className="hidden sm:inline-flex cursor-pointer items-center rounded-[var(--radius-xs)] bg-[var(--bg-sunken)] px-2 py-1 text-[11px] font-medium text-[var(--text-muted)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                ESC
              </kbd>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-1.5 px-5 py-2.5 border-b border-[var(--border-subtle)] overflow-x-auto no-scrollbar shrink-0">
              {(["all", "articles", "authors", "topics"] as SearchFilter[]).map(
                (chip) => {
                  const active = filter === chip;
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setFilter(chip)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                        active
                          ? "text-white"
                          : "bg-[var(--bg-sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                      style={
                        active ? { background: "var(--accent-gradient)" } : undefined
                      }
                    >
                      {chip}
                    </button>
                  );
                }
              )}
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5"
            >
              {!normalizedQuery ? (
                <>
                  {recentSearches.length > 0 && (
                    <div>
                      <p className="mb-2.5 type-kicker text-[var(--text-muted)]">
                        Recent Searches
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => setQuery(term)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sunken)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)] transition-colors"
                          >
                            <Clock className="h-3 w-3 text-[var(--text-muted)]" />
                            <span>{term}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="mb-2.5 type-kicker text-[var(--text-muted)]">
                      Trending Desks &amp; Topics
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {TRENDING_TOPICS.slice(0, 6).map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setQuery(topic.label)}
                          className="flex items-center justify-between rounded-[var(--radius-md)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-left border border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-colors"
                        >
                          <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                            <Hash className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                            {topic.label}
                          </span>
                          <span
                            className="text-xs font-semibold"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: "var(--status-success)",
                            }}
                          >
                            {topic.velocity}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : !hasAnyResults ? (
                <EmptyState
                  icon={Search}
                  title="No matching dispatches"
                  description={`We couldn't find stories, authors, or topics matching "${query}".`}
                  actionLabel="Clear Search"
                  onAction={() => setQuery("")}
                />
              ) : (
                <>
                  {matchedTopics.length > 0 && (
                    <div>
                      <p className="mb-2 type-kicker text-[var(--text-muted)]">
                        Topics
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchedTopics.map((topic) => (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => {
                              setActiveCategory(topic.category);
                              handleClose();
                              router.push("/");
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)]"
                          >
                            <Hash className="h-3 w-3" />
                            <HighlightMatch text={topic.label} query={query} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedAuthors.length > 0 && (
                    <div>
                      <p className="mb-2 type-kicker text-[var(--text-muted)]">
                        Correspondents
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {matchedAuthors.map((author) => (
                          <button
                            key={author.id}
                            type="button"
                            onClick={() => setQuery(author.name)}
                            className="flex items-center gap-3 rounded-[var(--radius-md)] bg-[var(--bg-surface)] p-2.5 text-left border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)]"
                          >
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-tint)] text-xs font-bold text-[var(--accent-primary)]">
                              <User className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                                <HighlightMatch text={author.name} query={query} />
                              </p>
                              <p className="text-xs text-[var(--text-muted)] truncate">
                                {author.role}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedArticles.length > 0 && (
                    <div>
                      <p className="mb-2 type-kicker text-[var(--text-muted)]">
                        Stories ({matchedArticles.length})
                      </p>
                      <div className="space-y-2">
                        {matchedArticles.map((article, idx) => {
                          const isSelected = idx === activeIndex;
                          return (
                            <button
                              key={article.id}
                              type="button"
                              onClick={() => {
                                addRecentSearch(query);
                                handleClose();
                                router.push(`/article/${article.slug}`);
                              }}
                              className={cn(
                                "w-full flex items-center gap-3.5 rounded-[var(--radius-md)] p-2.5 text-left transition-colors",
                                isSelected
                                  ? "bg-[var(--bg-surface-active)] ring-1 ring-[var(--accent-primary)]"
                                  : "bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)]"
                              )}
                            >
                              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
                                <EditorialImage
                                  src={article.imageUrl}
                                  alt={article.imageAlt}
                                  className="h-full w-full"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <span className="type-kicker text-[var(--accent-primary)]">
                                  {article.category}
                                </span>
                                <h4 className="type-h4 text-[var(--text-primary)] line-clamp-1">
                                  <HighlightMatch text={article.title} query={query} />
                                </h4>
                                <p className="type-meta text-[var(--text-muted)]">
                                  {AUTHORS[article.authorId]?.name} ·{" "}
                                  {formatEditorialDate(article.publishedAt)}
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
