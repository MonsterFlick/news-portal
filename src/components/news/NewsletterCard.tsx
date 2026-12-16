"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortal } from "@/context/PortalContext";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface NewsletterCardProps {
  variant?: "editorial" | "compact";
  className?: string;
}

export function NewsletterCard({
  variant = "editorial",
  className,
}: NewsletterCardProps) {
  const { newsletterSubscribed, subscribedEmail, subscribeNewsletter } = usePortal();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isCompact = variant === "compact";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      subscribeNewsletter(trimmed);
      setEmail("");
    }, 380);
  };

  return (
    <section
      aria-label="Daily Briefing newsletter subscription"
      className={cn(
        "relative overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)]",
        isCompact
          ? "rounded-[var(--radius-lg)] p-5"
          : "rounded-[var(--radius-xl)] p-6 sm:p-8",
        className
      )}
      style={{ boxShadow: "var(--shadow-card), var(--highlight-inner)" }}
    >
      {/* Subtle top-right blue-violet ambient wash (design.md §9.14) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full opacity-45 blur-2xl"
        style={{ background: "var(--accent-gradient-soft)" }}
      />

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {newsletterSubscribed ? (
            <motion.div
              key="subscribed"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={motionTokens.springGentle}
              className="flex items-start gap-3.5"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--status-success-bg)",
                  color: "var(--status-success)",
                }}
              >
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="type-kicker" style={{ color: "var(--status-success)" }}>
                  Confirmed
                </p>
                <h3 className="type-h3 text-[var(--text-primary)]">
                  You&apos;re on the morning list.
                </h3>
                <p className="type-ui text-[var(--text-secondary)]">
                  The Daily Briefing arrives at 7:00 AM{" "}
                  {subscribedEmail ? `for ${subscribedEmail}` : ""}.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={cn(
                isCompact
                  ? "space-y-3.5"
                  : "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
              )}
            >
              <div className="space-y-2 max-w-md">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span className="type-kicker text-[var(--accent-primary)]">
                    Daily Briefing
                  </span>
                </div>
                <h3
                  className={cn(
                    isCompact ? "type-h3" : "type-h2",
                    "text-[var(--text-primary)]"
                  )}
                >
                  Sharp analysis, delivered at 7 AM.
                </h3>
                <p className="type-ui text-[var(--text-secondary)]">
                  One calm morning dispatch covering global technology, climate systems, and design.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className={cn(
                  "space-y-2",
                  isCompact ? "w-full" : "w-full lg:max-w-md"
                )}
              >
                <div
                  className={cn(
                    "flex gap-2.5",
                    isCompact ? "flex-col" : "flex-col sm:flex-row"
                  )}
                >
                  <label htmlFor={`newsletter-email-${variant}`} className="sr-only">
                    Email address
                  </label>
                  <input
                    id={`newsletter-email-${variant}`}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@publication.com"
                    className={cn(
                      "h-[46px] min-h-[46px] w-full shrink-0 rounded-full bg-[var(--bg-sunken)] px-[18px] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] border border-[var(--border-subtle)] transition-shadow",
                      !isCompact && "sm:w-auto sm:flex-1"
                    )}
                    style={{ boxShadow: "var(--shadow-inset)" }}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)] hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-70"
                    style={{ background: "var(--accent-gradient)" }}
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Subscribe"
                    )}
                  </button>
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="text-xs font-medium pl-2"
                    style={{ color: "var(--status-breaking)" }}
                  >
                    {error}
                  </p>
                ) : (
                  <p className="text-[11px] text-[var(--text-muted)] pl-2">
                    No spam. Unsubscribe anytime.
                  </p>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
