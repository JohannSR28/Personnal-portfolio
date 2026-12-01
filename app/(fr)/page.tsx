import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { homePath } from "@/lib/i18n";
import { homeJsonLd, homeMetadata } from "@/lib/metadata";

export const metadata = homeMetadata("fr");

export default function Page() {
  const alt = homePath("en");
  return (
    <>
      <JsonLd data={homeJsonLd("fr")} />
      <Header locale="fr" altHref={alt} />
      <HomePage locale="fr" />
      <Footer locale="fr" altHref={alt} />
    </>
  );
}
