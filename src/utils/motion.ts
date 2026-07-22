import type { Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade in while sliding up from `y` pixels below. */
export const fadeUp = (delay = 0, y = 32): Variants => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: EASE },
  },
});

/** Simple opacity fade. */
export const fadeIn = (delay = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, delay, ease: EASE } },
});

/** Scale up softly from 92%. */
export const scaleIn = (delay = 0): Variants => ({
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay, ease: EASE },
  },
});

/** Parent container that staggers its children's animations. */
export const stagger = (staggerChildren = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Shared viewport settings for scroll-reveal animations. */
export const viewport = { once: true, margin: "-80px" } as const;
