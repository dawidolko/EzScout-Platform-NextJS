/*
 * Reports as files. JSON carries the whole report and can be read back; CSV carries the
 * events for a spreadsheet.
 */
import { clockText, readReport, zoneOf, type MatchEvent, type Report } from './events';

const APP = 'ezscout';
const VERSION = 1;

export function writeJson(report: Report): string {
  const { id, ...rest } = report;
  void id;
  return JSON.stringify({ app: APP, version: VERSION, report: rest }, null, 2) + '\n';
}

/** Null when the text is not a report made by this site. */
export function readJson(text: string, id: string, today: string): Report | null {
  try {
    const data = JSON.parse(text) as { app?: unknown; report?: unknown } | null;
    return data?.app === APP ? readReport(data.report, id, today) : null;
  } catch {
    return null;
  }
}

const HEAD = 'time,seconds,type,outcome,x_m,y_m,end_x_m,end_y_m,third,side';
const outcome = ({ type, ok, goal }: MatchEvent) =>
  goal
    ? 'goal'
    : {
        pass: ok ? 'completed' : 'failed',
        shot: ok ? 'on target' : 'off target',
        duel: ok ? 'won' : 'lost',
        touch: '',
      }[type];

/** English column names and decimal points in both languages, so a script can rely on them. */
export function writeCsv({ events }: Report): string {
  const rows = events.map((event) => {
    const [third, side] = zoneOf(event.spot);
    return [
      clockText(event.at),
      event.at,
      event.type,
      outcome(event),
      ...event.spot,
      ...(event.to ?? ['', '']),
      ['own', 'middle', 'final'][third],
      ['left', 'centre', 'right'][side],
    ].join(',');
  });
  return [HEAD, ...rows].join('\r\n') + '\r\n';
}

/** A file name out of a name typed by a person: "Żółć, nr 7" becomes "zolc-nr-7". */
export const fileName = (text: string) =>
  text
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'report';
