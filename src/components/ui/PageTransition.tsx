"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { LOOP_PATH } from "./LoopMark";

export function PageTransition() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <motion.div
      key={pathname}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[95] grid place-items-center bg-accent"
      initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 1 }}
      animate={{
        clipPath: [
          "circle(0% at 50% 50%)",
          "circle(150% at 50% 50%)",
          "circle(150% at 50% 50%)",
        ],
        opacity: [1, 1, 0],
      }}
      transition={{ duration: 0.7, times: [0, 0.55, 1], ease: [0.65, 0, 0.35, 1] }}
    >
      <svg viewBox="0 0 100 50" fill="none" className="w-40 text-[#0B0C0E]">
        <motion.path
          d={LOOP_PATH}
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </motion.div>
  );
}
