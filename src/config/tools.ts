/**
 * Registry of the calculators published on the site.
 *
 * The slugs and the grouping never change and live here. Everything a
 * reader sees — the name, the title, the description, the field labels, the
 * FAQ — comes from the dictionary for the language the page is in.
 *
 * Tool pages, the tool index, the home page, the `relatedTools` field of
 * every guide and the `SoftwareApplication` structured data all read from
 * this list, so a new tool is registered in exactly one place.
 */

import { getUi } from '../i18n/ui/index.ts';
import type { Locale } from '../i18n/locales.ts';

export const TOOL_SLUGS = [
  'mortgage-payment',
  'amortization-calculator',
  'rent-vs-buy',
  'compound-interest',
  'net-pay',
  'income-tax',
  'debt-payoff',
  'debt-snowball',
  'debt-avalanche',
] as const;

export type ToolSlug = (typeof TOOL_SLUGS)[number];

/** The grouping a tool belongs to. It picks the icon, not the wording. */
export type ToolGroup = 'home' | 'investing' | 'pay' | 'debt';

export interface ToolDefinition {
  /** URL segment, also used as the key in `relatedTools`. */
  slug: ToolSlug;
  /** Display name used in cards and navigation. */
  name: string;
  /** Page title. Kept under 60 characters so it is not truncated in results. */
  title: string;
  /** Meta description. Kept between 140 and 160 characters. */
  description: string;
  /** One-sentence summary used on cards. */
  short: string;
  /** Grouping label used on the tools index. */
  category: string;
  /** The grouping the tool belongs to, used to pick an icon. */
  group: ToolGroup;
  /**
   * The date the calculation behind the tool was last checked.
   *
   * A date rather than a string, because the page prints it and a page in
   * Russian should not print a date written the English way.
   */
  reviewedOn: Date;
}

/**
 * The grouping and the date each calculator was last checked.
 *
 * The dates are per tool, not per site: the three pay and tax calculators
 * were built against the 2026 tax figures and checked on the day those
 * figures were read, the two home calculators were re-checked on the day
 * their worked examples were added and every figure in them was run through
 * an independent calculation, and the others keep the day they were checked.
 */
const META: Record<ToolSlug, { group: ToolGroup; reviewedOn: Date }> = {
  'mortgage-payment': { group: 'home', reviewedOn: new Date('2026-12-15T00:00:00Z') },
  'amortization-calculator': { group: 'home', reviewedOn: new Date('2027-01-01T00:00:00Z') },
  'rent-vs-buy': { group: 'home', reviewedOn: new Date('2026-12-15T00:00:00Z') },
  'compound-interest': { group: 'investing', reviewedOn: new Date('2026-10-20T00:00:00Z') },
  'net-pay': { group: 'pay', reviewedOn: new Date('2026-10-23T00:00:00Z') },
  'income-tax': { group: 'pay', reviewedOn: new Date('2026-10-23T00:00:00Z') },
  'debt-payoff': { group: 'debt', reviewedOn: new Date('2026-10-23T00:00:00Z') },
  'debt-snowball': { group: 'debt', reviewedOn: new Date('2027-01-01T00:00:00Z') },
  'debt-avalanche': { group: 'debt', reviewedOn: new Date('2027-01-01T00:00:00Z') },
};

/**
 * The calculators a page points at.
 *
 * The three debt pages answer the same question from different ends: the
 * payoff calculator compares the two orders, and each of the two order
 * pages works one of them through. The amortization page and the mortgage
 * payment calculator read the same schedule, one as a payment with tax and
 * insurance and one as the loan on its own.
 *
 * The links are declared here rather than written into a page so that the
 * same list serves every language, and so a calculator that is added later
 * is linked from the pages that already cover the same ground.
 */
export const RELATED_TOOLS: Partial<Record<ToolSlug, readonly ToolSlug[]>> = {
  'mortgage-payment': ['amortization-calculator'],
  'amortization-calculator': ['mortgage-payment'],
  'debt-payoff': ['debt-snowball', 'debt-avalanche'],
  'debt-snowball': ['debt-avalanche', 'debt-payoff'],
  'debt-avalanche': ['debt-snowball', 'debt-payoff'],
};

/** The calculators this one points at, in the order they are shown. */
export function relatedToolsFor(slug: ToolSlug): readonly ToolSlug[] {
  return RELATED_TOOLS[slug] ?? [];
}

/**
 * The glyph that marks a calculator on a card.
 *
 * It is a character rather than an icon: the site carries no icon font and
 * no icon library, and a glyph is one byte of markup instead of a request.
 */
export function toolIcon(group: ToolGroup): string {
  switch (group) {
    case 'home':
      return '%';
    case 'investing':
      return '∑';
    case 'pay':
      return '$';
    case 'debt':
      return '≡';
  }
}

export function getTools(locale: Locale): ToolDefinition[] {
  const ui = getUi(locale);
  return TOOL_SLUGS.map((slug) => {
    const copy = ui.tool[slug];
    return {
      slug,
      name: copy.name,
      title: copy.title,
      description: copy.description,
      short: copy.short,
      category: copy.category,
      group: META[slug].group,
      reviewedOn: META[slug].reviewedOn,
    };
  });
}

export function getTool(slug: ToolSlug, locale: Locale): ToolDefinition {
  const tool = getTools(locale).find((entry) => entry.slug === slug);
  if (!tool) {
    throw new Error(`Unknown tool slug: ${slug}`);
  }
  return tool;
}

export function isToolSlug(value: string): value is ToolSlug {
  return (TOOL_SLUGS as readonly string[]).includes(value);
}

/**
 * How each calculator introduces itself to a browser agent.
 *
 * Chrome's WebMCP proposal lets a page mark a form as a tool that an AI agent
 * may fill in on the reader's behalf: `toolname` names it, `tooldescription`
 * says what it does. The proposal is experimental and a browser that does not
 * know the attributes ignores them, so they cost nothing where they are not
 * read.
 *
 * The names are stable identifiers rather than prose, so they are the same in
 * every language. The descriptions are written for the agent, in English, and
 * say what the form computes and nothing about what the reader should do.
 */
const AGENT: Record<ToolSlug, { name: string; description: string }> = {
  'mortgage-payment': {
    name: 'calculate_mortgage_payment',
    description:
      'Computes the monthly payment on a fixed-rate US mortgage from the home price, down payment, interest rate and term, adds property tax, home insurance and an HOA fee, applies an optional extra principal payment, and shows the amortization schedule.',
  },
  'rent-vs-buy': {
    name: 'compare_rent_vs_buy',
    description:
      'Compares the monthly cost of renting with the monthly cost of owning a home over a chosen number of years, from the purchase price, down payment, mortgage rate and term, rent, running costs, closing and selling costs and the annual change in home value, and reports the upfront outlay, the equity built and the crossover month.',
  },
  'compound-interest': {
    name: 'calculate_compound_interest',
    description:
      'Projects the future balance of savings from a starting balance, a monthly contribution, an annual rate, a compounding frequency and a number of years, separates contributions from interest earned, and can show the balance in today\'s money for a given inflation rate.',
  },
  'net-pay': {
    name: 'calculate_take_home_pay',
    description:
      'Estimates take-home pay per paycheck for a US employee from gross pay, pay period, filing status, a state income tax rate and pre-tax retirement and health contributions, using the 2026 federal income tax, Social Security and Medicare figures.',
  },
  'income-tax': {
    name: 'estimate_federal_income_tax',
    description:
      'Estimates 2026 US federal income tax from gross income, filing status, pre-tax deductions, the standard or an itemized deduction and the number of children, shows the tax in each bracket with the marginal and effective rates, and adds an optional state income tax.',
  },
  'debt-payoff': {
    name: 'plan_debt_payoff',
    description:
      'Builds a month-by-month payoff schedule for several debts under the avalanche and snowball orders from each balance, interest rate and minimum payment plus an extra monthly payment, and reports the payoff date and total interest of each order.',
  },
  'debt-snowball': {
    name: 'plan_debt_snowball',
    description:
      'Builds a month-by-month payoff schedule for several debts under the snowball order, which sends every spare dollar to the smallest balance first, from each balance, interest rate and minimum payment plus an extra monthly payment, and reports the months to debt-free and the total interest.',
  },
  'debt-avalanche': {
    name: 'plan_debt_avalanche',
    description:
      'Builds a month-by-month payoff schedule for several debts under the avalanche order, which sends every spare dollar to the highest interest rate first, from each balance, interest rate and minimum payment plus an extra monthly payment, and reports the months to debt-free and the total interest.',
  },
  'amortization-calculator': {
    name: 'build_amortization_schedule',
    description:
      'Builds the amortization schedule of a fixed-rate loan from the loan amount, the annual interest rate, the term in years and an optional extra monthly principal payment, and reports the monthly payment, the total interest and the principal, interest and remaining balance of every year.',
  },
};

/** The stable name a browser agent calls a calculator by. */
export function toolAgentName(slug: ToolSlug): string {
  return AGENT[slug].name;
}

/** What a calculator does, written for a browser agent. */
export function toolAgentDescription(slug: ToolSlug): string {
  return AGENT[slug].description;
}
