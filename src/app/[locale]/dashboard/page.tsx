import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LoopButton } from "@/components/ui/LoopButton";
import { LoopMark } from "@/components/ui/LoopMark";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, isLocale } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);

  return {
    title: dict.dashboard.title,
    description: dict.dashboard.text,
    robots: { index: false, follow: false },
  };
}

export default async function DashboardPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <LoopMark
        decorative
        className="pointer-events-none absolute -right-24 top-1/2 h-auto w-[60vw] max-w-[720px] -translate-y-1/2 text-fg/[0.04]"
        strokeWidth={1.2}
      />
      <div className="wrap relative py-24 sm:py-32 lg:py-40">
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-8">
            <Reveal>
              <p className="mono-label flex items-center gap-3 text-muted">
                <span className="text-fg">00</span>
                <span aria-hidden className="h-px w-7 bg-line" />
                <span>{dict.dashboard.status}</span>
              </p>
              <h1 className="display display-lg mt-8 max-w-[10ch]">{dict.dashboard.title}</h1>
              <p className="body-text mt-6 max-w-[44ch] text-muted">{dict.dashboard.text}</p>
              <div className="mt-10">
                <LoopButton href={`/${locale}`} variant="ghost">
                  {dict.dashboard.back}
                </LoopButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
