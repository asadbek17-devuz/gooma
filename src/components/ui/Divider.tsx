"use client";

import { motion } from "framer-motion";
import { LOOP_PATH } from "./LoopMark";
import { EASE, viewportOnce } from "@/lib/motion";

type DividerProps = {
  className?: string;
  label?: string;
};

export function Divider({ className, label }: DividerProps) {
  return (
    <div className={className}>
      <div className="relative flex items-center" aria-hidden={!label}>
        <span className="hairline flex-1" />
        <motion.svg
          viewBox="0 0 100 50"
          fill="none"
          className="mx-4 h-4 w-8 shrink-0 text-accent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <motion.path
            d={LOOP_PATH}
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: EASE }}
          />
        </motion.svg>
        <span className="hairline flex-1" />
      </div>
      {label ? <p className="mono-label mt-3 text-center text-[10px] text-muted">{label}</p> : null}
    </div>
  );
}
