/* eslint-disable @next/next/no-img-element -- export statique : images servies telles quelles */
import { projectPath, type Locale } from "@/lib/i18n";
import type { Project, ProjectImage } from "@/lib/projects";
import { projects } from "@/lib/projects";

function Img({ image, locale, priority = false, className = "" }: { image: ProjectImage; locale: Locale; priority?: boolean; className?: string }) {
  return (
    <img
      src={image.src}
      alt={image.alt[locale]}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}

// Écrin sombre arrondi autour d'une vraie capture d'écran.
export function DarkFrame({
  image,
  locale,
  priority = false,
}: {
  image: ProjectImage;
  locale: Locale;
  priority?: boolean;
}) {
  return (
    <figure className="rounded-[24px] bg-wine-950 p-3 shadow-[0_40px_80px_-40px_rgba(21,6,8,0.7)] sm:rounded-[32px] sm:p-6">
      <Img
        image={image}
        locale={locale}
        priority={priority}
        className="h-auto w-full rounded-[12px] sm:rounded-[16px]"
      />
    </figure>
  );
}

function PhoneVideo({ project, locale }: { project: Project; locale: Locale }) {
  const video = project.video!;
  return (
    <div className="flex items-center justify-center rounded-[24px] bg-wine-950 px-6 py-8 shadow-[0_40px_80px_-40px_rgba(21,6,8,0.7)] sm:rounded-[32px] sm:py-12">
      <div className="h-[420px] overflow-hidden rounded-[2rem] border-[7px] border-[#2b1418] bg-black sm:h-[520px]">
        <video
          className="h-full w-auto"
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={project.images[0]?.alt[locale] ?? project.name}
        />
      </div>
    </div>
  );
}

// Aperçu principal d'un projet : la vidéo si elle existe, sinon la première capture.
export function ProjectVisual({
  project,
  locale,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  priority?: boolean;
}) {
  if (project.video) return <PhoneVideo project={project} locale={locale} />;
  return <DarkFrame image={project.images[0]} locale={locale} priority={priority} />;
}

// Galerie des captures d'une étude de cas (hors aperçu principal).
export function ProjectGallery({ project, locale }: { project: Project; locale: Locale }) {
  const rest = project.video ? project.images : project.images.slice(1);
  if (rest.length === 0) return null;

  return (
    <div className={`grid items-start gap-6 ${rest.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"}`}>
      {rest.map((img, i) => (
        <figure
          key={img.src}
          className={`overflow-hidden rounded-[20px] border border-line bg-white p-2 shadow-[0_20px_50px_-30px_rgba(21,6,8,0.45)] transition-transform duration-300 hover:rotate-0 ${
            i % 2 === 0 ? "md:-rotate-1" : "md:rotate-1"
          }`}
        >
          <Img image={img} locale={locale} className="h-auto w-full rounded-[14px]" />
        </figure>
      ))}
    </div>
  );
}

// Éventail de captures inclinées, en arc (transition entre l'en-tête et la suite).
export function ScreenshotFan({ locale }: { locale: Locale }) {
  const picks: { slug: string; index: number }[] = [
    { slug: "jobtrack-ai", index: 1 },
    { slug: "tactorelia", index: 1 },
    { slug: "jobtrack-ai", index: 0 },
    { slug: "tactorelia", index: 0 },
    { slug: "cafe-sans-fil", index: 0 },
    { slug: "jobtrack-ai", index: 2 },
    { slug: "jobtrack-ai", index: 5 },
  ];
  const cards = picks
    .map(({ slug, index }) => {
      const project = projects.find((p) => p.slug === slug);
      const image = project?.images[index];
      return project && image ? { project, image } : null;
    })
    .filter((c): c is { project: Project; image: ProjectImage } => c !== null);

  const mid = (cards.length - 1) / 2;

  return (
    <div className="relative h-[230px] overflow-hidden sm:h-[330px]">
      <ul className="absolute left-1/2 top-6 flex -translate-x-1/2 items-start">
        {cards.map(({ project, image }, i) => {
          const d = i - mid;
          const rotate = d * 7;
          const lift = Math.pow(Math.abs(d), 1.7) * 16;
          return (
            <li
              key={`${image.src}-${i}`}
              className="-mx-3 shrink-0 sm:-mx-4"
              style={{ zIndex: 20 - Math.round(Math.abs(d) * 2) }}
            >
              <a
                href={projectPath(locale, project.slug)}
                className="block w-[170px] overflow-hidden rounded-[18px] bg-white shadow-[0_24px_40px_-22px_rgba(21,6,8,0.55)] transition-transform duration-300 ease-out hover:!translate-y-[-12px] hover:!rotate-0 sm:w-[260px] sm:rounded-[22px]"
                style={{ transform: `translateY(${lift}px) rotate(${rotate}deg)` }}
              >
                <Img image={image} locale={locale} className="aspect-[4/3] h-auto w-full object-cover object-top" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
