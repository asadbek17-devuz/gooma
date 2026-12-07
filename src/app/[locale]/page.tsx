import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Principles } from "@/components/sections/Principles";
import { EnterSection } from "@/components/sections/enter/EnterSection";
import { Products } from "@/components/sections/Products";
import { Roadmap } from "@/components/sections/Roadmap";
import { Contact } from "@/components/sections/Contact";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { notFound } from "next/navigation";
import type { Locale } from "@/content/types";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero dict={dict} />
      <About dict={dict} />
      <Principles dict={dict} />
      <EnterSection copy={dict.enter} locale={locale} />
      <Products locale={locale} dict={dict} />
      <Roadmap dict={dict} />
      <Contact locale={locale} dict={dict} />
    </>
  );
}
