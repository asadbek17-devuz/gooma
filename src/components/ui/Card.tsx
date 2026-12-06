import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Arrow() {
  return (
    <span aria-hidden className="relative block h-5 w-5">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="arrow-slide absolute inset-0 h-5 w-5"
      >
        <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="arrow-in absolute inset-0 h-5 w-5"
      >
        <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </span>
  );
}

type CardProps = {
  index?: string;
  href?: string;
  children: ReactNode;
  className?: string;
  as?: "article" | "div";
};

export function Card({
  index,
  href,
  children,
  className,
  as = "article",
}: CardProps) {
  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] border border-line" />
      <div className="flex items-start justify-between gap-6">
        {index ? (
          <span className="mono-label text-[11px] text-muted transition-colors duration-300 group-hover:text-accent">
            {index}
          </span>
        ) : (
          <span />
        )}
        {href ? (
          <span className="text-fg">
            <Arrow />
          </span>
        ) : null}
      </div>
      <div className="mt-10 flex min-h-0 flex-1 flex-col">{children}</div>
    </>
  );

  const shared = cn(
    "group relative flex h-full flex-col rounded-[24px] p-6 transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] sm:p-8",
    href && "hover:bg-surface hover:shadow-[var(--shadow-soft)] active:scale-[0.99] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
    className,
  );

  if (!href) {
    const Tag = as;
    return (
      <Tag className={shared}>
        {inner}
      </Tag>
    );
  }

  return (
    <Link href={href} className={shared}>
      {inner}
    </Link>
  );
}
