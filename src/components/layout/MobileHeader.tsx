"use client";

import React from "react";
import Link from "next/link";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { usePortal } from "@/context/PortalContext";

export function MobileHeader() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { openDrawer, openSearch } = usePortal();

  return (
    <header
      className="glass-chrome sticky top-0 z-40 flex md:hidden items-center justify-between px-3 border-b border-[var(--border-subtle)] rounded-none"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        minHeight: "calc(56px + env(safe-area-inset-top))",
      }}
    >
      <button
        type="button"
        onClick={openDrawer}
        aria-label="Open navigation menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-sunken)] transition-colors"
      >
        <Menu className="h-5 w-5 stroke-[1.9]" />
      </button>

      <Link
        href="/"
        className="flex items-center gap-2 focus-visible:outline-none"
      >
        <span
          className="flex h-7 w-7 items-center justify-center rounded-[8px] text-xs font-bold text-white"
          style={{ background: "var(--accent-gradient)" }}
        >
          M
        </span>
        <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
          MERIDIAN
        </span>
      </Link>

      <div className="flex items-center">
        <button
          type="button"
          onClick={openSearch}
          aria-label="Search stories"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-sunken)] transition-colors"
        >
          <Search className="h-[19px] w-[19px] stroke-[1.9]" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-sunken)] transition-colors"
        >
          {mounted && theme === "dark" ? (
            <Sun className="h-[19px] w-[19px] stroke-[1.9]" />
          ) : (
            <Moon className="h-[19px] w-[19px] stroke-[1.9]" />
          )}
        </button>
      </div>
    </header>
  );
}
