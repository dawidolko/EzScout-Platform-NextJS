/* Picks the interface texts of a language and names things in it. */
import { zoneOf, type MatchEvent, type Report, type Spot } from '@/lib/events';
import type { Locale } from '@/lib/i18n';
import { en, type Dictionary } from './en';
import { pl } from './pl';

export type { Dictionary };
const texts: Record<Locale, Dictionary> = { en, pl };
export const textsOf = (locale: Locale) => texts[locale];

/** An example carries no names of its own, so it reads right in both languages. */
export function headOf(report: Report, t: Dictionary) {
  const example = !report.named && report.example && t.examples[report.example];
  return {
    player: report.player || (example ? example.player : t.desk.unnamed),
    position: report.position || (example ? example.position : ''),
    team: report.team || (example ? t.examples.team : ''),
    match: report.match || (example ? t.examples.match : ''),
    notes: report.notes || (example ? example.notes : ''),
  };
}

export const resultOf = ({ type, ok, goal }: MatchEvent, t: Dictionary) =>
  goal ? t.goal : ok ? t.good[type] : t.bad[type];

export function zoneText(spot: Spot, t: Dictionary) {
  const [third, side] = zoneOf(spot);
  return `${t.thirds[third]}, ${t.sides[side]}`;
}
