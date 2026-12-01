import type { Viewport } from "next";
import { notFound } from "next/navigation";
import { RootShell } from "@/components/RootShell";
import { isLocale } from "@/lib/i18n";

// Layout racine des langues préfixées. Le français étant servi à la racine (app/(fr)),
// seule la langue « en » est générée ici (/en).
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export const viewport: Viewport = { themeColor: "#8c1c33" };

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "fr") notFound();
  return <RootShell locale={locale}>{children}</RootShell>;
}
