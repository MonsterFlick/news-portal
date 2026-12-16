"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Headphones,
  Lightbulb,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ProseSize = "sm" | "md" | "lg";

interface ReaderToolbarProps {
  readingTimeMinutes: number;
  proseSize: ProseSize;
  onChangeSize: (size: ProseSize) => void;
}

export function ArticleReaderToolbar({
  readingTimeMinutes,
  proseSize,
  onChangeSize,
}: ReaderToolbarProps) {
  const totalSeconds = readingTimeMinutes * 60;
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + speed;
        if (next >= totalSeconds) {
          setPlaying(false);
          return totalSeconds;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [playing, speed, totalSeconds]);

  const formatTime = (secs: number) => {
    const whole = Math.floor(secs);
    const m = Math.floor(whole / 60);
    const s = whole % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const progressPct = Math.min(100, (elapsed / totalSeconds) * 100);

  const cycleSpeed = () => {
    setSpeed((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
  };

  return (
    <div className="my-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
      {/* Audio Dispatch Scrubber */}
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => {
            if (elapsed >= totalSeconds) setElapsed(0);
            setPlaying((p) => !p);
          }}
          aria-label={playing ? "Pause audio dispatch" : "Listen to audio dispatch"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-transform active:scale-95"
          style={{ backgroundColor: "var(--accent-primary)" }}
        >
          {playing ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 fill-current ml-0.5" />
          )}
        </button>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
              <Headphones className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Audio Dispatch</span>
            </span>
            <span
              className="text-[11px] text-[var(--text-muted)] tabular-nums"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {formatTime(elapsed)} / {formatTime(totalSeconds)}
            </span>
          </div>

          {/* Clickable Scrubber */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Audio playback progress"
            aria-valuemin={0}
            aria-valuemax={totalSeconds}
            aria-valuenow={Math.round(elapsed)}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.min(
                1,
                Math.max(0, (e.clientX - rect.left) / rect.width)
              );
              setElapsed(Math.round(ratio * totalSeconds));
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                setElapsed((prev) => Math.min(totalSeconds, prev + 15));
              } else if (e.key === "ArrowLeft") {
                setElapsed((prev) => Math.max(0, prev - 15));
              }
            }}
            className="h-2 w-full cursor-pointer overflow-hidden rounded-full bg-[var(--bg-sunken)]"
          >
            <div
              className="h-full rounded-full transition-[width] duration-200"
              style={{
                width: `${progressPct}%`,
                backgroundColor: "var(--accent-primary)",
              }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={cycleSpeed}
          aria-label="Change playback speed"
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-sunken)] px-2.5 text-[11px] font-bold text-[var(--text-primary)] hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)] transition-colors"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {speed}×
        </button>
      </div>

      {/* Divider */}
      <span
        aria-hidden="true"
        className="hidden sm:block h-7 w-px bg-[var(--border-subtle)]"
      />

      {/* Typography Size Control */}
      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
        <span className="text-xs font-medium text-[var(--text-muted)]">
          Text Size
        </span>
        <div className="inline-flex items-center rounded-full bg-[var(--bg-sunken)] p-1 border border-[var(--border-subtle)]">
          {(
            [
              { id: "sm", label: "A-" },
              { id: "md", label: "A" },
              { id: "lg", label: "A+" },
            ] as Array<{ id: ProseSize; label: string }>
          ).map((opt) => {
            const active = proseSize === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeSize(opt.id)}
                aria-pressed={active}
                className={cn(
                  "h-7 min-w-[32px] rounded-full px-2.5 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[var(--accent-primary)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function KeyTakeawaysCard({ items }: { items: string[] }) {
  const [open, setOpen] = useState(true);

  return (
    <section
      aria-label="Key takeaways"
      className="my-6 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[var(--bg-surface-hover)] transition-colors"
      >
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
          <span className="type-h4 text-[var(--text-primary)]">
            In This Dispatch · {items.length} Key Takeaways
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-[var(--text-muted)] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul className="space-y-3 px-5 pb-5 pt-1 border-t border-[var(--border-subtle)]">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 pt-2.5">
              <span
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-tint)] text-[11px] font-bold text-[var(--accent-primary)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {idx + 1}
              </span>
              <span className="type-ui text-[var(--text-secondary)]">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function InlineArticlePoll({
  question,
  options,
}: {
  question: string;
  options: Array<{ id: string; label: string; votes: number }>;
}) {
  const [votedId, setVotedId] = useState<string | null>(null);

  const totalVotes =
    options.reduce((sum, opt) => sum + opt.votes, 0) + (votedId ? 1 : 0);

  return (
    <section
      aria-label="Reader poll"
      className="my-8 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-5 sm:p-6 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="type-kicker text-[var(--accent-primary)]">
          Reader Pulse
        </span>
        <span
          className="type-meta text-[var(--text-muted)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {totalVotes.toLocaleString()} votes
        </span>
      </div>

      <h3 className="type-h3 text-[var(--text-primary)]">{question}</h3>

      <div className="space-y-2.5">
        {options.map((opt) => {
          const isSelected = votedId === opt.id;
          const count = opt.votes + (isSelected ? 1 : 0);
          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setVotedId(opt.id)}
              className={cn(
                "relative w-full overflow-hidden rounded-[var(--radius-md)] border px-4 py-3 text-left transition-colors",
                isSelected
                  ? "border-[var(--accent-primary)] bg-[var(--accent-tint)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-sunken)] hover:border-[var(--border-default)]"
              )}
            >
              {votedId && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 bg-[var(--accent-tint)] transition-[width] duration-300"
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="type-ui font-medium text-[var(--text-primary)] inline-flex items-center gap-2">
                  {isSelected && (
                    <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                  )}
                  <span>{opt.label}</span>
                </span>
                {votedId && (
                  <span
                    className="text-xs font-bold text-[var(--accent-primary)] shrink-0"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {pct}%
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function CopyablePullQuote({
  quote,
  authorName,
  onCopied,
}: {
  quote: string;
  authorName?: string;
  onCopied: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = authorName ? `"${quote}" — ${authorName}` : `"${quote}"`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard restrictions
    }
    setCopied(true);
    onCopied();
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <blockquote className="relative my-10 rounded-[var(--radius-xl)] bg-[var(--bg-surface)] p-6 sm:p-9 border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-5">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="font-editorial text-5xl sm:text-6xl leading-[0.8] text-[var(--accent-primary)] select-none shrink-0 pt-1"
        >
          &ldquo;
        </span>
        <p className="font-editorial italic text-[1.45rem] sm:text-[1.85rem] leading-[1.32] tracking-[-0.015em] text-[var(--text-primary)]">
          {quote}&rdquo;
        </p>
      </div>
      <div className="flex items-center justify-between gap-4 pt-3 border-t border-[var(--border-subtle)]">
        <span className="type-meta text-[var(--text-muted)]">
          {authorName ? `Quoted · ${authorName}` : "Editorial Excerpt"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sunken)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-tint)] hover:text-[var(--accent-primary)] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Quote</span>
            </>
          )}
        </button>
      </div>
    </blockquote>
  );
}

export function ReaderReactionsStrip() {
  const [insightful, setInsightful] = useState(false);
  const [researched, setResearched] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3 pt-4">
      <button
        type="button"
        onClick={() => setInsightful((v) => !v)}
        aria-pressed={insightful}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-colors",
          insightful
            ? "bg-[var(--accent-tint)] border-[var(--accent-primary)] text-[var(--accent-primary)]"
            : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        )}
      >
        <Lightbulb className="h-3.5 w-3.5" />
        <span>Insightful</span>
        <span style={{ fontFamily: "var(--font-mono)" }}>
          {128 + (insightful ? 1 : 0)}
        </span>
      </button>

      <button
        type="button"
        onClick={() => setResearched((v) => !v)}
        aria-pressed={researched}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-colors",
          researched
            ? "bg-[var(--accent-tint)] border-[var(--accent-primary)] text-[var(--accent-primary)]"
            : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        )}
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>Well Researched</span>
        <span style={{ fontFamily: "var(--font-mono)" }}>
          {84 + (researched ? 1 : 0)}
        </span>
      </button>
    </div>
  );
}
