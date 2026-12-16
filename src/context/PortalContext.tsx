"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useEffect,
  useSyncExternalStore,
} from "react";
import type { CategorySlug } from "@/types/news";

export interface ToastItem {
  id: string;
  message: string;
  tone?: "default" | "success" | "info";
}

interface NewsletterState {
  subscribed: boolean;
  email: string | null;
}

interface PortalContextValue {
  activeCategory: CategorySlug;
  setActiveCategory: (category: CategorySlug) => void;
  bookmarks: string[];
  toggleBookmark: (articleId: string, title?: string) => void;
  isBookmarked: (articleId: string) => boolean;
  clearBookmarks: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  newsletterSubscribed: boolean;
  subscribedEmail: string | null;
  subscribeNewsletter: (email: string) => void;
  preferredCategories: Exclude<CategorySlug, "all">[];
  togglePreferredCategory: (cat: Exclude<CategorySlug, "all">) => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: ToastItem["tone"]) => void;
  dismissToast: (id: string) => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const BOOKMARKS_KEY = "meridian-bookmarks-v1";
const RECENT_SEARCH_KEY = "meridian-recent-searches-v1";
const NEWSLETTER_KEY = "meridian-newsletter-v1";
const PREFS_KEY = "meridian-preferred-categories-v1";
const STORAGE_EVENT = "meridian-storage-sync";

const DEFAULT_BOOKMARKS = ["art-01", "art-03", "art-07"];
const DEFAULT_RECENT = ["Quantum Photonics", "Grid Storage", "Nordic Rail"];
const DEFAULT_NEWSLETTER: NewsletterState = { subscribed: false, email: null };
const DEFAULT_PREFS: Exclude<CategorySlug, "all">[] = ["technology", "science", "design"];

const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.parsed as T;
    }
    const parsed = raw ? (JSON.parse(raw) as T) : fallback;
    snapshotCache.set(key, { raw, parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  try {
    const raw = JSON.stringify(value);
    localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, parsed: value });
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function subscribeStorage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>("all");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const bookmarks = useSyncExternalStore(
    subscribeStorage,
    () => readStorage<string[]>(BOOKMARKS_KEY, DEFAULT_BOOKMARKS),
    () => DEFAULT_BOOKMARKS
  );

  const recentSearches = useSyncExternalStore(
    subscribeStorage,
    () => readStorage<string[]>(RECENT_SEARCH_KEY, DEFAULT_RECENT),
    () => DEFAULT_RECENT
  );

  const newsletter = useSyncExternalStore(
    subscribeStorage,
    () => readStorage<NewsletterState>(NEWSLETTER_KEY, DEFAULT_NEWSLETTER),
    () => DEFAULT_NEWSLETTER
  );

  const preferredCategories = useSyncExternalStore(
    subscribeStorage,
    () => readStorage<Exclude<CategorySlug, "all">[]>(PREFS_KEY, DEFAULT_PREFS),
    () => DEFAULT_PREFS
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastItem["tone"] = "default") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 2800);
    },
    [dismissToast]
  );

  const toggleBookmark = useCallback(
    (articleId: string, title?: string) => {
      const current = readStorage<string[]>(BOOKMARKS_KEY, DEFAULT_BOOKMARKS);
      const exists = current.includes(articleId);
      const next = exists
        ? current.filter((id) => id !== articleId)
        : [articleId, ...current];
      writeStorage(BOOKMARKS_KEY, next);
      pushToast(
        exists
          ? "Removed from Bookmarks"
          : title
            ? `Saved "${title.slice(0, 32)}${title.length > 32 ? "…" : ""}"`
            : "Saved to Bookmarks",
        exists ? "default" : "success"
      );
    },
    [pushToast]
  );

  const isBookmarked = useCallback(
    (articleId: string) => bookmarks.includes(articleId),
    [bookmarks]
  );

  const clearBookmarks = useCallback(() => {
    writeStorage<string[]>(BOOKMARKS_KEY, []);
    pushToast("Bookmarks cleared", "info");
  }, [pushToast]);

  const addRecentSearch = useCallback((query: string) => {
    const cleaned = query.trim();
    if (!cleaned) return;
    const current = readStorage<string[]>(RECENT_SEARCH_KEY, DEFAULT_RECENT);
    const next = [
      cleaned,
      ...current.filter((item) => item.toLowerCase() !== cleaned.toLowerCase()),
    ].slice(0, 6);
    writeStorage(RECENT_SEARCH_KEY, next);
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      writeStorage<NewsletterState>(NEWSLETTER_KEY, {
        subscribed: true,
        email,
      });
      pushToast("Subscribed to Daily Briefing", "success");
    },
    [pushToast]
  );

  const togglePreferredCategory = useCallback(
    (cat: Exclude<CategorySlug, "all">) => {
      const current = readStorage<Exclude<CategorySlug, "all">[]>(
        PREFS_KEY,
        DEFAULT_PREFS
      );
      const next = current.includes(cat)
        ? current.filter((item) => item !== cat)
        : [...current, cat];
      writeStorage(PREFS_KEY, next);
    },
    []
  );

  return (
    <PortalContext.Provider
      value={{
        activeCategory,
        setActiveCategory,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        clearBookmarks,
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        recentSearches,
        addRecentSearch,
        newsletterSubscribed: newsletter.subscribed,
        subscribedEmail: newsletter.email,
        subscribeNewsletter,
        preferredCategories,
        togglePreferredCategory,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within PortalProvider");
  }
  return ctx;
}
