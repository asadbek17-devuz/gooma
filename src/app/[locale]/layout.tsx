import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import "../globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { PageTransition } from "@/components/ui/PageTransition";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getDictionary, htmlLang, isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/server/env";
import { cn } from "@/lib/utils";
import type { Locale } from "@/content/types";

const bricolage = Bricolage_Grotesque({
  // Variable font: all weights (500–800) available, no faux-bold synthesis.
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const geist = Geist({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-geist",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-geist-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0C0E" },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.meta.title,
      template: "%s — Gooma",
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: "Gooma",
    authors: [{ name: "Gooma" }],
    creator: "Gooma",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        uz: "/uz",
        en: "/en",
        "x-default": "/uz",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Gooma",
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      locale: locale === "uz" ? "uz_UZ" : "en_US",
      images: [
        {
          url: "/brand/og.png",
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/brand/og.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    formatDetection: { telephone: false },
    appleWebApp: { capable: true, title: "Gooma", statusBarStyle: "default" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <html
      lang={htmlLang(locale)}
      className={cn(
        bricolage.variable,
        geist.variable,
        geistMono.variable,
        "scroll-smooth",
      )}
      suppressHydrationWarning
    >
      <body id="top" className="min-h-svh font-sans antialiased">
        <Script src="/boot.js" strategy="beforeInteractive" />
        <noscript>
          <style>{`.intro-overlay { display: none !important; }`}</style>
        </noscript>
        <IntroLoader />
        <a
          href="#main"
          className="sr-only z-[110] rounded-full bg-fg px-5 py-3 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {dict.nav.skipToContent}
        </a>
        <ScrollProgress />
        <PageTransition />
        <Header locale={locale} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
