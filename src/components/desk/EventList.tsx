/* Every recorded event in the order of play. A row opens to correct or delete its event. */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Sign } from '@/components/pitch/Pitch';
import { Icon } from '@/components/ui/Icon';
import { Segments } from '@/components/ui/Segments';
import { resultOf, zoneText, type Dictionary } from '@/content';
import { LONGEST, clockText, type EventType, type MatchEvent } from '@/lib/events';
import { changeEvent } from '@/lib/store';

export type Outcome = 'good' | 'bad' | 'goal';

export const outcomes = (type: EventType, t: Dictionary): { value: Outcome; label: string }[] => [
  { value: 'good', label: t.good[type] },
  { value: 'bad', label: t.bad[type] },
  ...(type === 'shot' ? [{ value: 'goal' as const, label: t.goal }] : []),
];
export const outcomeOf = ({ ok, goal }: MatchEvent): Outcome =>
  goal ? 'goal' : ok ? 'good' : 'bad';
/** The fields of an event that an outcome stands for. */
export const fromOutcome = (outcome: Outcome) => ({
  ok: outcome !== 'bad',
  goal: outcome === 'goal' || undefined,
});

/** Seconds from "63:10" or "63". Null when it is no time of a match. */
export function readClock(text: string): number | null {
  const found = text.trim().match(/^(\d{1,3})(?::([0-5]?\d))?$/);
  if (!found) return null;
  const at = Number(found[1]) * 60 + Number(found[2] ?? 0);
  return at <= LONGEST ? at : null;
}

function EventForm({
  event,
  t,
  onDelete,
}: {
  event: MatchEvent;
  t: Dictionary;
  onDelete: () => void;
}) {
  const [time, setTime] = useState(clockText(event.at));
  const fault = readClock(time) === null;
  const id = `event-time-${event.id}`;
  const keep = () => {
    const at = readClock(time);
    if (at !== null && at !== event.at) changeEvent(event.id, { at });
  };
  return (
    <div className="event-form">
      <div className="field">
        <label className="field__label" htmlFor={id}>
          {t.desk.time}
        </label>
        <input
          id={id}
          className="control"
          value={time}
          maxLength={6}
          autoComplete="off"
          aria-invalid={fault || undefined}
          aria-describedby={fault ? `${id}-fault` : undefined}
          onChange={(change) => setTime(change.target.value)}
          onBlur={keep}
          onKeyDown={(key) => key.key === 'Enter' && keep()}
        />
        {fault && (
          <p id={`${id}-fault`} className="field__fault">
            {t.desk.timeFault}
          </p>
        )}
      </div>
      {event.type !== 'touch' && (
        <Segments
          label={t.desk.outcome}
          value={outcomeOf(event)}
          options={outcomes(event.type, t)}
          onChange={(value) => changeEvent(event.id, fromOutcome(value))}
        />
      )}
      <button type="button" className="button button--line" onClick={onDelete}>
        <Icon name="bin" size={18} />
        {t.desk.delete}
      </button>
    </div>
  );
}

export function EventList({
  events,
  t,
  chosen,
  fresh,
  onChoose,
  onDelete,
}: {
  events: MatchEvent[];
  t: Dictionary;
  chosen: number | null;
  /** The event added last, kept in sight without opening it. */
  fresh: number | null;
  onChoose: (id: number | null) => void;
  onDelete: (id: number) => void;
}) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const box = list.current;
    const row = box?.querySelector<HTMLElement>(`[data-row="${fresh}"]`);
    if (!box || !row) return;
    const top = row.offsetTop - box.offsetTop;
    if (top < box.scrollTop || top + row.offsetHeight > box.scrollTop + box.clientHeight)
      box.scrollTop = top - box.clientHeight / 2;
  }, [fresh]);

  return (
    <ul className="event-list" ref={list}>
      {events.map((event) => {
        const open = event.id === chosen;
        const result = resultOf(event, t);
        return (
          <li
            key={event.id}
            data-row={event.id}
            data-open={open || undefined}
            data-fresh={event.id === fresh || undefined}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => onChoose(open ? null : event.id)}
            >
              <span className="event-list__time">{clockText(event.at)}</span>
              <Sign type={event.type} bad={!event.ok} />
              <span>
                <strong>
                  {t.types[event.type]}
                  {result && `, ${result.toLowerCase()}`}
                </strong>
                <small>{zoneText(event.spot, t)}</small>
              </span>
              <Icon name="chevron" size={16} />
            </button>
            {open && (
              <EventForm key={event.at} event={event} t={t} onDelete={() => onDelete(event.id)} />
            )}
          </li>
        );
      })}
    </ul>
  );
}
