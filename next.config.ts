import type { NextConfig } from "next";

/**
 * Déploiement GitHub Pages (projet `acigi`) :
 * - `output: "export"` produit un site 100 % statique dans `/out`.
 * - `basePath` est injecté uniquement en CI (`/acigi`) ; en local il reste vide,
 *   ce qui permet de prévisualiser sur http://localhost:3000.
 * - Les images de `/public` sont servies telles quelles (unoptimized), obligatoire
 *   pour l'export statique.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: __dirname,
  distDir: ".next",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;