import type { Metadata } from "next";
import Link from "next/link";
import { RootShell } from "@/components/RootShell";
import { LogoMark } from "@/components/Logo";
import { Poster } from "@/components/Poster";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: "Page introuvable | Page not found",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootShell locale="fr">
      <main className="p-2.5 sm:p-4">
        <Poster className="flex min-h-[calc(100svh-1.25rem)] flex-col justify-end px-6 pb-14 pt-24 sm:min-h-[calc(100svh-2rem)] sm:px-14">
          <LogoMark className="h-12 w-12" />
          <h1 className="mt-8 font-display text-[4rem] font-extrabold leading-[0.9] tracking-[-0.05em] text-white sm:text-[8rem]">
            404
          </h1>
          <p className="mt-4 text-xl text-white/85">
            Page introuvable. / This page doesn&apos;t exist.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-white px-6 py-3.5 font-semibold text-accent hover:bg-clay-soft">
              Retour à l&apos;accueil
            </Link>
            <Link href="/en" className="rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white hover:border-white/70">
              English home
            </Link>
          </div>
        </Poster>
      </main>
    </RootShell>
  );
}
