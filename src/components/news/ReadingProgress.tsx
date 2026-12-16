"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useLenis } from "@/context/LenisProvider";
import { scrollToSection } from "@/lib/lenis";
import { motionTokens } from "@/lib/motion";

export function ReadingProgress() {
  const { getLenis } = useLenis();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setPercent(Math.min(100, Math.max(0, Math.round(latest * 100))));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <>
      {/* 3px Fixed Top Reading Progress Bar (design.md §9.11) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-30 h-[3px] bg-transparent pointer-events-none"
      >
        <motion.div
          style={{
            scaleX,
            transformOrigin: "left",
            background: "var(--accent-gradient)",
          }}
          className="h-full w-full"
        />
      </div>

      {/* Floating % & Back-to-top Pill when scroll > 20% */}
      <AnimatePresence>
        {percent >= 20 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={motionTokens.springSnappy}
            onClick={() => scrollToSection(getLenis(), 0, 0)}
            aria-label={`Reading progress ${percent}%. Back to top`}
            className="glass-chrome fixed bottom-5 right-4 md:bottom-6 md:right-6 z-40 inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-xs font-semibold text-[var(--text-primary)] hover:scale-[1.03] active:scale-[0.97] transition-transform"
          >
            <span
              className="tabular-nums text-[var(--accent-primary)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {percent}%
            </span>
            <span className="h-3 w-px bg-[var(--border-default)]" />
            <span className="inline-flex items-center gap-1">
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
