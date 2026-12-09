/**
 * Base path helpers. The site runs at the root locally and under a sub path
 * on GitHub Pages (set with the BASE_PATH env var in astro.config.mjs).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

/** Prefixes root-relative links with the base path. Other links pass through. */
export function withBase(href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  return `${BASE}${href}`;
}

/** Removes the base path from a pathname, so routes can be compared. */
export function stripBase(pathname: string): string {
  if (!BASE || !pathname.startsWith(BASE)) return pathname;
  return pathname.slice(BASE.length) || "/";
}
