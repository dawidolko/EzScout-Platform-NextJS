/*
 * The reports of this visitor, kept in the browser and shared by the desk, the report and
 * the comparison. The server and the first render in the browser use the same three
 * examples, so the page never flickers while React starts.
 */
'use client';

import { useSyncExternalStore } from 'react';
import {
  EXAMPLE_IDS,
  blankReport,
  readReport,
  type ExampleId,
  type MatchEvent,
  type Report,
} from './events';
import { exampleReport } from './examples';

const KEY = 'ezscout.reports.v1';
const STEPS = 60;

export type State = {
  reports: Report[];
  /** The report on the desk. */
  open: string;
  /** The two reports being compared. */
  pair: [string, string];
};

const [first, second] = EXAMPLE_IDS.map((id) => `example-${id}`);
const initial = (): State => ({
  reports: EXAMPLE_IDS.map(exampleReport),
  open: first,
  pair: [first, second],
});

const server = initial();
let state: State | null = null;
let past: State[] = [];
let ahead: State[] = [];
/** False once the browser refused to keep the reports, for example because it is full. */
let kept = true;
const listeners = new Set<() => void>();

export const today = () => {
  const now = new Date();
  const two = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
};
const newId = () => `r${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;

/** Every id in the state must belong to a report, whatever was stored. */
function whole({ reports, open, pair }: State): State {
  const known = (id: string, other: string) =>
    reports.some((report) => report.id === id) ? id : other;
  const [one, two = one] = reports.map((report) => report.id);
  return { reports, open: known(open, one), pair: [known(pair[0], one), known(pair[1], two)] };
}

function load(): State {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<State> | null;
    if (!data || !Array.isArray(data.reports)) return initial();
    const ids = new Set<string>();
    const reports = data.reports.flatMap((item: unknown) => {
      const saved = (item as Report | null)?.id;
      const id = typeof saved === 'string' && saved && !ids.has(saved) ? saved : newId();
      const report = readReport(item, id, today());
      if (report) ids.add(id);
      return report ?? [];
    });
    if (!reports.length) return initial();
    const text = (value: unknown) => (typeof value === 'string' ? value : '');
    return whole({
      reports,
      open: text(data.open),
      pair: [text(data.pair?.[0]), text(data.pair?.[1])],
    });
  } catch {
    return initial();
  }
}

const read = () => (state ??= load());
const tell = () => listeners.forEach((listener) => listener());

function keep(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    kept = true;
  } catch {
    kept = false;
  }
  tell();
}

/** Everything goes through here. A step is remembered unless it is only a matter of view. */
function change(make: (now: State) => State, remember = true) {
  const now = read();
  const next = whole(make(now));
  if (remember) {
    past = [...past.slice(1 - STEPS), now];
    ahead = [];
  }
  keep(next);
}

/** The clock of a match runs on while steps are taken back. */
const sameClock = (to: State, now: State): State => ({
  ...to,
  reports: to.reports.map((report) => {
    const same = now.reports.find(({ id }) => id === report.id);
    return same ? { ...report, clock: same.clock } : report;
  }),
});

export function undo() {
  const before = past.pop();
  if (!before) return;
  const now = read();
  ahead.push(now);
  keep(sameClock(before, now));
}
export function redo() {
  const after = ahead.pop();
  if (!after) return;
  const now = read();
  past.push(now);
  keep(sameClock(after, now));
}

/** Changes the open report. */
export const edit = (make: (report: Report) => Partial<Report>, remember = true) =>
  change(
    (now) => ({
      ...now,
      reports: now.reports.map((report) =>
        report.id === now.open ? { ...report, ...make(report) } : report,
      ),
    }),
    remember,
  );

/** Adds an event in the order of play and returns its id. */
export function addEvent(event: Omit<MatchEvent, 'id'>): number {
  const { events } = openOf(read());
  const id = events.reduce((most, item) => Math.max(most, item.id), 0) + 1;
  const place = events.findIndex((item) => item.at > event.at);
  const at = place < 0 ? events.length : place;
  edit(() => ({ events: [...events.slice(0, at), { id, ...event }, ...events.slice(at)] }));
  return id;
}
export const changeEvent = (id: number, next: Partial<MatchEvent>) =>
  edit(({ events }) => ({
    events: events
      .map((event) => (event.id === id ? { ...event, ...next } : event))
      .sort((a, b) => a.at - b.at),
  }));
export const removeEvent = (id: number) =>
  edit(({ events }) => ({ events: events.filter((event) => event.id !== id) }));

export const openReport = (id: string) => change((now) => ({ ...now, open: id }), false);
export const comparePair = (pair: [string, string]) => change((now) => ({ ...now, pair }), false);

export function addReport(report: Report = blankReport(newId(), today())) {
  change((now) => ({ ...now, reports: [report, ...now.reports], open: report.id }));
}
export const freshId = newId;

/** The last report cannot leave an empty desk, so a blank one takes its place. */
export const removeReport = (id: string) =>
  change((now) => {
    const reports = now.reports.filter((report) => report.id !== id);
    return { ...now, reports: reports.length ? reports : [blankReport(newId(), today())] };
  });

export const missingExamples = ({ reports }: State): ExampleId[] =>
  EXAMPLE_IDS.filter((id) => !reports.some((report) => report.example === id));
export const restoreExamples = () =>
  change((now) => ({
    ...now,
    reports: [...now.reports, ...missingExamples(now).map(exampleReport)],
  }));

export const openOf = ({ reports, open }: State): Report =>
  reports.find((report) => report.id === open) ?? reports[0];

function subscribe(listener: () => void) {
  listeners.add(listener);
  /* Another tab saved something newer. */
  const other = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    state = null;
    past = [];
    ahead = [];
    listener();
  };
  window.addEventListener('storage', other);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', other);
  };
}

export const useReports = () => useSyncExternalStore(subscribe, read, () => server);
const useFlag = (get: () => boolean, before: boolean) =>
  useSyncExternalStore(subscribe, get, () => before);
export const useCanUndo = () => useFlag(() => past.length > 0, false);
export const useCanRedo = () => useFlag(() => ahead.length > 0, false);
export const useKept = () => useFlag(() => kept, true);
