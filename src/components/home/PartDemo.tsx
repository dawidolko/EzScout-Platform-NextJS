/* The timeline of an example match with two ends to pull; the map and four figures follow. */
'use client';

import { useState } from 'react';
import { Heat, Marks, Pitch } from '@/components/pitch/Pitch';
import { Minutes, Ticks } from '@/components/pitch/Timeline';
import { valueText } from '@/components/report/FigureTable';
import { Range } from '@/components/ui/Range';
import { textsOf } from '@/content';
import { exampleReport } from '@/lib/examples';
import type { Locale } from '@/lib/i18n';
import { figures, type MetricId } from '@/lib/stats';

const { events } = exampleReport('winger-7');
const SHOWN: { id: MetricId; kind: string }[] = [
  { id: 'actions', kind: 'count' },
  { id: 'passShare', kind: 'share' },
  { id: 'duelShare', kind: 'share' },
  { id: 'shots', kind: 'count' },
];

export function PartDemo({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const [[from, to], setPart] = useState([0, 30]);
  const part = events.filter(({ at }) => at >= from * 60 && at <= to * 60);
  const found = figures(part);
  return (
    <div className="part">
      <div className="part__maps">
        <Pitch pale label={`${t.report.heat}, ${t.desk.partOnly(from, to)}`}>
          <Heat events={part} />
        </Pitch>
        <Pitch label={`${t.report.pitch}, ${t.desk.partOnly(from, to)}`}>
          <Marks events={part} />
        </Pitch>
      </div>
      <dl className="part__figures">
        {SHOWN.map(({ id, kind }) => (
          <div key={id}>
            <dt>{t.metrics[id]}</dt>
            <dd>{valueText(found[id], kind, locale, t)}</dd>
          </div>
        ))}
      </dl>
      <p className="part__text" aria-live="polite">
        <strong>{t.desk.partOnly(from, to)}</strong>
      </p>
      <div className="part__line">
        <Range
          from={from}
          to={to}
          max={90}
          gap={10}
          labels={[t.home.from, t.home.to]}
          text={(minute) => `${minute} ${t.common.minute}`}
          onChange={(low, high) => setPart([low, high])}
        >
          <Ticks events={events} length={5400} />
        </Range>
        <Minutes length={5400} />
      </div>
    </div>
  );
}
