"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ButtonHTMLAttributes } from "react";
import { Logo } from "@/components/ui/Logo";
import { LoopLink } from "@/components/ui/LoopLink";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/content/types";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

type MenuButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  open: boolean;
  label: string;
};

function MenuButton({ open, label, className, ...props }: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-fg ring-1 ring-inset ring-line sm:h-10 sm:w-10",
        "transition-[box-shadow,transform,background-color] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)]",
        "hover:ring-fg/30 active:scale-[0.94] active:duration-100",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="relative block h-3 w-[18px]">
        <span
          className={cn(
            "absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
            open && "translate-y-[5.25px] rotate-45",
          )}
        />
        <span
          className={cn(
            "absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
            open && "-translate-y-[5.25px] -rotate-45",
          )}
        />
      </span>
    </button>
  );
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const nav = [
    { href: `/${locale}#about`, label: dict.nav.about },
    { href: `/${locale}#products`, label: dict.nav.products },
    { href: `/${locale}#path`, label: dict.nav.path },
    { href: `/${locale}#contact`, label: dict.nav.contact },
  ];

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[60] border-b transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
          scrolled
            ? "border-line bg-bg/85 shadow-[0_8px_24px_-20px_rgb(11_12_14/0.35)] backdrop-blur-xl supports-[not(backdrop-filter:blur(0))]:bg-bg"
            : "border-transparent bg-bg",
        )}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4 sm:gap-6 lg:grid lg:grid-cols-[auto_1fr_auto] xl:grid-cols-[1fr_auto_1fr]">
          <Link
            href={`/${locale}`}
            aria-label="gooma"
            className="relative z-10 inline-flex min-h-11 shrink-0 items-center justify-self-start rounded-sm transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <Logo className="h-[22px] w-auto text-fg sm:h-[26px]" decorative />
          </Link>

          <nav aria-label="Primary" className="hidden items-center justify-self-center gap-3 pl-[26px] lg:flex xl:gap-5">
            {nav.map((item) => (
              <LoopLink
                key={item.href}
                href={item.href}
                active={pathname === item.href}
                className="mono-label min-h-10 text-[11px]"
              >
                {item.label}
              </LoopLink>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <div className="hidden items-center gap-2 sm:flex">
              <ThemeToggle label={dict.nav.theme} />
              <LocaleSwitch locale={locale} label={dict.nav.language} />
            </div>
            <Link
              href={`/${locale}/dashboard`}
              className="pill group relative hidden min-h-10 overflow-hidden border border-fg px-5 sm:inline-flex"
            >
              <span
                aria-hidden
                className="liquid-fill absolute inset-0 rounded-full bg-fg group-active:bg-accent"
              />
              <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-300 group-hover:text-bg group-focus-visible:text-bg group-active:text-[#0B0C0E]">
                {dict.nav.login}
                <span aria-hidden className="nudge">→</span>
              </span>
            </Link>
            <MenuButton
              open={open}
              label={open ? dict.nav.close : dict.nav.openMenu}
              onClick={() => setOpen((value) => !value)}
              className="lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            />
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.menu}
          className="menu-in fixed inset-0 z-[65] flex flex-col overflow-y-auto overscroll-contain bg-bg lg:hidden"
        >
          <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line">
            <Link
              href={`/${locale}`}
              onClick={() => setOpen(false)}
              aria-label="gooma"
              className="inline-flex min-h-11 items-center rounded-sm"
            >
              <Logo className="h-[22px] w-auto text-fg sm:h-[26px]" decorative />
            </Link>
            <MenuButton autoFocus open label={dict.nav.close} onClick={() => setOpen(false)} />
          </div>

          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center py-6">
            {nav.map((item, index) => (
              <LoopLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                active={pathname === item.href}
                className="menu-item display flex min-h-16 items-baseline gap-4 border-b border-line py-4 text-[clamp(2rem,9.5vw,3.75rem)] last:border-b-0"
                style={{ animationDelay: `${80 + index * 55}ms` }}
              >
                <span className="mono-label w-6 shrink-0 text-[11px] text-muted">
                  0{index + 1}
                </span>
                {item.label}
              </LoopLink>
            ))}
          </nav>

          <div className="wrap flex shrink-0 flex-col gap-3 border-t border-line pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-2 sm:justify-start">
              <ThemeToggle size="lg" label={dict.nav.theme} />
              <LocaleSwitch size="lg" locale={locale} label={dict.nav.language} />
            </div>
            <Link
              href={`/${locale}/dashboard`}
              onClick={() => setOpen(false)}
              className="pill group min-h-12 w-full bg-fg px-6 text-[14px] text-bg hover:bg-accent hover:text-[#0B0C0E] sm:w-auto"
            >
              {dict.nav.login}
              <span aria-hidden className="nudge">→</span>
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
