/**
 * Shared motion language for the whole site.
 * Import from here instead of inlining durations/curves so motion stays consistent.
 *
 * Rules of thumb:
 *  - Only animate transform + opacity.
 *  - Entrances: ease-out-expo, 0.5–0.8s. Interactions: springs.
 *  - Reduced motion is handled globally by <MotionConfig reducedMotion="user">
 *    (transforms are dropped, opacity fades remain). Loops/parallax also check
 *    useReducedMotion() and switch off entirely.
 */
import type { Transition, Variants } from "motion/react";

export const ease = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  outQuart: [0.25, 1, 0.5, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = {
  fast: 0.4,
  base: 0.6,
  slow: 0.8,
};

export const spring = {
  /** Snappy UI feedback: hover lift, tab pill */
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as Transition,
  /** Softer: modals, drawers */
  soft: { type: "spring", stiffness: 260, damping: 28 } as Transition,
  /** Bouncy: cart badge */
  bouncy: { type: "spring", stiffness: 600, damping: 14 } as Transition,
};

/** Default viewport for whileInView reveals */
export const viewportOnce = { once: true, amount: 0.3 } as const;

/* ---------------------------------------------------------------- */
/* Variants                                                          */
/* ---------------------------------------------------------------- */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.outExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.base, ease: ease.outQuart } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: ease.outExpo },
  },
};

/** Parent that staggers its children (use with fadeUp/scaleIn children) */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Mask reveal: child slides up from behind an overflow-hidden line */
export const maskLine: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: duration.slow + 0.1, ease: ease.outExpo },
  },
};

/** Modal / quick view */
export const modalPanel: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: spring.soft },
  exit: { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.2, ease: ease.inOut } },
};

export const backdrop: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

/** Route transitions (app/(routes)/template.tsx) */
export const page: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.outExpo } },
};

/** Tab content crossfade */
export const tabContent: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: ease.outExpo } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.2, ease: ease.inOut } },
};

/** Product-card hover */
export const cardHover = { y: -6, scale: 1.02 };
