import { cn } from "@/lib/utils";

type LoopMarkProps = {
  className?: string;
  strokeWidth?: number;
  title?: string;
  decorative?: boolean;
};

export function LoopMark({
  className,
  strokeWidth = 3,
  title = "gooma loop",
  decorative = true,
}: LoopMarkProps) {
  return (
    <svg
      viewBox="0 0 100 50"
      fill="none"
      className={cn("block", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      focusable="false"
    >
      <path
        d="M 50 25 C 50 10, 80 0, 90 25 C 100 50, 60 50, 50 25 C 40 0, 0 0, 10 25 C 20 50, 50 40, 50 25 Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const LOOP_PATH =
  "M 50 25 C 50 10, 80 0, 90 25 C 100 50, 60 50, 50 25 C 40 0, 0 0, 10 25 C 20 50, 50 40, 50 25 Z";
