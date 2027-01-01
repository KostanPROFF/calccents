/**
 * Every user-visible string on the site, in English.
 *
 * This file is the source of truth for the site's copy. The other
 * dictionaries in the same folder have the same shape, and the type
 * of this object is the type they are checked against, so a missing or
 * renamed key fails the build rather than shipping a half-translated page.
 *
 * The strings that belong to the guides themselves are not here. They live
 * in the MDX files under `src/content/guides/<locale>/`, because a guide is
 * an article and an article has its own file.
 */

/**
 * Replace a placeholder in a translated string.
 *
 * The placeholders are the same in every language, so a translator can move
 * them around without breaking anything.
 */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export const en = {
  /** The name of this language, in this language. */
  localeName: 'English',

  /** Short description of the site, used in structured data and meta tags. */
  tagline: 'Financial calculators that show their work',
  description:
    'Free financial calculators for mortgage payments, rent versus buy, compound interest, take-home pay, federal tax and debt payoff. Every formula is shown.',

  author: {
    role: 'Author',
    bio: 'Works in IT infrastructure — cloud, CI/CD, infrastructure as code — where a change that cannot be verified does not ship. Keeping cloud environments lean and delivery pipelines fast is the day job; the same standard runs through this site. The arithmetic lives in one place, the formulas are covered by unit tests that check them against published loan figures, and every figure that comes from outside carries its source and the date it was read. Writes the guides and maintains the calculation engine.',
  },

  reviewer: {
    role: 'Financial reviewer',
    bio: 'Reads the financial content of a guide before it is published: the figures, the assumptions behind them, and the sources they come from. The author builds the calculation engine; the reviewer reads the result from the other side, the side of someone who deals with money rather than with code. Her name appears only on the guides she reviewed.',
  },

  nav: {
    tools: 'Tools',
    guides: 'Guides',
    sources: 'Sources',
    about: 'About',
  },

  footer: {
    taglineNote:
      'Every formula is written out, every assumption belongs to you.',
    calculatorsHeading: 'Calculators',
    siteHeading: 'Site',
    calculators: {
      'mortgage-payment': 'Mortgage payment',
      'amortization-calculator': 'Amortization schedule',
      'rent-vs-buy': 'Rent vs buy',
      'compound-interest': 'Compound interest',
      'net-pay': 'Take-home pay',
      'income-tax': 'Federal income tax',
      'debt-payoff': 'Debt payoff',
      'debt-snowball': 'Debt snowball',
      'debt-avalanche': 'Debt avalanche',
    },
    links: {
      guides: 'Guides',
      sources: 'Sources',
      'editorial-team': 'Editorial team',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
    },
    cookieSettings: 'Cookie settings',
    note:
      '{name} publishes calculations and explanations, not financial advice. The tools show the arithmetic behind a number and the assumptions behind the arithmetic. They do not evaluate your situation and they do not recommend a course of action. Every figure a tool produces depends on the inputs you supply — read the assumptions before you rely on any result. © {founded}–{year} {name}.',
  },

  /** Strings that appear on more than one page. */
  ui: {
    skipToContent: 'Skip to content',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    primaryNav: 'Primary',
    lastChecked: 'Last checked',
    by: 'By',
    whereNumbersComeFrom: 'Where the numbers come from',
    minRead: '{n} min read',
    guidesCount: (n: number) => `${n} ${n === 1 ? 'guide' : 'guides'}`,
    calculate: 'Calculate',
    open: 'Open',
    allGuides: 'All guides →',
    readTheGuide: 'Read the guide',
    guidesThatGoDeeper: 'Guides that go deeper',
    commonQuestions: 'Common questions',
    howThisIsCalculated: 'How this is calculated',
    whatThisCalculatorDoesNotDo: 'What this calculator does not do',
    sources: 'Sources',
    sourcesNote: 'These are the primary sources behind the figures and the method in this guide.',
    calculatorsBehindThisGuide: 'Calculators behind this guide',
    relatedGuides: 'More guides on this topic',
    relatedCalculators: 'Related calculators',
    published: 'Published',
    lastReviewed: 'Last reviewed',
    reviewedBy: 'Reviewed by',
    language: 'Language',
    /*
      The bar that offers a reader the page in the language of their
      browser. Each string is shown in its own language, to a reader who is
      on a page in another one.
    */
    languageSuggest: 'This page is also available in English.',
    languageSuggestSwitch: 'Switch to English',
    languageSuggestDismiss: 'Close',
    switchTheme: 'Switch theme',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    /*
      Shown under a field the site filled in from the region the request came
      from. The state is a default, not a fact about the reader, and the
      sentence says so.
    */
    detectedFromIp:
      'The state is detected from your IP address and is approximate: a VPN, a proxy or a mobile network can point it at the wrong state. The field stays editable.',
  },

  newsletter: {
    emailAddress: 'Email address',
    note: 'Unsubscribe from any issue in one click. The address is used for this letter and nothing else.',
    placeholder: 'you@example.com',
    subscribe: 'Subscribe',
  },

  home: {
    title: 'Calccents: Free Mortgage, Paycheck and Tax Calculators',
    description:
      'Free mortgage, take-home pay, 2026 income tax, compound interest, rent vs buy and debt payoff calculators. Every result shows its formula. No sign-up.',
    socialDescription:
      'Free mortgage, rent-vs-buy, interest, paycheck, tax and debt calculators. Every formula shown.',
    eyebrow: 'Financial calculators',
    heading: 'Know the number before you decide',
    lede: 'Calccents is a free set of nine financial calculators — mortgage payment, amortization schedule, rent versus buy, compound interest, take-home pay, federal income tax, debt payoff, debt snowball and debt avalanche — with guides that explain the arithmetic behind them. Every formula is written out, every assumption belongs to you, and no page tells you what to do with the result.',
    cta: 'Browse the calculators',
    calculatorsEyebrow: 'The calculators',
    calculatorsHeading: 'Which calculators can you use here?',
    workHeading: 'How does every figure show its work?',
    workPoints: [
      'The formula sits next to the answer, in plain language and in symbols.',
      'Every number that comes from somewhere carries its source and its date.',
      'Every tool states what it does not do, in the same words, right under the result.',
    ],
    workLink: 'How the site is built →',
    sampleMonthlyPayment: 'Monthly payment',
    samplePrincipalAndInterest: 'Principal & interest',
    samplePropertyTax: 'Property tax',
    sampleTotalInterest: 'Total interest',
    calcTitle: 'Try it: a monthly mortgage payment',
    calcHomePrice: 'Home price',
    calcDown: 'Down payment',
    calcRate: 'Interest rate',
    calcTerm: 'Term',
    calcYears: '{n} yr',
    calcMonthly: 'Monthly principal & interest',
    calcLoan: 'Loan amount',
    calcTotalInterest: 'Total interest',
    calcOpen: 'Open the full calculator',
    calcNote: 'Principal and interest only. Property tax, insurance and HOA are in the full calculator.',
    statCalculators: 'calculators',
    statGuides: 'guides with the working shown',
    statLanguages: 'languages',
    statSignups: 'sign-ups to use any of it',
    guidesEyebrow: 'Guides',
    guidesHeading: 'What do the guides explain?',
    newsletterHeading: 'Want the math in your inbox?',
    newsletterLede:
      'One short letter when a new calculator goes live or an existing one is re-reviewed.',
    tldrLabel: 'TL;DR:',
    faqHeading: 'What do readers ask most often?',
    faq: [
      {
        q: 'What is Calccents?',
        a: 'Calccents is a free website of nine financial calculators (mortgage payment, amortization schedule, rent versus buy, compound interest, take-home pay, federal income tax, debt payoff, debt snowball and debt avalanche) and the guides that explain the arithmetic behind them. Each tool shows its formula, its assumptions and its sources.',
      },
      {
        q: 'Do the calculators cost anything or need an account?',
        a: 'No. Every calculator and every guide is free to use, with no sign-up and no account. The site is funded by display advertising, and the numbers you type into a calculator stay in your browser.',
      },
      {
        q: 'Does Calccents give financial advice?',
        a: 'No. The site publishes calculations and explanations, not recommendations. A tool shows the arithmetic behind a number and the assumptions behind the arithmetic; it does not evaluate your situation or tell you which option to pick.',
      },
      {
        q: 'Where do the numbers come from?',
        a: 'Every formula is written out next to its result, and every figure that comes from outside the site, such as a tax bracket or a rate, carries its primary source and the date it was checked. The Sources page lists them all.',
      },
      {
        q: 'Who writes and reviews the guides?',
        a: 'Each guide names its author, the date it was published and the date it was last reviewed; where a financial reviewer read the guide, it names the reviewer as well. The Editorial team page describes who checks what.',
      },
    ],
  },

  /*
   * The key visual in the hero and the illustration on each calculator card.
   *
   * The illustrations are drawn as inline SVG from the design tokens, so
   * they follow the light and the dark theme and carry no image request.
   * The alt text is here because the illustration is a picture of a chart,
   * and a screen reader needs to be told what the chart is about.
   */
  illustration: {
    mortgagePayment: 'A mortgage balance falling over time, with the interest paid alongside it',
    rentVsBuy: 'Two lines crossing: the cost of renting against the cost of owning',
    compoundInterest: 'A balance rising faster and faster as interest compounds',
    netPay: 'A bar of gross pay split into take-home pay and the deductions taken from it',
    incomeTax: 'A stack of tax brackets, each one wider than the one above it',
    debtPayoff: 'Two sets of bars, one for each order the debts can be cleared in',
    amortizationSchedule: 'A loan balance falling over time, with the interest paid and the principal alongside it',
    debtSnowball: 'Four balances in a row, with the smallest one picked out first',
    debtAvalanche: 'Four balances in a row, with the most expensive one picked out first',
  },

  heroVisual: {
    label: 'Monthly payment',
    caption: 'A worked example, drawn the way the calculator draws it.',
  },

  /*
   * The labels around a result chart.
   *
   * The chart itself is drawn as inline SVG from the numbers the calculator
   * has already worked out, so nothing is re-computed for the picture and
   * the picture cannot disagree with the figures above it.
   */
  chart: {
    months: 'Months',
    years: 'Years',
    start: 'Now',
    end: 'End',
    empty: 'The chart fills in once there is a figure to draw.',
  },

  toolsIndex: {
    title: 'Free Financial Calculators: Mortgage, Paycheck, Tax, Debt',
    description:
      'Nine free calculators: mortgage, amortization, rent vs buy, compound interest, take-home pay, income tax and debt payoff. Each shows its formula.',
    heading: 'Free financial calculators',
    lede: 'Each calculator shows the formula it uses, lists the assumptions behind the result, and states plainly what it does not do. No result asks for an email address, and none of it needs an account.',
    whatTheseAre: 'What these tools are',
    whatTheseAreBody: [
      'These are arithmetic tools. They take the numbers you supply, apply a published formula, and hand the result back with the working attached. A mortgage calculator here does not know your credit score, your income, or which lender is offering what this week, and it does not try to guess.',
      'The reason is simple: a number you can check is worth more than a number someone else picked for you. Every tool here shows the formula in symbols, links to the primary sources behind the method, and carries a review date so you can see when it was last checked.',
    ],
  },

  guidesIndex: {
    title: 'Personal Finance Guides: Mortgages, Tax, Interest, Debt',
    description:
      '{guides} to the math of mortgages, rent vs buy, compound interest, paychecks, income tax and debt, each with its formula, assumptions and sources.',
    heading: 'Guides',
    lede: 'In-depth explanations of the arithmetic and the assumptions behind the calculators. Every guide shows the formula, links to the primary sources, and carries a review date.',
    missingHeading: 'Missing something?',
    missingBody:
      'Guides are written around the arithmetic readers find hardest to follow. If a financial concept is not covered here, tell us which one and what about it is confusing.',
    suggestTopic: 'Suggest a topic',
    groups: {
      home: 'Home and mortgages',
      money: 'Pay, tax and debt',
      renting: 'Renting and owning',
      investing: 'Investing',
    },
  },

  guide: {
    sourcesTitle: 'Sources',
    sourcesNote: 'These are the primary sources behind the figures and the method in this guide.',
  },

  about: {
    title: 'About',
    description:
      'What this site is, how it is built, and the rules it follows so that every number on it can be checked.',
    heading: 'About {name}',
    lede: '{name} publishes financial calculators and the explanations behind them. It is a small site with a narrow purpose: produce a number you can check, and show you the working that produced it.',
    isHeading: 'What this site is',
    isBody: [
      'Nine calculators, {guides}, and the primary sources behind them. The calculators take numbers you supply and apply a published formula: the amortization formula for a mortgage and for a loan schedule, a month-by-month cash comparison for renting against buying, the compound interest formula for a savings balance, and the arithmetic of paying off debt in either order, income tax and take-home pay.',
      'The site is funded by display advertising, and that shapes how it is built. Pages load quickly and carry little JavaScript, so a calculator answers as fast on an old phone as on a desktop. No calculator asks for an email address, and no result is gated.',
    ],
    isNotHeading: 'What this site is not',
    isNotBody: [
      'It is not a brokerage, it does not accept applications, and it does not earn a commission from anyone who clicks anything. There are no sponsored placements, no affiliate links and no lead forms. The advertising is display advertising and nothing else, which means the only thing a reader\'s visit pays for is the reader\'s attention.',
      'No tool here evaluates your circumstances. A mortgage calculator that returned "put down 20 percent" would be wrong most of the time, because the right answer depends on things the page cannot see: your other savings, your job, your tolerance for a bad month. So every tool computes and stops there.',
    ],
    rulesHeading: 'The rules the site follows',
    rules: [
      {
        label: 'Every tool states its limits.',
        body: 'Under each result there is a block listing what the tool does not do, in the same words on every page.',
      },
      {
        label: 'Every figure that comes from somewhere has a source.',
        body: 'Guides link to the primary source and carry the date the data was read. The site\'s own arithmetic is shown in full.',
      },
      {
        label: 'Every page carries a review date.',
        body: 'A guide that has not been looked at in a long time says so.',
      },
      {
        label: 'AI drafts, human review.',
        body: 'Drafting tools help with the words. Every published page has been read by a person who checked the arithmetic, the units and the claims.',
      },
    ],
    whoHeading: 'Who runs this',
    whoBody:
      '{name}. {bio} {reviewerName} reads the financial content of the guides before they are published. The {whoEditorialLink} sets out what the review checks before a page goes live, and {whoCodeLink}: the formulas, the unit tests and the checks that block a release with a broken page.',
    whoEditorialLink: 'editorial page',
    whoCodeLink: 'the code is public',
    howHeading: 'How the calculators work',
    howBody:
      'The arithmetic runs in your browser. There is no server that receives the numbers you type, and nothing about a calculation is sent to anyone. The formulas are implemented once, in one place, and covered by unit tests that check them against known published loan figures and against the invariants the mathematics requires — that a schedule sums to the amount borrowed, that a loan closes at exactly zero, that an interest-free balance grows by the deposits alone.',
    correctionsHeading: 'Corrections',
    correctionsBody:
      'If a figure is wrong, a source link is dead or a page contradicts itself, that is a defect and it should be fixed. The {contactLink} says how to report one, and every correction results in a changed review date rather than a silent edit.',
    contactLink: 'contact page',
  },

  contact: {
    title: 'Contact',
    emailLine: 'Email {email}.',
    description:
      'How to reach the site about a wrong figure, a broken link, a missing topic or an advertising problem.',
    heading: 'Contact',
    lede: 'One address, read by a person. Replies take a few days, usually longer in the first weeks after a page is published.',
    worthHeading: 'What is worth writing about',
    worth: [
      {
        label: 'A wrong number.',
        body: 'If a figure on a page does not match your own calculation, send the inputs you used and the figure you got. That is a defect and it will be looked at.',
      },
      {
        label: 'A broken or dead source link.',
        body: 'Sources are checked on a schedule, but a link can rot between checks.',
      },
      {
        label: 'A topic that is missing.',
        body: 'Guides are written around the arithmetic readers find hardest, so a gap is usually a gap in that arithmetic.',
      },
      {
        label: 'An advertising problem.',
        body: 'An advertisement that misleads, breaks the page, or covers content is worth reporting. The site is funded by display advertising, so this kind of report is taken seriously.',
      },
    ],
    nextHeading: 'What happens next',
    nextBody:
      'A reported figure is checked against the source, and the page changes if the figure was wrong. The review date on the page moves when the content is checked, whether or not anything changed, so the date tells you when a person last read the page.',
  },

  /**
   * The contact form.
   *
   * The statuses are keyed rather than ordered, because the script picks
   * one by key and the page carries all of them.
   */
  contactForm: {
    heading: 'Write a message',
    lede: 'The form sends a message to the person who reads this site, and the reply goes to the address you write here.',
    nameLabel: 'Your name',
    emailLabel: 'Your email address',
    subjectLabel: 'What it is about',
    messageLabel: 'Your message',
    submit: 'Send the message',
    note: 'The message is sent by email and read by a person.',
    statuses: [
      { key: 'sent', text: 'The message is sent. A reply comes to the address you wrote.' },
      { key: 'email', text: 'That email address does not look complete. Check it and send the message again.' },
      { key: 'fields', text: 'Every field needs something in it.' },
      { key: 'rate', text: 'Several messages have gone out from this address in a short time. Wait a minute and send it again.' },
      { key: 'failed', text: 'The message did not go through. Write to the address above instead.' },
    ],
  },

  sourcesPage: {
    title: 'Sources',
    description:
      'Every primary source this site relies on for its tax, mortgage and interest figures and for its methods, with a note on why each one is listed here.',
    heading: 'Sources',
    lede: 'Every figure on this site comes from one of the organizations below, or from arithmetic the site shows in full. Nothing is quoted from a blog post, a summary or a secondary retelling.',
    whyHeading: 'Why a source list exists',
    whyBody: [
      'A number without a source is an assertion. These pages are written for people who want to check the arithmetic themselves, which only works if the original data is one click away. Each guide therefore carries its own list of sources, and this page is the index of all of them.',
      'The rule the site follows is narrow on purpose: government agencies, the securities regulator, the central bank and the mortgage GSEs. Where a figure comes from a commercial survey, the page says so and names the survey.',
    ],
    howHeading: 'How sources are used',
    how: [
      {
        label: 'Methods and formulas',
        body: 'come from the agency that publishes the method. The amortization formula is set out in the CFPB\'s own guidance; the compounding frequency rules come from the SEC\'s glossary; the tax thresholds come from the IRS annual inflation adjustment.',
      },
      {
        label: 'Published statistics',
        body: 'come from the statistical agency that produced them, with the date the figure was read.',
      },
      {
        label: 'Market rates',
        body: 'come from the survey that publishes them, and they are dated on the page, because a rate from a different month is a different number.',
      },
      {
        label: 'State figures',
        body: 'come from the Tax Foundation, which compiles the income tax brackets from the statutes and the forms of each state, and the property tax rates from the American Community Survey it publishes. The head of household tables, the deduction for the federal income tax paid and the state credits come from the returns and the instructions of the states themselves.',
      },
    ],
    sources: [
      {
        label: 'Consumer Financial Protection Bureau (CFPB) — mortgages, consumer credit',
        url: 'https://www.consumerfinance.gov/',
      },
      {
        label: 'Internal Revenue Service (IRS) — tax brackets, inflation adjustments, retirement rules',
        url: 'https://www.irs.gov/',
      },
      {
        label: 'Social Security Administration (SSA) — payroll tax rates, wage base, annual limit',
        url: 'https://www.ssa.gov/',
      },
      {
        label: 'Freddie Mac — Primary Mortgage Market Survey',
        url: 'https://www.freddiemac.com/pmms',
      },
      {
        label: 'Fannie Mae — research and market commentary',
        url: 'https://www.fanniemae.com/research-and-insights',
      },
      {
        label: 'Department of Housing and Urban Development (HUD) — FHA, HECM, fair housing',
        url: 'https://www.hud.gov/',
      },
      {
        label: 'Bureau of Labor Statistics (BLS) — Consumer Price Index',
        url: 'https://www.bls.gov/cpi/',
      },
      {
        label: 'Federal Reserve Board — interest rate data (H.15)',
        url: 'https://www.federalreserve.gov/releases/h15/',
      },
      {
        label: 'Securities and Exchange Commission (SEC) — Investor.gov',
        url: 'https://www.investor.gov/',
      },
      {
        label: 'Federal Reserve Bank of St. Louis (FRED) — economic data series',
        url: 'https://fred.stlouisfed.org/',
      },
      {
        label: 'Bureau of Labor Statistics — CPI calculator and data tables',
        url: 'https://www.bls.gov/data/',
      },
      {
        label: 'Tax Foundation — State Individual Income Tax Rates and Brackets, 2026',
        url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
      },
      {
        label: 'Tax Foundation — Property Taxes by State and County, 2026',
        url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
      },
      {
        label: 'Tax Foundation — Facts & Figures 2026, state individual income tax rates as of 28 April 2026',
        url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
      },
      {
        label: 'National Conference of State Legislatures (NCSL) — state earned income tax credits and child tax credits',
        url: 'https://www.ncsl.org/human-services/',
      },
      {
        label: 'Tax Policy Center — state income tax rates and credits',
        url: 'https://taxpolicycenter.org/',
      },
      {
        label: 'Prenatal-to-3 Policy Impact Center — state child tax credit policies',
        url: 'https://pn3policy.org/',
      },
    ],
  },

  editorial: {
    title: 'Editorial team',
    description:
      'Who writes the guides, who reviews them, and what the review actually checks before a page is published.',
    heading: 'Editorial team',
    lede: 'One person writes the guides. Another reads the financial content of each guide before it goes live. This page says who they are, what the review checks, and what you can check for yourself.',
    authorEyebrow: 'Author',
    reviewerEyebrow: 'Financial reviewer',
    checkEyebrow: 'What you can check',
    checkHeading: 'The arithmetic is public',
    checkBody:
      'The code behind every calculator is in a public repository, with the formulas it implements, the unit tests that check them against known published figures, and the checks that block a release with a broken page. You do not have to take the numbers on trust, and you do not have to ask.',
    openRepository: 'Open the repository',
    twoNamesHeading: 'Two names, two jobs',
    twoNamesBody: [
      'One name writes the guides and maintains the calculation engine. Another reads the financial content of a guide before it is published, checking the figures, the assumptions behind them and the sources they come from. The two jobs are separate on purpose: the person who writes a guide is not the person who gives it the final read.',
      'Where a guide names a reviewer, that is the person who reviewed it, and the name appears on that guide and nowhere else. A review is a statement about a specific page, so it is attached to the page rather than to the site as a whole.',
      'Everything else on this page describes what the review checks, and what a reader can verify without asking anyone.',
    ],
    reviewHeading: 'What the review checks',
    reviewIntro:
      'Before a guide is published, the reviewer works through the same list every time:',
    review: [
      {
        label: 'The arithmetic.',
        body: 'Every formula is checked against the source it comes from, and the worked example in the text is recalculated from scratch. Where a figure appears in the code, the two are compared.',
      },
      {
        label: 'The units.',
        body: 'Percentages against decimals, months against years, dollars against thousands. Most mistakes in a financial document are a unit error.',
      },
      {
        label: 'The edge cases.',
        body: 'A zero rate, a zero term, a negative value. Each is checked to produce a sensible answer rather than an error message.',
      },
      {
        label: 'The wording.',
        body: 'The page must not tell the reader what to do. It explains what a number means and what it depends on, and stops there. A guide that recommends an action gets rewritten.',
      },
      {
        label: 'The sources.',
        body: 'Each link is opened, checked for the claim it is attached to, and dated.',
      },
    ],
    toolsHeading: 'How drafting tools are used',
    toolsBody: [
      'Drafting tools help with the prose. They do not decide what a page says. Every figure, every formula and every claim is written or checked by a person, and no page goes live without the review above. A tool that produced a plausible number is exactly the kind of thing this process exists to catch.',
      'The check that catches it is not only human. The calculation engine has unit tests that run on every change and block a release if a figure moves: the schedule has to sum to the amount borrowed, the loan has to close at exactly zero, and the period-by-period projection has to agree with the closed-form formula at every compounding frequency. A passage of prose cannot fail that way. A formula can, and when it does, the build stops.',
    ],
    datesHeading: 'Review dates',
    datesBody:
      'Every guide carries the date it was last reviewed. A guide whose content depends on outside data is reviewed at least twice a year; a guide that explains arithmetic is reviewed when the formula behind it changes, and in any case once a year. When a page is reviewed the date moves, whether or not the text changed, so the date tells you when a person last read the page.',
    correctionsHeading: 'Corrections',
    correctionsBody:
      'Corrections are made in the open. A page that has been corrected keeps its review date updated and the correction is described in the contact thread it came from. A guide with a wrong figure is a defect in the review, not in the writing, and the review process is what changes.',
    contactLink: 'contact',
  },

  privacy: {
    title: 'Privacy',
    description:
      'What this site collects, what it does not collect, and which advertising and analytics providers appear on the pages.',
    heading: 'Privacy',
    lede: 'The short version: the numbers you type into a calculator stay in your browser, and the site itself keeps no tracking cookie.',
    calculatorsHeading: 'What the calculators do with your input',
    calculatorsBody:
      'Nothing. The arithmetic runs in your browser using JavaScript that is downloaded with the page. The values you enter are not transmitted anywhere, are not stored, and are not visible to the site or to anyone else. Closing the tab discards them.',
    stateHeading: 'Your state',
    stateBody:
      'Two of the calculators need a state figure: the federal income tax calculator, which adds a state income tax on top of the federal one, and the rent versus buy calculator, which carries a property tax on the cost of owning a home. When one of those pages opens, it asks this site which state the request came from. The answer comes from the network the site is served from, which reads the state from the address of the request, and it is used to fill in one field. Nothing else happens with it: the answer is not stored, not written to a cookie, and not sent to Google or to the hosting provider\'s page analytics. The state is approximate — a VPN, a proxy or a mobile network can point it at the wrong state — and the field it fills can be changed or cleared, in which case the page keeps the figure you typed.',
    cookiesHeading: 'Cookies',
    cookiesBody:
      '{name} sets no cookies of its own. The site\'s own analytics run on Google Analytics 4, which Google serves from its own domains and which stores a first-party identifier in your browser so that one visit can be told from the next. That identifier is not used for advertising and is not shared with other sites. The hosting provider\'s page analytics store nothing in your browser: no cookie, no local storage, no identifier of any kind.',
    advertisingHeading: 'Advertising',
    advertisingBody:
      'The site is funded by display advertising served by Google AdSense. Google and its partners may set cookies or use similar technologies to serve and measure advertising, and may use them to serve ads based on your prior visits to this or other websites. You can review and change your choices at {adsSettingsLink}, and Google\'s own explanation of how it uses data from sites and apps that use its services is at {policiesLink}.',
    adsSettingsLink: 'Google Ads Settings',
    policiesLink: 'policies.google.com',
    analyticsPoliciesLink: 'policies.google.com',
    analyticsHeading: 'Analytics',
    analyticsBody:
      'Page views are recorded with Google Analytics 4, served by Google from googletagmanager.com. The data used is limited to the page, the referring source and a coarse country or city level location; the IP address is truncated rather than stored in full. It is used to count visits and to find out which pages are read. Google\'s own explanation of how it uses data from sites and apps that use its services is at {analyticsPoliciesLink}. The script runs on every page in consent mode. For a reader in the European Economic Area, the United Kingdom or Switzerland it starts with cookies off: until you agree in Google\'s consent message, or if you decline, it sets and reads no cookie and sends Google only a cookieless signal that a page was viewed, with no identifier that links one visit to the next; Google uses these signals to estimate the visits it cannot count. Agreeing turns the analytics cookie on. Elsewhere the analytics cookie is on from the first page.',
    hostingAnalyticsHeading: 'Hosting and page performance',
    hostingAnalyticsBody:
      'The site is hosted on Cloudflare, and Cloudflare\'s own Web Analytics run on every page. A small script served from static.cloudflareinsights.com measures the page view: which page was opened, where the visit came from, which browser and operating system were used, the country the request came from, and how long the page took to load. The IP address is used at Cloudflare\'s edge to work out the country and is discarded there rather than stored. The script sets no cookie, writes nothing to local storage, and creates no identifier that could follow you from one page to the next. What comes out of it is a count of page views and visits, and a reading of how fast the pages load. Because it stores nothing, it does not wait for a cookie question. A reader in the European Union is not counted at all: the script is not loaded for them.',
    newsletterHeading: 'Newsletter',
    newsletterBody:
      'If you subscribe to the newsletter, the address you enter is sent to Buttondown, the service that sends the mail, and stored there so that the newsletter can be sent. That address is used for the newsletter and for nothing else, and every issue carries an unsubscribe link.',
    appHeading: 'The mobile app',
    appBody:
      '{name} also exists as an app for Android and iPhone, with the same calculators and guides inside it. The calculations run on the phone, without a connection, and the values you enter are not sent anywhere and are not stored. The app carries no advertising and no analytics, asks for no account, does not ask for your location and does not look up your state. It keeps two settings on the phone, the language and the light or dark theme you picked; they are not sent to us. A link to a page that is not in the app, such as the contact form or this policy, opens this website in your browser, and there the rest of this page applies. The sections on your state, cookies, advertising, analytics and hosting describe the website, not the app.',
    contactHeading: 'The contact form',
    contactBody:
      'If you write a message through the contact form, the name, the email address, the subject and the message itself are sent by email to the person who runs the site, and are kept in that mailbox. The form is served from this site and the reply goes to the address you wrote, so that you can continue the conversation. The form sends nothing to Google and sets no cookie of its own; the advertising and analytics described above belong to the page as a whole and follow the choice described below. Nothing you type is stored on the site itself, and the message is not passed to anyone else.',
    thirdPartyHeading: 'Third-party links',
    thirdPartyBody:
      'Guides link to primary sources — government agencies, the SEC, the Federal Reserve. Those sites have their own privacy policies, which this site does not control and has not read on your behalf.',
    changesHeading: 'Changes',
    changesBody:
      'If the providers above change, this page changes with them. The date at the bottom of the page is the date this text was last reviewed.',
    consentHeading: 'Your choice',
    consentBody:
      'The cookie question is asked by Google\'s consent message, a consent platform certified under the IAB Transparency and Consent Framework, and only where the law requires it: in the European Economic Area, the United Kingdom and Switzerland. There, until you answer, Google Analytics sets no cookie and Google serves its advertising according to your answer; the answer is stored in your browser by Google\'s message, and the Cookie settings link in the footer opens it again. Elsewhere no question is asked: the advertising and the analytics cookie run from the first page, and you can change how Google personalizes ads at Google Ads Settings. The hosting provider\'s page analytics are left out for a reader in the European Union in either case. The state described above is read on two calculator pages and is not part of this choice: no cookie is set for it and nothing about it reaches an analytics provider.',
    lastReviewed: 'Last reviewed: {date}.',
  },

  terms: {
    title: 'Terms',
    description:
      'The terms under which this site is published, what its calculators do and do not cover, and the limits of what it can promise.',
    heading: 'Terms of use',
    lede: 'Plain terms for a site that publishes calculations rather than recommendations.',
    providesHeading: 'What this site provides',
    providesBody:
      '{name} publishes calculators and written explanations of the arithmetic behind them. The calculators apply published formulas to values you supply and return the result together with the working. That is the whole service.',
    notProvidesHeading: 'What this site does not provide',
    notProvidesBody: [
      'Nothing here is financial, tax, legal or investment advice, and nothing here is a recommendation to buy, sell, hold, rent, own, refinance or sign anything. A result reflects the inputs you entered and the formula on the page. Change an input and the result changes; that is what makes it a calculation rather than a conclusion.',
      'A calculator cannot see your finances, your income, your credit, your time horizon or your risk tolerance, and it does not try to guess at them. Two people with the same inputs and different circumstances will reach different conclusions, and the calculator is not in a position to say which of them is right.',
    ],
    figuresHeading: 'Figures, sources and dates',
    figuresBody:
      'Where a figure comes from an outside source, the page links to that source and gives the date it was read. Outside data changes: tax thresholds, published rates and official statistics are all revised. A figure on a page is accurate as of the review date on that page and no longer, and the review date is there so you can see how old it is.',
    errorsHeading: 'Errors',
    errorsBody:
      'The calculations are implemented once, in one place, and tested. Even so, a mistake is possible. If you find one, the contact page explains how to report it, and reported defects are fixed and the review date updated.',
    advertisingHeading: 'Advertising',
    advertisingBody:
      'The site is funded by display advertising. Advertisements are served by a third party and are not under the site\'s control. Advertisements are labeled and separated from the site\'s own content. No advertiser pays for a page, a placement, a placement in a search result, or a mention of a product in a guide.',
    useHeading: 'Use of the site',
    useBody:
      'The site is published for personal use. You may read it, print it and link to it. You may not republish substantial parts of the guides as your own work, or use the calculators to build a product that competes with the site.',
    changesHeading: 'Changes',
    changesBody:
      'These terms may change as the site changes. The review date below is the date this text was last read.',
    lastReviewed: 'Last reviewed: {date}.',
    contactLink: 'contact page',
  },

  notFound: {
    title: 'Page not found',
    description: 'That page does not exist on this site. Here is where everything actually lives.',
    heading: 'Page not found',
    lede: 'That URL does not exist here. Everything the site publishes is one of the nine calculators, the guides behind them, or the pages that explain where the numbers come from.',
    calculators: {
      title: 'Calculators',
      text: 'Mortgage payment, rent versus buying, compound interest.',
    },
    guides: {
      title: 'Guides',
      text: 'The arithmetic behind each calculator, in detail.',
    },
    sources: {
      title: 'Sources',
      text: 'Every primary source the site relies on.',
    },
    contact: {
      title: 'Contact',
      text: 'Tell us what is missing or wrong.',
    },
  },

  /**
   * The three calculators.
   *
   * The `tools` key in `src/config/tools.ts` holds the parts that never
   * change (the slug, the category). Everything a reader sees comes from
   * here.
   */
  tool: {
    'mortgage-payment': {
      name: 'Mortgage Payment Calculator',
      title: 'Mortgage Payment Calculator: Taxes, Insurance and HOA',
      description:
        'Free mortgage calculator: the monthly payment with property tax, insurance and HOA (PITI), a full amortization schedule, and what extra payments save.',
      short: 'Monthly principal and interest, the full payment with tax and insurance (PITI), the amortization schedule and the effect of extra payments.',
      category: 'Home',
      methodNote:
        'The payment formula, the amortization schedule and the way extra payments are applied are described below. Nothing on this page is a live market quote.',
      fields: {
        homePrice: 'Home price',
        downPayment: 'Down payment',
        percentOfPrice: 'percent of price',
        interestRate: 'Interest rate',
        annualFixed: 'annual, fixed',
        loanTerm: 'Loan term',
        propertyTax: 'Property tax',
        percentOfPricePerYear: '% of price per year',
        homeInsurance: 'Home insurance',
        perYear: 'per year',
        hoaFee: 'HOA or condo fee',
        perMonth: 'per month',
        extraPrincipal: 'Extra principal',
        firstPayment: 'First payment',
        month: 'month',
        seeAmortization: 'See the year-by-year amortization',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`,
      },
      table: {
        year: 'Year',
        principal: 'Principal',
        interest: 'Interest',
        balance: 'Balance',
      },
      result: {
        headlineLabel: 'Total monthly payment (PITI)',
        principalAndInterest: 'Principal & interest',
        propertyTax: 'Property tax',
        insurance: 'Insurance',
        hoa: 'HOA',
        totalInterest: 'Total interest',
        paidOff: 'Paid off',
        note: 'Principal, interest, property tax, insurance and HOA, using the numbers you entered.',
      },
      resultNote:
        'Change any field and the figures update as you type. Nothing is sent anywhere: the arithmetic runs in this page.',
      chart: {
        title: 'The balance and the interest, year by year',
        note: 'The balance falls as the loan is paid down, and the interest paid each year falls with it.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Balance' },
          { key: 'interest', label: 'Interest paid' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'The scheduled monthly payment comes from the standard amortization formula:',
        'P is the amount borrowed, which this page works out as the home price minus the down payment. r is the annual rate you entered divided by twelve, and n is the term in months. From that one figure the calculator builds a schedule month by month: interest is charged on the balance still outstanding at the start of the month, and whatever is left of the payment after that interest reduces the balance.',
        'The full monthly payment is the principal and interest figure plus property tax divided by twelve, insurance divided by twelve, and any HOA fee. Those three are yours to set: the calculator has no idea what your local assessment or your insurer charges, and it does not guess on your behalf.',
        'An extra monthly payment is applied to principal, so it lowers the balance that the next month\'s interest is charged on. The scheduled payment does not change, the loan finishes earlier, and the total interest falls.',
      ],
      limits: [
        'It does not check whether you qualify for a loan, and it does not look at your credit score, income, debt-to-income ratio or any lender\'s underwriting rules.',
        'It does not quote current market rates for your ZIP code. The interest rate you enter is the rate you use, and nothing on this page is live.',
        'It does not model private mortgage insurance, points, loan origination fees, closing costs, or the escrow timing that decides which month a tax bill lands in.',
        'It does not tell you whether to buy a home. It produces a number and the working behind it.',
      ],
      faq: [
        {
          q: 'What does PITI stand for?',
          a: 'Principal, Interest, Taxes and Insurance. It is the four-part monthly housing payment: the part that repays the loan, the part that pays the lender for borrowing, property tax, and homeowners insurance. This calculator shows each part separately so you can see what drives the total.',
        },
        {
          q: 'How is the monthly principal and interest payment worked out?',
          a: 'It is the standard amortization formula: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), where P is the amount borrowed, r is the monthly interest rate and n is the number of monthly payments. The schedule that follows it moves interest down and principal up every month, so early payments are mostly interest.',
        },
        {
          q: 'What happens to the final payment?',
          a: 'The scheduled payment is rounded to the nearest cent, which leaves a few cents outstanding at the end of the term. The last scheduled payment is adjusted so the loan closes at exactly zero, the same way a lender adjusts a final payment.',
        },
        {
          q: 'Do extra payments shorten the loan or the payment?',
          a: 'They shorten the loan. An extra payment is applied to principal, which lowers the balance that the next month\'s interest is charged on. The scheduled payment stays the same, and the loan finishes sooner with less total interest.',
        },
        {
          q: 'Is the total interest figure affected by my tax and insurance inputs?',
          a: 'No. Total interest covers the loan only. Property tax, insurance and HOA are housing costs that continue after the loan is paid off, which is why the calculator reports total housing cost separately.',
        },
        {
          q: 'Does the calculator account for inflation?',
          a: 'No. Every figure is in the dollars you entered. A mortgage payment in 30 years is a much smaller share of income than the same payment today, and none of the numbers on this page adjust for that.',
        },
        {
          q: 'What is the monthly payment on a $400,000 house with 20% down?',
          a: 'At a 6.5% rate over 30 years the loan is $320,000, and the monthly principal and interest is $2,023. The interest over the life of the loan is $408,141 on top of that. Property tax, home insurance and any HOA fee sit on top of the payment, so the amount paid each month is higher.',
        },
        {
          q: 'How much does the interest rate change the monthly payment?',
          a: 'On a $450,000 home with 20% down, the monthly principal and interest is $2,044 at 5.5% and $2,517 at 7.5%. That is $473 a month, and $170,329 more interest over the loan. The table on this page gives the payment at every rate in that range.',
        },
      ],
      sources: [
        {
          label: 'CFPB — How to calculate a mortgage payment',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
        {
          label: 'Freddie Mac — Primary Mortgage Market Survey (rate methodology)',
          url: 'https://www.freddiemac.com/pmms',
        },
        {
          label: 'HUD — FHA loan requirements and mortgage insurance',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Consumer Price Index (inflation, for the real-value note)',
          url: 'https://www.bls.gov/cpi/',
        },
      ],
      relatedGuides: [
        { slug: 'mortgage-payment-calculator-explained', title: 'Mortgage payment calculator explained' },
        { slug: 'how-mortgage-amortization-works', title: 'How mortgage amortization works' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Monthly payment vs total cost of a mortgage' },
        { slug: 'extra-mortgage-payments-math', title: 'The math behind extra mortgage payments' },
        { slug: 'how-to-read-an-amortization-schedule', title: 'How to read an amortization schedule' },
      ],
    },

    'rent-vs-buy': {
      name: 'Rent vs Buy Calculator',
      title: 'Rent vs Buy Calculator by Location: Real Cost Compared',
      description:
        'Compare renting and buying in your city: the monthly cost, the upfront cash, the equity built and the break-even month where owning overtakes renting.',
      short: 'Monthly cost, upfront outlay, equity build-up and the crossover month.',
      category: 'Home',
      methodNote:
        'The comparison is cash outflow and equity. It deliberately produces no verdict — the crossover month is a fact about the numbers you entered, not a recommendation.',
      sections: {
        theHome: 'The home',
        theRent: 'The rent',
        runningCosts: 'Running costs',
        assumptions: 'Assumptions',
      },
      fields: {
        purchasePrice: 'Purchase price',
        downPayment: 'Down payment',
        percentOfPrice: 'percent of price',
        mortgageRate: 'Mortgage rate',
        annualFixed: 'annual, fixed',
        loanTerm: 'Loan term',
        monthlyRent: 'Monthly rent',
        rentersInsurance: "Renter's insurance",
        perMonth: 'per month',
        propertyTax: 'Property tax',
        percentOfPricePerYear: '% of price per year',
        homeInsurance: 'Home insurance',
        perYear: 'per year',
        hoaFee: 'HOA or condo fee',
        maintenance: 'Maintenance',
        annualChangeInValue: 'Annual change in value',
        negativeModelsAFall: 'negative models a fall',
        compareOver: 'Compare over',
        closingCosts: 'Closing costs',
        percentOfPriceOnce: '% of price, once',
        sellingCosts: 'Selling costs',
        percentOfFinalValue: '% of final value',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`,
      },
      result: {
        headlineLabel: 'Monthly difference (owning minus renting)',
        monthlyRent: 'Monthly rent',
        monthlyOwnership: 'Monthly ownership',
        monthlyOwnershipAfterLoan: 'Monthly ownership once the loan is paid off',
        upfrontOutlay: 'Upfront outlay',
        equityBuilt: 'Equity built',
        homeValueAtHorizon: 'Home value at horizon',
        sellingCostsAtHorizon: 'Selling costs at horizon',
        netCostAtHorizon: 'Net cost of owning at horizon',
        crossover: 'Crossover',
        note: 'Ownership covers the mortgage payment while the loan runs, and property tax, insurance, HOA and maintenance after it. Equity is the home value minus the balance still owed, less the selling costs a sale at that point would cost.',
      },
      resultNote:
        'The crossover is the first month where the net cost of owning — cash paid minus the equity a sale would leave you — falls below the cash cost of renting. It is a fact about these numbers, not a recommendation.',
      chart: {
        title: 'The cost of renting against the cost of owning',
        note: 'Both lines are cumulative cash: the rent paid out, and the money spent on the home once the equity it builds is taken off, net of the selling costs of a sale at that point.',
        xAxis: 'years',
        series: [
          { key: 'rent', label: 'Rent paid' },
          { key: 'ownership', label: 'Net cost of owning' },
        ],
      },
      method: [
        'Each month the calculator runs two ledgers side by side. The renting ledger adds your rent and renter\'s insurance. The owning ledger adds the mortgage payment from the standard amortization formula, property tax, insurance, HOA and the maintenance allowance, plus the down payment and closing costs on the first month. The mortgage payment stops when the loan is paid off; the other running costs carry on for as long as you own the home.',
        "Alongside the second ledger it tracks the home's value, grown or shrunk each month at the annual rate you entered, and the balance still owed on the loan. The difference between the two is your equity:",
        'The net cost of owning is the cash you have paid, minus the equity you have built, plus the selling costs that a sale at that point would cost. The crossover month is the first month where that figure is lower than the rent you would have paid over the same period. Selling costs are not part of the monthly payment, because you do not pay them until you sell; they sit with the equity, where the sale happens.',
      ],
      formula: 'equity = home value − remaining loan balance',
      limits: [
        'It does not say which option is better for you. The two paths are compared on the numbers you supply and the crossover month is reported, nothing more.',
        'It does not model the tax treatment of a sale, the mortgage interest deduction, or the depreciation of a property over time.',
        'It does not price a specific loan. The mortgage rate you enter is the rate used; the page carries no live quotes and no lender information.',
        'It does not forecast home prices. The annual change in value you enter is applied month by month for the whole horizon, in both directions if you enter a negative number.',
        'It does not model the cost of moving out of a rented home. A deposit, an agent fee and moving costs sit outside the comparison on the renting side.',
        'It does not use the rate of a particular county or city. The property tax rate the page can fill in is the average for the state, and property tax is set locally, so the rate in one jurisdiction is usually different from the rate in the next.',
      ],
      faq: [
        {
          q: 'What does the crossover month mean?',
          a: 'It is the first month where the net cost of owning — the cash you have paid, minus the equity you have built, plus the selling costs of a sale at that point — is lower than the cash you would have paid in rent over the same period. Before that point renting has cost less in cash terms. After it, owning has cost less once equity is counted.',
        },
        {
          q: 'Why does the calculation include a maintenance allowance?',
          a: 'A home costs money to keep in repair regardless of whether a mortgage is attached to it, and that cost does not appear on any closing statement. The calculator applies it as a percentage of the purchase price each year, and the percentage is an input you set.',
        },
        {
          q: 'What happens to the home value in the calculation?',
          a: 'It is grown or shrunk every month at the annual rate you enter, then compared with the remaining loan balance to give the equity figure. A negative rate models a falling market; a zero rate holds the price flat.',
        },
        {
          q: 'Are selling costs included?',
          a: 'Yes. Selling costs are charged on the price of the home at the moment of the sale, so they are not part of the monthly payment. They reduce the equity that a sale would leave you, and they are therefore part of the net cost of owning and of the crossover month. The figure is reported on its own at the horizon.',
        },
        {
          q: 'What happens to the mortgage payment after the loan is paid off?',
          a: 'It stops. The principal and interest of the loan end with the loan, while property tax, insurance, HOA and maintenance carry on for as long as the home is owned. When the comparison runs past the end of the term, the months after it carry the running costs only.',
        },
        {
          q: 'What is the difference between total rent and net cost of ownership?',
          a: 'Total rent is simply what you pay in rent each month multiplied by the number of months. Net cost of ownership is what you pay in mortgage, tax, insurance, HOA and maintenance, plus the upfront outlay, minus the equity you have accumulated, plus the selling costs of a sale. The second figure can be negative, which means you have built more equity than you have paid out.',
        },
        {
          q: 'Does this include the tax consequences of selling a home?',
          a: 'No. Any gain on the sale, and any exclusion that applies to it, is outside the scope of this tool. The comparison here is a cash and equity comparison, not a tax comparison.',
        },
        {
          q: 'Where does the property tax rate come from?',
          a: 'It is an input. When the network can work out which state the request comes from, the page fills the field with the average effective property tax rate for that state, taken from the American Community Survey for 2024 and published by the Tax Foundation for 2026. Property tax is set by local governments, so the rate in a particular county or city is usually different from the state average, and the field stays editable.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Housing costs, renting and owning',
          url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/',
        },
        {
          label: 'HUD — Housing costs, property taxes and insurance guidance',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Consumer Price Index (inflation, for the appreciation note)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'FRED — Home price index series used for long-run price movement',
          url: 'https://fred.stlouisfed.org/series/HPINUS',
        },
        {
          label: 'Tax Foundation — Property Taxes by State and County, 2026',
          url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
        },
      ],
      relatedGuides: [
        { slug: 'rent-vs-buy-calculator-explained', title: 'Rent vs buy calculator explained' },
        { slug: 'rent-vs-buy-common-mistakes', title: 'Common mistakes in rent versus buy comparisons' },
        { slug: 'estimating-property-tax-and-home-insurance', title: 'Estimating property tax and home insurance' },
        { slug: 'down-payment-and-closing-costs-explained', title: 'Down payment and closing costs explained' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Monthly payment vs total cost of a mortgage' },
      ],
      script: {
        notWithinHorizon: 'Not within the horizon',
        month: 'Month {n}',
        propertyTaxDetected: 'Filled with {state}: the average effective property tax rate for the state.',
      },
    },

    'compound-interest': {
      name: 'Compound Interest Calculator',
      title: 'Compound Interest Calculator with Monthly Contributions',
      description:
        "Free compound interest calculator: a balance with monthly deposits, daily to yearly compounding, interest earned, and the value in today's dollars.",
      short: 'Balance, contributions, interest earned and the inflation-adjusted value.',
      category: 'Investing',
      methodNote:
        'The projection runs one period at a time, so the yearly table is produced by the same arithmetic that produces the final figure.',
      fields: {
        startingBalance: 'Starting balance',
        today: 'today',
        monthlyContribution: 'Monthly contribution',
        addedEachMonth: 'added each month',
        interestRate: 'Interest rate',
        annualNominal: 'annual, nominal',
        time: 'Time',
        years: 'years',
        compounding: 'Compounding',
        contributionTiming: 'Contribution timing',
        inflation: 'Inflation',
        annualForRealValue: 'annual, for the real-value figure',
        seeBalance: 'See the year-by-year balance',
      },
      frequencies: {
        monthly: 'Monthly',
        quarterly: 'Quarterly',
        twiceAYear: 'Twice a year',
        annually: 'Annually',
        everyTwoMonths: 'Every two months',
        everyFourMonths: 'Every four months',
      },
      timing: {
        endOfMonth: 'End of the month',
        startOfMonth: 'Start of the month',
      },
      table: {
        year: 'Year',
        balance: 'Balance',
        contributed: 'Contributed',
        interest: 'Interest',
        inTodaysDollars: "In today's dollars",
      },
      result: {
        headlineLabel: 'Balance at the end of the period',
        totalContributions: 'Total contributions',
        interestEarned: 'Interest earned',
        inTodaysDollars: "In today's dollars",
        effectiveAnnualRate: 'Effective annual rate',
        realAnnualRate: 'Real annual rate',
        horizon: 'Horizon',
        note: 'The balance is in the dollars you entered. The inflation-adjusted figure converts it to the purchasing power of the starting year.',
      },
      resultNote:
        'The rate you enter is used exactly as entered for the whole period. This page does not look up a market rate.',
      chart: {
        title: 'What the balance is made of',
        note: 'The line is the balance. The band under it is the part of it that came from interest rather than from the contributions.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Balance' },
          { key: 'contributed', label: 'Contributed' },
        ],
      },
      method: [
        'The projection advances one compounding period at a time. In each period the balance earns interest at the period rate, and then the contribution for that period is added — at the end of the period or the start of it, depending on the setting. Running the periods in sequence rather than using one closed expression is what produces the year-by-year table, and the final balance is the same either way.',
        'In closed form the same result is:',
        'where P is the starting balance, r is the annual rate divided by the number of compounding periods per year, n is the number of periods, and PMT is the contribution made in each period. A contribution made at the start of the period earns interest for that whole period, so the contribution term is multiplied by (1 + r) in that case.',
        'The real figures come from two adjustments. The effective annual rate is (1 + r) raised to the number of periods per year, which is what a 7 % nominal rate actually becomes once a year of monthly compounding is applied. The real rate takes that effective rate and divides it by the inflation factor, and the balance in today\'s dollars is the nominal balance divided by inflation compounded over the same period.',
      ],
      formula: 'FV = P(1 + r)ⁿ + PMT · ((1 + r)ⁿ − 1) / r',
      limits: [
        'It does not predict a return. The rate you enter is used exactly as entered for the whole period; no historical average, no forecast and no market data feed this page.',
        "It does not model taxes, fees or account charges. A real account's balance will differ by whatever the provider takes.",
        'It does not model market volatility. Real balances fall in years when real markets fall, and no fixed rate captures that.',
        'It does not tell you how to invest or whether to save. It projects a number under the assumptions you supply.',
      ],
      faq: [
        {
          q: 'Why can the compounding frequency only be 1, 2, 3, 4, 6 or 12?',
          a: 'Because the contributions here are made monthly, and the calculator keeps the compounding period and the contribution period the same. Any frequency that divides twelve keeps that arithmetic exact rather than approximate. In practice those six cover daily-to-yearly compounding against monthly deposits.',
        },
        {
          q: 'What is the difference between the nominal and the effective annual rate?',
          a: 'The nominal rate is the number on the account: 7 %. The effective rate is what the balance actually earns once a year of compounding is applied, so 7 % compounded monthly is 7.229 %. The page shows both, because the difference matters over long periods.',
        },
        {
          q: 'What does the real value mean?',
          a: 'It is the final balance expressed in the purchasing power of the starting year. The calculation divides the nominal balance by the inflation rate compounded over the same period, which shows how much of the balance is real growth and how much is the same dollars going further.',
        },
        {
          q: 'Does the timing of the contribution change the result?',
          a: 'Yes, and the page shows both. A contribution made at the start of each period earns interest for that whole period, so it ends with more than the same contribution made at the end. The difference is small per payment but compounds over decades.',
        },
        {
          q: 'What happens at a zero interest rate?',
          a: 'The balance grows by the contributions alone, with no interest. The calculator handles this case explicitly rather than dividing by zero, which is why the figure is exactly the deposits made.',
        },
        {
          q: 'Is a regular contribution required?',
          a: 'No. Setting the monthly contribution to zero turns the calculation into a plain compound interest projection on the starting balance, which is the right model for a lump sum already invested.',
        },
      ],
      sources: [
        {
          label: 'SEC — Investor.gov: compound interest and the cost of fees',
          url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
        },
        {
          label: 'BLS — Consumer Price Index (for the inflation-adjusted figures)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'Federal Reserve — Time deposit and savings rate data',
          url: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — Compound interest and the growth of a traditional IRA',
          url: 'https://www.irs.gov/retirement-plans/traditional-iras',
        },
      ],
      relatedGuides: [
        { slug: 'compound-interest-calculator-explained', title: 'Compound interest calculator explained' },
        { slug: 'compound-vs-simple-interest', title: 'Compound interest vs simple interest' },
        { slug: 'how-compounding-frequency-changes-results', title: 'How compounding frequency changes the result' },
        { slug: 'inflation-and-real-returns-explained', title: 'Inflation and real returns explained' },
        { slug: 'understanding-apr', title: 'Understanding APR and the annual percentage rate' },
      ],
      script: {
        yearsOne: '1 year',
        yearsOther: '{n} years',
      },
    },
    'net-pay': {
      name: 'Take-Home Pay Calculator',
      title: 'Paycheck Calculator 2026: Take-Home Pay After Taxes',
      description:
        'Free 2026 paycheck calculator: take-home pay after federal tax, Social Security, Medicare and state tax in all 50 states, per paycheck or per year.',
      short: 'What a wage becomes after federal tax, payroll tax and state tax.',
      category: 'Pay',
      methodNote:
        'The figures are the 2026 tax year: Rev. Proc. 2025-32 for the federal brackets and the standard deduction, and the Social Security Administration for the payroll tax limits. Nothing on this page is a quote from a payroll provider.',
      fields: {
        grossPay: 'Gross pay',
        payPeriod: 'Pay period',
        filingStatus: 'Filing status',
        stateRate: 'State income tax rate',
        stateRateHint: 'the rate for your bracket',
        retirementContribution: '401(k) or 403(b) contribution',
        retirementHint: 'per year — still subject to the payroll taxes',
        healthContribution: 'HSA or FSA contribution',
        healthHint: 'per year — not subject to the payroll taxes',
        perYear: 'per year',
        debtName: 'Debt',
        balance: 'Balance',
        rate: 'Rate',
        minimum: 'Minimum payment',
      },
      terms: {
        payPeriods: {
          year: 'Annually',
          month: 'Monthly',
          week: 'Weekly',
          day: 'Per day',
          hour: 'Hourly',
        },
        filingStatuses: {
          single: 'Single',
          married: 'Married filing jointly',
          head: 'Head of household',
        },
      },
      result: {
        headlineLabel: 'Take-home pay',
        annualGross: 'Gross pay for the year',
        federalTax: 'Federal income tax',
        socialSecurity: 'Social Security',
        medicare: 'Medicare',
        additionalMedicare: 'Additional Medicare tax',
        stateTax: 'State income tax',
        totalTax: 'Total tax',
        netPerMonth: 'Take-home per month',
        effectiveRate: 'Effective tax rate',
        note:
          'The take-home amount is the gross pay less the deductions above, divided by the number of pay periods in the year.',
        negativeNote:
          'The deductions are as large as the gross pay, and the payroll taxes are still charged on them, so the take-home figure is below zero. The annual limits on the contributions are not checked here.',
      },
      resultNote:
        'A payroll system uses the withholding elections on the W-4 and the amounts already withheld during the year, so the figure on a real paycheque moves a little from month to month.',
      chart: {
        title: 'Where the gross pay goes',
        note: 'One bar for the year, split into the part that reaches the wage and the parts that are taken out of it.',
        xAxis: 'none',
        series: [
          { key: 'net', label: 'Take-home pay' },
          { key: 'federal', label: 'Federal income tax' },
          { key: 'socialSecurity', label: 'Social Security' },
          { key: 'medicare', label: 'Medicare' },
          { key: 'state', label: 'State income tax' },
        ],
      },
      formula:
        'take-home = gross pay − pre-tax deductions − federal income tax − Social Security − Medicare − state income tax',
      method: [
        'The calculation starts from the gross pay and works backwards through the deductions, in the order a payroll system applies them. The pre-tax deductions come out first, because a contribution to a 401(k) or to a health account is taken out of the wage before it is taxed. What is left is the taxable wage.',
        'The two deductions are not treated the same way. A 401(k) or 403(b) contribution is excluded from income, but it is still wages for Social Security and Medicare, so it lowers the federal tax and leaves the payroll taxes alone. An HSA or FSA contribution taken out of the paycheque is excluded from income and from Social Security wages, so it lowers both.',
        'Federal income tax is calculated on that taxable wage. The standard deduction for the filing status is subtracted, and the result is run through the 2026 bracket table. Each bracket is a fixed amount of tax plus a percentage of the income above the bottom of that bracket, which is how the IRS publishes the table.',
        'The payroll taxes come next. They are worked out on the wage less any HSA or FSA contribution, because a 401(k) contribution stays in the wage for these purposes. Social Security is 6.2% of the wage up to the taxable maximum of $184,500 for 2026. Medicare is 1.45% of the whole wage with no ceiling, and the Additional Medicare Tax is 0.9% of the part above $200,000 for a single filer, or above $250,000 for married filing jointly.',
        'The state income tax is the rate the reader types in, applied to the taxable income. It is an estimate: most states tax in bands, so one number applied to the whole income overstates what most people pay. The final figure is what is left, divided by the number of pay periods in the year.',
      ],
      limits: [
        'It does not model tax credits. The child tax credit, the earned income credit and the education credits change the final figure and are not in the calculation.',
        'It does not model capital gains, self-employment income, or the treatment of income above the Social Security wage base, where Medicare still applies and Social Security does not.',
        'It does not model local taxes. City and county income taxes are separate from the state rate.',
        'The pay period counts are conventional: 12 months, 52 weeks, 260 working days, or 2,080 hours for a 40-hour week over 52 weeks. A reader paid on a different schedule can enter the yearly figure instead.',
        'The HSA and FSA contribution is treated as a salary reduction taken out of the paycheque, which is what makes it free of Social Security and Medicare. An HSA contribution made straight from a bank account is wages for Social Security, and that case is not in the calculation.',
        'A 401(k) contribution above the annual limit for 2026 is partly subject to the payroll taxes again, and this calculation charges the payroll taxes on the whole contribution.',
        'It does not check the annual limits on the contributions. A 401(k) or HSA contribution as large as the whole pay leaves the take-home figure below zero, because the payroll taxes are still charged on it.',
      ],
      faq: [
        {
          q: 'Why is my take-home pay lower than the gross minus the income tax?',
          a: 'Because the wage is reduced by Social Security and Medicare before the income tax is calculated. Those are payroll taxes on the job itself, separate from the income tax on the paycheque.',
        },
        {
          q: 'Does a 401(k) contribution reduce my Social Security and Medicare?',
          a: 'No. It comes off the wage before the federal income tax is worked out, but it is still wages for the payroll taxes, so Social Security and Medicare are charged on it. An HSA or FSA contribution taken out of the paycheque is different: it comes off the base for those taxes as well. That is why the two are entered separately.',
        },
        {
          q: 'Does this use my actual tax bracket?',
          a: 'It uses the 2026 bracket table and the standard deduction for the filing status, so the figure is close to what a payroll system calculates for a wage earner with no other income. It knows nothing about credits, other deductions or other income.',
        },
        {
          q: 'What is the difference between the effective and the marginal rate?',
          a: 'The marginal rate is the rate the next dollar of taxable income is taxed at, and it is the highest bracket the income reaches. The effective rate is the total tax divided by the whole income, and it is lower, because the higher brackets only apply to the part of the income above them.',
        },
        {
          q: 'Which state rate should I use?',
          a: 'The rate that applies to your own bracket in your state. Most states tax in bands, so the effective rate is lower than the top rate. The one number is exactly right in a flat-rate state and in a state with no income tax.',
        },
        {
          q: 'Why is the Social Security tax capped and the Medicare tax is not?',
          a: 'Social Security has a taxable maximum set every year, $184,500 for 2026, and earnings above it are not taxed for Social Security. Medicare has no ceiling, so it applies to every dollar of the wage.',
        },
        {
          q: 'Can I use this to work out my tax bill?',
          a: 'No. It calculates the tax withheld from a wage. A tax return is a different calculation: it includes other income, deductions, credits and the payments already made, and it is filed once a year rather than every pay period.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, inflation adjustments for the 2026 tax year',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'Social Security Administration — 2026 wage base and cola',
          url: 'https://www.ssa.gov/cola/',
        },
        {
          label: 'Social Security Administration — Publication 15, Employer Tax Guide',
          url: 'https://www.ssa.gov/pubs/EN-05-10035.pdf',
        },
        {
          label: 'IRS — Tax Topic 401, Wages and salaries',
          url: 'https://www.irs.gov/taxtopics/tc401',
        },
        {
          label: 'Social Security Administration — POMS RS 01402.038, Tax-favored health plans',
          url: 'https://secure.ssa.gov/poms.nsf/lnx/0301402038',
        },
        {
          label: 'IRS — Tax Topic 511, Withholding',
          url: 'https://www.irs.gov/taxtopics/tc511',
        },
      ],
      relatedGuides: [
        {
          slug: 'net-pay-calculator-explained',
          title: 'How take-home pay is calculated',
        },
      ],
    },

    'income-tax': {
      name: 'Federal Income Tax Calculator',
      title: 'Income Tax Calculator 2026: Federal and State Tax',
      description:
        'Free 2026 income tax calculator: federal and state tax on a year of income, by filing status, with the standard deduction and effective vs marginal rate.',
      short: 'Federal and state income tax on a year of earnings, with both rates shown.',
      category: 'Pay',
      methodNote:
        'The federal brackets and the standard deduction are the 2026 figures from Rev. Proc. 2025-32, published 3 November 2025. The state tax is worked out from the 2026 brackets, the standard deduction, the personal exemption and the credits of the state you pick, taken from the Tax Foundation tables of 28 April 2026. The head of household tables, the federal income tax deduction and the state credits come from the forms of the states themselves. The payroll taxes that come out of a wage are not part of this calculation; they are in the take-home pay calculator.',
      script: {
        stateDetected: 'Filled with {state}: the state your request comes from.',
        childrenTotal: 'Qualifying children in total: {count}',
      },
      fields: {
        grossIncome: 'Gross income for the year',
        filingStatus: 'Filing status',
        itemisedDeduction: 'Itemized deduction',
        standardDeduction: 'Standard deduction',
        useStandard: 'Use the standard deduction',
        state: 'State',
        stateHint: 'for the state tax',
        stateNone: 'No state',
        children: 'Qualifying children',
        childrenHint: 'by age at the end of the tax year',
        childBand: 'Children aged {range}',
        stateTaxOverride: 'Your own state tax',
        stateTaxOverrideHint: 'leave empty to use the model',
        preTax: 'Pre-tax deductions',
        preTaxHint: '401(k), HSA, FSA per year',
        perYear: 'per year',
      },
      terms: {
        filingStatuses: {
          single: 'Single',
          married: 'Married filing jointly',
          head: 'Head of household',
        },
      },
      result: {
        headlineLabel: 'Federal income tax',
        taxableIncome: 'Taxable income',
        deductionApplied: 'Deduction applied',
        standardDeduction: 'Standard deduction',
        itemisedDeduction: 'Itemized deduction',
        federalTax: 'Federal income tax',
        stateTaxableIncome: 'State taxable income',
        stateCredits: 'State credits',
        stateChildCredit: 'State child tax credit',
        federalTaxDeducted: 'Federal tax deducted',
        stateTax: 'State income tax',
        totalTax: 'Total tax',
        effectiveRate: 'Effective rate',
        marginalRate: 'Marginal rate',
        afterTax: 'Income after tax',
        note:
          'The deduction applied is the larger of the two: the standard deduction for the filing status, or the itemized deduction entered on the left. The state tax is worked out from the state you pick.',
      },
      resultNote:
        'The figure is a tax liability, not the amount withheld from a paycheque. The federal figure does not include the federal credits or the payments already made during the year; the state figure includes the state credits the model carries.',
      chart: {
        title: 'What the income is left with',
        note: 'One bar for the year, split into the part that stays with the reader and the part that goes to tax.',
        xAxis: 'none',
        series: [
          { key: 'afterTax', label: 'Income after tax' },
          { key: 'federal', label: 'Federal income tax' },
          { key: 'state', label: 'State income tax' },
        ],
      },
      formula:
        'taxable income = gross income − pre-tax deductions − deduction; tax = bracket table applied to taxable income; state tax = the state brackets applied to the adjusted gross income less the state standard deduction and exemption, less the federal income tax paid where the state allows it, less the state credits',
      method: [
        'The calculation starts with the gross income for the year and takes the pre-tax deductions off, because a 401(k) contribution or a health account contribution is not taxed as income.',
        'The deduction comes next. The standard deduction for the filing status is used unless the reader enters an itemized deduction, and the larger of the two is the one that applies. The standard deduction for 2026 is $16,100 for a single filer, $32,200 for married filing jointly and $24,150 for head of household.',
        'What is left is the taxable income, and the tax is the 2026 bracket table applied to it. Each bracket is a fixed amount of tax plus a percentage of the income above the bottom of that bracket, the way the IRS publishes it.',
        'The two rates answer different questions. The marginal rate is the rate the next dollar of taxable income is taxed at, which is the highest bracket the income reaches. The effective rate is the total tax divided by the whole income, and it is lower because the higher brackets only touch the part of the income above them.',
        'The state tax is worked out on its own. The state starts from the adjusted gross income, takes off its own standard deduction and personal exemption where it gives them as exclusions, applies its own brackets slice by slice, and takes off the credits it pays. The states that give the exemption or the standard deduction as a credit instead get it off the tax, which is where those credits are counted.',
        'The table of the filing status is used. The states that publish a head of household table of their own have it here, taken from their own forms, and the states that do not publish one are worked out from the single filer table.',
        'Three states let a taxpayer deduct the federal income tax paid: Alabama, Missouri and Oregon. Where a state does, the deduction comes off the income before the state brackets are applied, with the limit and the share each state sets.',
        'The state credits are worked out from the age of the children, because that is what they turn on. New York pays $1,000 for a child under four and $500 for a child from four to sixteen, Minnesota pays $1,800 for a child under eighteen, and a few states pay nothing for a child who is past a certain age.',
      ],
      limits: [
        'It does not model the federal tax credits. The federal child tax credit, the federal earned income credit and the education credits reduce the tax and are not in the calculation.',
        'It does not model the capital gains and ordinary income distinction, so a year with investment income is calculated at the ordinary rates.',
        'It does not model the senior deduction, or any deduction outside the standard and itemized amounts entered on the left.',
        'It does not model self-employment tax, which is charged on the net earnings of a self-employed person and has its own base and rate.',
        'It does not model the state and local income tax deduction that many states allow inside their itemized deductions.',
        'It does not model capital gains rates, the surtaxes some states charge high earners, or the taxes of city and county governments.',
        'It does not use the head of household table of Vermont, whose rates for 2026 are published as preliminary figures, so a Vermont head of household is worked out from the single filer table.',
        'It does not carry every state credit. The state earned income tax credit is there for the states that set it as a percentage of the federal credit and for the three that work it out on their own, and the child tax credit is there for the states whose credit turns on the age of the child. The credits of the other states are not in it.',
      ],
      faq: [
        {
          q: 'Which deduction should I use?',
          a: 'The standard deduction unless the itemized deductions add up to more. The calculator shows the standard deduction for the filing status and the itemized figure side by side, so the comparison is one glance.',
        },
        {
          q: 'What is the difference between the effective and the marginal rate?',
          a: 'The marginal rate is the rate the next dollar of taxable income is taxed at. The effective rate is the total tax divided by the whole income, and it is lower, because the brackets above the first one only apply to the part of the income above them.',
        },
        {
          q: 'Why does the tax jump at a certain income?',
          a: 'That is the bracket boundary. Above it, another dollar is taxed at the next rate, so the tax rises faster than the income. The marginal rate tells you which band the income is in.',
        },
        {
          q: 'Does this include Social Security and Medicare?',
          a: 'No. Those are payroll taxes charged on a wage, with their own ceilings, and they are calculated in the take-home pay calculator instead.',
        },
        {
          q: 'What is the state tax figure?',
          a: 'The tax the state itself charges, worked out from that state\'s 2026 brackets, its standard deduction, its personal exemption and its credits. The state is picked from the list, and the page fills it in with the state your request comes from when the network can work that out. Change the state and the whole figure changes with it.',
        },
        {
          q: 'Can I put in my own state tax?',
          a: 'Yes. The field under the state takes a figure and replaces the calculated one with it. It is empty by default, and while it is empty the calculation is what the page shows.',
        },
        {
          q: 'Why does the page ask for the age of each child?',
          a: 'Because the state child tax credits turn on the age of the child. New York pays $1,000 for a child under four and $500 for a child from four to sixteen, Minnesota pays $1,800 for a child under eighteen, and some states pay nothing for a child who is past a certain age. The bands are the ages the states cut at, and the number of children in them is what the earned income credit counts as well.',
        },
        {
          q: 'Is this the amount I will owe?',
          a: 'It is the tax before credits and before the payments already made during the year. A return adds the credits, adds anything else that was not taxed through payroll, and subtracts what has already been paid.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, inflation adjustments for the 2026 tax year',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'IRS — Tax Topic 505, Tax Withholding and Estimated Tax Payments',
          url: 'https://www.irs.gov/taxtopics/tc505',
        },
        {
          label: 'IRS — Tax Topic 611, Income Tax',
          url: 'https://www.irs.gov/taxtopics/tc611',
        },
        {
          label: 'Tax Foundation — State Individual Income Tax Rates and Brackets, 2026',
          url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
        },
        {
          label: 'Tax Foundation — Facts & Figures 2026, state individual income tax rates as of 28 April 2026',
          url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
        },
      ],
      relatedGuides: [
        {
          slug: 'income-tax-calculator-explained',
          title: 'How federal income tax is calculated',
        },
      ],
    },

    'debt-payoff': {
      name: 'Debt Payoff Calculator',
      title: 'Debt Payoff Calculator: Avalanche vs Snowball',
      description:
        'Free debt payoff calculator: pay off several debts with the avalanche or snowball order and see the months to debt-free and the interest each one saves.',
      short: 'Pay off several debts at once and compare the order.',
      category: 'Debt',
      methodNote:
        'The model is a month-by-month simulation: interest accrues on the balance at the start of the month, every debt that is still open takes its own minimum payment, and the rest of the money goes to the debt the reader picked.',
      fields: {
        debtName: 'Debt',
        balance: 'Balance',
        rate: 'Interest rate',
        minimum: 'Minimum payment',
        addDebt: 'Add a debt',
        removeDebt: 'Remove this debt',
        extraPayment: 'Extra monthly payment',
        extraPaymentHint: 'on top of every minimum payment',
      },
      terms: {
        strategies: {
          minimum: 'Minimums only',
          avalanche: 'Avalanche',
          snowball: 'Snowball',
        },
        orderHints: {
          avalanche: 'highest interest rate first',
          snowball: 'smallest balance first',
        },
      },
      result: {
        headlineLabel: 'Interest saved',
        interestSaved: 'Interest saved against the minimums',
        monthsToFree: 'Months to debt-free',
        totalInterest: 'Total interest',
        totalPaid: 'Total paid',
        minimumOnly: 'Minimums only',
        avalanche: 'Avalanche',
        snowball: 'Snowball',
        minimumsNeverCover: 'Never paid off',
        minimumsNeverCoverNote:
          'At least one of these debts is charged more interest in a month than the payments cover, so that balance grows instead of falling. A run that never clears the debts has no finished schedule, so it reports no months and no interest: those figures would describe the end of the simulation rather than the debts.',
        note:
          'Avalanche pays the highest rate first and costs the least in interest. Snowball clears the smallest balance first and finishes that debt sooner. The difference between the two is the price of the order.',
      },
      resultNote:
        'The three runs use the same debts and the same extra payment. The only thing that changes is the order the extra money goes in.',
      chart: {
        title: 'The balance under each order',
        note: 'A run that never clears the debts is left out: its balance grows instead of falling, and the shape of that line would describe the end of the simulation rather than a schedule. The line for the extra payment reaches zero.',
        xAxis: 'years',
        series: [
          { key: 'avalanche', label: 'Avalanche' },
          { key: 'snowball', label: 'Snowball' },
          { key: 'minimumOnly', label: 'Minimums only' },
        ],
      },
      formula:
        'interest for the month = balance at the start of the month × annual rate ÷ 12; every open debt takes its own minimum payment, interest first and principal second; the rest of the money goes to the debt the order points at',
      method: [
        'The calculation is a month-by-month simulation. At the start of each month the interest is charged on the balance and added to it. The money available that month is the sum of every minimum payment plus the extra payment entered on the left. Every debt that still has a balance takes its own minimum payment, and that payment covers its interest first and its principal second.',
        'A debt that has been cleared stops taking a minimum payment, and that minimum joins the money going to the next debt. That is the mechanism behind the difference between the orders: the same monthly amount, spent on a different debt, stops different balances sooner.',
        'The avalanche order sends the extra money to the highest interest rate first. It costs the least in interest, because the interest it stops is the most expensive money the reader is paying.',
        'The snowball order sends the extra money to the smallest balance first. It costs more in interest overall and it clears one account sooner, which is a different kind of result. The calculator shows both, and the interest saved in each case, so the two can be compared on the same numbers.',
      ],
      limits: [
        'It does not model variable rates. A credit card on a variable rate changes the interest as the index moves, and the schedule here assumes the rate stays where it was typed.',
        'It does not model fees: late fees, balance transfer fees and annual card fees are not in the total.',
        'It charges interest monthly. A credit card that compounds daily charges a little more over the year, and the real figure on a card balance is usually slightly higher than this one.',
        'It does not model the tax treatment of the interest, which on some debts can be deducted and on others cannot.',
        'It does not model a change in the minimum payments, which lenders sometimes lower for hardship and sometimes raise as the balance falls.',
      ],
      faq: [
        {
          q: 'What is the difference between the avalanche and the snowball?',
          a: 'Only the order. Avalanche sends the extra money to the highest interest rate first, snowball to the smallest balance first. The debts, the minimums and the extra payment are the same in both runs.',
        },
        {
          q: 'Which one saves more money?',
          a: 'Avalanche, in the interest. The extra money stops the most expensive debt first, so less interest accrues over the life of the debts. The calculator prints the difference in the interest saved for each order.',
        },
        {
          q: 'Why does the snowball exist if it costs more?',
          a: 'It clears the smallest balance first, so a balance goes to zero sooner. That is a different result from the one the interest measures, and the calculator shows both so the two can be compared on the same numbers.',
        },
        {
          q: 'How is the interest calculated?',
          a: 'On the balance at the start of each month, at the annual rate divided by twelve, and it is added to the balance. Payments then go to that interest first and to the principal afterwards.',
        },
        {
          q: 'What happens to the minimum payment of a debt that is cleared?',
          a: 'It is added to the money going to the next debt, so the monthly amount going to the debts never falls. That is what makes the payoff dates shorter than the sum of the separate schedules.',
        },
        {
          q: 'Does this account for a credit card compounding daily?',
          a: 'No. The model charges interest once a month. A card that compounds every day charges a little more over a year, so the real figure on a card balance is usually a little higher than the one here.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Ask CFPB, consumer questions and answers',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Credit card tools and consumer guidance',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'How paying off several debts works',
        },
      ],
    },

    'debt-snowball': {
      name: 'Debt Snowball Calculator',
      title: 'Debt Snowball Calculator: Smallest Balance First',
      description:
        'Free debt snowball calculator: every spare dollar goes to the smallest balance first, with the months to debt-free and the interest the order costs.',
      short: 'Clear the smallest balance first and see the months to debt-free.',
      category: 'Debt',
      methodNote:
        'The model is the month-by-month simulation the site uses for every payoff order. The snowball is one order; the payoff calculator runs the same debts through both.',
      fields: {
        debtName: 'Debt',
        balance: 'Balance',
        rate: 'Interest rate',
        minimum: 'Minimum payment',
        addDebt: 'Add a debt',
        removeDebt: 'Remove this debt',
        extraPayment: 'Extra monthly payment',
        extraPaymentHint: 'on top of every minimum payment',
      },
      result: {
        headlineLabel: 'Interest saved against the minimums',
        monthsToFree: 'Months to debt-free',
        totalInterest: 'Total interest',
        totalPaid: 'Total paid',
        minimumOnly: 'Minimums only',
        minimumsNeverCover: 'Never paid off',
        minimumsNeverCoverNote:
          'At least one of these debts is charged more interest in a month than the payments cover, so that balance grows instead of falling. A run that never clears the debts has no finished schedule, so it reports no months and no interest: those figures would describe the end of the simulation rather than the debts.',
        note: 'The snowball order, on the debts and the extra payment you entered.',
      },
      resultNote:
        'Both lines use the same debts and the same extra payment. The only thing that changes is where the extra money goes.',
      chart: {
        title: 'The balance under the snowball order',
        note: 'A run that never clears the debts is left out: its balance grows instead of falling. The line for the extra payment reaches zero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Snowball' },
          { key: 'minimumOnly', label: 'Minimums only' },
        ],
      },
      formula:
        'interest for the month = balance at the start of the month × annual rate ÷ 12; every open debt takes its own minimum payment; whatever is left goes to the smallest balance, then to the next smallest once it is cleared',
      method: [
        'The calculation is a month-by-month simulation. At the start of each month the interest is charged on the balance and added to it. The money available that month is the sum of every minimum payment plus the extra payment entered on the left.',
        'Under the snowball the extra money goes to the debt with the smallest balance. The payment covers that month\'s interest first and reduces the balance with what is left. When the debt is cleared its minimum payment joins the money going to the next smallest balance, so the amount leaving the account every month never falls.',
        'That is the whole difference from the avalanche order: the same monthly total, aimed at a different debt. The smallest balance reaches zero sooner, and the interest over the whole plan is higher than the avalanche charges on the same numbers.',
      ],
      limits: [
        'It does not model variable rates. A credit card on a variable rate changes the interest as the index moves, and the schedule here assumes the rate stays where it was typed.',
        'It does not model fees: late fees, balance transfer fees and annual card fees are not in the total.',
        'It charges interest monthly. A credit card that compounds daily charges a little more over the year, and the real figure on a card balance is usually slightly higher than this one.',
        'It does not model a change in the minimum payments, which lenders sometimes lower for hardship and sometimes raise as the balance falls.',
      ],
      faq: [
        {
          q: 'What is the snowball order?',
          a: 'Every debt takes its own minimum payment, and the extra money goes to the debt with the smallest balance until it is cleared. Its minimum then joins the money going to the next smallest balance, and so on down the list.',
        },
        {
          q: 'Why does the snowball clear a debt sooner?',
          a: 'Because the extra money is aimed at the balance that takes the fewest dollars to clear. The smallest debt reaches zero in the earliest months, and the payment that was going to it is then free to work on the next one.',
        },
        {
          q: 'What does the snowball cost compared with the avalanche?',
          a: 'More in total interest, on the same debts and the same extra payment. The extra money stops the smallest balance first rather than the most expensive one, so more of the expensive interest is charged along the way. The payoff calculator prints the gap between the two runs in dollars.',
        },
        {
          q: 'How is the interest calculated here?',
          a: 'On the balance at the start of each month, at the annual rate divided by twelve, and it is added to the balance. Payments then go to that interest first and to the principal afterwards.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Ask CFPB, consumer questions and answers',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Credit card tools and consumer guidance',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'How paying off several debts works',
        },
      ],
    },

    'debt-avalanche': {
      name: 'Debt Avalanche Calculator',
      title: 'Debt Avalanche Calculator: Highest Interest Rate First',
      description:
        'Free debt avalanche calculator: every spare dollar goes to the highest interest rate first, with the months to debt-free and the interest the order saves.',
      short: 'Clear the highest interest rate first and see the interest it saves.',
      category: 'Debt',
      methodNote:
        'The model is the month-by-month simulation the site uses for every payoff order. The avalanche is one order; the payoff calculator runs the same debts through both.',
      fields: {
        debtName: 'Debt',
        balance: 'Balance',
        rate: 'Interest rate',
        minimum: 'Minimum payment',
        addDebt: 'Add a debt',
        removeDebt: 'Remove this debt',
        extraPayment: 'Extra monthly payment',
        extraPaymentHint: 'on top of every minimum payment',
      },
      result: {
        headlineLabel: 'Interest saved against the minimums',
        monthsToFree: 'Months to debt-free',
        totalInterest: 'Total interest',
        totalPaid: 'Total paid',
        minimumOnly: 'Minimums only',
        minimumsNeverCover: 'Never paid off',
        minimumsNeverCoverNote:
          'At least one of these debts is charged more interest in a month than the payments cover, so that balance grows instead of falling. A run that never clears the debts has no finished schedule, so it reports no months and no interest: those figures would describe the end of the simulation rather than the debts.',
        note: 'The avalanche order, on the debts and the extra payment you entered.',
      },
      resultNote:
        'Both lines use the same debts and the same extra payment. The only thing that changes is where the extra money goes.',
      chart: {
        title: 'The balance under the avalanche order',
        note: 'A run that never clears the debts is left out: its balance grows instead of falling. The line for the extra payment reaches zero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Avalanche' },
          { key: 'minimumOnly', label: 'Minimums only' },
        ],
      },
      formula:
        'interest for the month = balance at the start of the month × annual rate ÷ 12; every open debt takes its own minimum payment; whatever is left goes to the highest interest rate, then to the next highest once it is cleared',
      method: [
        'The calculation is a month-by-month simulation. At the start of each month the interest is charged on the balance and added to it. The money available that month is the sum of every minimum payment plus the extra payment entered on the left.',
        'Under the avalanche the extra money goes to the debt with the highest interest rate. The payment covers that month\'s interest first and reduces the balance with what is left. When the debt is cleared its minimum payment joins the money going to the next highest rate, so the amount leaving the account every month never falls.',
        'The order is chosen to stop the most expensive interest first, so on the same debts and the same extra payment the avalanche charges the least interest of the two. It does not clear a balance as early as the snowball does, and the calculator shows the months either way.',
      ],
      limits: [
        'It does not model variable rates. A credit card on a variable rate changes the interest as the index moves, and the schedule here assumes the rate stays where it was typed.',
        'It does not model fees: late fees, balance transfer fees and annual card fees are not in the total.',
        'It charges interest monthly. A credit card that compounds daily charges a little more over the year, and the real figure on a card balance is usually slightly higher than this one.',
        'It does not model a change in the minimum payments, which lenders sometimes lower for hardship and sometimes raise as the balance falls.',
      ],
      faq: [
        {
          q: 'What is the avalanche order?',
          a: 'Every debt takes its own minimum payment, and the extra money goes to the debt with the highest interest rate until it is cleared. Its minimum then joins the money going to the next highest rate, and so on down the list.',
        },
        {
          q: 'Why does the avalanche cost less in interest?',
          a: 'Because the extra money lands on the balance that is charged the most per month. Every dollar of principal taken off that balance stops the highest rate in the plan, so less interest accrues over the life of the debts.',
        },
        {
          q: 'How much does the avalanche save against the minimums?',
          a: 'The calculator prints the difference between the avalanche run and the same debts paid at the minimums only. It is a dollar figure for the numbers you entered, and it is left empty when the minimums do not clear the debts at all.',
        },
        {
          q: 'How is the interest calculated here?',
          a: 'On the balance at the start of each month, at the annual rate divided by twelve, and it is added to the balance. Payments then go to that interest first and to the principal afterwards.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Ask CFPB, consumer questions and answers',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Credit card tools and consumer guidance',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'How paying off several debts works',
        },
      ],
    },

    'amortization-calculator': {
      name: 'Amortization Calculator',
      title: 'Amortization Calculator: Loan Schedule by Year',
      description:
        'Free amortization calculator: the monthly payment on a fixed-rate loan, the total interest, and the principal, interest and balance left for every year.',
      short: 'The monthly payment, the total interest and the year-by-year schedule of one loan.',
      category: 'Home',
      methodNote:
        'The payment, the schedule and the effect of an extra principal payment are set out below. The page models the loan on its own: property tax, insurance and HOA are not part of it.',
      fields: {
        loanAmount: 'Loan amount',
        interestRate: 'Interest rate',
        annualFixed: 'annual, fixed',
        loanTerm: 'Loan term',
        extraPrincipal: 'Extra principal',
        perMonth: 'per month',
        firstPayment: 'First payment',
        month: 'month',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`,
      },
      table: {
        heading: 'The schedule, year by year',
        year: 'Year',
        principal: 'Principal',
        interest: 'Interest',
        balance: 'Balance',
      },
      result: {
        headlineLabel: 'Monthly payment (principal & interest)',
        totalInterest: 'Total interest',
        totalPaid: 'Total paid',
        paidOff: 'Paid off',
        note: 'The payment, the interest and the balance, using the numbers you entered.',
      },
      resultNote:
        'Change a field and the schedule is rebuilt as you type. The arithmetic runs in this page; nothing is sent anywhere.',
      chart: {
        title: 'The balance and the interest, year by year',
        note: 'The balance falls as the loan is paid down, and the interest charged each year falls with it.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Balance' },
          { key: 'interest', label: 'Interest paid' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'The scheduled monthly payment comes from the standard amortization formula, the one a lender uses:',
        'P is the amount borrowed, r is the annual rate divided by twelve, and n is the term in months. From that one figure the schedule is built month by month: interest is charged on the balance still outstanding at the start of the month, and whatever is left of the payment after that interest reduces the balance.',
        'The table groups the months into years. Each row is one year of payments: the principal that went to the balance, the interest charged, and the balance still outstanding at the end of the year.',
        'An extra monthly payment goes to principal, so it lowers the balance the next month\'s interest is charged on. The scheduled payment stays where it is, the loan ends earlier, and the total interest falls.',
      ],
      limits: [
        'It models a fixed rate only. A variable-rate loan or a line of credit changes its interest as the index moves, and this schedule assumes the rate stays where it was typed.',
        'It covers the loan alone. Property tax, homeowners insurance and an HOA fee are costs beside the loan and are not in these figures.',
        'It does not include fees: origination charges, points, closing costs and late fees are not in the total.',
        'It assumes a payment every month without a missed or late one, and a rate that does not change before the loan is paid off.',
      ],
      faq: [
        {
          q: 'What is an amortization schedule?',
          a: 'It is the loan written out payment by payment: how much of each payment is interest, how much reduces the balance, and what is left after it. The table on this page is the same schedule grouped into years.',
        },
        {
          q: 'How is the monthly payment worked out?',
          a: 'It is the standard amortization formula: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), where P is the amount borrowed, r is the monthly rate and n is the number of payments. The payment is level; only its split between interest and principal changes.',
        },
        {
          q: 'Why is so much of the early payment interest?',
          a: 'Interest is charged on the balance outstanding at the start of the month, and in the first year that balance is close to the whole loan. So interest takes most of the payment and the principal portion is small, and the two swap round over the term.',
        },
        {
          q: 'What is the monthly payment on a $320,000 loan at 6.5% for 30 years?',
          a: 'It is $2,022.62 a month, and the interest over the life of the loan is $408,140.64. That is $728,140.64 paid back in all, on top of the $320,000 borrowed.',
        },
        {
          q: 'What happens to the last payment?',
          a: 'A rounded monthly payment leaves a few cents outstanding at the end of the term, so the final payment is adjusted to close the loan at exactly zero. Lenders adjust the last payment the same way.',
        },
        {
          q: 'Does an extra payment shorten the loan or lower the payment?',
          a: 'It shortens the loan. The extra goes to principal, so the balance the next month\'s interest is charged on is smaller while the scheduled payment stays the same. The loan ends earlier and the total interest falls.',
        },
      ],
      sources: [
        {
          label: 'CFPB — How to calculate a mortgage payment',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
      ],
      relatedGuides: [
        {
          slug: 'how-to-read-an-amortization-schedule',
          title: 'How to read an amortization schedule',
        },
        {
          slug: 'how-mortgage-amortization-works',
          title: 'How mortgage amortization works',
        },
      ],
    },
  },
};

export type UiDictionary = typeof en;
