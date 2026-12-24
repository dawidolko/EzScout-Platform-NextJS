/* The figures of a report as a table: in this match and, for counts, per 90 minutes. */
import type { Dictionary } from '@/content';
import type { MatchEvent } from '@/lib/events';
import { number, type Locale } from '@/lib/i18n';
import { METRICS, figures, per90 } from '@/lib/stats';

export function valueText(value: number | null, kind: string, locale: Locale, t: Dictionary) {
  if (value === null) return '–';
  if (kind === 'share') return `${Math.round(value * 100)}%`;
  return kind === 'metres' ? t.metres(number(value, locale)) : number(value, locale);
}

export function FigureTable({
  events,
  minutes,
  t,
  locale,
}: {
  events: MatchEvent[];
  minutes: number;
  t: Dictionary;
  locale: Locale;
}) {
  const found = figures(events);
  return (
    <table className="figure-table">
      <thead>
        <tr>
          <th scope="col">{t.report.figure}</th>
          <th scope="col">{t.report.match}</th>
          <th scope="col">{t.report.per90}</th>
        </tr>
      </thead>
      <tbody>
        {METRICS.map(({ id, kind }) => (
          <tr key={id}>
            <th scope="row">{t.metrics[id]}</th>
            <td>{valueText(found[id], kind, locale, t)}</td>
            <td>{kind === 'count' ? number(per90(found[id] ?? 0, minutes), locale) : ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
