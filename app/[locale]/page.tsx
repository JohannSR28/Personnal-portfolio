import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { homePath, isLocale } from "@/lib/i18n";
import { homeJsonLd, homeMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return isLocale(locale) ? homeMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const alt = homePath(locale === "fr" ? "en" : "fr");
  return (
    <>
      <JsonLd data={homeJsonLd(locale)} />
      <Header locale={locale} altHref={alt} />
      <HomePage locale={locale} />
      <Footer locale={locale} altHref={alt} />
    </>
  );
}
