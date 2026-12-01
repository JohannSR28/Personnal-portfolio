import type { Viewport } from "next";
import { RootShell } from "@/components/RootShell";

// Layout racine du français, servi à la racine du site (/).
export const viewport: Viewport = { themeColor: "#8c1c33" };

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="fr">{children}</RootShell>;
}
