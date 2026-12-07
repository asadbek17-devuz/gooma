"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import type { MotionValue } from "framer-motion";
import type { Output } from "./bytes";
import { ramp } from "./useEnterTimeline";

// Every original byte keeps its DOM node, including the LF that moves aside for CR.
export function ByteTrain({ output, progress, slot }: {
  output: Output; progress: MotionValue<number>; slot: RefObject<HTMLElement | null>;
}) {
  const plane = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = plane.current;
    const target = slot.current;
    if (!el || !target) return;
    const elements = Array.from(el.querySelectorAll<HTMLElement>(".enter-cell"));
    let width = 0, height = 0, pitch = 0, columns = 1, codeX = 0, codeY = 0, advance = 0;
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const draw = (p: number) => {
      if (p < 0.045 || p >= 0.88) {
        el.style.opacity = "0";
        return;
      }
      el.style.opacity = "1";
      const rows = Math.ceil((output.count + 1) / columns);
      const split = ramp(p, 0.658, 0.695);
      const settle = ramp(p, 0.80, 0.87);
      elements.forEach((cell, i) => {
        const isCR = i === output.count;
        const byte = output.cells[isCR ? output.count - 1 : i]!;
        const last = i === output.count - 1;
        const isName = byte.charIndex >= 7 && !last && !isCR && byte.part === 0;
        const delay = (byte.charIndex - 7) * 0.0015;
        const fly = ramp(p, 0.082 + delay, 0.157 + delay);
        const flip = ramp(p, 0.192 + i / output.count * 0.024, 0.25 + i / output.count * 0.024);
        const index = isCR ? output.count - 1 : i;
        const gridX = (n: number) => (width - Math.min(columns, output.count + 1) * pitch) / 2 + (n % columns + 0.5) * pitch;
        const gridY = (n: number) => Math.min(height * 0.75, height - rows * pitch / 2 - 6) + (Math.floor(n / columns) - (rows - 1) / 2) * pitch;
        const grid = ramp(p, 0.168, 0.24);
        let x = mix(mix(width * 0.22 + (byte.charIndex - 7) * advance, codeX + (byte.charIndex - 6.5) * advance, fly),
          mix(gridX(index), gridX(last ? i + 1 : index), split), grid);
        // Keep wrapped rows inside the panel as each byte advances through the kernel.
        const transit = ramp(p, 0.546, 0.745);
        const margin = (width - Math.min(columns, output.count + 1) * pitch) / 2;
        x -= Math.sin(transit * Math.PI * 2) * Math.min(margin, width * 0.14);
        const wave = Math.sin(transit * Math.PI) * Math.sin(transit * Math.PI * 6 - i * 0.28);
        const spill = ramp(p, 0.296 + i / output.count * 0.018, 0.359 + i / output.count * 0.018);
        const lag = i / output.count * 0.012;
        const crossing = ramp(p, 0.463 + lag, 0.496 + lag) * (1 - ramp(p, 0.496 + lag, 0.551 + lag));
        const y = mix(mix(height * 0.80, codeY, fly) - Math.sin(fly * Math.PI) * height * 0.26,
          mix(gridY(index), gridY(last ? i + 1 : index), split), grid)
          + Math.sin(spill * Math.PI) * height * 0.12 - crossing * height * 0.48 + wave * 5;
        const alpha = isCR ? split : isName ? ramp(p, 0.045, 0.08) : ramp(p, 0.184, 0.219);
        cell.style.opacity = String(alpha * (1 - settle));
        const stretch = isCR || last ? 1 + 0.5 * Math.sin(split * Math.PI) : 1;
        cell.style.transform = `translate3d(${mix(x, width * 0.5, settle)}px,${mix(y, height * 0.52, settle)}px,0) translate(-50%,-50%) rotateX(${180 * flip}deg) scaleX(${stretch})`;
      });
    };
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const dest = target.getBoundingClientRect();
      width = rect.width; height = rect.height;
      advance = dest.width / Math.max(2, Array.from(output.name).length);
      codeX = dest.left - rect.left; codeY = dest.top - rect.top + dest.height / 2;
      pitch = width < 440 ? 26 : width < 700 ? 33 : 42;
      columns = Math.max(1, Math.min(output.count + 1, Math.floor((width - 12) / pitch)));
      el.style.setProperty("--cell-size", `${pitch - 4}px`);
      draw(progress.get());
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(target);
    measure();
    const unsubscribe = progress.on("change", draw);
    return () => { observer.disconnect(); unsubscribe(); };
  }, [output, progress, slot]);

  return (
    <div ref={plane} className="enter-train" aria-hidden="true">
      {[...output.cells, { char: "\r", hex: "0D", part: 0 }].map((cell, i) => (
        <span key={i} className="enter-cell" data-control={cell.char === "\n" || cell.char === "\r" || undefined}>
          <span className="enter-char">{cell.part ? "·" : cell.char === "\n" ? "↵" : cell.char === " " ? "␣" : cell.char}</span>
          <span className="enter-hex">{cell.hex}</span>
        </span>
      ))}
    </div>
  );
}
