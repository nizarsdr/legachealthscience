import { en, type Content } from "./en";

/** The site is English only. The route keeps a [locale] segment; middleware serves it at "/". */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Content> = {
  en,
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getContent(locale: Locale): Content {
  return dictionaries[locale] ?? en;
}

export type { Content };
