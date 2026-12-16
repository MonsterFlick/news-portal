import type { Variants } from "framer-motion";

export const motionTokens = {
  easeOutExpo: [0.22, 1, 0.36, 1] as const,
  springSnappy: { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.8 },
  springGentle: { type: "spring" as const, stiffness: 280, damping: 28, mass: 1.0 },
  springDock: { type: "spring" as const, stiffness: 500, damping: 34, mass: 0.7 },
  fast: 0.16,
  normal: 0.28,
  slow: 0.45,
};

export const cardRevealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      delay: Math.min(index % 4, 3) * 0.045,
      ease: motionTokens.easeOutExpo,
    },
  }),
};

export const pageTransitionVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: motionTokens.easeOutExpo,
    },
  },
};
