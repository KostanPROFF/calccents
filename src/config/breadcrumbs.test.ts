import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { breadcrumbList } from './breadcrumbs.ts';

/**
 * The breadcrumb trail in structured data.
 *
 * A trail that does not match the visible navigation is a claim the page
 * does not support, so the shape of the object is held here.
 */
describe('the breadcrumb trail', () => {
  const trail = breadcrumbList(
    [
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/tools/' },
      { name: 'Rent vs Buy Calculator', path: '/tools/rent-vs-buy/' },
    ],
    'https://calccents.com',
  );

  it('is a breadcrumb list', () => {
    assert.equal(trail['@context'], 'https://schema.org');
    assert.equal(trail['@type'], 'BreadcrumbList');
  });

  it('numbers the crumbs from one, in the order they are shown', () => {
    const items = trail['itemListElement'] as { position: number; name: string }[];
    assert.equal(items.length, 3);
    assert.deepEqual(
      items.map((item) => item.position),
      [1, 2, 3],
    );
    assert.deepEqual(
      items.map((item) => item.name),
      ['Home', 'Calculators', 'Rent vs Buy Calculator'],
    );
  });

  it('gives every crumb an absolute address', () => {
    const items = trail['itemListElement'] as { item: string }[];
    assert.equal(items[0]?.item, 'https://calccents.com/');
    assert.equal(items[1]?.item, 'https://calccents.com/tools/');
    assert.equal(items[2]?.item, 'https://calccents.com/tools/rent-vs-buy/');
  });

  it('keeps the locale prefix on the addresses', () => {
    const russian = breadcrumbList(
      [
        { name: 'Главная', path: '/ru/' },
        { name: 'Калькуляторы', path: '/ru/tools/' },
      ],
      'https://calccents.com',
    );
    const items = russian['itemListElement'] as { item: string }[];
    assert.equal(items[0]?.item, 'https://calccents.com/ru/');
    assert.equal(items[1]?.item, 'https://calccents.com/ru/tools/');
  });
});
