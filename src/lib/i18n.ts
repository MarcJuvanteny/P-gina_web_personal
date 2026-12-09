export const LOCALES = ["en", "ca", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/** English ships first; CA / ES are already in the data, waiting for routing. */
export const DEFAULT_LOCALE: Locale = "en";

export type Localized = Record<Locale, string>;
