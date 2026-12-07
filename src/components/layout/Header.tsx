"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState, type ButtonHTMLAttributes } from "react";
import { Logo } from "@/components/ui/Logo";
import { LOOP_PATH } from "@/components/ui/LoopMark";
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
        "relative grid h-11 w-11 shrink-0 place-items-center rounded-full text-fg",
        "transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)]",
        "hover:bg-fg/[0.06] active:scale-[0.94] active:duration-100",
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

const PILL =
  "pointer-events-auto flex h-[52px] items-center rounded-full border border-line bg-bg/80 backdrop-blur-xl supports-[not(backdrop-filter:blur(0))]:bg-bg sm:h-14";

function NavLink({
  href,
  active,
  reduced,
  children,
}: {
  href: string;
  active: boolean;
  reduced: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "location" : undefined}
      className={cn(
        "mono-label group relative isolate inline-flex h-10 items-center rounded-full px-4 text-[11px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      )}
    >
      {active ? (
        // One shared pill that slides from item to item as sections change.
        <motion.span
          layoutId="nav-active"
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-fg"
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-fg/[0.06] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
      )}
      <span
        className={cn(
          "transition-colors duration-200",
          active ? "text-bg" : "text-fg/65 group-hover:text-fg",
        )}
      >
        {children}
      </span>
    </Link>
  );
}

/**
 * The header's centre knot: the gooma loop doubles as the page's scroll
 * progress. The loop fills in accent as you read and a dot rides along it.
 * Clicking it returns to the top.
 */
function LoopKnot({ label, reduced }: { label: string; reduced: boolean }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const trackRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useMotionValueEvent(progress, "change", (value) => {
    const path = trackRef.current;
    const dot = dotRef.current;
    if (!path || !dot) return;
    const point = path.getPointAtLength(path.getTotalLength() * value);
    dot.setAttribute("cx", String(point.x));
    dot.setAttribute("cy", String(point.y));
  });

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
      aria-label={label}
      title={label}
      className={cn(
        PILL,
        "group w-[76px] shrink-0 justify-center text-fg sm:w-[88px]",
        "transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] hover:border-fg/30 active:scale-[0.95]",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent",
      )}
    >
      <svg
        viewBox="-6 -6 112 62"
        fill="none"
        aria-hidden
        className="h-[22px] w-11 overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-110 sm:h-[26px] sm:w-[52px]"
      >
        <path
          ref={trackRef}
          d={LOOP_PATH}
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <motion.path
          d={LOOP_PATH}
          stroke="var(--accent)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: progress }}
        />
        <circle
          ref={dotRef}
          cx="50"
          cy="25"
          r="8"
          className="fill-bg"
          stroke="currentColor"
          strokeWidth="4"
        />
      </svg>
    </button>
  );
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const [section, setSection] = useState<string | null>(null);

  const nav = [
    { id: "about", href: `/${locale}#about`, label: dict.nav.about },
    { id: "products", href: `/${locale}#products`, label: dict.nav.products },
    { id: "path", href: `/${locale}#path`, label: dict.nav.path },
    { id: "contact", href: `/${locale}#contact`, label: dict.nav.contact },
  ];
  const isHome = pathname === `/${locale}`;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section in the middle of the screen.
  useEffect(() => {
    if (!isHome) return;
    const ids: Record<string, string> = {
      about: "about",
      principles: "about",
        depth: "about",
      products: "products",
      path: "path",
      contact: "contact",
    };
    const targets = Object.keys(ids)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = targets.find((el) => visible.has(el.id));
        setSection(current ? (ids[current.id] ?? null) : null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] pt-2.5 sm:pt-3.5">
        <div className="wrap">
          <div
            className={cn(
              "mx-auto flex items-center justify-between gap-2 sm:gap-3",
              "transition-[max-width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
              scrolled ? "max-w-[1100px]" : "max-w-full",
            )}
          >
            <div
              className={cn(
                PILL,
                "gap-6 pl-4 pr-1.5 transition-shadow duration-500 sm:pl-6 sm:pr-2",
                scrolled ? "shadow-[0_18px_44px_-26px_rgb(11_12_14/0.5)]" : "shadow-[0_8px_24px_-22px_rgb(11_12_14/0.35)]",
              )}
            >
              <Link
                href={`/${locale}`}
                aria-label="gooma"
                className="inline-flex min-h-11 shrink-0 items-center rounded-full pr-2 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:pr-0"
              >
                <Logo className="h-[20px] w-auto text-fg sm:h-[23px]" decorative />
              </Link>

              <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
                {nav.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    active={isHome && section === item.id}
                    reduced={Boolean(reduced)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <LoopKnot label={dict.footer.backToTop} reduced={Boolean(reduced)} />

            <div
              className={cn(
                PILL,
                "gap-1.5 px-1 transition-shadow duration-500 sm:px-2",
                scrolled ? "shadow-[0_18px_44px_-26px_rgb(11_12_14/0.5)]" : "shadow-[0_8px_24px_-22px_rgb(11_12_14/0.35)]",
              )}
            >
              <div className="hidden items-center gap-1.5 sm:flex">
                <ThemeToggle label={dict.nav.theme} />
                <LocaleSwitch locale={locale} label={dict.nav.language} />
              </div>
              <Link
                href={`/${locale}/dashboard`}
                className="group hidden h-10 items-center gap-2 rounded-full bg-fg pl-5 pr-4 text-[14px] font-medium tracking-[-0.01em] text-bg transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-accent hover:text-[#0B0C0E] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent sm:inline-flex"
              >
                {dict.nav.login}
                <span aria-hidden className="nudge">→</span>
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
        </div>
      </header>
      {/* The header floats; this keeps page content from starting under it.
          On the home page it matches the always-white hero below. */}
      <div aria-hidden className={cn("h-[var(--header-h)]", isHome && "bg-white")} />

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.menu}
          className="menu-in fixed inset-0 z-[65] flex flex-col overflow-y-auto overscroll-contain bg-bg lg:hidden"
        >
          <div className="wrap shrink-0 pt-2.5 sm:pt-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className={cn(PILL, "pl-4 pr-3 sm:pl-6 sm:pr-4")}>
                <Link
                  href={`/${locale}`}
                  onClick={() => setOpen(false)}
                  aria-label="gooma"
                  className="inline-flex min-h-11 items-center rounded-full"
                >
                  <Logo className="h-[20px] w-auto text-fg sm:h-[23px]" decorative />
                </Link>
              </div>
              <div className={cn(PILL, "px-1 sm:px-2")}>
                <MenuButton autoFocus open label={dict.nav.close} onClick={() => setOpen(false)} />
              </div>
            </div>
          </div>

          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center py-6">
            {nav.map((item, index) => {
              const active = isHome && section === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "location" : undefined}
                  className="menu-item display group flex min-h-16 items-center gap-4 border-b border-line py-4 text-[clamp(2rem,9.5vw,3.75rem)] transition-colors duration-200 last:border-b-0 hover:text-accent aria-[current=location]:text-accent"
                  style={{ animationDelay: `${80 + index * 55}ms` }}
                >
                  <span className="mono-label w-6 shrink-0 text-[11px] text-muted">
                    0{index + 1}
                  </span>
                  <span className="flex-1">{item.label}</span>
                  <span
                    aria-hidden
                    className="text-[0.5em] opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-aria-[current=location]:opacity-100"
                  >
                    →
                  </span>
                </Link>
              );
            })}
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
