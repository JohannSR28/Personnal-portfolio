import type { NextConfig } from "next";

// Export statique pour Cloudflare Pages : `npm run build` génère le dossier `out`.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
  // Page 404 commune aux deux layouts racine (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
};

export default nextConfig;
