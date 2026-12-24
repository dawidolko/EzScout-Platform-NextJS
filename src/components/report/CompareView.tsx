/* The comparison: two reports from the desk, their figures, maps and marks side by side. */
'use client';

import { Heat, Pitch } from '@/components/pitch/Pitch';
import { Icon } from '@/components/ui/Icon';
import { Select } from '@/components/ui/Select';
import { headOf, textsOf } from '@/content';
import { SKILLS, type Report } from '@/lib/events';
import type { Locale } from '@/lib/i18n';
import { centre, pairs } from '@/lib/stats';
import { comparePair, useReports } from '@/lib/store';
import { CompareBars } from './CompareBars';
import { reportOptions } from './options';
import { Boxes, Centre } from './ReportSheet';

const thin = ({ minutes, events }: Report) => minutes < 60 || events.length < 30;

export function CompareView({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const state = useReports();
  const [one, two] = state.pair.map(
    (id) => state.reports.find((report) => report.id === id) ?? state.reports[0],
  );
  const options = reportOptions(state.reports, t, locale);
  const both = [one, two];
  const names = both.map((report) => headOf(report, t).player) as [string, string];
  const skills = SKILLS.filter((skill) => both.some(({ ratings }) => ratings[skill]));

  return (
    <div className="wrap compare">
      <div className="actions actions--two">
        <Select
          label={t.compare.first}
          value={one.id}
          options={options}
          onChange={(id) => comparePair([id, two.id])}
        />
        <button
          type="button"
          className="icon-button icon-button--line"
          aria-label={t.compare.swap}
          title={t.compare.swap}
          onClick={() => comparePair([two.id, one.id])}
        >
          <Icon name="swap" />
        </button>
        <Select
          label={t.compare.second}
          value={two.id}
          options={options}
          onChange={(id) => comparePair([one.id, id])}
        />
        <button type="button" className="button button--main" onClick={() => window.print()}>
          <Icon name="print" size={18} />
          {t.compare.print}
        </button>
      </div>
      {one.id === two.id ? (
        <p className="note">
          <Icon name="info" />
          {t.compare.same}
        </p>
      ) : (
        both.filter(thin).map((report) => (
          <p key={report.id} className="note note--warn">
            <Icon name="warning" />
            {t.compare.small(headOf(report, t).player)}
          </p>
        ))
      )}

      <div className="faces">
        {both.map((report, index) => {
          const head = headOf(report, t);
          return (
            <div key={index} data-side={index ? 'b' : 'a'}>
              <h2>{head.player}</h2>
              <p>{[head.position, head.team].filter(Boolean).join(', ')}</p>
              <p>
                {t.report.played(report.minutes)}, {t.report.events(report.events.length)}
              </p>
              {report.example && <span className="stamp">{t.common.example}</span>}
            </div>
          );
        })}
      </div>

      <section>
        <h2 className="sr">{t.compare.figures}</h2>
        <CompareBars rows={pairs(one, two)} names={names} t={t} locale={locale} />
      </section>
      <section>
        <h2>{t.compare.heat}</h2>
        <div className="maps">
          {both.map((report, index) => {
            const middle = centre(report.events);
            return (
              <figure key={index}>
                <Pitch pale label={`${t.report.heat}: ${names[index]}`}>
                  <Heat events={report.events} />
                  {middle && <Centre spot={middle} />}
                </Pitch>
                <figcaption>{names[index]}</figcaption>
              </figure>
            );
          })}
        </div>
        <p className="field__note">{t.report.heatNote}</p>
      </section>
      <section>
        <h2>{t.compare.ratings}</h2>
        {skills.length ? (
          <table className="versus versus--marks">
            <thead className="sr">
              <tr>
                <th scope="col">{names[0]}</th>
                <th scope="col">{t.compare.ratings}</th>
                <th scope="col">{names[1]}</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill}>
                  <td data-side="a">
                    <Boxes mark={one.ratings[skill]} t={t} />
                  </td>
                  <th scope="row">{t.skills[skill]}</th>
                  <td data-side="b">
                    <Boxes mark={two.ratings[skill]} t={t} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>{t.report.noRatings}</p>
        )}
      </section>
    </div>
  );
}
