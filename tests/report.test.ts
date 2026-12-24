/* The rules of the desk: events, figures, the heat map, files and the camera. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  EXAMPLE_IDS,
  blankReport,
  clockText,
  inBox,
  readReport,
  toSpot,
  zoneOf,
  type MatchEvent,
  type Spot,
} from '@/lib/events';
import { exampleReport } from '@/lib/examples';
import { fileName, readJson, writeCsv, writeJson } from '@/lib/files';
import { LEVELS, field, heatPaths, outline } from '@/lib/heat';
import { centre, figures, isProgressive, pairs, per90, quarters } from '@/lib/stats';
import { project, unproject } from '@/lib/view';

const TODAY = '2026-12-24';
const pass = (spot: Spot, to: Spot, ok = true, at = 0): MatchEvent => ({
  id: 1,
  type: 'pass',
  at,
  spot,
  to,
  ok,
});
const event = (type: 'shot' | 'duel' | 'touch', spot: Spot, ok = true, at = 0): MatchEvent => ({
  id: 1,
  type,
  at,
  spot,
  ok,
});

test('spots stay on the pitch and know their zone', () => {
  assert.deepEqual(toSpot(-4, 90), [0, 68]);
  assert.deepEqual(toSpot(52.547, 33.96), [52.5, 34]);
  assert.deepEqual(zoneOf([105, 68]), [2, 2]);
  assert.deepEqual(zoneOf([0, 0]), [0, 0]);
  assert.ok(inBox([95, 34]) && !inBox([95, 5]) && !inBox([80, 34]));
  assert.equal(clockText(3790), '63:10');
});

test('a progressive pass gains ten metres towards the goal or enters the box', () => {
  assert.ok(isProgressive(pass([50, 34], [60, 34])));
  assert.ok(!isProgressive(pass([50, 34], [59.9, 34])));
  assert.ok(!isProgressive(pass([50, 34], [70, 34], false)), 'a failed pass never counts');
  assert.ok(isProgressive(pass([88, 60], [89, 50])), 'into the box');
  assert.ok(!isProgressive(pass([92, 30], [96, 36])), 'inside the box already');
});

test('figures of a small report add up by hand', () => {
  const found = figures([
    pass([40, 34], [60, 34]),
    pass([60, 34], [75, 34]),
    pass([80, 60], [95, 40]),
    pass([30, 10], [30, 20], false),
    event('shot', [94, 34], true),
    { ...event('shot', [93, 34]), goal: true },
    event('shot', [80, 34], false),
    event('duel', [50, 50], true),
    event('duel', [50, 50], false),
    event('touch', [95, 34]),
  ]);
  assert.equal(found.passes, 4);
  assert.equal(found.passShare, 0.75);
  assert.equal(found.progressive, 3);
  assert.equal(found.finalThird, 1);
  assert.equal(found.intoBox, 1);
  assert.equal(found.passLength, 20);
  assert.equal(found.shots, 3);
  assert.equal(found.onTarget, 2);
  assert.equal(found.goals, 1);
  assert.equal(found.shotDistance, 16);
  assert.equal(found.duelShare, 0.5);
  assert.equal(found.actions, 8);
  assert.equal(found.boxTouches, 3);
});

test('an empty report has no shares, no middle and no heat', () => {
  const found = figures([]);
  assert.equal(found.passShare, null);
  assert.equal(found.passLength, null);
  assert.equal(found.passes, 0);
  assert.equal(centre([]), null);
  assert.deepEqual(heatPaths([]), []);
});

test('counts are compared per 90 minutes', () => {
  assert.equal(per90(10, 45), 20);
  const one = {
    ...blankReport('a', TODAY),
    minutes: 90,
    events: [pass([1, 1], [2, 2]), pass([1, 1], [2, 2])],
  };
  const two = { ...blankReport('b', TODAY), minutes: 30, events: [pass([1, 1], [2, 2])] };
  const row = pairs(one, two).find(({ id }) => id === 'passes')!;
  assert.deepEqual([row.a, row.b, row.more], [2, 3, 'b']);
  assert.equal(pairs(one, two).find(({ id }) => id === 'duelShare')!.more, null);
});

test('parts of 15 minutes hold every event, added time included', () => {
  const parts = quarters([
    event('touch', [1, 1], true, 0),
    event('duel', [1, 1], true, 900),
    event('shot', [1, 1], true, 5700),
  ]);
  assert.deepEqual([parts[0].touch, parts[1].duel, parts[5].shot], [1, 1, 1]);
});

test('the heat map peaks where the events are and its shapes are closed and nested', () => {
  const spots: Spot[] = [
    [80, 20],
    [81, 21],
    [79, 19],
    [30, 50],
  ];
  const map = field(spots);
  let best: [number, number, number] = [0, 0, 0];
  for (let row = 0; row < map.height; row += 1)
    for (let column = 0; column < map.width; column += 1)
      if (map.at(column, row) > best[0])
        best = [map.at(column, row), (column - 1) * 2.5, (row - 1) * 2.5];
  assert.equal(best[0], 1);
  assert.ok(Math.hypot(best[1] - 80, best[2] - 20) < 2.5);
  const area = (shape: Spot[]) =>
    Math.abs(
      shape.reduce((sum, [x, y], index) => {
        const [a, b] = shape[(index + 1) % shape.length];
        return sum + x * b - a * y;
      }, 0),
    ) / 2;
  let before = Infinity;
  for (const level of LEVELS) {
    const shapes = outline(map, level);
    const all = shapes.reduce((sum, shape) => sum + area(shape), 0);
    assert.ok(all > 0 && all < before, `level ${level}`);
    before = all;
  }
  assert.equal(outline(map, 0.2).length, 2, 'two separate places make two shapes');
  for (const path of heatPaths([
    [0, 0],
    [105, 68],
  ]))
    assert.ok(!path.includes('NaN') && path.endsWith('Z'));
});

test('a report survives JSON and damaged data is cleaned', () => {
  const report = exampleReport('winger-7');
  assert.deepEqual(readJson(writeJson(report), report.id, TODAY), report);
  assert.equal(readJson('{"app":"other","report":{}}', 'x', TODAY), null);
  assert.equal(readJson('not json', 'x', TODAY), null);
  assert.equal(readReport({ events: 'none' }, 'x', TODAY), null);
  const cleaned = readReport(
    {
      player: 'A'.repeat(500),
      date: '2026-02-30',
      minutes: 900,
      ratings: { technique: 9, decisions: 4, charm: 5 },
      verdict: 'buy',
      events: [
        { type: 'pass', spot: [1, 2] },
        { type: 'tackle', spot: [1, 2] },
        { type: 'shot', spot: [500, -3], at: -8, ok: false, goal: true },
        { type: 'duel', spot: [1, 'a'] },
        null,
      ],
    },
    'x',
    TODAY,
  )!;
  assert.equal(cleaned.player.length, 80);
  assert.equal(cleaned.date, TODAY);
  assert.equal(cleaned.minutes, 130);
  assert.deepEqual(cleaned.ratings, { decisions: 4 });
  assert.equal(cleaned.verdict, '');
  assert.deepEqual(cleaned.events, [
    { id: 3, type: 'shot', at: 0, spot: [105, 0], ok: true, goal: true },
  ]);
});

test('the CSV has one line per event and the same columns in each', () => {
  const report = exampleReport('winger-11');
  const lines = writeCsv(report).trimEnd().split('\r\n');
  assert.equal(lines.length, report.events.length + 1);
  for (const line of lines) assert.equal(line.split(',').length, 10, line);
  assert.equal(fileName('Żółć, nr 7'), 'zolc-nr-7');
  assert.equal(fileName('  '), 'report');
});

test('examples are the same every time, on the pitch and within the minutes played', () => {
  for (const id of EXAMPLE_IDS) {
    const report = exampleReport(id);
    assert.deepEqual(exampleReport(id), report);
    assert.equal(report.example, id);
    assert.equal(report.player, '');
    for (const item of report.events) {
      assert.ok(item.at <= report.minutes * 60, `${id} ${item.at}`);
      for (const [x, y] of [item.spot, item.to ?? item.spot])
        assert.ok(x >= 0 && x <= 105 && y >= 0 && y <= 68);
    }
  }
});

test('a click on the drawn pitch finds the spot it shows', () => {
  for (const spot of [
    [0, 0],
    [105, 68],
    [52.5, 34],
    [88.5, 13.8],
    [12, 60],
  ] as Spot[]) {
    const [x, y] =
      unproject(project(spot)) ?? unproject([project(spot)[0] * 0.999, project(spot)[1] * 0.999])!;
    assert.ok(Math.hypot(x - spot[0], y - spot[1]) < 0.4, `${spot} became ${x}, ${y}`);
  }
  assert.equal(unproject([900, -10]), null);
});
