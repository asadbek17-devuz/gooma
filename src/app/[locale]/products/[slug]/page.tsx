import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { LoopLink } from "@/components/ui/LoopLink";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getProduct, products } from "@/content/products";
import type { Locale } from "@/content/types";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug })),
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const product = getProduct(slug);
  if (!product) return {};
  const locale: Locale = raw;

  return {
    title: product.name[locale],
    description: product.tagline[locale],
    alternates: {
      canonical: `/${locale}/products/${product.slug}`,
      languages: {
        uz: `/uz/products/${product.slug}`,
        en: `/en/products/${product.slug}`,
      },
    },
    openGraph: {
      title: product.name[locale],
      description: product.tagline[locale],
      url: `/${locale}/products/${product.slug}`,
      images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "Gooma" }],
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const name = product.name[locale];
  const index = products.findIndex((item) => item.slug === product.slug);

  return (
    <article className="border-b border-line">
      <div className="wrap py-14 sm:py-20">
        <LoopLink href={`/${locale}#products`} className="mono-label text-[11px]">
          ← {dict.productPage.back}
        </LoopLink>

        <div className="mt-12 grid-12 lg:mt-20">
          <div className="col-span-12 lg:col-span-8">
            <Reveal>
              <p className="mono-label flex items-center gap-3 text-muted">
                <span className="text-fg">
                  {dict.productPage.indexLabel} 0{index + 1}
                </span>
                <span aria-hidden className="h-px w-7 bg-line" />
                <Badge status={product.status} locale={locale} />
              </p>
              <h1 className="display display-md mt-7 max-w-[14ch]">{name}</h1>
              <p className="body-text mt-6 max-w-[46ch] text-muted">
                {product.tagline[locale]}
              </p>
            </Reveal>
          </div>

          <aside className="col-span-12 mt-12 lg:col-span-4 lg:col-start-9 lg:mt-0">
            <Reveal delay={0.08}>
              <dl className="border-t border-line">
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="mono-label text-[10px] text-muted">
                    {dict.productPage.status}
                  </dt>
                  <dd>
                    <Badge status={product.status} locale={locale} />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="mono-label text-[10px] text-muted">
                    {dict.productPage.visit}
                  </dt>
                  <dd className="text-right">
                    {product.siteUrl ? (
                      <a
                        href={product.siteUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-[14px] font-medium underline-offset-4 hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        {dict.productPage.visit} ↗
                      </a>
                    ) : (
                      <span className="mono-label text-[10px] text-muted">
                        {dict.productPage.visitSoon}
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
              {!product.siteUrl ? (
                <p className="mono-label mt-3 text-[9px] leading-relaxed text-muted">
                  {dict.productPage.soonNote}
                </p>
              ) : null}
            </Reveal>
          </aside>
        </div>

        <Divider className="mt-20" />

        <div className="mt-16 grid-12 gap-y-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 className="mono-label text-[10px] text-muted">{dict.productPage.what}</h2>
            <p className="body-text mt-5 text-fg/90">{product.description[locale]}</p>
          </Reveal>

          <Reveal delay={0.06} className="col-span-12 lg:col-span-4 lg:col-start-6">
            <h2 className="mono-label text-[10px] text-muted">{dict.productPage.audience}</h2>
            <p className="body-text mt-5 text-fg/90">{product.audience[locale]}</p>
          </Reveal>

          <Reveal delay={0.12} className="col-span-12 lg:col-span-3 lg:col-start-10">
            <h2 className="mono-label text-[10px] text-muted">
              {dict.productPage.highlights}
            </h2>
            <ul className="mt-5 flex flex-col">
              {product.highlights[locale].map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-b border-line py-3 text-[14px]"
                >
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
