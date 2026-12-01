import fs from "node:fs";
import path from "node:path";
import { site } from "@/lib/site";

// Vérifié au build : affiche la photo si elle existe dans /public, sinon un monogramme.
const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", site.photo));

export function AboutPhoto({ alt }: { alt: string }) {
  if (hasPhoto) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={site.photo}
        alt={alt}
        width={480}
        height={560}
        loading="lazy"
        className="aspect-[6/7] w-full rounded-[18px] object-cover"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className="flex aspect-[6/7] w-full items-center justify-center rounded-[18px] bg-accent"
    >
      <span className="font-display text-8xl font-extrabold tracking-[-0.05em] text-clay">JS</span>
    </div>
  );
}
