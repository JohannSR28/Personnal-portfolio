import { homePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { sectionHref, type SectionKey } from "@/lib/sections";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { MenuPanel } from "./MenuPanel";

const navKeys: SectionKey[] = ["offers", "projects", "process", "about", "faq", "contact"];

// En-tête flottant : deux pastilles (logo à gauche, menu à droite) qui restent lisibles sur tous les fonds.
export function Header({ locale, altHref }: { locale: Locale; altHref: string }) {
  const t = getDictionary(locale);
  const links = navKeys.map((key) => ({ href: sectionHref(locale, key), label: t.nav[key] }));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-5 pt-5 sm:px-10 sm:pt-7 lg:pl-24 lg:pr-14">
        <div className="pointer-events-auto">
          <Logo href={homePath(locale)} />
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center rounded-full bg-wine-950 px-5 text-sm font-semibold text-white shadow-[0_4px_18px_-6px_rgba(21,6,8,0.45)] transition-colors hover:bg-accent sm:inline-flex"
          >
            {t.nav.cta}
          </a>
          <MenuPanel
            locale={locale}
            labels={{ menu: t.nav.menu, close: t.nav.close, elsewhere: t.nav.elsewhere, cta: t.nav.cta }}
            links={links}
            altHref={altHref}
            resources={[
              { href: site.linkedin, label: "LinkedIn" },
              { href: site.github, label: "GitHub" },
              { href: `mailto:${site.email}`, label: site.email },
            ]}
            bookingUrl={site.bookingUrl}
          />
        </div>
      </div>
    </header>
  );
}
