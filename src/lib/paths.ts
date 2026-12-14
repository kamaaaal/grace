/**
 * Base path for deployments under a subpath (e.g. GitHub Pages project site
 * https://<user>.github.io/<repo>/). Empty string for root deployments
 * (<user>.github.io repo or custom domain). Set at build time via
 * NEXT_PUBLIC_BASE_PATH — see next.config.ts and the Pages workflow.
 * next/image does NOT apply basePath to local `src` automatically, so every
 * image src goes through withBasePath().
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(BASE_PATH + "/")) return path;
  return `${BASE_PATH}${path}`;
}
