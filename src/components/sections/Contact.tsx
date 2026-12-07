import { LoopMark } from "@/components/ui/LoopMark";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { contacts } from "@/content/contacts";
import type { Dictionary, Locale } from "@/content/types";

type ContactProps = {
  locale: Locale;
  dict: Dictionary;
};

type ContactRowProps = {
  label: string;
  value: string;
  href?: string;
};

function ContactRow({ label, value, href }: ContactRowProps) {
  const display = value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="flex min-h-14 items-center justify-between gap-5 border-b border-[#0B0C0E]/15 py-3">
      <span className="mono-label shrink-0 text-[10px] text-[#0B0C0E]/60">{label}</span>
      {href ? (
        <a
          href={href}
          className="group inline-flex min-h-11 min-w-0 items-center gap-2 text-right text-[15px] font-medium tracking-[-0.01em] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C0E] sm:text-[16px]"
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer noopener" }
            : {})}
        >
          <span className="min-w-0 break-words">{display}</span>
          <span
            aria-hidden
            className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      ) : (
        <span className="min-w-0 text-right text-[15px] font-medium tracking-[-0.01em] sm:text-[16px]">{value}</span>
      )}
    </div>
  );
}

export function Contact({ locale, dict }: ContactProps) {
  const address = contacts.address?.[locale] ?? null;

  const rows: ContactRowProps[] = [];
  if (contacts.phone) {
    rows.push({
      label: dict.contact.labels.phone,
      value: contacts.phone,
      href: `tel:${contacts.phone}`,
    });
  }
  if (contacts.telegram) {
    rows.push({
      label: dict.contact.labels.telegram,
      value: contacts.telegram,
      href: contacts.telegram,
    });
  }
  if (contacts.instagram) {
    rows.push({
      label: dict.contact.labels.instagram,
      value: contacts.instagram,
      href: contacts.instagram,
    });
  }
  if (contacts.email) {
    rows.push({
      label: dict.contact.labels.email,
      value: contacts.email,
      href: `mailto:${contacts.email}`,
    });
  }
  if (address) {
    rows.push({ label: dict.contact.labels.address, value: address });
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-accent text-[#0B0C0E]"
    >
      <LoopMark
        decorative
        className="pointer-events-none absolute -bottom-24 -right-32 h-auto w-[80vw] max-w-[900px] text-[#0B0C0E]/[0.06]"
        strokeWidth={1.4}
      />

      <div className="wrap section relative">
        <div className="grid-12 lg:items-start">
          <div className="col-span-12 lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:col-span-5">
            <Reveal>
              <h2 id="contact-title" className="display max-w-[10ch] text-[clamp(2.5rem,1.5rem_+_4.4vw,5.5rem)] leading-[0.94]">
                {dict.contact.title}
              </h2>
              <p className="mt-5 max-w-[30ch] text-[clamp(1.0625rem,0.98rem_+_0.4vw,1.3125rem)] leading-[1.5] text-[#0B0C0E]/75 sm:mt-7">
                {dict.contact.intro}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="mt-10 sm:mt-12 lg:mt-16">
              <h3 className="mono-label text-[10px] text-[#0B0C0E]/60">{dict.contact.steps.title}</h3>
              <ol className="mt-4 border-t border-[#0B0C0E]/15">
                {dict.contact.steps.items.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-[#0B0C0E]/15 py-5"
                  >
                    <span className="mono-label pt-1 text-[11px] tabular-nums text-[#0B0C0E]/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[17px] font-semibold tracking-[-0.015em] sm:text-[18px]">
                        {step.title}
                      </p>
                      <p className="mt-1 max-w-[38ch] text-[15px] leading-[1.5] text-[#0B0C0E]/70">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {rows.length > 0 ? (
              <Reveal delay={0.08} className="mt-10 sm:mt-12 lg:mt-16">
                <h3 className="mono-label text-[10px] text-[#0B0C0E]/60">
                  {dict.contact.contactsTitle}
                </h3>
                <div className="mt-4 border-t border-[#0B0C0E]/15">
                  {rows.map((row) => (
                    <ContactRow key={row.label} {...row} />
                  ))}
                </div>
              </Reveal>
            ) : null}
          </div>

          <div className="col-span-12 mt-10 sm:mt-14 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <Reveal delay={0.12}>
              <ContactForm dict={dict} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
