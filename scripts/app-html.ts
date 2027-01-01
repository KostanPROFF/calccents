/**
 * Turning a page of the website into a page of the mobile app.
 *
 * Inside the phone there is no web server to turn `/tools/` into
 * `/tools/index.html`: Capacitor answers any address without a file name
 * with the start page. So every internal link is written out to the file it
 * means, and a link to a page the app does not carry becomes a link to the
 * website, which the phone opens in the browser.
 *
 * Kept apart from `build-app.ts` so that it can be tested without a build.
 */

/** Pages the app carries, after the language prefix. */
const APP_SECTIONS = ['tools', 'guides', 'sources'];

/** Whether the app carries the page at this path. */
export function isAppPath(path: string, locales: readonly string[]): boolean {
  const parts = path.split('/').filter(Boolean);
  if (locales.includes(parts[0] ?? '')) parts.shift();
  return APP_SECTIONS.includes(parts[0] ?? '');
}

/** The address a link on a page gets inside the app. */
export function appHref(href: string, locales: readonly string[], origin: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;

  const [, path = '/', suffix = ''] = /^([^?#]*)(.*)$/.exec(href) ?? [];
  if (/\.[a-z0-9]+$/i.test(path)) return href;

  // The home page of the website is a landing page. In the app the list of
  // calculators takes its place.
  const parts = path.split('/').filter(Boolean);
  const isHome = parts.length === 0 || (parts.length === 1 && locales.includes(parts[0] ?? ''));
  const target = isHome ? `${path.replace(/\/$/, '')}/tools/` : path;

  if (!isAppPath(target, locales)) return `${origin}${href}`;
  return `${target.replace(/\/$/, '')}/index.html${suffix}`;
}

/** Rewrites the links of a whole page. */
export function toAppHtml(html: string, locales: readonly string[], origin: string): string {
  return html.replace(
    /(<a\b[^>]*?\shref=")([^"]*)(")/g,
    (_match, before: string, href: string, after: string) =>
      before + appHref(href, locales, origin) + after,
  );
}
