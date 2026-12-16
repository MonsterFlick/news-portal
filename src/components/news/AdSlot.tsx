"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AdSlotProps {
  variant: "leaderboard" | "sidebar" | "infeed";
  className?: string;
}

const AD_CONFIG = {
  leaderboard: {
    src: "/images/ad-leaderboard.svg",
    alt: "Ad Space — Leaderboard Banner (970 × 160)",
    label: "Sponsored · Ad Space",
    dimensions: "970 × 160",
    mobileDimensions: "360 × 140",
    aspectClass: "aspect-[970/160]",
  },
  sidebar: {
    src: "/images/ad-sidebar.svg",
    alt: "Ad Space — Right Rail Medium Rectangle (300 × 250)",
    label: "Sponsored · Ad Space",
    dimensions: "300 × 250",
    mobileDimensions: "300 × 250",
    aspectClass: "aspect-[320/250]",
  },
  infeed: {
    src: "/images/ad-infeed.svg",
    alt: "Ad Space — In-Feed Native Placement (800 × 180)",
    label: "Sponsored · Ad Space",
    dimensions: "800 × 180",
    mobileDimensions: "360 × 140",
    aspectClass: "aspect-[800/180]",
  },
} as const;

export function AdSlot({ variant, className }: AdSlotProps) {
  const config = AD_CONFIG[variant];
  const hasMobileSwap = variant === "leaderboard" || variant === "infeed";

  return (
    <aside
      aria-label={`Advertisement (${config.dimensions})`}
      className={cn(
        "w-full rounded-[var(--radius-lg)] bg-[var(--bg-surface)] p-3 border border-[var(--border-subtle)] shadow-[var(--shadow-card)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 px-1 pb-2">
        <span className="inline-flex items-center gap-1.5 type-kicker text-[var(--text-muted)]">
          <span className="rounded-[4px] bg-[var(--bg-sunken)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-primary)]">
            AD
          </span>
          <span>{config.label}</span>
        </span>
        <span
          className="text-[11px] font-medium text-[var(--text-subtle)] shrink-0"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className={hasMobileSwap ? "sm:hidden" : "hidden"}>
            {config.mobileDimensions}
          </span>
          <span className={hasMobileSwap ? "hidden sm:inline" : "inline"}>
            {config.dimensions}
          </span>
        </span>
      </div>

      {/* Mobile safe-area uncropped banner for wide desktop slots */}
      {hasMobileSwap && (
        <div className="relative w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--bg-sunken)] aspect-[360/140] sm:hidden">
          <Image
            src="/images/ad-mobile.svg"
            alt="Ad Space — Mobile Sponsor Banner (360 × 140)"
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
      )}

      {/* Desktop / Sidebar proportion-locked banner (zero cropping) */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--bg-sunken)]",
          config.aspectClass,
          hasMobileSwap && "hidden sm:block"
        )}
      >
        <Image
          src={config.src}
          alt={config.alt}
          fill
          sizes={
            variant === "sidebar"
              ? "340px"
              : "(max-width: 768px) 100vw, 960px"
          }
          className="object-contain"
        />
      </div>
    </aside>
  );
}
