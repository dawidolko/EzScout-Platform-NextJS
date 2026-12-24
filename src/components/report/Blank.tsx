/* The empty report for the stand: the same parts as on the screen, with room for a pencil. */
import { Pitch, Sign } from '@/components/pitch/Pitch';
import type { Dictionary } from '@/content';
import { SKILLS, TYPES } from '@/lib/events';

const Line = ({ label, wide }: { label: string; wide?: boolean }) => (
  <div data-wide={wide || undefined}>
    <span>{label}</span>
  </div>
);

const Lines = () => [1, 2, 3, 4, 5].map((line) => <i key={line} />);

export function Blank({ t }: { t: Dictionary }) {
  return (
    <div className="paper blank" role="img" aria-label={t.template.sheet}>
      <div className="blank__title">
        <strong>{t.template.sheet}</strong>
        <span>ezscout.dawidolko.pl</span>
      </div>
      <div className="blank__lines">
        <Line label={t.desk.player} wide />
        <Line label={t.desk.shirt} />
        <Line label={t.template.foot} />
        <Line label={t.desk.position} wide />
        <Line label={t.desk.team} wide />
        <Line label={t.desk.match} wide />
        <Line label={t.desk.date} />
        <Line label={t.desk.minutes} />
        <Line label={t.template.scout} wide />
        <Line label={t.template.weather} wide />
      </div>
      <div className="blank__pitch">
        <Pitch pale />
      </div>
      <div className="blank__two">
        <table>
          <thead>
            <tr>
              <th>{t.template.tally}</th>
              <th>{t.template.good}</th>
              <th>{t.template.bad}</th>
            </tr>
          </thead>
          <tbody>
            {TYPES.map((type) => (
              <tr key={type}>
                <th>
                  <Sign type={type} size={16} />
                  {t.many[type]}
                </th>
                <td />
                <td />
              </tr>
            ))}
          </tbody>
        </table>
        <table className="blank__marks">
          <thead>
            <tr>
              <th>{t.template.marks}</th>
              {[1, 2, 3, 4, 5].map((mark) => (
                <th key={mark}>{mark}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SKILLS.map((skill) => (
              <tr key={skill}>
                <th>{t.skills[skill]}</th>
                {[1, 2, 3, 4, 5].map((mark) => (
                  <td key={mark}>
                    <i />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="blank__two blank__notes">
        <div>
          <strong>{t.template.seen}</strong>
          <Lines />
        </div>
        <div>
          <strong>{t.template.think}</strong>
          <Lines />
        </div>
      </div>
      <p className="blank__verdict">
        <strong>{t.desk.verdict}</strong>
        {(['sign', 'watch', 'leave'] as const).map((verdict) => (
          <span key={verdict}>
            <i />
            {t.verdicts[verdict]}
          </span>
        ))}
      </p>
    </div>
  );
}
