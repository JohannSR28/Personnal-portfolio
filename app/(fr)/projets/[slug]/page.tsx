import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { projectPath } from "@/lib/i18n";
import { projectMetadata } from "@/lib/metadata";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return projectMetadata("fr", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const alt = projectPath("en", slug);
  return (
    <>
      <Header locale="fr" altHref={alt} />
      <CaseStudyPage project={project} locale="fr" />
      <Footer locale="fr" altHref={alt} />
    </>
  );
}
