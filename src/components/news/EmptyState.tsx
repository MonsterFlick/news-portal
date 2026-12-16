"use client";

import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-[380px] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-tint)] text-[var(--accent-primary)]">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="type-h3 text-[var(--text-primary)]">{title}</h3>
      <p className="mt-2 type-ui text-[var(--text-secondary)]">{description}</p>

      {actionLabel && (
        <div className="mt-6">
          {actionHref ? (
            <Link
              href={actionHref}
              className="inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.26)] hover:opacity-95 transition-opacity"
              style={{ background: "var(--accent-gradient)" }}
            >
              {actionLabel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.26)] hover:opacity-95 transition-opacity"
              style={{ background: "var(--accent-gradient)" }}
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
