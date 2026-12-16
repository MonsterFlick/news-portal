"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  Compass,
  Flame,
  Home,
  LayoutGrid,
  Moon,
  Settings,
  Sun,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { usePortal } from "@/context/PortalContext";
import { useLenis } from "@/context/LenisProvider";
import { scrollToSection } from "@/lib/lenis";
import { cn } from "@/lib/utils";

type NavKey =
  | "home"
  | "explore"
  | "categories"
  | "bookmarks"
  | "trending"
  | "profile";

export function FloatingSidebar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const { bookmarks } = usePortal();
  const { getLenis } = useLenis();

  const [pendingNav, setPendingNav] = useState<{
    key: NavKey;
    targetPath: string;
    fromPath: string;
  } | null>(null);

  const routeActive: NavKey | null =
    pathname === "/"
      ? "home"
      : pathname.startsWith("/explore")
        ? "explore"
        : pathname.startsWith("/bookmarks")
          ? "bookmarks"
          : pathname.startsWith("/profile")
            ? "profile"
            : null;

  // Use clicked key immediately during navigation AND while on target anchor page
  const activeKey: NavKey | null = pendingNav
    ? pathname === pendingNav.fromPath || pathname === pendingNav.targetPath
      ? pendingNav.key
      : routeActive
    : routeActive;

  const navItems: Array<{
    id: NavKey;
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    onClick: (e: React.MouseEvent) => void;
  }> = [
    {
      id: "home",
      label: "Home",
      href: "/",
      icon: Home,
      onClick: () =>
        setPendingNav({ key: "home", targetPath: "/", fromPath: pathname }),
    },
    {
      id: "explore",
      label: "Explore",
      href: "/explore",
      icon: Compass,
      onClick: () =>
        setPendingNav({
          key: "explore",
          targetPath: "/explore",
          fromPath: pathname,
        }),
    },
    {
      id: "categories",
      label: "Categories",
      href: "/explore#categories",
      icon: LayoutGrid,
      onClick: () =>
        setPendingNav({
          key: "categories",
          targetPath: "/explore",
          fromPath: pathname,
        }),
    },
    {
      id: "bookmarks",
      label: "Bookmarks",
      href: "/bookmarks",
      icon: Bookmark,
      badge: bookmarks.length > 0 ? bookmarks.length : undefined,
      onClick: () =>
        setPendingNav({
          key: "bookmarks",
          targetPath: "/bookmarks",
          fromPath: pathname,
        }),
    },
    {
      id: "trending",
      label: "Trending",
      href: "/#trending",
      icon: Flame,
      onClick: (e: React.MouseEvent) => {
        setPendingNav({ key: "trending", targetPath: "/", fromPath: pathname });
        if (pathname === "/") {
          e.preventDefault();
          scrollToSection(getLenis(), "#trending", -24);
        }
      },
    },
    {
      id: "profile",
      label: "Settings",
      href: "/profile",
      icon: Settings,
      onClick: () =>
        setPendingNav({
          key: "profile",
          targetPath: "/profile",
          fromPath: pathname,
        }),
    },
  ];

  return (
    <div className="pointer-events-none hidden md:flex fixed left-4 top-0 bottom-0 z-40 items-center">
      <aside
        aria-label="Primary sidebar navigation"
        className="glass-chrome pointer-events-auto flex w-[60px] flex-col items-center justify-between rounded-full py-2.5 px-2.5"
      >
        {/* Brand Mark */}
        <Link
          href="/"
          aria-label="Meridian Dispatch Home"
          onClick={() =>
            setPendingNav({ key: "home", targetPath: "/", fromPath: pathname })
          }
          className="group relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105"
            style={{ background: "var(--accent-gradient)" }}
          >
            M
          </span>
          <span className="pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-full bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-float)] border border-[var(--border-subtle)] translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0">
            Meridian
          </span>
        </Link>

        {/* Primary Navigation — Clean in-place pill bloom on active icon */}
        <nav
          aria-label="Primary"
          className="my-2.5 flex flex-col items-center gap-1.5"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeKey === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={item.onClick}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-active)] hover:text-[var(--text-primary)]"
                )}
              >
                {/* In-place pill — never jumps onto or travels across unselected buttons */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-full shadow-[0_4px_14px_rgba(37,99,235,0.36)] transition-all duration-200 ease-out",
                    isActive
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-75"
                  )}
                  style={{ background: "var(--accent-gradient)" }}
                />

                <span className="relative z-10 flex items-center justify-center transition-transform duration-150 group-active:scale-90">
                  <Icon className="h-[18px] w-[18px] stroke-[1.95]" />
                  {typeof item.badge === "number" && (
                    <span
                      className={cn(
                        "absolute -top-1 -right-1 h-2 w-2 rounded-full ring-2",
                        isActive
                          ? "bg-white ring-[var(--accent-primary)]"
                          : "bg-[var(--accent-primary)] ring-[var(--bg-surface)]"
                      )}
                    />
                  )}
                </span>

                <span className="pointer-events-none absolute left-full ml-3.5 flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-float)] border border-[var(--border-subtle)] translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
                  <span>{item.label}</span>
                  {typeof item.badge === "number" && (
                    <span
                      className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold bg-[var(--accent-tint)] text-[var(--accent-primary)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Divider + Theme Toggle */}
        <div className="flex flex-col items-center pt-2.5 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="group relative flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-surface-active)] hover:text-[var(--text-primary)] transition-colors"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-[18px] w-[18px] stroke-[1.95]" />
            ) : (
              <Moon className="h-[18px] w-[18px] stroke-[1.95]" />
            )}
            <span className="pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-full bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] opacity-0 shadow-[var(--shadow-float)] border border-[var(--border-subtle)] translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0">
              {mounted && theme === "dark" ? "Light Mode" : "Dark Mode"}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
