"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/content/types";

type AboutVideoProps = {
  dict: Dictionary;
};

export function AboutVideo({ dict }: AboutVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) void video.play().catch(() => undefined);
  }

  const label = muted ? dict.about.soundOn : dict.about.soundOff;

  return (
    <div className="relative isolate overflow-hidden rounded-[20px] bg-black ring-1 ring-inset ring-white/10 sm:rounded-[28px] lg:rounded-[36px]">
      <video
        ref={videoRef}
        className="block aspect-[4/3] w-full object-cover sm:aspect-video"
        src="/brand/gooma-intro.mp4"
        poster="/brand/og.png"
        aria-label={dict.about.videoLabel}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-label={label}
        title={label}
        className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md sm:right-5 sm:top-5 lg:right-6 lg:top-6 transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] hover:border-white hover:bg-black/70 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span className="sr-only">{label}</span>
        {muted ? (
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
            <path
              d="M4 8H7L10.5 5V15L7 12H4V8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M13.5 8L17 11.5M17 8L13.5 11.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
            <path
              d="M4 8H7L10.5 5V15L7 12H4V8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M13.5 7C14.5 8 15 9 15 10C15 11 14.5 12 13.5 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M15.5 5C17 6.4 18 8.1 18 10C18 11.9 17 13.6 15.5 15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
