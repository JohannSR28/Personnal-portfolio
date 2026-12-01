import { homePath, type Locale } from "./i18n";

// Ancres des sections de la page d'accueil, par langue.
export const sectionIds = {
  fr: {
    offers: "offres",
    projects: "projets",
    process: "methode",
    about: "a-propos",
    faq: "faq",
    contact: "contact",
  },
  en: {
    offers: "services",
    projects: "projects",
    process: "process",
    about: "about",
    faq: "faq",
    contact: "contact",
  },
} as const;

export type SectionKey = keyof (typeof sectionIds)["fr"];

export function sectionHref(locale: Locale, key: SectionKey) {
  return `${homePath(locale)}#${sectionIds[locale][key]}`;
}
