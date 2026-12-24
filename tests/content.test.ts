/* Texts and routes: both languages complete, titles that fit a search result, living links. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { textsOf } from '@/content';
import { GUIDE_TEXTS } from '@/content/guides';
import * as pages from '@/content/pages';
import { exampleReport } from '@/lib/examples';
import { EXAMPLE_IDS } from '@/lib/events';
import { LOCALES, plural } from '@/lib/i18n';
import { GUIDES, PAGE_KEYS, ROUTES, trail } from '@/lib/routes';
import { figures } from '@/lib/stats';

/** Paths of every text in an object, so both languages can be laid side by side. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => shape(item, `${path}[${index}]`));
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([key, item]) => shape(item, `${path}.${key}`));
  return [`${path}: ${typeof value}`];
}
const strings = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(strings)
      : [];

test('the Polish interface has the shape of the English one', () => {
  assert.deepEqual(shape(textsOf('pl')).sort(), shape(textsOf('en')).sort());
});

test('longer texts say the same things in both languages', () => {
  for (const text of [...Object.values(GUIDE_TEXTS), ...Object.values(pages)])
    assert.deepEqual(shape(text.pl), shape(text.en));
});

test('no text has a long dash or a link to a page that is gone', () => {
  const all = [textsOf('en'), textsOf('pl'), GUIDE_TEXTS, { ...pages }, ROUTES];
  for (const text of all.flatMap(strings)) {
    assert.ok(!text.includes('—'), text);
    for (const [, key] of text.matchAll(/\]\(([a-z0-9-]+)\)/g))
      assert.ok(key in ROUTES, `${key} in: ${text}`);
  }
});

test('titles, descriptions and addresses are unique and fit a search result', () => {
  for (const kind of ['title', 'description', 'path'] as const) {
    const values = PAGE_KEYS.flatMap((key) => LOCALES.map((locale) => ROUTES[key][kind][locale]));
    assert.equal(new Set(values).size, values.length, kind);
    const limit = { title: 60, description: 155, path: 60 }[kind];
    for (const value of values) assert.ok(value.length < limit, `${value.length}: ${value}`);
  }
  for (const key of PAGE_KEYS) assert.equal(trail(key)[0], 'home');
  assert.deepEqual(Object.keys(GUIDE_TEXTS).sort(), [...GUIDES].sort());
});

test('the notes of the examples fit their figures', () => {
  const [seven, eleven, eight] = EXAMPLE_IDS.map((id) => exampleReport(id));
  const share = (from: number, to: number) =>
    figures(seven.events.filter(({ at }) => at >= from * 60 && at < to * 60)).passShare!;
  /* "Wins more duels than he loses" and "after the hour the last pass gets worse". */
  assert.ok(figures(seven.events).duelShare! > 0.5);
  assert.ok(share(0, 60) > share(60, 91));
  /* "Loses most duels", "rarely gets into the box", "came off after 78 minutes". */
  assert.ok(figures(eleven.events).duelShare! < 0.5);
  assert.ok(figures(eleven.events).boxTouches! < 4);
  assert.equal(eleven.minutes, 78);
  assert.ok(figures(eight.events).passShare! > 0.85);
});

test('Polish counts take the right form', () => {
  const forms = ['tydzień', 'tygodnie', 'tygodni'];
  assert.deepEqual(
    [1, 2, 4, 5, 12, 14, 21, 22, 25].map((count) => plural(count, 'pl', forms)),
    [
      'tydzień',
      'tygodnie',
      'tygodnie',
      'tygodni',
      'tygodni',
      'tygodni',
      'tygodni',
      'tygodnie',
      'tygodni',
    ],
  );
});
