/*
 * Three made-up reports. The events come from a fixed random sequence shaped by a role, so
 * they are the same on the server and in every browser. No real player or match is behind
 * them, and every place that shows one says "Example".
 */
import {
  GOAL,
  toSpot,
  type ExampleId,
  type MatchEvent,
  type Report,
  type Spot,
  type EventType,
} from './events';

/** Mulberry32: a small sequence that is good enough to scatter dots. */
function sequence(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

type Role = {
  seed: number;
  counts: Record<EventType, number>;
  /** Where the player works: middle, spread in metres and share of the events. */
  places: { middle: Spot; spread: Spot; share: number }[];
  /** Share of passes that arrive and of duels that are won. */
  passes: number;
  duels: number;
  /** Mean length of a pass and how much of it goes forward (0 sideways, 1 straight on). */
  length: number;
  forward: number;
  shots: { from: Spot; ok: boolean; goal?: boolean; at: number }[];
  minutes: number;
};

const ROLES: Record<ExampleId, Role> = {
  'winger-7': {
    seed: 3443,
    counts: { pass: 34, shot: 0, duel: 16, touch: 14 },
    places: [
      { middle: [78, 58], spread: [12, 5], share: 0.55 },
      { middle: [92, 48], spread: [6, 7], share: 0.25 },
      { middle: [48, 57], spread: [12, 6], share: 0.2 },
    ],
    passes: 0.76,
    duels: 0.62,
    length: 15,
    forward: 0.45,
    shots: [
      { from: [91, 47], ok: true, at: 1330 },
      { from: [84, 42], ok: false, at: 2460 },
      { from: [96, 41], ok: true, goal: true, at: 3790 },
      { from: [88, 50], ok: false, at: 4610 },
    ],
    minutes: 90,
  },
  'winger-11': {
    seed: 3,
    counts: { pass: 46, shot: 0, duel: 9, touch: 11 },
    places: [
      { middle: [66, 12], spread: [14, 6], share: 0.6 },
      { middle: [82, 24], spread: [8, 8], share: 0.25 },
      { middle: [40, 12], spread: [10, 6], share: 0.15 },
    ],
    passes: 0.87,
    duels: 0.44,
    length: 18,
    forward: 0.55,
    shots: [
      { from: [86, 26], ok: true, at: 2010 },
      { from: [80, 30], ok: false, at: 4020 },
    ],
    minutes: 78,
  },
  'midfielder-8': {
    seed: 17,
    counts: { pass: 62, shot: 0, duel: 14, touch: 8 },
    places: [
      { middle: [50, 36], spread: [13, 13], share: 0.7 },
      { middle: [70, 32], spread: [9, 12], share: 0.3 },
    ],
    passes: 0.89,
    duels: 0.57,
    length: 17,
    forward: 0.35,
    shots: [{ from: [79, 35], ok: false, at: 3105 }],
    minutes: 90,
  },
};

function eventsOf(role: Role): MatchEvent[] {
  const next = sequence(role.seed);
  /** Three throws added up fall near the middle more often than at the ends, from -1 to 1. */
  const near = () => ((next() + next() + next()) / 3) * 2 - 1;
  const place = (): Spot => {
    let at = next();
    const zone = role.places.find(({ share }) => (at -= share) < 0) ?? role.places[0];
    return toSpot(
      zone.middle[0] + near() * zone.spread[0] * 1.6,
      zone.middle[1] + near() * zone.spread[1] * 1.6,
    );
  };
  const events: Omit<MatchEvent, 'id'>[] = role.shots.map(({ from, ok, goal, at }) => ({
    type: 'shot',
    at,
    spot: from,
    ok,
    ...(goal ? { goal } : {}),
  }));
  for (const type of ['pass', 'duel', 'touch'] as const)
    for (let count = 0; count < role.counts[type]; count += 1) {
      const spot = place();
      const at = Math.round(40 + next() * (role.minutes * 60 - 80));
      if (type !== 'pass') {
        events.push({ type, at, spot, ok: type === 'touch' || next() < role.duels });
        continue;
      }
      const ok = next() < role.passes;
      const length = role.length * (0.45 + next() * 1.3) * (ok ? 1 : 1.25);
      /* Mostly back to the middle of the pitch, partly straight on. */
      const inward = spot[1] > GOAL.y ? -1 : 1;
      const turn = (1 - role.forward * next() * 1.6) * (Math.PI / 2);
      const side = next() < 0.82 ? inward : -inward;
      const back = next() < 0.24 ? -1 : 1;
      events.push({
        type,
        at,
        spot,
        to: toSpot(
          spot[0] + Math.cos(turn) * length * back,
          spot[1] + Math.sin(turn) * length * side,
        ),
        ok,
      });
    }
  return events.sort((a, b) => a.at - b.at).map((event, index) => ({ id: index + 1, ...event }));
}

const JUDGEMENT: Record<ExampleId, Pick<Report, 'ratings' | 'verdict'>> = {
  'winger-7': {
    ratings: { technique: 4, decisions: 3, movement: 4, strength: 3, attitude: 4 },
    verdict: 'watch',
  },
  'winger-11': {
    ratings: { technique: 4, decisions: 4, movement: 3, strength: 2, attitude: 3 },
    verdict: 'watch',
  },
  'midfielder-8': {
    ratings: { technique: 3, decisions: 4, movement: 3, strength: 4, attitude: 5 },
    verdict: 'sign',
  },
};

/** The names of an example are empty here: the interface writes them in its own language. */
export const exampleReport = (id: ExampleId): Report => ({
  id: `example-${id}`,
  example: id,
  player: '',
  shirt: id.split('-')[1],
  position: '',
  team: '',
  match: '',
  date: '2026-12-19',
  minutes: ROLES[id].minutes,
  clock: ROLES[id].minutes * 60,
  events: eventsOf(ROLES[id]),
  notes: '',
  ...JUDGEMENT[id],
});
