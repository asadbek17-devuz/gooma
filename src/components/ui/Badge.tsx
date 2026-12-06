import type { ProductStatus } from "@/content/types";
import { cn } from "@/lib/utils";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/content/types";

type BadgeProps = {
  status: ProductStatus;
  locale: Locale;
  className?: string;
};

export function Badge({ status, locale, className }: BadgeProps) {
  const dict = getDictionary(locale);
  const active = status === "faol";

  return (
    <span
      className={cn(
        "mono-label inline-flex items-center gap-2 text-[11px] text-muted",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block h-1.5 w-1.5 rounded-full",
          active ? "bg-accent pulse-dot" : "bg-current",
        )}
      />
      {dict.products.status[status]}
    </span>
  );
}
