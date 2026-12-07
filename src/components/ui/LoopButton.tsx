"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LOOP_PATH } from "./LoopMark";

type Variant = "primary" | "ghost";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  wrapperClassName?: string;
  magnetic?: boolean;
  ariaLabel?: string;
  tone?: "default" | "on-accent";
};

type ButtonProps = BaseProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

type LinkProps = BaseProps & {
  href: string;
  onClick?: () => void;
};

function isLinkProps(props: ButtonProps | LinkProps): props is LinkProps {
  return "href" in props && typeof props.href === "string";
}

function LoopSpinner() {
  return (
    <svg
      viewBox="0 0 100 50"
      fill="none"
      aria-hidden
      className="h-5 w-10"
    >
      <path
        d={LOOP_PATH}
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        className="animate-[loop-draw_1.1s_cubic-bezier(0.65,0,0.35,1)_infinite]"
      />
    </svg>
  );
}

export function LoopButton(props: ButtonProps | LinkProps) {
  const {
    children,
    variant = "primary",
    loading = false,
    disabled = false,
    className,
    wrapperClassName,
    magnetic = true,
    ariaLabel,
    tone = "default",
  } = props;
  const inactive = disabled || loading;

  const wrapperRef = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(event: MouseEvent<HTMLSpanElement>) {
    if (!magnetic || inactive) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const distance = Math.hypot(dx, dy);
    const reach = Math.max(rect.width, rect.height) / 2 + 40;
    if (distance > reach || distance === 0) {
      setOffset({ x: 0, y: 0 });
      return;
    }
    const strength = Math.min(6, (1 - distance / reach) * 6);
    const angle = Math.atan2(dy, dx);
    setOffset({ x: Math.cos(angle) * strength, y: Math.sin(angle) * strength });
  }

  function reset() {
    setOffset({ x: 0, y: 0 });
  }

  const shared = cn(
    "group relative inline-flex h-12 min-w-11 max-w-full select-none items-center justify-center overflow-hidden whitespace-nowrap rounded-full px-6 text-[15px] font-medium leading-none tracking-[-0.01em] sm:h-14 sm:px-7",
    "transition-[transform,background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] hover:shadow-[var(--shadow-lift)] active:scale-[0.96] active:shadow-none active:duration-100",
    "focus-visible:outline-2 focus-visible:outline-offset-4",
    tone === "default" ? "focus-visible:outline-accent" : "focus-visible:outline-[#0B0C0E]",
    // cn() does not merge conflicting utilities, so each tone sets its own colors.
    tone === "default" && variant === "primary" && "bg-fg text-bg",
    tone === "default" && variant === "ghost" && "border border-fg text-fg",
    tone === "on-accent" && variant === "primary" && "bg-[#0B0C0E] text-white",
    tone === "on-accent" && variant === "ghost" && "border border-[#0B0C0E] text-[#0B0C0E]",
    inactive && "pointer-events-none opacity-40 shadow-none",
    className,
  );

  const content = (
    <>
      {variant === "ghost" ? (
        <span
          aria-hidden
          className="liquid-fill absolute inset-0 rounded-full bg-fg group-active:bg-accent"
        />
      ) : (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            rx="999"
            fill="none"
            pathLength={1}
            strokeWidth="1.5"
            className="loop-stroke stroke-accent transition-colors group-active:stroke-[#0B0C0E]"
          />
        </svg>
      )}

      <span className="relative z-10 inline-flex items-center gap-3">
        <span
          className={cn(
            "relative block overflow-hidden py-0.5",
            loading && "invisible",
          )}
        >
          <span className="block transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-[125%] group-focus-visible:-translate-y-[125%] group-active:-translate-y-[125%]">
            {children}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 block translate-y-[125%] transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0"
          >
            {children}
          </span>
        </span>

        {variant === "primary" ? (
          <span
            aria-hidden
            className={cn(
              "h-2 w-2 shrink-0 rounded-full bg-accent transition-all duration-300 group-hover:scale-0 group-hover:opacity-0 group-active:scale-100 group-active:bg-[#0B0C0E] group-active:opacity-100",
              loading && "invisible",
            )}
          />
        ) : null}
      </span>

      {loading ? (
        <span className="absolute inset-0 z-20 grid place-items-center">
          <LoopSpinner />
        </span>
      ) : null}
    </>
  );

  const wrapperStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: "transform 220ms cubic-bezier(0.65, 0, 0.35, 1)",
  } as const;

  return (
    <span
      ref={wrapperRef}
      className={cn("inline-flex max-w-full", wrapperClassName)}
      style={wrapperStyle}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {isLinkProps(props) ? (
        <Link
          href={props.href}
          aria-label={ariaLabel}
          aria-disabled={inactive || undefined}
          aria-busy={loading || undefined}
          onClick={(event) => {
            if (inactive) {
              event.preventDefault();
              return;
            }
            props.onClick?.();
          }}
          className={shared}
        >
          {content}
        </Link>
      ) : (
        <button
          type={props.type ?? "button"}
          aria-label={ariaLabel}
          aria-busy={loading || undefined}
          disabled={inactive}
          onClick={props.onClick}
          className={cn(shared, "disabled:cursor-not-allowed")}
          data-loading={loading || undefined}
        >
          {content}
        </button>
      )}
    </span>
  );
}
