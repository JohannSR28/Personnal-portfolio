import type { ReactNode } from "react";

type Variant = "primary" | "light" | "dark" | "secondary" | "onDark";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  external?: boolean;
  className?: string;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-none text-center transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  // Bordeaux plein : l'action principale sur fond clair.
  primary: "bg-accent text-white hover:bg-accent-dark",
  // Blanc : l'action principale sur fond bordeaux.
  light: "bg-white text-accent hover:bg-clay-soft",
  dark: "bg-ink text-white hover:bg-wine-800",
  secondary: "border border-line bg-white text-ink hover:border-ink/30",
  onDark: "border border-white/25 text-white hover:border-white/60",
};

const sizes = {
  md: "h-11 px-5 text-sm",
  lg: "min-h-14 px-7 py-4 text-[15px] sm:text-base",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
}: Props) {
  const showArrow = external && (variant === "primary" || variant === "light" || variant === "dark");
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {showArrow ? (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      ) : null}
    </a>
  );
}
