export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

export function compactNumber(value: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(value);
}
