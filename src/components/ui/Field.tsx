"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type FieldProps = {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  textarea?: boolean;
  rows?: number;
  error?: string;
  valid?: boolean;
  optional?: boolean;
  hint?: string;
  counter?: string;
  className?: string;
  type?: "text" | "tel" | "email" | "url";
  inputMode?: "text" | "tel" | "email" | "url";
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
  disabled?: boolean;
  tone?: "default" | "on-accent";
};

export function Field({
  name,
  label,
  value,
  onChange,
  placeholder,
  textarea = false,
  rows = 4,
  error,
  valid = false,
  optional = false,
  hint,
  counter,
  className,
  type = "text",
  inputMode,
  autoComplete,
  maxLength,
  required,
  disabled,
  tone = "default",
}: FieldProps) {
  const id = useId();
  const fieldId = `${name}-${id}`;
  const errorId = `${fieldId}-error`;
  const invalid = Boolean(error);

  const sharedClasses = cn(
    "w-full border-0 bg-transparent pr-8 text-[17px] outline-none disabled:cursor-not-allowed",
    tone === "default"
      ? "text-fg placeholder:text-muted/60"
      : "text-[#0B0C0E] placeholder:text-[#0B0C0E]/45",
  );

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={fieldId}
          className={cn(
            "mono-label text-[11px]",
            tone === "default" ? "text-muted" : "text-[#0B0C0E]/70",
          )}
        >
          {label}
          {optional && hint ? (
            <span
              className={cn(
                "ml-2 lowercase tracking-normal",
                tone === "default" ? "text-muted/70" : "text-[#0B0C0E]/55",
              )}
            >
              ({hint})
            </span>
          ) : null}
        </label>
        {counter ? (
          <span
            className={cn(
              "mono-label text-[10px]",
              tone === "default" ? "text-muted/70" : "text-[#0B0C0E]/55",
            )}
          >
            {counter}
          </span>
        ) : null}
      </div>

      <div
        className={cn("field-line relative pb-2", invalid && "shake")}
        data-invalid={invalid ? "true" : "false"}
        data-tone={tone}
      >
        <span
          aria-hidden
          className={cn(
            "field-base absolute inset-x-0 bottom-0 h-px transition-colors duration-200",
            tone === "default" ? "bg-line" : "bg-[#0B0C0E]/30",
          )}
        />
        {textarea ? (
          <textarea
            id={fieldId}
            name={name}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            required={required}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(sharedClasses, "min-h-28 resize-y py-1")}
          />
        ) : (
          <input
            id={fieldId}
            name={name}
            type={type}
            inputMode={inputMode}
            autoComplete={autoComplete}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            maxLength={maxLength}
            required={required}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(sharedClasses, "h-10")}
          />
        )}

        <span
          aria-hidden
          className={cn(
            "absolute bottom-2 right-0 transition-opacity duration-200",
            valid && !invalid ? "opacity-100" : "opacity-0",
          )}
        >
          <svg
            viewBox="0 0 24 12"
            fill="none"
            className={cn("h-3 w-6", tone === "default" ? "text-accent" : "text-[#0B0C0E]")}
          >
            <path
              d="M1 6C1 4.3 2.3 3 4 3C6.5 3 7.5 9 10 9C12.5 9 13.5 3 16 3C18.9 3 21 3.7 21 6C21 8.3 18.9 9 16 9C13.5 9 12.5 3 10 3C7.5 3 6.5 9 4 9C2.3 9 1 7.7 1 6Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </span>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className={cn(
            "mono-label text-[10px]",
            tone === "default" ? "text-danger" : "text-[#7A0F12]",
          )}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
