"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  label: string;
  size?: "md" | "lg";
  className?: string;
};

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle({ label, size = "md", className }: ThemeToggleProps) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("gooma-theme", next ? "dark" : "light");
    } catch {
      /* storage may be unavailable */
    }
  }

  const lg = size === "lg";
  const cell = lg ? "h-10 w-11" : "h-8 w-9";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn(
        "group relative inline-flex shrink-0 items-center rounded-full bg-surface p-1 text-muted ring-1 ring-inset ring-line",
        "transition-[box-shadow,transform,color] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)]",
        "hover:text-fg hover:ring-fg/30 active:scale-[0.97] active:duration-100",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent",
        lg ? "h-12" : "h-10",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-1 top-1 rounded-full bg-fg shadow-[var(--shadow-soft)] transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]",
          cell,
          dark && (lg ? "translate-x-11" : "translate-x-9"),
        )}
      />
      <span
        aria-hidden
        className={cn(
          "relative z-10 grid place-items-center transition-colors duration-300",
          cell,
          !dark && "text-bg",
        )}
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M10 1.75V3.5M10 16.5V18.25M18.25 10H16.5M3.5 10H1.75M15.83 4.17L14.6 5.4M5.4 14.6L4.17 15.83M15.83 15.83L14.6 14.6M5.4 5.4L4.17 4.17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        aria-hidden
        className={cn(
          "relative z-10 grid place-items-center transition-colors duration-300",
          cell,
          dark && "text-bg",
        )}
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <path
            d="M16.5 12.5A7 7 0 0 1 7.5 3.5A7 7 0 1 0 16.5 12.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}
