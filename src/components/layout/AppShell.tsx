"use client";

import React from "react";
import { FloatingSidebar } from "./FloatingSidebar";
import { MobileHeader } from "./MobileHeader";
import { MobileDrawer } from "./MobileDrawer";
import { EditorialMasthead } from "./EditorialMasthead";
import { SearchCommandModal } from "@/components/overlays/SearchCommandModal";
import { ToastViewport } from "@/components/overlays/ToastViewport";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Skip to main content link (design.md §15.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 focus:rounded-full focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-primary)] focus:shadow-[var(--shadow-float)]"
      >
        Skip to main content
      </a>

      <FloatingSidebar />
      <MobileHeader />
      <MobileDrawer />

      {/* Main Responsive Shell: Left rail clearance on md+ */}
      <div className="flex-1 w-full px-4 md:pl-[92px] md:pr-5 lg:pl-[96px] lg:pr-6 xl:pr-8 pt-4 md:pt-5 pb-14">
        <div className="mx-auto w-full max-w-[1360px]">
          <EditorialMasthead />
          <main id="main-content">{children}</main>
        </div>
      </div>

      <SearchCommandModal />
      <ToastViewport />
    </div>
  );
}
