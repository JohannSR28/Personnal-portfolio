import { homePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { site } from "@/lib/site";

// Pied de page vin profond, avec la signature en très grand.
export function Footer({ locale, altHref }: { locale: Locale; altHref: string }) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();
  const link = "hover:text-white";

  return (
    <footer className="mt-2.5 overflow-hidden bg-wine-950 text-sm text-on-dark-soft sm:mt-4">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href={`mailto:${site.email}`} className="font-display text-xl text-white hover:text-clay sm:text-2xl">
            {site.email}
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
            <a href={altHref} hrefLang={locale === "fr" ? "en" : "fr"} className={link}>
              {t.nav.switchLabel}
            </a>
          </div>
        </div>

        <a
          href={homePath(locale)}
          aria-label={site.name}
          className="mt-14 block select-none whitespace-nowrap font-display text-[12.4vw] font-extrabold leading-[0.8] tracking-[-0.055em] text-clay/90 transition-colors hover:text-clay min-[1400px]:text-[174px]"
        >
          Johann Sourou
        </a>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-3 border-t border-white/10 px-5 py-6 sm:px-10 lg:px-14">
        <p>
          © {year} {site.name}. {t.footer.rights}
        </p>
        <p>Montréal, QC</p>
      </div>
    </footer>
  );
}
