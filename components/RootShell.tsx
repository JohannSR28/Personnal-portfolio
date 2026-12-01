import { Bricolage_Grotesque, Inter } from "next/font/google";
import type { Locale } from "@/lib/i18n";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Police d'affichage : une grotesque expressive pour les titres.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

// Structure <html>/<body> partagée par les deux layouts racine (FR et EN).
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale === "fr" ? "fr-CA" : "en-CA"} className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
