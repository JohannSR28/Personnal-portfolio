"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type Link = { href: string; label: string };

type Props = {
  locale: Locale;
  labels: { menu: string; close: string; elsewhere: string; cta: string };
  links: Link[];
  resources: Link[];
  altHref: string;
  bookingUrl: string;
};

function DotsIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      {open ? (
        <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <g fill="currentColor">
          <circle cx="4" cy="4" r="1.6" />
          <circle cx="12" cy="4" r="1.6" />
          <circle cx="4" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
        </g>
      )}
    </svg>
  );
}

// Menu en panneau sombre, identique sur ordinateur et sur mobile.
export function MenuPanel({ locale, labels, links, resources, altHref, bookingUrl }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 items-center gap-2.5 rounded-full bg-white/95 px-5 text-sm font-semibold text-ink shadow-[0_4px_18px_-6px_rgba(21,6,8,0.35)] backdrop-blur transition-colors hover:bg-white"
      >
        <DotsIcon open={open} />
        {open ? labels.close : labels.menu}
      </button>

      {open && (
        <div
          id="site-menu"
          className="absolute right-0 top-[calc(100%+10px)] w-[min(86vw,340px)] origin-top-right rounded-[22px] bg-wine-950 p-6 text-white shadow-[0_30px_60px_-20px_rgba(21,6,8,0.6)]"
        >
          <nav aria-label={labels.menu} className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="py-1.5 font-display text-[28px] leading-tight tracking-[-0.02em] text-white transition-colors hover:text-clay"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-on-dark-soft">{labels.elsewhere}</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm">
              {resources.map((r) => (
                <li key={r.href}>
                  <a
                    href={r.href}
                    {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="break-all text-white/85 hover:text-white"
                  >
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm">
            <p className="flex gap-1.5" aria-label="Langue / Language">
              {locale === "fr" ? (
                <>
                  <span className="font-semibold text-white">FR</span>
                  <span className="text-white/40">/</span>
                  <a href={altHref} hrefLang="en" className="text-white/60 hover:text-white">
                    EN
                  </a>
                </>
              ) : (
                <>
                  <a href={altHref} hrefLang="fr" className="text-white/60 hover:text-white">
                    FR
                  </a>
                  <span className="text-white/40">/</span>
                  <span className="font-semibold text-white">EN</span>
                </>
              )}
            </p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-semibold text-accent hover:bg-clay-soft"
            >
              {labels.cta} →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
