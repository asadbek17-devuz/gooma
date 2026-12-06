"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LoopMark } from "@/components/ui/LoopMark";
import { cn } from "@/lib/utils";
import { AboutVideo } from "./AboutVideo";
import type { Dictionary } from "@/content/types";

type AboutProps = {
  dict: Dictionary;
};

type WordToken = {
  text: string;
  accent: boolean;
  index: number;
};

const EDGE_PUNCTUATION = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

function normalizeWord(word: string) {
  return word.replace(EDGE_PUNCTUATION, "").toLocaleLowerCase();
}

function buildTokens(dict: Dictionary) {
  const emphasis = new Set(dict.about.emphasis.map(normalizeWord));
  const used = new Set<string>();
  let index = 0;

  return dict.about.manifesto.map((line) => {
    const words = line
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => {
        const key = normalizeWord(text);
        const accent = emphasis.has(key) && !used.has(key);
        if (accent) used.add(key);
        return { text, accent, index: index++ } satisfies WordToken;
      });
    return words;
  });
}

function Word({
  token,
  progress,
  total,
  reduced,
}: {
  token: WordToken;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  total: number;
  reduced: boolean | null;
}) {
  const start = (token.index / total) * 0.78;
  const end = Math.min(1, start + 0.3);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span
      className={token.accent ? "text-accent" : "text-white"}
      style={reduced ? undefined : { opacity }}
    >
      {token.text}
    </motion.span>
  );
}

export function About({ dict }: AboutProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const lines = buildTokens(dict);
  const total = lines.reduce((count, line) => count + line.length, 0);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative bg-[#0B0C0E] text-white"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <LoopMark
          className="absolute -right-[20vw] top-[18%] h-auto w-[90vw] max-w-[1400px] text-white/[0.035]"
          strokeWidth={1}
        />
      </div>

      <h2 id="about-title" className="sr-only">
        {dict.about.title}
      </h2>

      <div
        ref={trackRef}
        className={cn("relative", !reduced && "about-track")}
      >
        <div
          className={cn(
            "flex flex-col",
            reduced
              ? "pb-14 sm:pb-24"
              : "sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))]",
          )}
        >
          <div className="wrap w-full shrink-0 pt-8 sm:pt-12">
            <p className="mono-label flex items-center gap-3 text-white/45">
              <span className="text-white">{dict.about.index}</span>
              <span aria-hidden className="h-px w-7 bg-white/25" />
              <span>{dict.about.label}</span>
            </p>
          </div>
          <div
            className={cn(
              "wrap flex w-full min-h-0 flex-1 items-center",
              reduced ? "pt-10 sm:pt-14" : "pb-[5svh]",
            )}
          >
            <div className="max-w-[1180px] space-y-[0.55em] font-display text-[length:min(clamp(1.375rem,0.6rem_+_3.6vw,4.25rem),3.9svh)] font-semibold leading-[1.16] tracking-[-0.03em] sm:space-y-[0.4em] sm:text-[length:min(clamp(1.375rem,0.6rem_+_3.6vw,4.25rem),5.6svh)] sm:leading-[1.08] sm:tracking-[-0.035em]">
              {lines.map((line, lineIndex) => (
                <p key={`${lineIndex}-${line[0]?.text ?? ""}`}>
                  {line.map((token, wordIndex) => (
                    <span key={`${token.text}-${wordIndex}`}>
                      <Word
                        token={token}
                        progress={scrollYProgress}
                        total={total}
                        reduced={reduced}
                      />
                      {wordIndex < line.length - 1 ? " " : null}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative pb-16 pt-6 sm:pb-28 sm:pt-12 lg:pb-32">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-5 sm:pt-7">
          <p className="mono-label text-[10px] text-white/55">{dict.about.videoLabel}</p>
          <p className="mono-label text-[10px] text-white/35">{dict.hero.city}</p>
        </div>
        <div className="mt-5 sm:mt-7">
          <AboutVideo dict={dict} />
        </div>
      </div>
    </section>
  );
}
