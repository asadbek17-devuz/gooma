import type { Transition, Variants } from "framer-motion";

export const EASE = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  press: 0.09,
  quick: 0.25,
  base: 0.35,
  slow: 0.6,
  wipe: 0.4,
  reveal: 0.8,
} as const;

export const baseTransition: Transition = {
  duration: DURATION.slow,
  ease: EASE,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE } },
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
