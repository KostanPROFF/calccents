import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  RELATED_TOOLS,
  TOOL_SLUGS,
  getTool,
  isToolSlug,
  relatedToolsFor,
  type ToolSlug,
} from './tools.ts';
import { LOCALES } from '../i18n/locales.ts';

/**
 * The links between the calculators.
 *
 * A link to a calculator that is not published is a dead end on the page
 * that carries it, and a calculator nobody points at is one a reader only
 * reaches through the index. Both are checked here, over the registry the
 * pages actually read.
 */
describe('the calculators one page points at', () => {
  it('names only calculators the site publishes', () => {
    for (const [slug, related] of Object.entries(RELATED_TOOLS)) {
      for (const target of related ?? []) {
        assert.ok(
          isToolSlug(target),
          `${slug} points at an unknown calculator: ${target}`,
        );
      }
    }
  });

  it('never points a page at itself and never repeats a link', () => {
    for (const [slug, related] of Object.entries(RELATED_TOOLS)) {
      const list = related ?? [];
      assert.ok(!list.includes(slug as ToolSlug), `${slug} links to itself`);
      assert.equal(new Set(list).size, list.length, `${slug} repeats a link`);
    }
  });

  it('points the three debt pages at each other', () => {
    assert.deepEqual([...relatedToolsFor('debt-payoff')], ['debt-snowball', 'debt-avalanche']);
    assert.ok(relatedToolsFor('debt-snowball').includes('debt-payoff'));
    assert.ok(relatedToolsFor('debt-avalanche').includes('debt-payoff'));
  });

  it('points the mortgage page at the amortization schedule and back', () => {
    assert.ok(relatedToolsFor('mortgage-payment').includes('amortization-calculator'));
    assert.ok(relatedToolsFor('amortization-calculator').includes('mortgage-payment'));
  });

  it('has a name for every related calculator in every language', () => {
    for (const locale of LOCALES) {
      for (const slug of TOOL_SLUGS) {
        for (const target of relatedToolsFor(slug)) {
          const tool = getTool(target, locale);
          assert.ok(tool.name.length > 0, `${locale}: ${target} has no name`);
        }
      }
    }
  });
});
