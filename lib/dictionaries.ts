import "server-only";

const dictionaries: Record<string, () => Promise<Record<string, string>>> = {
  es: () => import("@/dictionaries/es.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
};

export type Locale = keyof typeof dictionaries;

export function hasLocale(lang: string): lang is Locale {
  return lang in dictionaries;
}

export async function getDictionary(lang: Locale) {
  return dictionaries[lang]();
}
