"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";

export const stops = [0, 0.08, 0.2, 0.35, 0.48, 0.55, 0.75, 0.9, 1] as const;
export const kernelPath = ["sys_write", "vfs_write", "tty_write", "n_tty_write", "pty"];

export function ramp(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

export function useEnterTimeline() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { visualDuration: 0.6, bounce: 0 });
  const [scene, setScene] = useState(0);
  const [node, setNode] = useState(0);
  const [inverse, setInverse] = useState(false);
  const [split, setSplit] = useState(false);
  const [filled, setFilled] = useState(0);
  useMotionValueEvent(progress, "change", (p) => {
    setScene(Math.max(0, Math.min(7, stops.findLastIndex((start) => p >= start))));
    setNode(Math.min(4, Math.floor(ramp(p, 0.55, 0.74) * 5)));
    setInverse(p >= 0.522 && p < 0.758);
    setSplit(p >= 0.679);
    setFilled(Math.min(4, Math.floor(ramp(p, 0.35, 0.42) * 4.8)));
  });
  return { track, progress, scene, node, inverse, split, filled };
}

export function scrollToScene(track: HTMLElement, index: number, behavior: ScrollBehavior = "smooth") {
  const start = stops[index] ?? 0;
  const end = stops[index + 1] ?? 1;
  const top = window.scrollY + track.getBoundingClientRect().top;
  window.scrollTo({ top: top + (start + (end - start) * 0.26) * (track.offsetHeight - window.innerHeight), behavior });
}
