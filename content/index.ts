import { en, type Content } from "./en";

/** Supported locales. DE and FR fall back to English until translated. */
export const locales = ["en", "de", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Content> = {
  en,
  de: en, // TODO: translate (content/de.ts)
  fr: en, // TODO: translate (content/fr.ts)
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getContent(locale: Locale): Content {
  return dictionaries[locale] ?? en;
}

export type { Content };
