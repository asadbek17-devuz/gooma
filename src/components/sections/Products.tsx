"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/content/products";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale, ProductStatus } from "@/content/types";

type ProductsProps = {
  locale: Locale;
  dict: Dictionary;
};

function Status({
  status,
  label,
  className,
}: {
  status: ProductStatus;
  label: string;
  className?: string;
}) {
  return (
    <span className={cn("mono-label inline-flex items-center gap-2 text-[11px]", className)}>
      <span
        aria-hidden
        className={cn(
          "inline-block h-1.5 w-1.5 rounded-full",
          status === "faol" ? "bg-accent pulse-dot" : "bg-current",
        )}
      />
      {label}
    </span>
  );
}

export function Products({ locale, dict }: ProductsProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="border-b border-line"
    >
      <div className="wrap section">
        <div className="grid-12 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="mono-label flex items-center gap-3 text-muted">
              <span className="text-fg">{dict.products.index}</span>
              <span aria-hidden className="h-px w-7 bg-line" />
              <span>{dict.products.label}</span>
            </p>
            <h2 id="products-title" className="display display-md mt-8">
              {dict.products.title}
            </h2>
          </div>
          <p className="body-text col-span-12 mt-6 max-w-[38ch] text-muted lg:col-span-4 lg:col-start-9 lg:mt-0">
            {dict.products.intro}
          </p>
        </div>

        <ul className="mt-16 border-t border-line sm:mt-24" onMouseLeave={() => setHovered(null)}>
          {products.map((product, index) => {
            const isOpen = open === index;
            const dimmed = hovered !== null && hovered !== index;

            return (
              <li
                key={product.slug}
                onMouseEnter={() => setHovered(index)}
                className={cn(
                  "border-b border-line transition-opacity duration-300",
                  dimmed && "opacity-40",
                )}
              >
                <Link
                  href={`/${locale}/products/${product.slug}`}
                  className="group hidden grid-cols-12 items-start gap-x-4 rounded-[24px] px-6 py-8 text-fg no-underline transition-[background-color,color] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-10 lg:grid"
                >
                  <span className="mono-label col-span-1 pt-1 text-muted group-hover:text-bg/50 group-focus-visible:text-bg/50">
                    0{index + 1}
                  </span>

                  <div className="col-span-6">
                    <h3
                      className={cn(
                        "font-display text-[clamp(1.9rem,3.4vw,3.4rem)] font-semibold leading-[1] tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-6 group-focus-visible:translate-x-6",
                        product.status === "ishlab" && "text-outline-accent",
                      )}
                    >
                      {product.name[locale]}
                    </h3>

                    <p className="max-w-[52ch] pr-8 pt-4 text-[15px] leading-relaxed text-muted transition-[color,transform] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-6 group-hover:text-bg/75 group-focus-visible:translate-x-6 group-focus-visible:text-bg/75">
                      {product.tagline[locale]}
                    </p>

                    <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
                      <div className="overflow-hidden">
                        <p className="max-w-[64ch] translate-x-6 pr-8 pt-3 text-[14px] leading-relaxed text-bg/50">
                          {product.description[locale]}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-3 pt-1">
                    <Status
                      status={product.status}
                      label={dict.products.status[product.status]}
                      className="text-muted group-hover:text-bg/65 group-focus-visible:text-bg/65"
                    />
                  </div>

                  <span className="col-span-2 flex items-center justify-end gap-3">
                    <span className="mono-label text-[10px] opacity-0 transition-opacity duration-300 group-hover:text-bg/70 group-hover:opacity-100 group-focus-visible:text-bg/70 group-focus-visible:opacity-100">
                      {dict.products.view}
                    </span>
                    <span
                      aria-hidden
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-[16px] transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-[#0B0C0E] group-focus-visible:-rotate-45 group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-[#0B0C0E]"
                    >
                      →
                    </span>
                  </span>
                </Link>

                <div
                  className={cn(
                    "my-1 rounded-[20px] transition-colors duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden",
                    isOpen && "bg-fg text-bg",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`product-panel-${product.slug}`}
                    className="flex min-h-16 w-full items-center gap-3 rounded-[20px] px-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-4 sm:px-4"
                  >
                    <span className="mono-label w-7 shrink-0 text-[10px] text-muted">
                      0{index + 1}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-2">
                      <span
                        className={cn(
                          "font-display text-[clamp(1.55rem,6vw,2.4rem)] font-semibold leading-none tracking-[-0.035em]",
                          product.status === "ishlab" && "text-accent",
                        )}
                      >
                        {product.name[locale]}
                      </span>
                      <Status
                        status={product.status}
                        label={dict.products.status[product.status]}
                        className={cn("text-[10px]", isOpen ? "text-bg/60" : "text-muted")}
                      />
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "relative h-4 w-4 shrink-0 transition-transform duration-300",
                        isOpen ? "rotate-45" : "rotate-0",
                      )}
                    >
                      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                    </span>
                  </button>

                  <div
                    id={`product-panel-${product.slug}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 pb-6 sm:px-4 sm:pl-[3.75rem]">
                        <p className="max-w-[36ch] text-[15px] leading-relaxed text-bg/70">
                          {product.tagline[locale]}
                        </p>
                        <p className="mt-3 max-w-[44ch] text-[14px] leading-relaxed text-bg/50">
                          {product.description[locale]}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
                          <Link
                            href={`/${locale}/products/${product.slug}`}
                            className="pill group mono-label bg-bg px-5 text-[10px] text-fg hover:bg-accent hover:text-[#0B0C0E]"
                          >
                            {dict.products.view}
                            <span aria-hidden className="nudge">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
