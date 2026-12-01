import type { Metadata } from "next";
import { absoluteUrl, homePath, projectPath, type Locale } from "./i18n";
import { getDictionary } from "./dictionaries";
import { getProject } from "./projects";
import { site } from "./site";

function alternates(frPath: string, enPath: string, locale: Locale): Metadata["alternates"] {
  return {
    canonical: absoluteUrl(locale === "fr" ? frPath : enPath),
    languages: {
      "fr-CA": absoluteUrl(frPath),
      "en-CA": absoluteUrl(enPath),
      "x-default": absoluteUrl(frPath),
    },
  };
}

function base(locale: Locale, title: string, description: string, url: string): Metadata {
  return {
    metadataBase: new URL(site.siteUrl),
    title,
    description,
    authors: [{ name: site.name }],
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      alternateLocale: locale === "fr" ? "en_CA" : "fr_CA",
      title,
      description,
      url,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return {
    ...base(locale, t.meta.title, t.meta.description, absoluteUrl(homePath(locale))),
    alternates: alternates(homePath("fr"), homePath("en"), locale),
  };
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(slug);
  if (!project) return {};
  const c = project.content[locale];
  const title = `${project.name} | ${locale === "fr" ? "Étude de cas" : "Case study"} | ${site.name}`;
  return {
    ...base(locale, title, c.tagline, absoluteUrl(projectPath(locale, slug))),
    alternates: alternates(projectPath("fr", slug), projectPath("en", slug), locale),
  };
}

// Données structurées (JSON-LD) pour la page d'accueil.
export function homeJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: t.meta.description,
    url: absoluteUrl(homePath(locale)),
    email: site.email,
    areaServed: "CA",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Montréal",
      addressRegion: "QC",
      addressCountry: "CA",
    },
    founder: {
      "@type": "Person",
      name: site.name,
      jobTitle: locale === "fr" ? "Développeur full stack" : "Full stack developer",
      sameAs: [site.linkedin, site.github],
    },
  };
}
