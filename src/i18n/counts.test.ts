import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';

import { LOCALES } from './locales.ts';
import { guidesPhrase } from './counts.ts';
import { getUi } from './ui/index.ts';

describe('the guide count in running text', () => {
  it('puts the noun in the form each number needs', () => {
    assert.equal(guidesPhrase('en', 19), '19 guides');
    assert.equal(guidesPhrase('en', 1), '1 guide');
    assert.equal(guidesPhrase('ru', 19), '19 руководств');
    assert.equal(guidesPhrase('ru', 21), '21 руководство');
    assert.equal(guidesPhrase('ru', 22), '22 руководства');
    assert.equal(guidesPhrase('uk', 19), '19 посібників');
    assert.equal(guidesPhrase('uk', 23), '23 посібники');
    assert.equal(guidesPhrase('ar', 19), '19 دليلًا');
    assert.equal(guidesPhrase('ar', 5), '5 أدلة');
    assert.equal(guidesPhrase('es', 19), '19 guías');
  });

  /*
   * A count written into the text by hand goes stale the day a guide is added.
   * Every language has to say it through a placeholder instead.
   */
  it('is a placeholder in every language, never a number typed in', () => {
    for (const locale of LOCALES) {
      const ui = getUi(locale);
      for (const text of [ui.about.isBody[0], ui.guidesIndex.description]) {
        assert.match(text, /\{guides\}|\{guideCount\}/, `${locale}: ${text.slice(0, 60)}`);
      }
    }
  });
});
