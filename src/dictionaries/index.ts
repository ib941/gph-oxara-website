import { en, type Dictionary } from "./en";
import { ar } from "./ar";
import type { Locale } from "@/lib/i18n";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ar,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}
