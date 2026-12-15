/**
 * The breadcrumb trail in structured data.
 *
 * Every page in the site shows its position in the hierarchy as a visible
 * trail of links (`<nav class="breadcrumb">`). A search engine can only
 * read that trail by parsing the page, so the same trail is published again
 * as `BreadcrumbList` structured data.
 *
 * The rule the site follows is that the structured data says exactly what
 * the reader sees: the same names, in the same order, and no level that the
 * page does not show. A trail that lists a section the page never mentions
 * is a trail the reader cannot check, and a search engine is right not to
 * trust it. So the trail is built from the same strings that are printed in
 * the visible navigation, and the last crumb is the page itself.
 *
 * The helper exists so that one definition of "what a breadcrumb is" is
 * shared by the calculator pages, the guides and the state pages, and so
 * that the rule can be tested.
 */

/** One crumb: the name the reader sees and the address it points at. */
export interface BreadcrumbEntry {
  /** The name printed in the visible trail. */
  readonly name: string;
  /** The path of the crumb, with the locale prefix and without a domain. */
  readonly path: string;
}

/**
 * Build the `BreadcrumbList` object for a trail.
 *
 * The positions start at one, because that is what the schema says, and the
 * last crumb carries the address of the page the trail sits on.
 *
 * @param entries The crumbs, in the order they are shown.
 * @param origin The site origin the absolute addresses are built from.
 */
export function breadcrumbList(
  entries: readonly BreadcrumbEntry[],
  origin: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: new URL(entry.path, origin).toString(),
    })),
  };
}
