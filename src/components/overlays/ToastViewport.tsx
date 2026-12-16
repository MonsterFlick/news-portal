"use client";

import React from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortal } from "@/context/PortalContext";
import { motionTokens } from "@/lib/motion";

export function ToastViewport() {
  const { toasts, dismissToast } = usePortal();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-70 flex flex-col items-center gap-2 w-full max-w-sm px-4"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={motionTokens.springSnappy}
            className="glass-heavy pointer-events-auto inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
          >
            {toast.tone === "success" ? (
              <CheckCircle2
                className="h-4 w-4 shrink-0"
                style={{ color: "var(--status-success)" }}
              />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            )}
            <span className="truncate">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
