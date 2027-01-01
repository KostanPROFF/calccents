import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { appHref, isAppPath, toAppHtml } from './app-html.ts';

const LOCALES = ['en', 'ru', 'zh'];
const ORIGIN = 'https://calccents.com';
const href = (value: string): string => appHref(value, LOCALES, ORIGIN);

describe('appHref', () => {
  it('points a page the app carries at its file', () => {
    assert.equal(href('/tools/net-pay/'), '/tools/net-pay/index.html');
    assert.equal(href('/ru/guides/understanding-apr/'), '/ru/guides/understanding-apr/index.html');
  });

  it('keeps the query and the fragment after the file name', () => {
    assert.equal(href('/tools/net-pay/#faq'), '/tools/net-pay/index.html#faq');
    assert.equal(href('/tools/?a=1#b'), '/tools/index.html?a=1#b');
  });

  it('opens the calculators instead of the landing page', () => {
    assert.equal(href('/'), '/tools/index.html');
    assert.equal(href('/ru/'), '/ru/tools/index.html');
  });

  it('sends a page the app does not carry to the website', () => {
    assert.equal(href('/privacy/'), 'https://calccents.com/privacy/');
    assert.equal(href('/ru/contact/'), 'https://calccents.com/ru/contact/');
  });

  it('leaves files, fragments and outside links alone', () => {
    for (const value of ['/favicon.svg', '#main', 'https://www.irs.gov/', '//cdn.test/x/', 'mailto:a@b.c']) {
      assert.equal(href(value), value);
    }
  });
});

describe('isAppPath', () => {
  it('does not take a section name that only starts the same', () => {
    assert.equal(isAppPath('/toolset/', LOCALES), false);
    assert.equal(isAppPath('/zh/tools/', LOCALES), true);
  });
});

describe('toAppHtml', () => {
  it('rewrites links and nothing else', () => {
    assert.equal(
      toAppHtml('<link href="/tools/"><a class="x" href="/tools/">t</a>', LOCALES, ORIGIN),
      '<link href="/tools/"><a class="x" href="/tools/index.html">t</a>',
    );
  });
});
