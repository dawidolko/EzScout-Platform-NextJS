/*
 * What a report is made of. A report is one player in one match: who, when, for how long,
 * the events the scout recorded and the scout's own judgement.
 *
 * The pitch is always 105 by 68 metres and the player always attacks to the right, so the
 * two halves of a match lie on top of each other. x runs from the own goal line, y from the
 * left touchline as the player sees it.
 */
import { isDay } from './i18n';

export const PITCH = { length: 105, width: 68 };
export const BOX = { depth: 16.5, half: 20.16 };
export const GOAL = { x: 105, y: 34 };
/** Longest match that can be recorded: extra time with some seconds to spare. */
export const LONGEST = 130 * 60;
export const MOST_EVENTS = 1500;

export type EventType = 'pass' | 'shot' | 'duel' | 'touch';
export const TYPES: EventType[] = ['pass', 'shot', 'duel', 'touch'];
export type Spot = [number, number];

export type MatchEvent = {
  id: number;
  type: EventType;
  /** Seconds of play since the kick-off. */
  at: number;
  spot: Spot;
  /** Where a pass ended. */
  to?: Spot;
  /** Pass completed, shot on target, duel won. A touch is always true. */
  ok: boolean;
  goal?: boolean;
};

export const SKILLS = ['technique', 'decisions', 'movement', 'strength', 'attitude'] as const;
export type Skill = (typeof SKILLS)[number];
export type Verdict = 'sign' | 'watch' | 'leave' | '';
export type ExampleId = 'winger-7' | 'winger-11' | 'midfielder-8';
export const EXAMPLE_IDS: ExampleId[] = ['winger-7', 'winger-11', 'midfielder-8'];

export type Report = {
  id: string;
  /** Set on the made-up reports. It stays when an example is edited, and so does its label. */
  example?: ExampleId;
  /** Set when the names of an example were edited, so the built-in ones step back. */
  named?: boolean;
  player: string;
  shirt: string;
  position: string;
  team: string;
  match: string;
  date: string;
  minutes: number;
  /** Where the match clock stands. */
  clock: number;
  events: MatchEvent[];
  ratings: Partial<Record<Skill, number>>;
  verdict: Verdict;
  notes: string;
};

export const blankReport = (id: string, date: string): Report => ({
  id,
  player: '',
  shirt: '',
  position: '',
  team: '',
  match: '',
  date,
  minutes: 90,
  clock: 0,
  events: [],
  ratings: {},
  verdict: '',
  notes: '',
});

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const tenth = (value: number) => Math.round(value * 10) / 10;
export const toSpot = (x: number, y: number): Spot => [
  tenth(clamp(x, 0, PITCH.length)),
  tenth(clamp(y, 0, PITCH.width)),
];

export const distanceTo = ([x, y]: Spot, [a, b]: Spot) => Math.hypot(a - x, b - y);
export const toGoal = (spot: Spot) => distanceTo(spot, [GOAL.x, GOAL.y]);
export const inBox = ([x, y]: Spot) =>
  x >= PITCH.length - BOX.depth && Math.abs(y - GOAL.y) <= BOX.half;

/** The ninth of the pitch a spot lies in: how far up (0 to 2) and which side (0 left, 2 right). */
export const zoneOf = ([x, y]: Spot): [number, number] => [
  Math.min(2, Math.floor((x / PITCH.length) * 3)),
  Math.min(2, Math.floor((y / PITCH.width) * 3)),
];

export const clockText = (at: number) =>
  `${Math.floor(at / 60)}:${String(Math.floor(at % 60)).padStart(2, '0')}`;

/* ---- Reading data that came from outside ---- */

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const words = (value: unknown, most: number) =>
  typeof value === 'string' ? value.slice(0, most) : '';
const figure = (value: unknown, low: number, high: number, other: number) =>
  typeof value === 'number' && Number.isFinite(value) ? clamp(value, low, high) : other;
const spotOf = (value: unknown): Spot | null =>
  Array.isArray(value) && value.length === 2 && value.every(Number.isFinite)
    ? toSpot(value[0], value[1])
    : null;

function readEvent(value: unknown, id: number): MatchEvent | null {
  if (!isObject(value) || !TYPES.includes(value.type as EventType)) return null;
  const type = value.type as EventType;
  const spot = spotOf(value.spot);
  const to = spotOf(value.to);
  if (!spot || (type === 'pass' && !to)) return null;
  const goal = type === 'shot' && value.goal === true;
  return {
    id,
    type,
    at: Math.round(figure(value.at, 0, LONGEST, 0)),
    spot,
    ...(type === 'pass' && to ? { to } : {}),
    ok: type === 'touch' || goal || value.ok === true,
    ...(goal ? { goal } : {}),
  };
}

/**
 * Turns saved or imported data into a report. Null when it is no report at all; anything
 * else that is wrong is dropped, so a damaged file can never break the desk.
 */
export function readReport(value: unknown, id: string, today: string): Report | null {
  if (!isObject(value) || !Array.isArray(value.events)) return null;
  const events = value.events
    .slice(0, MOST_EVENTS)
    .map((item, index) => readEvent(item, index + 1))
    .filter((item) => item !== null)
    .sort((a, b) => a.at - b.at);
  const ratings: Report['ratings'] = {};
  if (isObject(value.ratings))
    for (const skill of SKILLS) {
      const mark = value.ratings[skill];
      if (Number.isInteger(mark) && Number(mark) >= 1 && Number(mark) <= 5)
        ratings[skill] = Number(mark);
    }
  const verdict = ['sign', 'watch', 'leave'].includes(value.verdict as string)
    ? (value.verdict as Verdict)
    : '';
  const example = EXAMPLE_IDS.find((name) => name === value.example);
  return {
    id,
    ...(example ? { example } : {}),
    ...(example && value.named === true ? { named: true } : {}),
    player: words(value.player, 80),
    shirt: words(value.shirt, 3),
    position: words(value.position, 60),
    team: words(value.team, 80),
    match: words(value.match, 120),
    date: isDay(value.date) ? value.date : today,
    minutes: Math.round(figure(value.minutes, 1, 130, 90)),
    clock: Math.round(figure(value.clock, 0, LONGEST, 0)),
    events,
    ratings,
    verdict,
    notes: words(value.notes, 4000),
  };
}
