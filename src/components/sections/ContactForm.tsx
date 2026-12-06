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

const inputClass =
  "inline-block min-h-[52px] max-w-full rounded-[14px] border border-[#0B0C0E]/25 bg-white/25 px-4 py-1 text-left font-display sm:min-h-12 sm:px-3 sm:text-center font-semibold leading-[1.15] tracking-[-0.03em] text-[#0B0C0E] outline-none transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] placeholder:font-normal placeholder:text-[#0B0C0E]/40 hover:border-[#0B0C0E]/50 focus:border-[#0B0C0E] focus:bg-white/45 focus:shadow-[0_0_0_3px_rgb(11_12_14/0.12)] disabled:opacity-60";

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
      className="flex flex-col gap-7 rounded-[24px] border border-[#0B0C0E]/15 bg-white/15 p-5 shadow-[0_24px_60px_-40px_rgb(11_12_14/0.5)] sm:gap-9 sm:rounded-[28px] sm:p-8 lg:rounded-[32px] lg:p-10 xl:p-12"
    >
      <div className="font-display text-[clamp(1.3125rem,1rem_+_1.1vw,2rem)] font-semibold leading-[1.35] tracking-[-0.03em] text-[#0B0C0E]">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:gap-y-2">
          <label htmlFor="contact-name" className="sr-only">
            {f.name}
          </label>
          <span>{f.sentence.nameBefore}</span>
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
            className={cn(inputClass, "w-full min-w-0 sm:w-[12ch]", errors.name && "shake border-[#7A0F12]")}
          />
          <span aria-hidden className="hidden sm:inline">.</span>
        </div>
        {errors.name ? (
          <p id="contact-name-error" role="alert" className="mono-label mt-2 text-[10px] text-[#7A0F12]">
            {errors.name}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-2 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:gap-y-2">
          <label htmlFor="contact-contact" className="sr-only">
            {f.contact}
          </label>
          <span>{f.sentence.contactBefore}</span>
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
            className={cn(
              inputClass,
              "w-full min-w-0 sm:w-auto sm:min-w-[14ch] sm:flex-1",
              errors.contact && "shake border-[#7A0F12]",
            )}
          />
          <span>{f.sentence.contactAfter}</span>
        </div>
        {errors.contact ? (
          <p
            id="contact-contact-error"
            role="alert"
            className="mono-label mt-2 text-[10px] text-[#7A0F12]"
          >
            {errors.contact}
          </p>
        ) : null}

        <div className="mt-6 sm:mt-8">
          <label htmlFor="contact-message" className="block">
            {f.sentence.messageBefore}
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder={f.messagePlaceholder}
            rows={4}
            maxLength={2000}
            required
            disabled={status === "loading"}
            aria-invalid={Boolean(errors.message) || undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(
              inputClass,
              "mt-3 block min-h-36 w-full resize-y rounded-[20px] px-4 py-3.5 text-[clamp(1.125rem,1rem_+_0.5vw,1.5rem)] leading-[1.3] sm:min-h-40 sm:px-5 sm:py-4 sm:text-left",
              errors.message && "shake border-[#7A0F12]",
            )}
          />
          <div className="mt-2 flex items-start justify-between gap-4">
            {errors.message ? (
              <p
                id="contact-message-error"
                role="alert"
                className="mono-label text-[10px] text-[#7A0F12]"
              >
                {errors.message}
              </p>
            ) : (
              <span />
            )}
            <span className="mono-label shrink-0 text-[10px] tabular-nums text-[#0B0C0E]/50">
              {values.message.length}/2000
            </span>
          </div>
        </div>
      </div>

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

      <div aria-live="polite" className="flex flex-col gap-1">
        {errors.form ? (
          <p role="alert" className="mono-label text-[10px] text-[#7A0F12]">
            {errors.form}
          </p>
        ) : null}
        {rateMessage ? (
          <p role="alert" className="mono-label text-[10px] text-[#7A0F12]">
            {rateMessage}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-[#0B0C0E]/20 pt-6 sm:flex-row sm:items-center sm:gap-6 sm:pt-7">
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
        <p className="max-w-[36ch] text-[13px] leading-snug text-[#0B0C0E]/65">{f.note}</p>
      </div>
    </form>
  );
}
