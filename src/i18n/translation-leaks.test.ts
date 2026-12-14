import { strict as assert } from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, it } from 'node:test';

/*
 * Machine translation sometimes leaves English fragments or placeholder tokens
 * in the text ("Leading.MINUS", "وزارةDevelopment"). These checks read the
 * translation files as text, so they catch a leak in any string, wherever it sits.
 */
const dir = new URL('./ui/', import.meta.url);
const files = readdirSync(dir).filter((name) => name.endsWith('.ts') && name !== 'index.ts');
const lines = (name: string) => readFileSync(new URL(name, dir), 'utf8').split('\n');

describe('translated interface text', () => {
  it('has no placeholder tokens such as Leading.MINUS', () => {
    for (const name of files) {
      lines(name).forEach((line, i) => {
        assert.doesNotMatch(line, /\b[A-Z][a-z]+\.[A-Z]{3,}\b/, `${name}:${i + 1}`);
      });
    }
  });

  it('has no internal key or English word glued into a translated word', () => {
    // "jurosLockerados", "وأرصدة_statesCredits": a lower-case word run into a capitalised one, or a code key.
    // Placeholders such as {reviewerName} and the names below are not text.
    const names = /\b(JavaScript|AdSense|LinkedIn|YouTube)\b/g;
    for (const name of files.filter((n) => n !== 'en.ts')) {
      lines(name).forEach((line, i) => {
        for (const [, value] of line.matchAll(/'((?:[^'\\]|\\.)*)'/g)) {
          if (/^[\w.-]+$/.test(value)) continue; // an identifier such as 'socialSecurity', not prose
          const text = value.replace(/\{[^}]*\}/g, '').replace(names, '');
          assert.doesNotMatch(text, /[a-zà-ỹ\u0600-\u06FF]{3,}[A-Z][a-z]{3,}|_[a-z]+[A-Z]/, `${name}:${i + 1}`);
        }
      });
    }
  });

  it('has no English word glued onto an Arabic word', () => {
    // A one-letter prefix (و, ب, ل, ف, ك) before a name such as وMedicare is normal Arabic.
    lines('ar.ts').forEach((line, i) => {
      assert.doesNotMatch(line, /[؀-ۿ]{2,}[A-Za-z]/, `ar.ts:${i + 1}`);
    });
  });
});
