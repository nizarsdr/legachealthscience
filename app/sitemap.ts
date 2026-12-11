import type { MetadataRoute } from "next";
import { en } from "@/content/en";
import { locales } from "@/content";

/** One URL per locale, each listing its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = en.meta.siteUrl;
  const languages = Object.fromEntries(locales.map((l) => [l, `${base}/${l}`]));
  return locales.map((l) => ({
    url: `${base}/${l}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.8,
    alternates: { languages },
  }));
}
