import type { ReactNode } from "react";

// Surface « affiche » bordeaux : dégradé, formes floues qui dérivent lentement et grain.
// Utilisée pour l'en-tête, les garanties, le contact et le haut des études de cas.
export function Poster({
  children,
  className = "",
  shapes = "hero",
}: {
  children: ReactNode;
  className?: string;
  shapes?: "hero" | "soft";
}) {
  return (
    <div
      className={`grain relative isolate overflow-hidden rounded-[28px] bg-accent text-white sm:rounded-[36px] ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(120% 90% at 78% 30%, #d0244f 0%, #a51a3d 28%, #7a1730 55%, #3a0f18 100%)",
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {shapes === "hero" ? (
          <>
            {/* Grande forme sombre floue, à gauche */}
            <div className="absolute -left-[12%] -top-[20%] h-[95%] w-[48%] animate-drift rounded-[45%] bg-wine-900/85 blur-[70px]" />
            {/* Arc sombre, à droite */}
            <div className="absolute -right-[10%] top-[22%] h-[78%] w-[42%] animate-drift-slow rounded-full border-[56px] border-wine-900/75 blur-[18px] sm:border-[80px]" />
            {/* Halo clair */}
            <div className="absolute left-[38%] top-[8%] h-[45%] w-[30%] rounded-full bg-[#ff4d78]/30 blur-[90px]" />
          </>
        ) : (
          <>
            <div className="absolute -right-[8%] -top-[30%] h-[110%] w-[45%] animate-drift-slow rounded-full border-[60px] border-wine-900/60 blur-[20px]" />
            <div className="absolute -bottom-[40%] left-[10%] h-[80%] w-[40%] animate-drift rounded-full bg-wine-900/70 blur-[70px]" />
          </>
        )}
      </div>
      {children}
    </div>
  );
}

// Trait de pinceau sous un mot clé.
export function BrushUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-[0.08em] left-[-2%] h-[0.22em] w-[104%] ${className}`}
    >
      <path
        d="M3 15 C 60 6, 130 4, 200 9 S 280 17, 297 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}
