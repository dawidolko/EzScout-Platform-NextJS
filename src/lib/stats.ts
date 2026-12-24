/*
 * Figures from events. Every definition here is written out on the page about match events,
 * because the same word means different things to different data companies.
 */
import {
  PITCH,
  inBox,
  toGoal,
  distanceTo,
  type EventType,
  type MatchEvent,
  type Report,
  type Spot,
} from './events';

/** Metres a pass must gain towards the goal to count as progressive. */
export const PROGRESS = 10;
const FINAL_THIRD = (PITCH.length / 3) * 2;

/** Our rule: completed, and at least 10 m closer to the goal or carried into the box. */
export const isProgressive = ({ type, ok, spot, to }: MatchEvent) =>
  type === 'pass' &&
  ok &&
  Boolean(to) &&
  (toGoal(spot) - toGoal(to!) >= PROGRESS || (inBox(to!) && !inBox(spot)));

export type MetricId =
  | 'passes'
  | 'passShare'
  | 'progressive'
  | 'finalThird'
  | 'intoBox'
  | 'passLength'
  | 'shots'
  | 'onTarget'
  | 'goals'
  | 'shotDistance'
  | 'duels'
  | 'duelShare'
  | 'actions'
  | 'boxTouches';

/** How a figure is written: a count (also per 90 minutes), a share or metres. */
export const METRICS: { id: MetricId; kind: 'count' | 'share' | 'metres' }[] = [
  { id: 'passes', kind: 'count' },
  { id: 'passShare', kind: 'share' },
  { id: 'progressive', kind: 'count' },
  { id: 'finalThird', kind: 'count' },
  { id: 'intoBox', kind: 'count' },
  { id: 'passLength', kind: 'metres' },
  { id: 'shots', kind: 'count' },
  { id: 'onTarget', kind: 'count' },
  { id: 'goals', kind: 'count' },
  { id: 'shotDistance', kind: 'metres' },
  { id: 'duels', kind: 'count' },
  { id: 'duelShare', kind: 'share' },
  { id: 'actions', kind: 'count' },
  { id: 'boxTouches', kind: 'count' },
];

/** Null where there is nothing to divide by, so an empty report never shows 0%. */
export type Figures = Record<MetricId, number | null>;

const mean = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;

export function figures(events: MatchEvent[]): Figures {
  const of = (type: EventType) => events.filter((event) => event.type === type);
  const passes = of('pass');
  const good = passes.filter((event) => event.ok);
  const shots = of('shot');
  const duels = of('duel');
  const won = duels.filter((event) => event.ok);
  const onBall = events.filter((event) => event.type !== 'duel');
  return {
    passes: passes.length,
    passShare: passes.length ? good.length / passes.length : null,
    progressive: passes.filter(isProgressive).length,
    finalThird: good.filter(({ spot, to }) => spot[0] < FINAL_THIRD && to![0] >= FINAL_THIRD)
      .length,
    intoBox: good.filter(({ spot, to }) => !inBox(spot) && inBox(to!)).length,
    passLength: mean(good.map(({ spot, to }) => distanceTo(spot, to!))),
    shots: shots.length,
    onTarget: shots.filter((event) => event.ok).length,
    goals: shots.filter((event) => event.goal).length,
    shotDistance: mean(shots.map((event) => toGoal(event.spot))),
    duels: won.length,
    duelShare: duels.length ? won.length / duels.length : null,
    actions: onBall.length,
    boxTouches: onBall.filter((event) => inBox(event.spot)).length,
  };
}

export const per90 = (value: number, minutes: number) => (value / minutes) * 90;

/** The middle of everything the player did. */
export function centre(events: MatchEvent[]): Spot | null {
  if (!events.length) return null;
  return [mean(events.map(({ spot }) => spot[0]))!, mean(events.map(({ spot }) => spot[1]))!];
}

/** Events in six parts of 15 minutes. Added time belongs to the last one. */
export function quarters(events: MatchEvent[]): Record<EventType, number>[] {
  const parts = Array.from({ length: 6 }, () => ({ pass: 0, shot: 0, duel: 0, touch: 0 }));
  for (const { type, at } of events) parts[Math.min(5, Math.floor(at / 900))][type] += 1;
  return parts;
}

export type Side = 'a' | 'b' | null;
export type Pair = { id: MetricId; kind: string; a: number | null; b: number | null; more: Side };

/** Two reports side by side. Counts are taken per 90 minutes, or unequal playing time would win. */
export function pairs(first: Report, second: Report): Pair[] {
  const [one, two] = [figures(first.events), figures(second.events)];
  return METRICS.map(({ id, kind }) => {
    const fair = (value: number | null, minutes: number) =>
      value !== null && kind === 'count' ? per90(value, minutes) : value;
    const a = fair(one[id], first.minutes);
    const b = fair(two[id], second.minutes);
    /* What reads the same is the same: whole percents, and one decimal for the rest. */
    const shown = (value: number) => Math.round(value * (kind === 'share' ? 100 : 10));
    const more =
      a === null || b === null || shown(a) === shown(b) ? null : a > b ? ('a' as const) : 'b';
    return { id, kind, a, b, more };
  });
}
