"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { LoopButton } from "@/components/ui/LoopButton";
import { LOOP_PATH } from "@/components/ui/LoopMark";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import {
  contactFieldNames,
  contactSchema,
  type ContactField,
} from "@/lib/contact/schema";
import type { Dictionary } from "@/content/types";

type ContactFormProps = {
  dict: Dictionary;
};

type Status = "idle" | "loading" | "success";
type TextField = "name" | "contact" | "message";

const controlClass =
  "w-full rounded-[14px] border border-[#0B0C0E]/20 bg-white/35 px-4 text-[16px] font-medium tracking-[-0.01em] text-[#0B0C0E] outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] placeholder:font-normal placeholder:text-[#0B0C0E]/45 hover:border-[#0B0C0E]/40 focus:border-[#0B0C0E] focus:bg-white/60 focus:shadow-[0_0_0_4px_rgb(11_12_14/0.1)] disabled:opacity-60 sm:text-[17px]";

const errorClass = "shake border-[#7A0F12]! bg-white/45! focus:shadow-[0_0_0_4px_rgb(122_15_18/0.15)]!";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

function Field({ id, label, error, aside, children }: FieldProps) {
  return (
    <div className="flex flex-col">
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="mono-label text-[11px] text-[#0B0C0E]/75">
          {label}
          <span aria-hidden className="ml-1 text-[#0B0C0E]/45">
            *
          </span>
        </label>
        {aside ? (
          <span className="mono-label text-[10px] text-[#0B0C0E]/50">{aside}</span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] font-medium text-[#7A0F12]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({ dict }: ContactFormProps) {
  const reduced = useReducedMotion();
  const f = dict.contact.form;
  const startedAt = useRef(0);
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const fieldRefs = {
    name: nameRef,
    contact: contactRef,
    message: messageRef,
  } as const;
  const [values, setValues] = useState({
    name: "",
    contact: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [rateMessage, setRateMessage] = useState<string | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function update(field: TextField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function reset() {
    setValues({ name: "", contact: "", message: "", website: "" });
    setErrors({});
    setRateMessage(null);
    setStatus("idle");
    startedAt.current = Date.now();
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setRateMessage(null);

    const raw = {
      ...values,
      startedAt: startedAt.current || Date.now(),
    };

    const result = contactSchema.safeParse(raw);
    if (!result.success) {
      const fieldErrors = z.flattenError(result.error).fieldErrors;
      const next: Partial<Record<ContactField, string>> = {};
      for (const field of contactFieldNames) {
        if (fieldErrors[field]?.length) next[field] = f.errors[field];
      }
      if (Object.keys(next).length === 0) next.form = f.errors.generic;
      setErrors(next);
      const firstInvalid = contactFieldNames.find((field) => next[field]);
      if (firstInvalid) {
        requestAnimationFrame(() => fieldRefs[firstInvalid].current?.focus());
      }
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (response.status === 429) {
        setRateMessage(f.errors.rate);
        setStatus("idle");
        return;
      }

      if (!response.ok) {
        setErrors({ form: f.errors.generic });
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setErrors({ form: f.errors.network });
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[420px] flex-col justify-center rounded-[24px] border border-[#0B0C0E]/15 bg-white/15 p-6 sm:rounded-[28px] sm:p-10 lg:rounded-[32px]"
      >
        <svg viewBox="0 0 100 50" fill="none" className="h-24 w-48 text-[#0B0C0E]">
          <motion.path
            d={LOOP_PATH}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: reduced ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
          />
        </svg>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-8 max-w-[14ch] font-display text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em] outline-none"
        >
          {f.successTitle}
        </h3>
        <p className="mt-4 max-w-[36ch] text-[16px] text-[#0B0C0E]/75">{f.successText}</p>
        <div className="mt-8">
          <LoopButton onClick={reset} tone="on-accent">
            {f.again}
          </LoopButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-busy={status === "loading"}
      className="flex flex-col gap-6 rounded-[24px] border border-[#0B0C0E]/15 bg-white/15 p-5 shadow-[0_24px_60px_-40px_rgb(11_12_14/0.5)] sm:gap-7 sm:rounded-[28px] sm:p-8 lg:rounded-[32px] lg:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
        <Field id="contact-name" label={f.name} error={errors.name}>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder={f.namePlaceholder}
            autoComplete="name"
            maxLength={80}
            required
            disabled={status === "loading"}
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn(controlClass, "h-14", errors.name && errorClass)}
          />
        </Field>

        <Field id="contact-contact" label={f.contact} error={errors.contact}>
          <input
            ref={contactRef}
            id="contact-contact"
            name="contact"
            value={values.contact}
            onChange={(event) => update("contact", event.target.value)}
            placeholder={f.contactPlaceholder}
            autoComplete="email"
            maxLength={80}
            required
            disabled={status === "loading"}
            aria-invalid={Boolean(errors.contact) || undefined}
            aria-describedby={errors.contact ? "contact-contact-error" : undefined}
            className={cn(controlClass, "h-14", errors.contact && errorClass)}
          />
        </Field>
      </div>

      <Field
        id="contact-message"
        label={f.message}
        error={errors.message}
        aside={
          <span className="tabular-nums">
            {values.message.length}/2000
          </span>
        }
      >
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={f.messagePlaceholder}
          rows={5}
          maxLength={2000}
          required
          disabled={status === "loading"}
          aria-invalid={Boolean(errors.message) || undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(
            controlClass,
            "block min-h-40 resize-y py-3.5 leading-[1.5]",
            errors.message && errorClass,
          )}
        />
      </Field>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website-hp">{f.honeypot}</label>
        <input
          id="website-hp"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) =>
            setValues((current) => ({ ...current, website: event.target.value }))
          }
        />
      </div>

      <div aria-live="polite" className="flex flex-col gap-1 empty:hidden">
        {errors.form ? (
          <p role="alert" className="rounded-[12px] border border-[#7A0F12]/30 bg-white/40 px-4 py-3 text-[14px] font-medium text-[#7A0F12]">
            {errors.form}
          </p>
        ) : null}
        {rateMessage ? (
          <p role="alert" className="rounded-[12px] border border-[#7A0F12]/30 bg-white/40 px-4 py-3 text-[14px] font-medium text-[#7A0F12]">
            {rateMessage}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-[#0B0C0E]/15 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <LoopButton
          type="submit"
          wrapperClassName="w-full sm:w-auto"
          className="h-14 w-full sm:w-auto"
          loading={status === "loading"}
          disabled={status === "loading"}
          tone="on-accent"
        >
          {status === "loading" ? f.submitting : f.submit}
        </LoopButton>
        <p className="max-w-[34ch] text-[13px] leading-snug text-[#0B0C0E]/65 sm:order-first">{f.note}</p>
      </div>
    </form>
  );
}
