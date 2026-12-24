/* Two players, one row per figure, bars growing outwards from the name in the middle. */
import type { Dictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import type { MetricId, Pair } from '@/lib/stats';
import { valueText } from './FigureTable';

export function CompareBars({
  rows,
  names,
  only,
  t,
  locale,
}: {
  rows: Pair[];
  names: [string, string];
  /** Shows a few figures instead of all. */
  only?: MetricId[];
  t: Dictionary;
  locale: Locale;
}) {
  return (
    <table className="versus">
      <thead className="sr">
        <tr>
          <th scope="col">{names[0]}</th>
          <th scope="col">{t.report.figure}</th>
          <th scope="col">{names[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows
          .filter(({ id }) => !only || only.includes(id))
          .map(({ id, kind, a, b, more }) => {
            /* A share fills its bar at 100%; anything else is measured against the larger one. */
            const most = kind === 'share' ? 1 : Math.max(a ?? 0, b ?? 0) || 1;
            const cell = (value: number | null, side: 'a' | 'b') => (
              <td data-side={side} data-more={more === side || undefined}>
                <span>
                  <i style={{ width: `${((value ?? 0) / most) * 100}%` }} />
                </span>
                <b>{valueText(value, kind, locale, t)}</b>
              </td>
            );
            return (
              <tr key={id}>
                {cell(a, 'a')}
                <th scope="row">{t.metrics[id]}</th>
                {cell(b, 'b')}
              </tr>
            );
          })}
      </tbody>
    </table>
  );
}
