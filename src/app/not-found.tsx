"use client";

import React from "react";
import { FileQuestion } from "lucide-react";
import { EmptyState } from "@/components/news/EmptyState";

export default function NotFound() {
  return (
    <div className="rounded-[var(--radius-xl)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] my-8">
      <EmptyState
        icon={FileQuestion}
        title="Dispatch not found"
        description="The story you requested may have moved or is not part of today's archive."
        actionLabel="Return to Front Page"
        actionHref="/"
      />
    </div>
  );
}
