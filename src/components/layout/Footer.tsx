"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { contacts } from "@/content/contacts";
import type { Dictionary, Locale } from "@/content/types";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

const socialLabel = {
  telegram: "Telegram",
  instagram: "Instagram",
  email: "Email",
  phone: "Phone",
} as const;

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const logoRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: logoRef,
    offset: ["start end", "end start"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0.08, 0.55],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
  );
  // The outline is drawn around the glyphs, so it would show as a halo around
  // the filled logo. Fade it out as the fill completes.
  const outlineOpacity = useTransform(scrollYProgress, [0.4, 0.55], [1, 0]);

  const social = [
    { key: "telegram", href: contacts.telegram },
    { key: "instagram", href: contacts.instagram },
    { key: "email", href: contacts.email ? `mailto:${contacts.email}` : null },
    { key: "phone", href: contacts.phone ? `tel:${contacts.phone}` : null },
  ] as const;

  const availableSocial = social.filter((item) => Boolean(item.href));

  const nav = [
    { href: `/${locale}#about`, label: dict.nav.about },
    { href: `/${locale}#products`, label: dict.nav.products },
    { href: `/${locale}#path`, label: dict.nav.path },
    { href: `/${locale}#contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="relative z-10 -mt-6 overflow-hidden rounded-t-[28px] bg-[#0B0C0E] text-white sm:-mt-8 sm:rounded-t-[40px]">
      <div className="wrap pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 sm:pb-10 sm:pt-24">
        <Link
          href={`/${locale}`}
          aria-label="gooma"
          className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <div ref={logoRef} className="relative">
            {reduced ? (
              <Logo className="block h-auto w-full text-white" decorative />
            ) : (
              <>
                <motion.div aria-hidden style={{ opacity: outlineOpacity }}>
                  <Logo
                    variant="outline"
                    className="block h-auto w-full text-white/25"
                    decorative
                  />
                </motion.div>
                <motion.div
                  aria-hidden
                  className="absolute inset-0"
                  style={{ clipPath }}
                >
                  <Logo className="block h-auto w-full text-white" decorative />
                </motion.div>
              </>
            )}
          </div>
        </Link>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 sm:mt-16 sm:pt-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-2 lg:col-span-5">
            <p className="max-w-[32ch] font-display text-[clamp(1.4rem,1.1rem+1.4vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white/80">
              {dict.footer.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.nav} className="col-span-1 lg:col-span-2 lg:col-start-7">
            <h2 className="mono-label mb-3 text-[10px] text-white/40">{dict.footer.nav}</h2>
            <ul className="flex flex-col items-start text-[15px]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-sm text-white/70 transition-colors duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] hover:text-accent focus-visible:text-accent lg:min-h-10"
                  >
                    {item.label}
                    <span aria-hidden className="h-px w-5 origin-left scale-x-0 bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {availableSocial.length > 0 ? (
            <div className="col-span-1 lg:col-span-2">
              <h2 className="mono-label mb-3 text-[10px] text-white/40">{dict.footer.social}</h2>
              <ul className="flex flex-col items-start text-[15px]">
                {availableSocial.map((item) => (
                  <li key={item.key}>
                    <a
                      href={item.href ?? undefined}
                      className="group inline-flex min-h-11 items-center gap-2 rounded-sm text-white/70 transition-colors duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] hover:text-accent focus-visible:text-accent lg:min-h-10"
                      target={item.key === "email" || item.key === "phone" ? undefined : "_blank"}
                      rel={item.key === "email" || item.key === "phone" ? undefined : "noreferrer noopener"}
                    >
                      {socialLabel[item.key]}
                      <span aria-hidden className="h-px w-5 origin-left scale-x-0 bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="col-span-2 lg:col-span-3 lg:col-start-10">
            <h2 className="mono-label mb-3 text-[10px] text-white/40">{dict.footer.ctaTitle}</h2>
            <Link
              href={`/${locale}#contact`}
              className="group inline-flex min-h-14 items-center gap-4 rounded-full border border-white/20 py-2 pl-6 pr-2 text-[15px] font-medium text-white transition-colors duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] hover:border-accent hover:bg-accent hover:text-[#0B0C0E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {dict.footer.cta}
              <span
                aria-hidden
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0B0C0E] transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-rotate-45 group-hover:bg-[#0B0C0E] group-hover:text-white"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 sm:mt-16 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="mono-label text-[10px] text-white/45">
              © {year} Gooma. {dict.footer.rights}
            </p>
            <p className="mono-label text-[10px] text-white/45">{dict.footer.made}</p>
          </div>
          <Link
            href="#top"
            className="pill group mono-label self-start border border-white/20 px-5 text-[10px] text-white/75 hover:border-white hover:bg-white hover:text-[#0B0C0E] md:self-auto"
          >
            {dict.footer.backToTop}
            <span aria-hidden className="nudge nudge-up">
              ↑
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
