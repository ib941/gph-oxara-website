export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "ar";
}
