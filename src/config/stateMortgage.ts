/**
 * The mortgage calculator pages for each state.
 *
 * One page per state and the District of Columbia, in English only: the
 * pages answer a search made in the United States, for a payment that
 * depends on a state figure. The figure is the average effective property
 * tax rate from `src/lib/data/states.ts`, the same table the rent versus buy
 * calculator starts from, so a state page and the calculators never print
 * two different rates for the same state.
 *
 * Every number a state page prints is worked out here, at build time, with
 * the same amortization code the calculator runs in the browser. A page
 * therefore cannot state a payment that the calculator on it would not
 * produce from the same inputs.
 */

import { buildAmortization } from '../lib/calc/mortgage.ts';
import { STATES, type State } from '../lib/data/states.ts';

/**
 * The day the state pages were last checked against the table.
 *
 * The rates themselves carry the date they were read in `states.ts`; this is
 * the date the pages print and the sitemap carries.
 */
export const STATE_MORTGAGE_REVIEWED_ON = new Date('2026-12-10T00:00:00Z');

/** Where the property tax rates come from, as the pages cite it. */
export const PROPERTY_TAX_SOURCE = {
  label: 'Tax Foundation — Property Taxes by State and County, 2026 (ACS 2024 five-year estimate)',
  url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
} as const;

/**
 * The example every page works through.
 *
 * These are the calculator's own starting values, so the example on the page
 * and the figure the calculator shows before anything is typed are the same
 * calculation. The rate is an example, not a market quote.
 */
export const EXAMPLE = {
  homePrice: 450_000,
  downPercent: 20,
  ratePercent: 6.5,
  termYears: 30,
  insuranceAnnual: 1_800,
} as const;

/** The home prices in the table on each page. */
export const TABLE_PRICES = [250_000, 350_000, 450_000, 600_000, 800_000] as const;

/**
 * The name a reader searches with.
 *
 * The District of Columbia is searched for as "DC" far more than by its full
 * name, and the full name pushes the page title past sixty characters.
 */
const DISPLAY_NAMES: Record<string, string> = {
  DC: 'Washington, DC',
};

export interface StatePaymentRow {
  readonly homePrice: number;
  readonly principalAndInterest: number;
  readonly propertyTaxMonthly: number;
  readonly insuranceMonthly: number;
  readonly totalMonthly: number;
}

/**
 * The page title, before the site name.
 *
 * The site name adds twelve characters, and a full title past seventy is cut
 * in search results and reported as too long by site audits. The three
 * longest names (North Carolina, South Carolina, Washington, DC) drop the
 * brackets around the year to stay under it; every other state keeps them.
 */
function pageTitle(name: string): string {
  const title = `${name} Mortgage Calculator with Property Tax (2026)`;
  return title.length <= 58 ? title : `${name} Mortgage Calculator with Property Tax 2026`;
}

export interface StateMortgagePage {
  /** The two-letter code. */
  readonly code: string;
  /** The URL segment, such as `new-york`. */
  readonly slug: string;
  /** The name the page uses. */
  readonly name: string;
  /** The average effective property tax rate, percent of value per year. */
  readonly propertyTaxRate: number;
  /** The rate as printed, with two decimals: `0.70`. */
  readonly rateLabel: string;
  /** How many of the other states and DC have a lower rate. */
  readonly lowerCount: number;
  /** How many of the other states and DC have a higher rate. */
  readonly higherCount: number;
  /** The example worked through on the page. */
  readonly example: StatePaymentRow;
  /** The payment at each price in `TABLE_PRICES`. */
  readonly table: readonly StatePaymentRow[];
  /** The page title, before the site name. */
  readonly title: string;
  /** The meta description. */
  readonly description: string;
}

/** The URL segment for a name: lower case, words joined by hyphens. */
export function stateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** The monthly payment at one price, with the example's other inputs. */
export function paymentAt(homePrice: number, propertyTaxRate: number): StatePaymentRow {
  const loan = homePrice * (1 - EXAMPLE.downPercent / 100);
  const propertyTaxAnnual = homePrice * (propertyTaxRate / 100);
  const result = buildAmortization({
    principal: loan,
    annualRatePercent: EXAMPLE.ratePercent,
    termYears: EXAMPLE.termYears,
    propertyTaxAnnual,
    homeownersInsuranceAnnual: EXAMPLE.insuranceAnnual,
    hoaMonthly: 0,
    extraMonthlyPayment: 0,
    startDate: new Date('2027-01-01T00:00:00Z'),
  });
  return {
    homePrice,
    principalAndInterest: result.monthlyPrincipalAndInterest,
    propertyTaxMonthly: propertyTaxAnnual / 12,
    insuranceMonthly: EXAMPLE.insuranceAnnual / 12,
    totalMonthly: result.monthlyPiti,
  };
}

/**
 * The meta description, held to the 140 to 160 character window the rest of
 * the English site keeps. The first wording that fits is used; the names
 * differ in length by ten characters, so one sentence cannot fit them all.
 */
function describe(name: string, rateLabel: string): string {
  const candidates = [
    `Free ${name} mortgage calculator: the monthly payment with ${name}'s ${rateLabel}% average property tax, home insurance and HOA, plus a full amortization schedule.`,
    `Free ${name} mortgage calculator: monthly payment with the state's ${rateLabel}% average property tax, home insurance and HOA, plus a full amortization schedule.`,
    `Free ${name} mortgage calculator: the monthly payment with ${name}'s ${rateLabel}% average property tax rate, home insurance, HOA fees and a full amortization schedule.`,
  ];
  const fit = candidates.find((text) => text.length >= 140 && text.length <= 160);
  if (!fit) {
    throw new Error(`no description for ${name} fits 140 to 160 characters`);
  }
  return fit;
}

function buildPage(state: State, all: readonly State[]): StateMortgagePage {
  const name = DISPLAY_NAMES[state.code] ?? state.name;
  const rate = state.propertyTaxRate;
  const rateLabel = rate.toFixed(2);
  const others = all.filter((other) => other.code !== state.code);
  return {
    code: state.code,
    slug: stateSlug(name),
    name,
    propertyTaxRate: rate,
    rateLabel,
    lowerCount: others.filter((other) => other.propertyTaxRate < rate).length,
    higherCount: others.filter((other) => other.propertyTaxRate > rate).length,
    example: paymentAt(EXAMPLE.homePrice, rate),
    table: TABLE_PRICES.map((price) => paymentAt(price, rate)),
    title: pageTitle(name),
    description: describe(name, rateLabel),
  };
}

/** Every state page, in alphabetical order of the name the page uses. */
export const STATE_MORTGAGE_PAGES: readonly StateMortgagePage[] = (() => {
  const all = Object.values(STATES);
  return all
    .map((state) => buildPage(state, all))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
})();

/** The path of a state page. */
export function stateMortgagePath(page: Pick<StateMortgagePage, 'slug'>): string {
  return `/tools/mortgage-payment/${page.slug}/`;
}
