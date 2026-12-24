/* Events in parts of 15 minutes: when was the player in the match, and what did he do? */
import type { Dictionary } from '@/content';
import { TYPES, type MatchEvent } from '@/lib/events';
import { quarters } from '@/lib/stats';

export function Activity({ events, t }: { events: MatchEvent[]; t: Dictionary }) {
  const parts = quarters(events).map((part) => ({
    part,
    sum: TYPES.reduce((all, type) => all + part[type], 0),
  }));
  const most = Math.max(1, ...parts.map(({ sum }) => sum));
  return (
    <ol className="activity" aria-label={t.report.throughText}>
      {parts.map(({ part, sum }, index) => {
        const minutes = `${index * 15}–${index === 5 ? '90+' : index * 15 + 15}`;
        return (
          <li key={index}>
            <span className="activity__bar">
              <b aria-hidden="true">{sum}</b>
              {TYPES.map((type) => (
                <i
                  key={type}
                  data-type={type}
                  style={{ height: `${(part[type] / most) * 100}%` }}
                />
              ))}
            </span>
            <span className="activity__minutes">
              {minutes}
              <span className="sr">
                {` ${t.common.minute}: ${TYPES.map((type) => `${t.many[type]} ${part[type]}`).join(', ')}`}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
