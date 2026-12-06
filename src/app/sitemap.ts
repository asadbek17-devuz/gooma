import type { MetadataRoute } from "next";
import { siteUrl } from "@/server/env";
import { locales } from "@/lib/i18n";
import { products } from "@/content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const base = siteUrl.replace(/\/$/, "");

  const staticPaths = [""];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 1,
        alternates: {
          languages: {
            uz: `${base}/uz${path}`,
            en: `${base}/en${path}`,
          },
        },
      });
    }
  }

  for (const locale of locales) {
    for (const product of products) {
      entries.push({
        url: `${base}/${locale}/products/${product.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            uz: `${base}/uz/products/${product.slug}`,
            en: `${base}/en/products/${product.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
