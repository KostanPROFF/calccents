/**
 * Counts that appear inside running text.
 *
 * The About page and the guide index say how many guides the site has. The
 * number used to be written into each language's text by hand, and it went
 * stale every time a guide was added. The text now carries a placeholder and
 * the page fills it from the collection at build time:
 *
 *   {guides}      the number and the noun, in the form the language needs
 *                 for that number ("19 guides", "19 руководств", "21 руководство")
 *   {guideCount}  the number alone, for languages whose noun does not change
 *                 with the number or that put a counter word after it
 *
 * The number is written in digits, so no language needs a table of number
 * words. The noun forms are keyed by the plural categories that Intl reports
 * for the language, so Russian, Ukrainian and Arabic get the right ending for
 * any count.
 */

import { LOCALE_META, type Locale } from './locales.ts';

type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** The word for "guide" in every plural form each language uses. */
export const GUIDE_NOUN: Record<Locale, PluralForms> = {
  en: { one: 'guide', other: 'guides' },
  es: { one: 'guía', other: 'guías' },
  pt: { one: 'guia', other: 'guias' },
  ru: { one: 'руководство', few: 'руководства', many: 'руководств', other: 'руководства' },
  uk: { one: 'посібник', few: 'посібники', many: 'посібників', other: 'посібника' },
  // Arabic: 3 to 10 take the plural, 11 to 99 the singular in the accusative.
  ar: { zero: 'دليل', one: 'دليل', two: 'دليلان', few: 'أدلة', many: 'دليلًا', other: 'دليل' },
  tl: { other: 'gabay' },
  vi: { other: 'hướng dẫn' },
  ko: { other: '가이드' },
  zh: { other: '指南' },
};

/** The number and the noun, as `{guides}` puts it into text. */
export function guidesPhrase(locale: Locale, count: number): string {
  const forms = GUIDE_NOUN[locale];
  const category = new Intl.PluralRules(LOCALE_META[locale].intl).select(count);
  return `${count} ${forms[category] ?? forms.other}`;
}

/** The values a template with guide placeholders is filled with. */
export function guideCountValues(locale: Locale, count: number): { guides: string; guideCount: number } {
  return { guides: guidesPhrase(locale, count), guideCount: count };
}
