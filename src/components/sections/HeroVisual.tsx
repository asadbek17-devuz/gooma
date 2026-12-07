"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { LOOP_PATH } from "@/components/ui/LoopMark";
import { EASE } from "@/lib/motion";

type HeroVisualProps = {
  ready: boolean;
};

/**
 * Hero art: the gooma loop drawn on load with a dot travelling around it,
 * with a gentle pointer parallax tilt.
 * The hero is always on white, so colors here are fixed, not theme tokens.
 */
export function HeroVisual({ ready }: HeroVisualProps) {
  const reduced = useReducedMotion();

  // Pointer position in [-0.5, 0.5], smoothed. Layers move by different depths.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });

  const loopX = useTransform(sx, (v) => v * 26);
  const loopY = useTransform(sy, (v) => v * 18);
  const tiltX = useTransform(sy, (v) => v * -10);
  const tiltY = useTransform(sx, (v) => v * 12);

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    function onMove(event: PointerEvent) {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, px, py]);

  return (
    <div aria-hidden className="relative aspect-[5/4] w-full select-none [perspective:1200px]">
      {/* Soft glow behind the loop */}
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_74_28/0.22),transparent)] blur-2xl" />

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={reduced ? undefined : { x: loopX, y: loopY, rotateX: tiltX, rotateY: tiltY }}
      >
        <svg viewBox="-6 -6 112 62" fill="none" className="h-auto w-full overflow-visible">
          {/* Orbit: a faint dashed echo of the loop */}
          <path
            d={LOOP_PATH}
            stroke="#0B0C0E"
            strokeOpacity="0.14"
            strokeWidth="0.35"
            strokeDasharray="0.8 1.6"
            transform="translate(50 25) scale(1.14) translate(-50 -25)"
          />
          {/* Track */}
          <path d={LOOP_PATH} stroke="#0B0C0E" strokeOpacity="0.06" strokeWidth="7" strokeLinecap="round" />
          {/* The loop, drawn on load */}
          <motion.path
            d={LOOP_PATH}
            stroke="#FF4A1C"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: ready || reduced ? 1 : 0 }}
            transition={{ duration: reduced ? 0 : 1.6, delay: 0.15, ease: EASE }}
          />
          {/* Travelling dot */}
          {ready && !reduced ? (
            <g>
              <circle r="3.4" fill="#FFFFFF" stroke="#0B0C0E" strokeWidth="0.6">
                <animateMotion dur="7s" begin="1.6s" repeatCount="indefinite" path={LOOP_PATH} />
              </circle>
              <circle r="1.3" fill="#0B0C0E">
                <animateMotion dur="7s" begin="1.6s" repeatCount="indefinite" path={LOOP_PATH} />
              </circle>
            </g>
          ) : null}
        </svg>
      </motion.div>

    </div>
  );
}
