import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type LoopLinkProps = {
  href: string;
  children: ReactNode;
  active?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  style?: CSSProperties;
};

export function LoopLink({
  href,
  children,
  active = false,
  className,
  onClick,
  ariaLabel,
  style,
}: LoopLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      style={style}
      aria-current={active ? "location" : undefined}
      className={cn(
        "group inline-flex items-center gap-1.5 align-middle text-fg transition-colors duration-200 hover:text-accent aria-[current=location]:text-accent",
        className,
      )}
    >
      <span className="relative inline-block">
        {children}
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-1 left-0 h-px w-full origin-left bg-current transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
          )}
        />
      </span>
      <svg
        viewBox="0 0 20 8"
        fill="none"
        aria-hidden
        className={cn(
          "mt-0.5 h-2 w-5 shrink-0 transition-opacity duration-300",
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
        )}
      >
        <path
          d="M1 4C1 2.6 2.2 2 3.5 2C6 2 7 6 9.5 6C12 6 12.5 2 15 2C16.8 2 18 2.8 18 4C18 5.2 16.8 6 15 6C12.5 6 12 2 9.5 2C7 2 6 6 3.5 6C2.2 6 1 5.4 1 4Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </Link>
  );
}
