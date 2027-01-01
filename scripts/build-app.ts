#!/usr/bin/env node
/**
 * Builds the pages that ship inside the mobile app, into `dist-app/`.
 *
 * The app is the website's own calculators and guides, carried in the phone:
 *
 *   1. Astro builds the site with `PUBLIC_APP_BUILD=1`, which leaves out the
 *      ads, the analytics, the badges and the structured data.
 *   2. Pages and files that mean nothing in an app are deleted.
 *   3. Links are rewritten for a place with no web server.
 *   4. A start page is written that opens the calculators in the language of
 *      the reader.
 *   5. The result is checked: every link inside the app has a file behind
 *      it, and no page loads anything from the network.
 *
 * Run: node scripts/build-app.ts, then `cap sync` copies the result into the
 * Android and iPhone projects. `pnpm app:sync` does both.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, globSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/config/site.ts';
import { LOCALES, LOCALE_META, localePath } from '../src/i18n/locales.ts';
import { LOCALE_CHOICE_KEY, preferredLocale } from '../src/lib/client/languageChoice.ts';
import { isAppPath, toAppHtml } from './app-html.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, 'dist-app');

rmSync(OUT, { recursive: true, force: true });
execFileSync('pnpm', ['exec', 'astro', 'build'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, PUBLIC_APP_BUILD: '1' },
});

/** What stays: the app's sections, in every language, and their assets. */
const ASSETS = ['_astro', 'favicon.svg'];
for (const entry of readdirSync(OUT)) {
  if (ASSETS.includes(entry) || isAppPath(entry, LOCALES)) continue;
  if ((LOCALES as readonly string[]).includes(entry)) {
    for (const child of readdirSync(join(OUT, entry))) {
      if (!isAppPath(child, LOCALES)) rmSync(join(OUT, entry, child), { recursive: true });
    }
    continue;
  }
  rmSync(join(OUT, entry), { recursive: true });
}

const pages = globSync('**/*.html', { cwd: OUT });
for (const page of pages) {
  const file = join(OUT, page);
  writeFileSync(file, toAppHtml(readFileSync(file, 'utf8'), LOCALES, SITE.origin));
}

/**
 * The start page.
 *
 * A language picked inside the app is kept under the same key the website
 * uses, as the language tag of the link that was followed. Otherwise the
 * language of the phone decides, and English is the fallback. `replace`
 * keeps this page out of the history, so "back" never lands on it.
 */
const start = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${SITE.name}</title>
<style>html{background:#f5f4fd}@media (prefers-color-scheme:dark){html{background:#05060b}}</style>
<script>
(function () {
  var starts = ${JSON.stringify(
    Object.fromEntries(LOCALES.map((code) => [code, `${localePath(code, '/tools/')}index.html`])),
  )};
  var tags = ${JSON.stringify(
    Object.fromEntries(LOCALES.map((code) => [LOCALE_META[code].htmlLang, code])),
  )};
  var preferredLocale = ${preferredLocale.toString()};
  var choice = null;
  try { choice = tags[localStorage.getItem(${JSON.stringify(LOCALE_CHOICE_KEY)})]; } catch (error) {}
  var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  location.replace(starts[choice || preferredLocale(languages, Object.keys(starts)) || 'en']);
})();
</script>
</head>
<body></body>
</html>
`;
writeFileSync(join(OUT, 'index.html'), start);

const problems: string[] = [];
for (const page of pages) {
  const html = readFileSync(join(OUT, page), 'utf8');
  for (const [, href = ''] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"?#]*)/g)) {
    if (!existsSync(join(OUT, decodeURI(href)))) problems.push(`${page}: no file behind ${href}`);
  }
  for (const [, url = ''] of html.matchAll(/<(?:script|img|iframe|source)\b[^>]*?\ssrc="((?:https?:)?\/\/[^"]*)/g)) {
    problems.push(`${page}: loads ${url} from the network`);
  }
  if (/googlesyndication|googletagmanager|cloudflareinsights/.test(html)) {
    problems.push(`${page}: carries an ad or analytics host`);
  }
}

if (problems.length > 0) {
  console.error(problems.slice(0, 20).join('\n'));
  console.error(`App build check failed: ${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`App pages ready in dist-app/: ${pages.length + 1} pages.`);
