import type { MetadataRoute } from "next";
import { absoluteUrl, homePath, projectPath } from "@/lib/i18n";
import { projects } from "@/lib/projects";

export const dynamic = "force-static";

function entry(frPath: string, enPath: string, priority: number): MetadataRoute.Sitemap {
  const languages = { "fr-CA": absoluteUrl(frPath), "en-CA": absoluteUrl(enPath) };
  return [
    { url: absoluteUrl(frPath), priority, alternates: { languages } },
    { url: absoluteUrl(enPath), priority, alternates: { languages } },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry(homePath("fr"), homePath("en"), 1),
    ...projects.flatMap((p) => entry(projectPath("fr", p.slug), projectPath("en", p.slug), 0.7)),
  ];
}
