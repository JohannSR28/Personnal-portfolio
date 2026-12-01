/* eslint-disable @next/next/no-img-element -- export statique : images servies telles quelles */
import { projectPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { getProject, projects } from "@/lib/projects";
import { sectionIds } from "@/lib/sections";
import { site } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { ProjectVisual, ScreenshotFan } from "./ProjectVisual";
import { ContactForm } from "./ContactForm";
import { AboutPhoto } from "./AboutPhoto";
import { BrushUnderline, Poster } from "./Poster";
import { MontrealClock } from "./MontrealClock";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

// Titre de section éditorial : grand, léger, centré.
export const h2Class =
  "font-display text-[2.3rem] font-normal leading-[1.02] tracking-[-0.035em] sm:text-[3.2rem] lg:text-[4rem]";

export function SectionTitle({ title, text, align = "center" }: { title: string; text?: string; align?: "center" | "left" }) {
  return (
    <div className={`mb-14 max-w-3xl sm:mb-20 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <h2 className={h2Class}>{title}</h2>
      {text ? <p className="mt-5 text-lg text-muted">{text}</p> : null}
    </div>
  );
}

function Check({ onDark = false }: { onDark?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`mt-0.5 h-5 w-5 shrink-0 ${onDark ? "text-clay" : "text-accent"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const section = "py-24 sm:py-32";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const ids = sectionIds[locale];
  const previews = ["tactorelia", "jobtrack-ai"].map((slug) => getProject(slug)!);

  return (
    <main>
      {/* ───────── En-tête « affiche » ───────── */}
      <section className="p-2.5 sm:p-4">
        <Poster className="flex min-h-[calc(100svh-1.25rem)] flex-col sm:min-h-[calc(100svh-2rem)]">
          {/* Bande latérale : heure de Montréal et monogramme */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-14 flex-col items-center justify-between border-r border-white/15 bg-wine-900/20 py-8 lg:flex"
          >
            <span className="mt-20 rounded-sm border border-white/50 px-1 py-2 text-[11px] font-medium tracking-[0.12em] text-white/80 [writing-mode:vertical-rl] rotate-180">
              <MontrealClock />
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 font-display text-[11px] font-semibold tracking-wide">
              JS
            </span>
          </div>

          {/* Aperçus de projets, en haut au centre */}
          <div className="absolute left-1/2 top-7 hidden -translate-x-1/2 gap-3 xl:flex">
            {previews.map((p) => (
              <a
                key={p.slug}
                href={projectPath(locale, p.slug)}
                className="flex w-[290px] items-center gap-3 rounded-xl bg-wine-900/45 p-2 pr-4 backdrop-blur-md transition-colors hover:bg-wine-900/65"
              >
                <img
                  src={p.images[0].src}
                  alt=""
                  width={p.images[0].width}
                  height={p.images[0].height}
                  className="h-14 w-16 shrink-0 rounded-md object-cover object-top"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{p.name}</span>
                  <span className="block truncate text-xs text-white/70">{t.nav.caseStudy} →</span>
                </span>
              </a>
            ))}
          </div>

          {/* Contenu principal, en bas à gauche */}
          <div className="relative mt-auto px-5 pb-8 pt-32 sm:px-10 sm:pb-12 lg:pl-24 lg:pr-14 lg:pb-14">
            <span className="inline-block -rotate-3 rounded-md bg-clay px-3 py-1 text-sm font-semibold text-wine-900">
              {t.hero.tag}
            </span>
            <h1 className="mt-5 max-w-[15ch] font-display text-[2.9rem] font-extrabold leading-[0.95] tracking-[-0.045em] text-white drop-shadow-[0_6px_30px_rgba(21,6,8,0.35)] sm:text-[4.6rem] lg:text-[6.4rem]">
              {t.hero.titleStart}
              <span className="relative inline-block whitespace-nowrap">
                {t.hero.titleMark}
                <BrushUnderline className="text-clay" />
              </span>
              {t.hero.titleEnd}
            </h1>
            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="max-w-md text-lg text-white/85 sm:text-xl">{t.hero.text}</p>
                <ButtonLink href={site.bookingUrl} external variant="light" size="lg" className="mt-7">
                  {t.hero.cta}
                </ButtonLink>
              </div>
              <a
                href={`mailto:${site.email}`}
                className="break-all text-base font-semibold text-white/90 underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </div>
          </div>
        </Poster>
      </section>

      {/* ───────── Accroche + éventail de captures ───────── */}
      <section className="pt-24 sm:pt-32">
        <Container className="text-center">
          <p className="text-[15px] text-muted">{t.intro.eyebrow}</p>
          <p className="mx-auto mt-5 max-w-3xl font-display text-[2.2rem] leading-[1.05] tracking-[-0.035em] text-ink sm:text-[3.4rem] lg:text-[4.2rem]">
            {t.intro.line1}
            <br />
            <span className="text-accent">{t.intro.line2}</span>
          </p>
          <p className="mt-8 text-sm text-muted">{t.intro.scroll} ↓</p>
        </Container>
        <div className="mt-10">
          <ScreenshotFan locale={locale} />
        </div>
      </section>

      {/* ───────── Offres ───────── */}
      <section id={ids.offers} className={section}>
        <Container>
          <SectionTitle title={t.offers.title} text={t.offers.text} />
          <div className="grid gap-5 lg:grid-cols-2">
            {t.offers.items.map((o) => {
              const dark = o.featured;
              return (
                <article
                  key={o.id}
                  className={`relative flex flex-col overflow-hidden rounded-[28px] p-8 sm:p-11 ${
                    dark ? "grain bg-wine-900 text-white" : "border border-line bg-white"
                  }`}
                >
                  <p className={`text-sm font-medium ${dark ? "text-clay" : "text-accent"}`}>{o.audience}</p>
                  <h3
                    className={`mt-4 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.025em] sm:text-[2.2rem] ${
                      dark ? "text-white" : ""
                    }`}
                  >
                    {o.title}
                  </h3>
                  <ul className="mt-8 flex flex-col gap-3">
                    {o.features.map((f) => (
                      <li key={f} className={`flex gap-3 ${dark ? "text-white/90" : "text-body"}`}>
                        <Check onDark={dark} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <div className={`border-t pt-7 ${dark ? "border-white/10" : "border-line"}`}>
                      <p className={`font-display text-[2.2rem] font-semibold tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`}>
                        {o.price}
                      </p>
                      <p className={`mt-1 text-sm ${dark ? "text-on-dark-soft" : "text-muted"}`}>{o.terms}</p>
                      <ButtonLink
                        href={site.bookingUrl}
                        external
                        variant={dark ? "light" : "secondary"}
                        size="lg"
                        className="mt-7 w-full sm:w-auto"
                      >
                        {o.cta}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── Projets ───────── */}
      <section id={ids.projects} className={`bg-surface-soft ${section}`}>
        <Container>
          <SectionTitle title={t.projects.title} text={t.projects.text} />
          <div className="flex flex-col gap-28 sm:gap-36">
            {projects.map((p, i) => {
              const c = p.content[locale];
              return (
                <article key={p.slug}>
                  <div className="mx-auto max-w-2xl text-center">
                    <p className="font-display text-sm tracking-[0.2em] text-muted">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 font-display text-[2.8rem] font-normal leading-none tracking-[-0.04em] sm:text-[4rem]">
                      {p.name}
                    </h3>
                    <p className="mt-6 text-lg leading-relaxed text-body sm:text-xl">{c.tagline}</p>

                    {/* Pastille : stack en bref + action */}
                    <div className="mx-auto mt-8 max-w-md rounded-[26px] bg-white p-1.5 shadow-[0_10px_30px_-18px_rgba(21,6,8,0.35)]">
                      <p className="px-4 py-2.5 text-[13px] text-muted">{p.stack.slice(0, 4).map((s) => s.replace(/ \(.*\)$/, "")).join("  /  ")}</p>
                      <a
                        href={projectPath(locale, p.slug)}
                        className="flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-accent"
                      >
                        {t.projects.caseStudy} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                    {p.demoUrl || p.codeUrl ? (
                      <p className="mt-4 flex justify-center gap-5 text-sm font-medium">
                        {p.demoUrl && (
                          <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
                            {t.projects.demo} ↗
                          </a>
                        )}
                        {p.codeUrl && (
                          <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
                            {t.projects.code} ↗
                          </a>
                        )}
                      </p>
                    ) : null}
                  </div>

                  <div className="mx-auto mt-12 max-w-5xl">
                    <ProjectVisual project={p} locale={locale} />
                  </div>

                  <dl className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      [t.projects.problem, c.problem],
                      [t.projects.built, c.built],
                      [t.projects.role, c.role],
                      [t.projects.stack, p.stack.join(" · ")],
                    ].map(([label, value]) => (
                      <div key={label} className="border-t border-ink/15 pt-4">
                        <dt className="text-sm font-semibold text-ink">{label}</dt>
                        <dd className="mt-2 text-[15px] leading-relaxed text-body">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── Méthode ───────── */}
      <section id={ids.process} className={section}>
        <Container>
          <SectionTitle title={t.process.title} text={t.process.text} />
          <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((s, i) => (
              <li key={s.title} className="group">
                <span className="block font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-clay transition-colors duration-300 group-hover:text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-body">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ───────── Garanties (affiche) ───────── */}
      <section className="px-2.5 sm:px-4">
        <Poster shapes="soft" className="px-6 py-20 sm:px-14 sm:py-28">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="max-w-2xl font-display text-[2.5rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-[4rem]">
              {t.guarantees.title}
            </h2>
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {t.guarantees.items.map((g, i) => (
                <div key={g.title} className="border-t border-white/25 pt-6">
                  <p className="font-display text-sm text-clay">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.02em] text-white">{g.title}</h3>
                  <p className="mt-3 text-white/80">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Poster>
      </section>

      {/* ───────── À propos ───────── */}
      <section id={ids.about} className={section}>
        <Container className="grid items-center gap-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-20">
          <div className="relative mx-auto w-full max-w-sm -rotate-2">
            <div className="rounded-[26px] bg-white p-2.5 shadow-[0_30px_60px_-30px_rgba(21,6,8,0.5)]">
              <AboutPhoto alt={t.about.photoAlt} />
            </div>
            <span className="absolute -right-3 -top-4 rotate-6 rounded-md bg-accent px-3 py-1 text-sm font-semibold text-white">
              {t.hero.tag}
            </span>
          </div>
          <div>
            <h2 className={h2Class}>{t.about.title}</h2>
            <div className="mt-7 flex flex-col gap-4 text-lg leading-relaxed text-body">
              {t.about.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                LinkedIn ↗
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                GitHub ↗
              </a>
              <a href={site.cv[locale]} target="_blank" rel="noopener noreferrer" className="text-muted underline-offset-4 hover:underline">
                {t.about.cv}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id={ids.faq} className={`bg-surface-soft ${section}`}>
        <Container className="max-w-3xl">
          <SectionTitle title={t.faq.title} />
          <div className="flex flex-col gap-3">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group rounded-[22px] bg-white px-6 py-5 shadow-[0_8px_24px_-18px_rgba(21,6,8,0.35)] open:shadow-[0_16px_40px_-24px_rgba(21,6,8,0.45)]">
                <summary className="flex cursor-pointer items-center justify-between gap-6 font-display text-lg font-medium tracking-[-0.01em] text-ink sm:text-xl">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-clay-soft text-lg leading-none text-accent transition-transform duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-white"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-12 text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── Contact (affiche) ───────── */}
      <section id={ids.contact} className="p-2.5 sm:p-4">
        <Poster shapes="soft" className="px-6 py-20 sm:px-14 sm:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="font-display text-[2.8rem] font-extrabold leading-[0.95] tracking-[-0.045em] text-white sm:text-[4.4rem]">
                {t.contact.title}
              </h2>
              <p className="mt-6 max-w-md text-lg text-white/85">{t.contact.text}</p>
              <ButtonLink href={site.bookingUrl} external variant="light" size="lg" className="mt-9">
                {t.contact.cta}
              </ButtonLink>
              <p className="mt-9 text-white/80">
                {t.contact.emailLabel}{" "}
                <a href={`mailto:${site.email}`} className="break-all font-semibold text-white underline underline-offset-4">
                  {site.email}
                </a>
              </p>
            </div>
            <div className="rounded-[26px] bg-white p-6 text-body shadow-[0_40px_80px_-40px_rgba(21,6,8,0.7)] sm:p-9">
              <h3 className="mb-6 font-display text-2xl font-medium tracking-[-0.02em]">{t.contact.formTitle}</h3>
              <ContactForm labels={t.contact} accessKey={site.web3formsKey} />
            </div>
          </div>
        </Poster>
      </section>
    </main>
  );
}
