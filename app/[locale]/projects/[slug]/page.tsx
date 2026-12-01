import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { isLocale, projectPath } from "@/lib/i18n";
import { projectMetadata } from "@/lib/metadata";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

// Seule la langue « en » est préfixée (le français est servi par app/(fr)).
export function generateStaticParams() {
  return projects.map((p) => ({ locale: "en", slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  return isLocale(locale) ? projectMetadata(locale, slug) : {};
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  const alt = projectPath(locale === "fr" ? "en" : "fr", slug);
  return (
    <>
      <Header locale={locale} altHref={alt} />
      <CaseStudyPage project={project} locale={locale} />
      <Footer locale={locale} altHref={alt} />
    </>
  );
}
