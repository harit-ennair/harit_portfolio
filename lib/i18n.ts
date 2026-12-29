export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];

/** English lives at the root; the other languages have their own folder (/fr/, /ar/). */
export const translatedLocales = locales.filter((locale) => locale !== "en");

export const languages: Record<Locale, { name: string; short: string; dir: "ltr" | "rtl"; og: string }> = {
  en: { name: "English", short: "EN", dir: "ltr", og: "en_US" },
  fr: { name: "Français", short: "FR", dir: "ltr", og: "fr_FR" },
  ar: { name: "العربية", short: "ع", dir: "rtl", og: "ar_MA" },
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** `path` starts with a slash and has no language: "/" or "/work/<slug>/". */
export const localePath = (locale: Locale, path: string) => (locale === "en" ? path : `/${locale}${path}`);

/** Canonical and hreflang links for one page. */
export const alternates = (locale: Locale, path: string) => ({
  canonical: localePath(locale, path),
  languages: { ...Object.fromEntries(locales.map((item) => [item, localePath(item, path)])), "x-default": path },
});

/** Replaces {name} placeholders. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
