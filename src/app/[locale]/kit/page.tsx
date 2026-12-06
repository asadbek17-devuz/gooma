import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LoopLink } from "@/components/ui/LoopLink";
import { KitShowcase } from "@/components/sections/KitShowcase";
import { getDictionary, isLocale } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type Params = Promise<{ locale: string }>;

export const metadata: Metadata = {
  title: "UI kit",
  robots: { index: false, follow: false },
};

export default async function KitPage({ params }: { params: Params }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <section className="border-b border-line">
      <div className="wrap py-14 sm:py-20">
        <LoopLink href={`/${locale}`} className="mono-label text-[11px]">
          ← {dict.common.home}
        </LoopLink>
        <h1 className="display display-md mt-10">{dict.kit.title}</h1>
        <p className="body-text mt-4 text-muted">{dict.kit.subtitle}</p>
        <div className="mt-12">
          <KitShowcase locale={locale} dict={dict} />
        </div>
      </div>
    </section>
  );
}
