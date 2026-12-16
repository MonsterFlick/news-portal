"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { lenisConfig } from "@/lib/lenis";

interface LenisContextValue {
  getLenis: () => Lenis | null;
}

const LenisContext = createContext<LenisContextValue>({ getLenis: () => null });

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const instance = new Lenis({
      ...lenisConfig,
      autoResize: true,
    });
    lenisRef.current = instance;

    let rafId = 0;
    const raf = (time: number) => {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const resizeObserver = new ResizeObserver(() => {
      instance.resize();
    });
    resizeObserver.observe(document.body);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        instance.destroy();
        lenisRef.current = null;
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Recalculate scroll bounds & reset scroll on route changes
  useEffect(() => {
    const instance = lenisRef.current;
    if (!instance) return;
    if (!window.location.hash) {
      instance.scrollTo(0, { immediate: true });
    }
    instance.resize();
    const timer = window.setTimeout(() => {
      instance.resize();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const getLenis = useCallback(() => lenisRef.current, []);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={{ getLenis }}>{children}</LenisContext.Provider>
    </MotionConfig>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
