"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, swapLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/content/types";

type LocaleSwitchProps = {
  locale: Locale;
  label: string;
  size?: "md" | "lg";
  className?: string;
};

export function LocaleSwitch({ locale, label, size = "md", className }: LocaleSwitchProps) {
  const pathname = usePathname() || `/${locale}`;
  const lg = size === "lg";
  const cell = lg ? "h-10 w-11" : "h-8 w-9";
  const activeIndex = Math.max(0, locales.indexOf(locale));

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full bg-surface p-1 ring-1 ring-inset ring-line",
        "transition-shadow duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] hover:ring-fg/30",
        lg ? "h-12" : "h-10",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-1 top-1 rounded-full bg-fg shadow-[var(--shadow-soft)] transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
          cell,
          activeIndex === 1 && (lg ? "translate-x-11" : "translate-x-9"),
        )}
      />
      {locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={swapLocale(pathname, code)}
            hrefLang={code}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative z-10 grid place-items-center rounded-full font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em]",
              "transition-colors duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              cell,
              active ? "text-bg" : "text-muted hover:text-fg",
            )}
          >
            {code}
          </Link>
        );
      })}
    </div>
  );
}
