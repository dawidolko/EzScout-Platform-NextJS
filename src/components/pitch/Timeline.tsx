/* Events as marks on a line of minutes, with an optional chosen part of the match. */
import type { MatchEvent } from '@/lib/events';

export function Ticks({
  events,
  length,
  chosen,
}: {
  events: MatchEvent[];
  /** Seconds that the whole line stands for. */
  length: number;
  chosen?: number | null;
}) {
  const row = { shot: 0, pass: 1, touch: 2, duel: 3 };
  return (
    <svg className="ticks" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
      {events.map((event) => (
        <rect
          key={event.id}
          data-type={event.type}
          data-bad={!event.ok || undefined}
          data-chosen={event.id === chosen || undefined}
          x={((event.at / length) * 1000 - 1.5).toFixed(1)}
          y={row[event.type] * 10 + 1}
          width="3"
          height="8"
        />
      ))}
    </svg>
  );
}

/** Minutes under the line: every quarter of an hour. */
export function Minutes({ length }: { length: number }) {
  const minutes = length / 60;
  const marks = Array.from({ length: Math.floor(minutes / 15) + 1 }, (_, index) => index * 15);
  return (
    <div className="minutes" aria-hidden="true">
      {marks.map((minute) => (
        <span key={minute} style={{ left: `${(minute / minutes) * 100}%` }}>
          {minute}
        </span>
      ))}
    </div>
  );
}
