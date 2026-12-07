import { LoopMark } from "@/components/ui/LoopMark";
import type { Dictionary } from "@/content/types";

type PrinciplesProps = {
  dict: Dictionary;
};

const panels = ["#FFFFFF", "#F5F5F6", "var(--accent)"] as const;

export function Principles({ dict }: PrinciplesProps) {
  return (
    <section id="principles" aria-labelledby="principles-title">
      <h2 id="principles-title" className="sr-only">
        {dict.principles.title}
      </h2>

      {dict.principles.items.map((item, index) => (
        <article
          key={item.title}
          className="principle-panel sticky top-[var(--header-h)] flex min-h-[calc(100svh-var(--header-h))] overflow-hidden rounded-t-[28px] border-t border-[#0B0C0E]/10 text-[#0B0C0E] shadow-[0_-18px_40px_-28px_rgb(11_12_14/0.35)] sm:rounded-t-[40px]"
          style={{ backgroundColor: panels[index], zIndex: index + 1 }}
        >
          <div className="wrap flex w-full flex-col py-7 sm:py-10">
            <div className="flex items-center justify-between gap-6">
              <p className="mono-label flex items-center gap-3 text-[10px] text-[#0B0C0E]/55">
                <span className="text-[#0B0C0E]">{dict.principles.index}</span>
                <span aria-hidden className="h-px w-7 bg-[#0B0C0E]/25" />
                <span>{dict.principles.label}</span>
              </p>
              <span className="mono-label text-[10px] text-[#0B0C0E]/45">
                0{index + 1} / 0{dict.principles.items.length}
              </span>
            </div>

            <div className="relative flex flex-1 flex-col justify-center gap-4 py-8 md:flex-row md:items-center md:gap-0 md:py-16">
              <span
                aria-hidden
                className="outline-number pointer-events-none select-none font-display text-[clamp(6rem,30vw,9rem)] font-semibold leading-[0.8] tracking-[-0.06em] md:absolute md:-left-[0.045em] md:top-1/2 md:-translate-y-1/2 md:text-[clamp(12rem,31vw,30rem)] md:leading-none"
              >
                0{index + 1}
              </span>

              <div className="relative z-10 w-full max-w-[34rem] md:ml-auto">
                {index === 0 ? (
                  <p className="mono-label mb-6 text-[10px] text-[#0B0C0E]/45">
                    {dict.principles.intro}
                  </p>
                ) : null}
                <h3 className="font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.045em]">
                  {item.title}
                </h3>
                <p className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-[#0B0C0E]/65 sm:mt-8 sm:text-[18px]">
                  {item.text}
                </p>
              </div>
            </div>

            <div className="flex items-end justify-between gap-6 border-t border-[#0B0C0E]/20 pt-5">
              <span className="mono-label text-[10px] text-[#0B0C0E]/45">
                {dict.principles.index} — {dict.principles.label}
              </span>
              <LoopMark
                className="h-4 w-8 text-[#0B0C0E]/55"
                strokeWidth={3}
              />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
