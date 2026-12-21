/**
 * Préfixe les chemins d'assets avec le basePath GitHub Pages.
 * `NEXT_PUBLIC_BASE_PATH` est défini à `/acigi` dans le workflow de déploiement
 * et reste vide en développement local.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}