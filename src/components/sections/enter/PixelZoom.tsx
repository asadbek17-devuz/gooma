"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { ramp } from "./useEnterTimeline";

export function PixelZoom({ progress }: { progress: MotionValue<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scale = useTransform(progress, [0.75, 0.805, 0.823, 0.876], [1, 20, 20, 1]);
  const opacity = useTransform(progress, [0.747, 0.76, 0.848, 0.877], [0, 1, 1, 0]);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.font = "bold 14px monospace";
    ctx.fillText("S", 0, 13, 8);
    const glyph = ctx.getImageData(0, 0, 8, 16);
    for (let i = 0; i < glyph.data.length; i += 4) {
      glyph.data[i] = glyph.data[i + 1] = glyph.data[i + 2] = 255;
      glyph.data[i + 3] = glyph.data[i + 3]! > 72 ? 255 : 0;
    }
    ctx.putImageData(glyph, 0, 0);
  }, []);
  return <motion.canvas className="enter-pixel" aria-hidden width={8} height={16} ref={canvas} style={{ scale, opacity }} />;
}

export function PixelMark({ progress }: { progress?: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const image = new Image();
    let unsubscribe: (() => void) | undefined;
    image.onload = () => {
      const mask = document.createElement("canvas");
      mask.width = 78; mask.height = 19;
      const sample = mask.getContext("2d");
      if (!sample) return;
      sample.drawImage(image, 0, 0, mask.width, mask.height);
      const data = sample.getImageData(0, 0, mask.width, mask.height).data;
      const points: { x: number; y: number }[] = [];
      for (let i = 0; i < data.length / 4; i++) {
        if (data[i * 4 + 3]! > 95) points.push({ x: i % 78, y: Math.floor(i / 78) });
      }
      const draw = (p: number) => {
        const scatter = (1 - ramp(p, 0.9, 0.96)) ** 2;
        ctx.clearRect(0, 0, 100, 32);
        ctx.fillStyle = getComputedStyle(ref.current!).getPropertyValue("--accent").trim();
        for (const { x, y } of points) {
          ctx.fillRect(Math.round(11 + x + Math.sin(x * 8 + y) * 32 * scatter),
            Math.round(6 + y + Math.cos(y * 7 + x) * 17 * scatter), 1, 1);
        }
      };
      draw(progress?.get() ?? 1);
      unsubscribe = progress?.on("change", draw);
    };
    image.src = "/brand/gooma-mark.svg";
    return () => { image.onload = null; unsubscribe?.(); };
  }, [progress]);
  return <canvas className="enter-pixel-mark" ref={ref} width={100} height={32} aria-label="Gooma" role="img" />;
}
