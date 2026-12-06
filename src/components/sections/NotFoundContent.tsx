"use client";

import { usePathname } from "next/navigation";
import { LoopButton } from "@/components/ui/LoopButton";
import { LoopMark } from "@/components/ui/LoopMark";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/content/types";

export function NotFoundContent() {
  const pathname = usePathname();
  const locale: Locale = pathname.startsWith("/en") ? "en" : "uz";
  const dict = getDictionary(locale);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <LoopMark
        decorative
        className="pointer-events-none absolute -bottom-20 -right-24 h-auto w-[70vw] max-w-[760px] text-fg/[0.04]"
        strokeWidth={1.2}
      />
      <div className="wrap relative py-24 sm:py-32 lg:py-40">
        <div className="grid-12 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="mono-label text-[11px] text-muted">{dict.notFound.code}</p>
            <h1 className="display display-lg mt-6 max-w-[10ch]">{dict.notFound.title}</h1>
            <p className="body-text mt-6 max-w-[42ch] text-muted">{dict.notFound.text}</p>
            <div className="mt-10">
              <LoopButton href={`/${locale}`}>{dict.notFound.home}</LoopButton>
            </div>
          </div>
          <div className="col-span-12 mt-12 lg:col-span-3 lg:col-start-10 lg:mt-0">
            <LoopMark decorative className="w-full text-accent" strokeWidth={1.4} />
          </div>
        </div>
      </div>
    </section>
  );
}
