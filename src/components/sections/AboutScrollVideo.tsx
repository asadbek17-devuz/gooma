"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content/types";

type AboutScrollVideoProps = {
  dict: Dictionary;
};

// Share of the pinned track spent holding the first / last frame, so the video
// settles in and out instead of starting or leaving abruptly.
const HOLD = 0.08;
// The video moves only with scroll: slow scroll plays it slowly, fast scroll
// plays it faster, but never faster than MAX_SPEED x real time (both directions).
const MAX_SPEED = 2.5;
// Seconds over which scroll and playback ease into their target (soft stop).
const SETTLE = 0.1;
// How far (in screen heights) wheel input may run ahead of the page inside the
// pinned track. Caps how long the page keeps moving after a big flick.
const MAX_LEAD = 0.35;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Pinned, scroll-driven video. Scroll position sets the frame. Inside the pinned
 * track, wheel scrolling is driven here at a capped speed, so a fast flick moves
 * the page (and the video) smoothly at no more than MAX_SPEED instead of skipping
 * past. Uses an all-keyframe encode (gooma-intro-scrub.mp4) so seeking stays
 * smooth in both directions.
 */
export function AboutScrollVideo({ dict }: AboutScrollVideoProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shown = useRef(0); // seconds currently displayed
  const target = useRef(0); // seconds the scroll position asks for
  const frame = useRef<number | null>(null);
  const lastTick = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const playback = useTransform(scrollYProgress, [HOLD, 1 - HOLD], [0, 1], { clamp: true });
  const scale = useSpring(useTransform(scrollYProgress, [0, HOLD], [0.94, 1], { clamp: true }), {
    stiffness: 120,
    damping: 28,
  });

  function endTime(video: HTMLVideoElement) {
    // Stop just short of the end so the last frame stays visible.
    return Math.max(0, video.duration - 0.05);
  }

  function tick(now: number) {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) {
      frame.current = null;
      lastTick.current = null;
      return;
    }

    const dt = lastTick.current === null ? 1 / 60 : Math.min(0.05, (now - lastTick.current) / 1000);
    lastTick.current = now;

    const diff = target.current - shown.current;
    if (Math.abs(diff) < 1 / 240) {
      shown.current = target.current;
    } else {
      // The wheel is already capped; this cap smooths touch, keys and the scrollbar.
      const velocity = clamp(diff / SETTLE, -MAX_SPEED, MAX_SPEED);
      shown.current += velocity * dt;
    }

    if (!video.seeking) video.currentTime = shown.current;

    if (shown.current === target.current) {
      frame.current = null;
      lastTick.current = null;
    } else {
      frame.current = requestAnimationFrame(tick);
    }
  }

  function setTarget(progress: number) {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    target.current = progress * endTime(video);
    if (frame.current === null) frame.current = requestAnimationFrame(tick);
  }

  useMotionValueEvent(playback, "change", setTarget);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => {
      video.pause();
      shown.current = playback.get() * endTime(video);
      target.current = shown.current;
      video.currentTime = shown.current;
    };
    if (video.readyState >= 1) sync();
    video.addEventListener("loadedmetadata", sync);
    return () => {
      video.removeEventListener("loadedmetadata", sync);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [playback]);

  // Inside the pinned track, take over wheel scrolling and move the page at a
  // capped speed. The page never jumps back; it just cannot rush through.
  useEffect(() => {
    let desired: number | null = null; // where the wheel wants the page
    let pos = 0; // page position we are driving (float, avoids pixel rounding)
    let raf: number | null = null;
    let last: number | null = null;

    const bounds = () => {
      const track = trackRef.current;
      if (!track) return null;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const pinEnd = top + track.offsetHeight - window.innerHeight;
      const video = videoRef.current;
      const duration = video && Number.isFinite(video.duration) ? video.duration : 6.5;
      // Page speed (px/s) that plays the video at MAX_SPEED.
      const maxPx = (MAX_SPEED * (1 - 2 * HOLD) * (pinEnd - top)) / duration;
      return { top, pinEnd, maxPx };
    };

    const stop = () => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      last = null;
      desired = null;
    };

    const step = (now: number) => {
      const b = bounds();
      // Someone else moved the page (scrollbar, keys, a link): let go.
      if (!b || desired === null || Math.abs(window.scrollY - pos) > 3) {
        stop();
        return;
      }
      const dt = last === null ? 1 / 60 : Math.min(0.05, (now - last) / 1000);
      last = now;

      const diff = desired - pos;
      if (Math.abs(diff) < 0.5) {
        pos = desired;
        window.scrollTo({ top: pos, behavior: "instant" });
        stop();
        return;
      }
      pos += clamp(diff / SETTLE, -b.maxPx, b.maxPx) * dt;
      window.scrollTo({ top: pos, behavior: "instant" });
      raf = requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.defaultPrevented) return;
      const delta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;
      if (!delta) return;

      const b = bounds();
      if (!b) return;
      const y = raf === null ? window.scrollY : pos;
      const inside =
        delta > 0 ? y >= b.top - 1 && y < b.pinEnd - 0.5 : y > b.top + 0.5 && y <= b.pinEnd + 1;
      if (!inside) return;

      event.preventDefault();
      if (raf === null) pos = window.scrollY;
      const lead = window.innerHeight * MAX_LEAD;
      const next = (desired ?? pos) + delta;
      desired = clamp(clamp(next, pos - lead, pos + lead), b.top, b.pinEnd);
      if (raf === null) raf = requestAnimationFrame(step);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      stop();
    };
  }, []);

  return (
    <div ref={trackRef} className="about-video-track relative">
      <div className="sticky top-[var(--header-h)] flex h-[calc(100svh-var(--header-h))] flex-col justify-center">
        <div className="wrap w-full">
          <div className="mx-auto max-w-[min(100%,calc((100svh-var(--header-h)-5rem)*16/9))]">
            <motion.div
              style={{ scale }}
              className="relative isolate overflow-hidden rounded-[20px] bg-black ring-1 ring-inset ring-white/10 sm:rounded-[28px] lg:rounded-[36px]"
            >
              <video
                ref={videoRef}
                className="block aspect-[4/3] w-full object-cover sm:aspect-video"
                src="/brand/gooma-intro-scrub.mp4"
                poster="/brand/og.png"
                aria-label={dict.about.videoLabel}
                muted
                playsInline
                preload="auto"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
