import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { STATES } from '../lib/data/states.ts';
import { buildAmortization } from '../lib/calc/mortgage.ts';
import {
  EXAMPLE,
  STATE_MORTGAGE_PAGES,
  paymentAt,
  stateMortgagePath,
  stateSlug,
} from './stateMortgage.ts';
import { sitemapLastModified } from './sitemapDates.ts';

/**
 * The state mortgage calculator pages.
 *
 * The pages print figures a reader will act on and titles a search engine
 * will show, so the figures have to match the calculator and the titles
 * have to fit the space a result gives them.
 */
describe('the state mortgage pages', () => {
  it('has one page for every state and DC, each at its own address', () => {
    assert.equal(STATE_MORTGAGE_PAGES.length, Object.keys(STATES).length);
    const slugs = new Set(STATE_MORTGAGE_PAGES.map((page) => page.slug));
    assert.equal(slugs.size, STATE_MORTGAGE_PAGES.length);
    for (const slug of slugs) {
      assert.match(slug, /^[a-z]+(-[a-z]+)*$/);
    }
  });

  it('uses the rate from the state table', () => {
    for (const page of STATE_MORTGAGE_PAGES) {
      assert.equal(page.propertyTaxRate, STATES[page.code]?.propertyTaxRate);
    }
  });

  it('keeps titles within 60 characters and descriptions within 140 to 160', () => {
    for (const page of STATE_MORTGAGE_PAGES) {
      assert.ok(page.title.length <= 60, `${page.slug}: title is ${page.title.length}`);
      assert.ok(
        page.description.length >= 140 && page.description.length <= 160,
        `${page.slug}: description is ${page.description.length}`,
      );
    }
  });

  it('counts every other state as lower, higher or equal', () => {
    const total = STATE_MORTGAGE_PAGES.length;
    for (const page of STATE_MORTGAGE_PAGES) {
      const equal = STATE_MORTGAGE_PAGES.filter(
        (other) => other.code !== page.code && other.propertyTaxRate === page.propertyTaxRate,
      ).length;
      assert.equal(page.lowerCount + page.higherCount + equal, total - 1);
    }
  });

  it('prints the payment the calculator would produce', () => {
    const texas = STATE_MORTGAGE_PAGES.find((page) => page.code === 'TX');
    assert.ok(texas);
    const direct = buildAmortization({
      principal: 360_000,
      annualRatePercent: 6.5,
      termYears: 30,
      propertyTaxAnnual: 450_000 * (1.4 / 100),
      homeownersInsuranceAnnual: 1_800,
      hoaMonthly: 0,
      extraMonthlyPayment: 0,
      startDate: new Date('2027-01-01T00:00:00Z'),
    });
    assert.equal(texas.example.totalMonthly, direct.monthlyPiti);
    assert.equal(texas.example.principalAndInterest, 2275.44);
    assert.ok(Math.abs(texas.example.propertyTaxMonthly - 525) < 1e-9);
    assert.equal(paymentAt(EXAMPLE.homePrice, 1.4).totalMonthly, texas.example.totalMonthly);
  });

  it('names the District of Columbia the way it is searched for', () => {
    const dc = STATE_MORTGAGE_PAGES.find((page) => page.code === 'DC');
    assert.equal(dc?.slug, 'washington-dc');
    assert.equal(stateSlug('New Hampshire'), 'new-hampshire');
  });

  it('gives every page a date in the sitemap', () => {
    const dates = sitemapLastModified();
    for (const page of STATE_MORTGAGE_PAGES) {
      assert.ok(dates.get(stateMortgagePath(page)), `${page.slug} has no sitemap date`);
    }
  });
});
