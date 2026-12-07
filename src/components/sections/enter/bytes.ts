const MAX_NAME = 12;
export const limitName = (value: string) => Array.from(value).slice(0, MAX_NAME).join("");

export function buildOutput(raw: string) {
  const name = limitName(raw.trim()) || "Mehmon";
  const encoder = new TextEncoder();
  const cells = Array.from(`Salom, ${name}\n`).flatMap((char, charIndex) =>
    Array.from(encoder.encode(char), (byte, part) => ({
      char, charIndex, part,
      hex: byte.toString(16).padStart(2, "0").toUpperCase(),
    })),
  );
  const multi = cells.find((cell) => cell.part === 1)?.char;
  return {
    name, cells, count: cells.length,
    multi: multi ? { char: multi, length: encoder.encode(multi).length } : undefined,
  };
}

export type Output = ReturnType<typeof buildOutput>;

export const cExample = `#include <stdio.h>
#include <string.h>

int main(void) {
    char ism[64];
    printf("Ismingiz: ");
    if (!fgets(ism, sizeof ism, stdin)) return 1;
    ism[strcspn(ism, "\\n")] = '\\0';
    printf("Salom, %s\\n", ism);
    return 0;
}`;
export const traceCommand = "gcc salom.c -o salom && strace -e trace=write ./salom";
