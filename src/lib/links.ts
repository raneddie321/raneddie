export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.snakebrawl.raneddie';

/** Full address for links and images that may be a path on this site. */
export const absolute = (src: string) => (/^https?:/.test(src) ? src : `https://raneddie.com${src}`);

/**
 * A button link exactly as typed in Studio, made into something the browser opens as intended:
 * "pandband.raneddie.com" or "www.x.com/y" become "https://…" (otherwise the browser would treat them as a page
 * on raneddie.com). Links that already have a scheme (https:, mailto:, tel:…), site paths ("/docs") and anchors
 * ("#products") are kept as they are.
 */
export function normalizeHref(href: string | undefined | null): string {
  const h = String(href ?? '').trim();
  if (!h) return '';
  if (h.startsWith('//')) return `https:${h}`;
  if (/^(\/|#|\?)/.test(h)) return h;
  if (/^[a-z][a-z0-9+.-]*:/i.test(h)) return /^javascript:/i.test(h) ? '' : h;
  // Looks like a domain (has a dot before any slash): an outside website.
  if (/^[^\s/]+\.[^\s/]+/.test(h)) return `https://${h}`;
  // Anything else ("docs", "fizz") is a page on this site.
  return `/${h}`;
}
