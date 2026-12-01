import { site } from "./site";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

// Le français est servi à la racine (/), l'anglais sous /en.
export function homePath(locale: Locale) {
  return locale === "fr" ? "/" : "/en";
}

export function projectPath(locale: Locale, slug: string) {
  return locale === "fr" ? `/projets/${slug}` : `/en/projects/${slug}`;
}

export function absoluteUrl(path: string) {
  return path === "/" ? `${site.siteUrl}/` : `${site.siteUrl}${path}`;
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
