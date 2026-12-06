"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type OrbitIconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: ReactNode;
  size?: "sm" | "md";
};

export function OrbitIconButton({
  label,
  children,
  className,
  size = "md",
  ...props
}: OrbitIconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "group relative grid shrink-0 place-items-center overflow-hidden rounded-full border border-fg/80 text-fg leading-none",
        "transition-[border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)]",
        "hover:border-transparent active:scale-[0.94] active:border-transparent active:duration-100",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent",
        "disabled:pointer-events-none disabled:opacity-40",
        size === "md" ? "h-11 w-11" : "h-9 w-9",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
      >
        <span className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 translate-x-[-6px] rounded-full border border-fg bg-bg transition-colors duration-[250ms] group-active:border-accent group-active:bg-accent" />
        <span className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 translate-x-[6px] rounded-full border border-fg bg-bg transition-colors duration-[250ms] group-active:border-accent group-active:bg-accent" />
      </span>
      <span className="relative z-10 inline-flex items-center justify-center transition-transform duration-[250ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:rotate-90 group-active:text-[#0B0C0E]">
        {children}
      </span>
    </button>
  );
}
