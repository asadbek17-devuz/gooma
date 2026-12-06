"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { LOOP_PATH } from "./LoopMark";

const INTRO_KEY = "gooma-intro";
const COUNT_MS = 1000;

function isIntroSeen(): boolean {
  try {
    return (
      document.documentElement.classList.contains("intro-seen") ||
      sessionStorage.getItem(INTRO_KEY) === "1"
    );
  } catch {
    return false;
  }
}

export function IntroLoader() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const locked = useRef(false);
  const bodyOverflow = useRef("");

  useEffect(() => {
    if (isIntroSeen() || reduced) return;

    bodyOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    locked.current = true;

    let frame = 0;
    const start = performance.now();

    function tick(now: number) {
      const next = Math.min(100, Math.round(((now - start) / COUNT_MS) * 100));
      setCount(next);
      if (next < 100) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);

    function restoreScroll() {
      if (!locked.current) return;
      document.body.style.overflow = bodyOverflow.current;
      locked.current = false;
    }

    function complete() {
      document.documentElement.classList.add("intro-seen");
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage is optional */
      }
      window.dispatchEvent(new Event("gooma:intro-complete"));
      restoreScroll();
    }

    const unlock = window.setTimeout(complete, 1900);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(unlock);
      restoreScroll();
    };
  }, [reduced]);

  function finish() {
    document.documentElement.classList.add("intro-seen");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* storage is optional */
    }
    window.dispatchEvent(new Event("gooma:intro-complete"));
    if (!locked.current) return;
    document.body.style.overflow = bodyOverflow.current;
    locked.current = false;
  }

  return (
    <motion.div
      aria-hidden
      className="intro-overlay fixed inset-0 z-[100] overflow-hidden"
      initial="closed"
      animate="open"
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0B0C0E]"
        variants={{
          closed: { y: 0 },
          open: {
            y: "-100%",
            transition: { delay: 1.36, duration: 0.44, ease: [0.65, 0, 0.35, 1] },
          },
        }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0B0C0E]"
        variants={{
          closed: { y: 0 },
          open: {
            y: "100%",
            transition: { delay: 1.36, duration: 0.44, ease: [0.65, 0, 0.35, 1] },
          },
        }}
        onAnimationComplete={finish}
      />

      <motion.div
        className="absolute inset-0 grid place-items-center px-6"
        variants={{
          closed: { opacity: 1 },
          open: {
            opacity: 0,
            transition: { delay: 1.18, duration: 0.16, ease: "easeOut" },
          },
        }}
      >
        <div className="flex w-[min(420px,72vw)] flex-col items-center gap-7">
          <svg viewBox="0 0 100 50" fill="none" className="w-full text-[#FF4A1C]">
            <motion.path
              d={LOOP_PATH}
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={{
                closed: { pathLength: 0, fill: "rgba(255,74,28,0)" },
                open: {
                  pathLength: 1,
                  fill: "rgba(255,74,28,1)",
                  transition: {
                    pathLength: { duration: 1, ease: [0.65, 0, 0.35, 1] },
                    fill: { delay: 1, duration: 0.22, ease: "easeOut" },
                  },
                },
              }}
            />
          </svg>

          <div className="flex w-full items-center justify-between gap-6">
            <span className="mono-label text-[10px] text-white/45">Gooma</span>
            <span
              className={cn(
                "mono-label text-[10px] tabular-nums text-white",
                count === 100 && "text-[#FF4A1C]",
              )}
            >
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
