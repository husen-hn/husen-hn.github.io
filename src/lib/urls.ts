// Prefix a root-relative path with Astro's configured base path.
// External URLs, protocol-relative URLs, mailto:/tel: links and anchors are untouched.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function withBase(path: string): string {
  if (!path || path === "/") return `${BASE}/`;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}
