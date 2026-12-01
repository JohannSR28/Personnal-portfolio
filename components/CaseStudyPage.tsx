import { projectPath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { projects, type Project } from "@/lib/projects";
import { sectionHref } from "@/lib/sections";
import { site } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { ProjectGallery, ProjectVisual } from "./ProjectVisual";
import { Container } from "./HomePage";
import { Poster } from "./Poster";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-ink/15 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
      <h2 className="font-display text-[1.7rem] font-medium leading-tight tracking-[-0.025em]">{title}</h2>
      <div className="text-[17px] leading-relaxed text-body">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyPage({ project, locale }: { project: Project; locale: Locale }) {
  const t = getDictionary(locale);
  const c = project.content[locale];
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      {/* En haut : affiche bordeaux avec le nom du projet, une ligne et un bouton */}
      <section className="p-2.5 sm:p-4">
        <Poster className="px-6 pb-40 pt-36 sm:px-14 sm:pb-56 sm:pt-44">
          <div className="mx-auto max-w-[1200px]">
            <p className="font-display text-sm tracking-[0.2em] text-clay">
              {String(index + 1).padStart(2, "0")} — {t.nav.caseStudy}
            </p>
            <h1 className="mt-4 font-display text-[3.4rem] font-extrabold leading-[0.92] tracking-[-0.05em] text-white sm:text-[6rem] lg:text-[7.5rem]">
              {project.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">{c.tagline}</p>
            <ButtonLink href={project.demoUrl ?? site.bookingUrl} external variant="light" size="lg" className="mt-9">
              {project.demoUrl ? t.projects.demo : t.nav.cta}
            </ButtonLink>
          </div>
        </Poster>
      </section>

      <Container className="-mt-32 sm:-mt-44">
        <div className="relative mx-auto max-w-5xl">
          <ProjectVisual project={project} locale={locale} priority />
        </div>
      </Container>

      <Container className="py-20">
        <div className="mx-auto max-w-5xl">
          <Block title={t.projects.problem}>
            <p>{c.problem}</p>
          </Block>

          <Block title={t.caseStudy.features}>
            <List items={c.features} />
          </Block>

          {c.highlights && (
            <Block title={t.caseStudy.highlights}>
              <List items={c.highlights} />
            </Block>
          )}

          {c.numbers && (
            <Block title={t.caseStudy.numbers}>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {c.numbers.map((n, i) => (
                  <div
                    key={n.label}
                    className={`rounded-[22px] p-5 ${i === 0 ? "bg-accent text-white" : "bg-surface-card"}`}
                  >
                    <dt className="sr-only">{n.label}</dt>
                    <dd className={`font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.04em] ${i === 0 ? "text-white" : "text-ink"}`}>
                      {n.value}
                    </dd>
                    <dd className={`mt-2 text-sm ${i === 0 ? "text-white/85" : "text-muted"}`}>{n.label}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}

          <Block title={t.projects.stack}>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </Block>

          <Block title={t.projects.role}>
            <p>{c.role}</p>
          </Block>

          {c.underTheHood && (
            <section className="grain relative mt-8 overflow-hidden rounded-[28px] bg-wine-950 p-8 text-white sm:p-12">
              <h2 className="font-display text-[2.2rem] font-extrabold tracking-[-0.04em] text-white sm:text-[2.8rem]">
                {t.caseStudy.underTheHood}
              </h2>
              <p className="mt-2 text-on-dark-soft">{t.caseStudy.underTheHoodText}</p>
              <ol className="mt-9 grid gap-x-10 gap-y-6 md:grid-cols-2">
                {c.underTheHood.map((item, i) => (
                  <li key={item} className="flex gap-4 border-t border-white/10 pt-5 text-[15px] leading-relaxed text-white/90">
                    <span className="font-display text-sm text-clay">{String(i + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </Container>

      <Container className="pb-24">
        <div className="mx-auto max-w-5xl">
          <ProjectGallery project={project} locale={locale} />
        </div>
      </Container>

      {/* Appel à l'action + projet suivant */}
      <section className="px-2.5 sm:px-4">
        <Poster shapes="soft" className="px-6 py-16 sm:px-14 sm:py-24">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="max-w-xl font-display text-[2.4rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-[3.6rem]">
                {t.caseStudy.ctaTitle}
              </h2>
              <p className="mt-4 text-lg text-white/85">{t.caseStudy.ctaText}</p>
            </div>
            <ButtonLink href={site.bookingUrl} external variant="light" size="lg" className="shrink-0">
              {t.contact.cta}
            </ButtonLink>
          </div>
        </Poster>
      </section>

      <Container className="flex flex-wrap items-center justify-between gap-6 py-14">
        <a href={sectionHref(locale, "projects")} className="text-[15px] font-medium text-muted hover:text-ink">
          ← {t.caseStudy.back}
        </a>
        <a href={projectPath(locale, next.slug)} className="group text-right">
          <span className="block text-sm text-muted">{t.caseStudy.next}</span>
          <span className="font-display text-[2rem] font-medium tracking-[-0.03em] text-ink transition-colors group-hover:text-accent sm:text-[2.6rem]">
            {next.name} →
          </span>
        </a>
      </Container>
    </main>
  );
}
