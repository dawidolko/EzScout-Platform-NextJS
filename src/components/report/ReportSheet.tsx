/*
 * The finished report on one sheet, like a page of a match programme. It has no state, so the
 * same drawing serves the report page, the home page, the share pictures and the printer.
 */
import { lying } from '@/components/pitch/marks';
import { Heat, Marks, Pitch, Sign } from '@/components/pitch/Pitch';
import { headOf, type Dictionary } from '@/content';
import { SKILLS, TYPES, type Report, type Spot } from '@/lib/events';
import { longDate, type Locale } from '@/lib/i18n';
import { centre } from '@/lib/stats';
import { Activity } from './Activity';
import { FigureTable } from './FigureTable';
import './report.css';

export function Centre({ spot }: { spot: Spot }) {
  const [x, y] = lying(spot);
  const sign = `M${x - 4.4} ${y}h8.8M${x} ${y - 4.4}v8.8M${x - 2.6} ${y}a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0`;
  return (
    <g className="centre">
      <path className="centre__seam" d={sign} />
      <path d={sign} />
    </g>
  );
}

/** A mark as five boxes, filled up to the mark, with the words for screen readers. */
export function Boxes({ mark, t }: { mark?: number; t: Dictionary }) {
  return (
    <span className="boxes">
      {[1, 2, 3, 4, 5].map((box) => (
        <i key={box} data-on={box <= (mark ?? 0) || undefined} />
      ))}
      <span className="sr">{mark ? `${mark}, ${t.marks[mark]}` : t.compare.noMark}</span>
    </span>
  );
}

export function ReportSheet({
  report,
  t,
  locale,
  heading: Heading = 'h2',
}: {
  report: Report;
  t: Dictionary;
  locale: Locale;
  heading?: 'h2' | 'p';
}) {
  const Part = Heading === 'h2' ? 'h3' : 'p';
  const head = headOf(report, t);
  const middle = centre(report.events);
  const marked = SKILLS.filter((skill) => report.ratings[skill]);
  return (
    <article className="paper">
      <header className="paper__head">
        {report.shirt && <span className="paper__shirt">{report.shirt}</span>}
        <div>
          <Heading className="paper__name">{head.player}</Heading>
          <p>{[head.position, head.team].filter(Boolean).join(', ')}</p>
          {report.example && (
            <p>
              <span className="stamp">{t.common.example}</span> {t.common.exampleNote}
            </p>
          )}
        </div>
        <dl>
          {head.match && (
            <div>
              <dt>{t.desk.match}</dt>
              <dd>{head.match}</dd>
            </div>
          )}
          <div>
            <dt>{t.desk.date}</dt>
            <dd>{longDate(report.date, locale)}</dd>
          </div>
          <div>
            <dt>{t.desk.minutes}</dt>
            <dd>{report.minutes}</dd>
          </div>
        </dl>
      </header>
      <div className="paper__verdict" data-verdict={report.verdict || undefined}>
        <strong>{t.verdicts[report.verdict]}</strong>
        <p>{t.verdictTexts[report.verdict]}</p>
      </div>

      <div className="paper__maps">
        <figure>
          <Pitch label={`${t.report.pitch}: ${t.report.events(report.events.length)}`}>
            <Marks events={report.events} />
          </Pitch>
          <figcaption>
            <ul className="legend">
              {TYPES.map((type) => (
                <li key={type}>
                  <Sign type={type} size={16} />
                  {t.types[type]}
                </li>
              ))}
            </ul>
            <p>{t.report.legend}</p>
          </figcaption>
        </figure>
        <figure>
          <Pitch pale label={t.report.heat}>
            <Heat events={report.events} />
            {middle && <Centre spot={middle} />}
          </Pitch>
          <figcaption>
            <p>
              <svg
                className="legend__centre"
                viewBox="-5 -5 10 10"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <Centre spot={[0, 0]} />
              </svg>
              {t.report.centre}. {t.report.heatNote}
            </p>
          </figcaption>
        </figure>
      </div>

      <div className="paper__rows">
        <section>
          <Part className="paper__part">{t.report.figures}</Part>
          <FigureTable events={report.events} minutes={report.minutes} t={t} locale={locale} />
          {report.minutes < 60 && <p className="paper__small">{t.report.short}</p>}
        </section>
        <div>
          <section>
            <Part className="paper__part">{t.report.through}</Part>
            <Activity events={report.events} t={t} />
          </section>
          <section>
            <Part className="paper__part">{t.report.ratings}</Part>
            {marked.length ? (
              <dl className="paper__marks">
                {marked.map((skill) => (
                  <div key={skill}>
                    <dt>{t.skills[skill]}</dt>
                    <dd>
                      <Boxes mark={report.ratings[skill]} t={t} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="paper__none">{t.report.noRatings}</p>
            )}
          </section>
          <section>
            <Part className="paper__part">{t.report.notes}</Part>
            {head.notes.trim() ? (
              head.notes.split(/\n{2,}/).map((text, index) => (
                <p key={index} className="paper__note">
                  {text}
                </p>
              ))
            ) : (
              <p className="paper__none">{t.report.noNotes}</p>
            )}
          </section>
        </div>
      </div>
      <footer className="paper__made">{t.report.made}</footer>
    </article>
  );
}
