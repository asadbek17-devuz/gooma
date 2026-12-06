"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { LocalTime } from "@/components/ui/LocalTime";
import { LoopButton } from "@/components/ui/LoopButton";
import { EASE } from "@/lib/motion";
import { useIntroReady } from "@/lib/useIntroReady";
import type { Dictionary } from "@/content/types";

type HeroProps = {
  dict: Dictionary;
};

export function Hero({ dict }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ready = useIntroReady();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.28]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.28], [0, -32]);

  const words = dict.hero.title.split(/\s+/);
  const finalWord = words.pop() ?? "";
  const lastWord = finalWord.replace(/[.!?]+$/, "");

  const list = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const word = reduced
    ? {
        hidden: { y: "0%", opacity: 0 },
        visible: {
          y: "0%",
          opacity: 1,
          transition: { duration: 0.28, ease: EASE },
        },
      }
    : {
        hidden: { y: "118%" },
        visible: {
          y: "0%",
          transition: { duration: 0.8, ease: EASE },
        },
      };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="hero-track relative bg-white text-[#0B0C0E]"
    >
      <div className="sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))]">
        <div className="wrap flex h-full flex-col pb-5 pt-6 sm:pb-8 sm:pt-10">
          <div className="flex min-h-0 flex-1 flex-col justify-center pb-[4svh]">
          <motion.div
            className="relative z-10 w-full will-change-transform"
            style={
              reduced
                ? undefined
                : { scale, y, opacity, transformOrigin: "left top" }
            }
          >
            <motion.h1
              id="hero-title"
              aria-label={dict.hero.title}
              className="display flex max-w-[13ch] flex-wrap items-end gap-x-[0.16em] text-[length:min(clamp(2rem,11.4vw_-_4px,6rem),15svh)] leading-[0.94] lg:text-[length:min(clamp(5rem,1.2rem_+_6.9vw,8.25rem),15svh)]"
              variants={list}
              initial={false}
              animate={ready ? "visible" : "hidden"}
            >
              {words.map((item) => (
                <span
                  key={item}
                  aria-hidden
                  className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
                >
                  <motion.span className="block" variants={word}>
                    {item}
                  </motion.span>
                </span>
              ))}
              <span
                aria-hidden
                className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
              >
                <motion.span
                  className="flex items-baseline whitespace-nowrap text-accent"
                  variants={word}
                >
                  {lastWord}
                </motion.span>
              </span>
            </motion.h1>
          </motion.div>

          <motion.div
            className="relative mt-7 sm:mt-9 lg:mt-12"
            style={reduced ? undefined : { opacity: introOpacity, y: introY }}
          >
            <motion.div
              className="flex flex-col items-start gap-6 sm:gap-7 lg:flex-row lg:items-center lg:gap-10"
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.7, delay: 0.38, ease: EASE }}
            >
              <p className="max-w-[34ch] text-[clamp(1.0625rem,0.98rem_+_0.4vw,1.3125rem)] leading-[1.5] text-[#0B0C0E]/65 lg:order-2 lg:border-l lg:border-[#E6E6E7] lg:pl-10">
                {dict.hero.intro}
              </p>
              <LoopButton href="#about" tone="on-accent">
                {dict.hero.cta}
              </LoopButton>
            </motion.div>
          </motion.div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#E6E6E7] pt-4 sm:pt-5">
            <span className="mono-label whitespace-nowrap text-[10px] text-[#0B0C0E]/55">
              {dict.hero.scroll} ↓
            </span>
            <span className="mono-label whitespace-nowrap text-[10px] text-[#0B0C0E]/55">
              {dict.hero.city}
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span aria-hidden className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
              <LocalTime className="mono-label text-[10px] tabular-nums text-[#0B0C0E]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
