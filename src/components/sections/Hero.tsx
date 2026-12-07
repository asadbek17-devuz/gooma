"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { HeroVisual } from "./HeroVisual";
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
  const artOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const artScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);
  const artRotate = useTransform(scrollYProgress, [0, 0.5], [0, -8]);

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
      <div className="sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] overflow-hidden">
        {/* Dot grid, fading out from the art side */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(11_12_14/0.11)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_70%_at_72%_45%,black,transparent_75%)]"
        />

        <div className="wrap relative flex h-full flex-col pb-5 pt-6 sm:pb-8 sm:pt-10">
          <div className="grid min-h-0 flex-1 content-center items-center gap-[4svh] pb-[2svh] lg:grid-cols-12 lg:content-normal lg:gap-6 lg:pb-[3svh]">
            <div className="lg:col-span-7">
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
                  className="display flex max-w-[13ch] flex-wrap items-end gap-x-[0.16em] text-[length:min(clamp(2.4rem,11vw_-_4px,5.5rem),13svh)] leading-[0.94] lg:text-[length:min(clamp(4rem,0.6rem_+_5.6vw,7.25rem),14svh)]"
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
                      <span className="text-[#0B0C0E]">.</span>
                    </motion.span>
                  </span>
                </motion.h1>
              </motion.div>

              <motion.div
                className="relative mt-5 sm:mt-9"
                style={reduced ? undefined : { opacity: introOpacity, y: introY }}
              >
                <motion.div
                  className="flex flex-col items-start gap-5 sm:gap-7"
                  initial={false}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.7, delay: 0.38, ease: EASE }}
                >
                  <p className="max-w-[40ch] text-[clamp(1.0625rem,0.98rem_+_0.4vw,1.3125rem)] leading-[1.5] text-[#0B0C0E]/65">
                    {dict.hero.intro}
                  </p>
                  <div className="flex flex-wrap items-center gap-1 sm:gap-3">
                    <LoopButton href="#about" tone="on-accent">
                      {dict.hero.cta}
                    </LoopButton>
                    <Link
                      href="#products"
                      className="group inline-flex h-12 items-center gap-2 rounded-full px-3 text-[15px] min-[380px]:px-4 sm:px-5 font-medium tracking-[-0.01em] text-[#0B0C0E] transition-colors duration-200 hover:bg-[#0B0C0E]/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0C0E] sm:h-14"
                    >
                      {dict.hero.secondary}
                      <span aria-hidden className="nudge">→</span>
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              className="relative mx-auto w-[min(100%,calc(30svh*1.25))] lg:col-span-5 lg:w-full"
              style={reduced ? undefined : { opacity: artOpacity, scale: artScale, rotate: artRotate }}
            >
              <HeroVisual ready={ready} />
            </motion.div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#E6E6E7] pt-4 sm:pt-5">
            <span className="mono-label inline-flex items-center gap-2 whitespace-nowrap text-[10px] text-[#0B0C0E]/55">
              <span aria-hidden className="scroll-cue relative h-5 w-3 rounded-full border border-[#0B0C0E]/30" />
              {dict.hero.scroll}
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
