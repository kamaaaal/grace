/**
 * ── Demo deployment constants ──────────────────────────────────────────────
 * This build is a DEMO hosted on GitHub Pages as a project site:
 *   https://kamaaaal.github.io/grace/
 * BASE_PATH is the single knob that makes every link, redirect, image and
 * router navigation resolve correctly under that subpath.
 *
 * When you host this app elsewhere later, change ONLY the values here:
 *   • Root domain / custom domain  →  BASE_PATH = ""
 *   • Different subpath            →  BASE_PATH = "/your-path"
 *   • Different Pages repo         →  keep env override (see below)
 *
 * Build-time override (CD/CI sets this; local dev leaves it unset → ""):
 *   NEXT_PUBLIC_BASE_PATH=/grace npm run build
 * The GitHub Actions workflow derives it from the repo name automatically.
 */
export const BASE_PATH: string = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Route constants — always use these instead of hard-coded "/admin/..." */
export const ROUTES = {
  home: "/",
  meals: "/admin/meals",
  addMeal: "/admin/meals/new",
  kitchen: "/admin/kitchen",
  notFound: "/404",
} as const;

/** Prefix an app-internal absolute path with BASE_PATH (idempotent). */
export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(BASE_PATH + "/")) return path;
  return `${BASE_PATH}${path}`;
}

/**
 * Strip BASE_PATH from a browser pathname for route matching.
 * usePathname() returns the FULL pathname including basePath
 * (e.g. "/grace/admin/meals"), so sidebar active-state checks must use this.
 */
export function stripBasePath(pathname: string): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH) return "/";
  return pathname.startsWith(BASE_PATH + "/") ? pathname.slice(BASE_PATH.length) : pathname;
}

/** Fully-qualified demo origin (for absolute URLs, e.g. canonical/meta). */
export const SITE_ORIGIN = "https://kamaaaal.github.io";
export const DEMO_BASE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
