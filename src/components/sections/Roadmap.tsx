"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { LOOP_PATH } from "@/components/ui/LoopMark";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/content/types";

type RoadmapProps = {
  dict: Dictionary;
};

export function Roadmap({ dict }: RoadmapProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const dashOffset = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || reduced) return;
    const length = path.getTotalLength();
    const point = path.getPointAtLength(length * scrollYProgress.get());
    dotRef.current?.setAttribute("cx", String(point.x));
    dotRef.current?.setAttribute("cy", String(point.y));
  }, [reduced, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduced) return;
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!path || !dot) return;
    const point = path.getPointAtLength(path.getTotalLength() * value);
    dot.setAttribute("cx", String(point.x));
    dot.setAttribute("cy", String(point.y));
  });

  return (
    <section
      ref={sectionRef}
      id="path"
      aria-labelledby="path-title"
      className="relative overflow-hidden border-b border-line"
    >
      <div className="wrap section">
        <div className="grid-12 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="mono-label flex items-center gap-3 text-muted">
              <span className="text-fg">{dict.roadmap.index}</span>
              <span aria-hidden className="h-px w-7 bg-line" />
              <span>{dict.roadmap.label}</span>
            </p>
            <h2 id="path-title" className="display display-md mt-8">
              {dict.roadmap.title}
            </h2>
          </div>
          <p className="body-text col-span-12 mt-6 max-w-[34ch] text-muted lg:col-span-4 lg:mt-0">
            {dict.roadmap.intro}
          </p>
        </div>

        <div className="relative mt-16 sm:mt-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <svg
              viewBox="0 0 100 50"
              fill="none"
              className="h-auto w-[128%] max-w-none rotate-90 text-fg lg:w-[108%] lg:rotate-0"
            >
              <path
                ref={pathRef}
                d={LOOP_PATH}
                stroke="currentColor"
                strokeWidth="0.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-15"
              />
              <motion.path
                d={LOOP_PATH}
                pathLength={1}
                strokeDasharray="1"
                stroke="var(--accent)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ strokeDashoffset: reduced ? 0 : dashOffset }}
              />
              {!reduced ? (
                <circle
                  ref={dotRef}
                  r="1.6"
                  fill="var(--accent)"
                  stroke="#FFFFFF"
                  strokeWidth="0.5"
                />
              ) : null}
            </svg>
          </div>

          <ol className="relative z-10 border-t border-line">
            {dict.roadmap.stages.map((stage, index) => (
              <li
                key={stage.key}
                className={cn(
                  "grid-12 border-b border-line py-8 sm:py-10",
                  index === 0 && "bg-bg/75 backdrop-blur-[2px]",
                  index === 1 && "bg-bg/75 backdrop-blur-[2px]",
                )}
              >
                <div className="col-span-12 flex items-baseline justify-between gap-6 sm:col-span-4">
                  <h3 className="font-display text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.03em]">
                    {stage.title}
                  </h3>
                  <span className="mono-label text-[10px] text-muted">0{index + 1}</span>
                </div>
                <div className="col-span-12 mt-5 sm:col-span-7 sm:col-start-6 sm:mt-0">
                  {stage.items.length > 0 ? (
                    <ul className="flex flex-wrap gap-x-8 gap-y-2">
                      {stage.items.map((item) => (
                        <li key={item} className="text-[16px] font-medium">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="max-w-[24ch] font-display text-[clamp(1.7rem,3.8vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                      {stage.text}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
