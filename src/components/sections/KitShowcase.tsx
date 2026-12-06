"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Divider } from "@/components/ui/Divider";
import { Field } from "@/components/ui/Field";
import { Logo } from "@/components/ui/Logo";
import { LoopButton } from "@/components/ui/LoopButton";
import { LoopLink } from "@/components/ui/LoopLink";
import { LoopMark } from "@/components/ui/LoopMark";
import { OrbitIconButton } from "@/components/ui/OrbitIconButton";
import type { Dictionary, Locale } from "@/content/types";

type KitShowcaseProps = {
  locale: Locale;
  dict: Dictionary;
};

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line py-8">
      <h3 className="mono-label text-[10px] text-muted">{label}</h3>
      <div className="mt-6 flex flex-wrap items-center gap-5">{children}</div>
    </div>
  );
}

export function KitShowcase({ locale, dict }: KitShowcaseProps) {
  const [filled, setFilled] = useState("Gooma");
  const [empty, setEmpty] = useState("");

  return (
    <div>
      <Row label="Logo">
        <Logo className="h-8 w-auto text-fg" />
        <Logo className="h-8 w-auto text-fg" decorative />
      </Row>

      <Row label="Loop mark">
        <LoopMark className="h-10 w-20 text-accent" />
        <LoopMark className="h-10 w-20 text-fg" strokeWidth={1.5} />
      </Row>

      <Row label={dict.kit.buttons}>
        <LoopButton>Primary</LoopButton>
        <LoopButton variant="ghost">Ghost</LoopButton>
        <LoopButton loading>Loading</LoopButton>
        <LoopButton disabled>Disabled</LoopButton>
        <LoopButton onClick={() => {}}>Action</LoopButton>
      </Row>

      <Row label={dict.kit.links}>
        <LoopLink href={`/${locale}`}>Loop link</LoopLink>
        <LoopLink href={`/${locale}`} active>
          Active link
        </LoopLink>
      </Row>

      <Row label={dict.kit.icons}>
        <OrbitIconButton label="Open">
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </OrbitIconButton>
        <OrbitIconButton
          label="Open"
          size="sm"
          onClick={() => {}}
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </OrbitIconButton>
      </Row>

      <Row label={dict.kit.cards}>
        <Card index="01" href={`/${locale}`} className="min-w-[240px] flex-1">
          <p className="font-display text-[22px] font-semibold tracking-[-0.02em]">
            Linked card
          </p>
          <p className="mt-2 text-[14px] text-muted">{dict.kit.subtitle}</p>
        </Card>
        <Card index="02" className="min-w-[240px] flex-1">
          <p className="font-display text-[22px] font-semibold tracking-[-0.02em]">
            Static card
          </p>
          <p className="mt-2 text-[14px] text-muted">{dict.kit.subtitle}</p>
        </Card>
      </Row>

      <Row label={dict.kit.fields}>
        <div className="grid w-full gap-8 sm:grid-cols-2">
          <Field
            name="kit-filled"
            label={dict.kit.filled}
            value={filled}
            onChange={setFilled}
            valid={filled.length > 1}
            hint="optional"
            optional
          />
          <Field
            name="kit-error"
            label={dict.kit.error}
            value={empty}
            onChange={setEmpty}
            error={dict.contact.form.errors.name}
            placeholder={dict.kit.placeholder}
          />
        </div>
      </Row>

      <Row label={dict.kit.badges}>
        <Badge status="faol" locale={locale} />
        <Badge status="ishlab" locale={locale} />
      </Row>

      <div className="border-t border-line py-10">
        <Divider label={dict.kit.divider} />
      </div>
    </div>
  );
}
