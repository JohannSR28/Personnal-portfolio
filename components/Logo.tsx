import Link from "next/link";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#8c1c33" />
      <text
        x="20"
        y="26.5"
        textAnchor="middle"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontSize="17"
        fontWeight="800"
        letterSpacing="-0.5"
        fill="#eecbcb"
      >
        JS
      </text>
    </svg>
  );
}

// Logo dans une pastille : lisible sur l'en-tête bordeaux comme sur les fonds clairs.
export function Logo({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 font-semibold tracking-tight text-ink shadow-[0_4px_18px_-6px_rgba(21,6,8,0.35)] backdrop-blur"
    >
      <LogoMark />
      <span className="whitespace-nowrap font-display text-[16px]">Johann Sourou</span>
    </Link>
  );
}
