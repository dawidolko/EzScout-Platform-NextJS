/* Who played, where and when. Every change is kept at once; the button only closes. */
'use client';

import { useId, useRef, useState } from 'react';
import { DateField } from '@/components/ui/DateField';
import { headOf, type Dictionary } from '@/content';
import type { Report } from '@/lib/events';
import type { Locale } from '@/lib/i18n';
import { edit } from '@/lib/store';

type Named = 'player' | 'position' | 'team' | 'match' | 'notes';

/**
 * The names of an example come from the dictionary. As soon as one is edited, all of them are
 * written into the report, or the rest would keep changing with the language.
 */
export const editNames = (t: Dictionary, next: Partial<Pick<Report, Named>>, first: boolean) =>
  edit(
    (report) => ({
      ...(report.example && !report.named ? { ...headOf(report, t), named: true } : {}),
      ...next,
    }),
    first,
  );

/** One step back takes away a whole visit to a field and not a single letter. */
export function useVisit() {
  const fresh = useRef(true);
  return {
    enter: () => {
      fresh.current = true;
    },
    first: () => {
      const was = fresh.current;
      fresh.current = false;
      return was;
    },
  };
}

export function TextField({
  label,
  value,
  most,
  numeric = false,
  fault,
  onChange,
}: {
  label: string;
  value: string;
  most: number;
  numeric?: boolean;
  fault?: string;
  onChange: (value: string, first: boolean) => void;
}) {
  const id = useId();
  const visit = useVisit();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="control"
        value={value}
        maxLength={most}
        inputMode={numeric ? 'numeric' : undefined}
        autoComplete="off"
        aria-invalid={fault ? true : undefined}
        aria-describedby={fault ? `${id}-fault` : undefined}
        onFocus={visit.enter}
        onChange={(event) => onChange(event.target.value, visit.first())}
      />
      {fault && (
        <p id={`${id}-fault`} className="field__fault">
          {fault}
        </p>
      )}
    </div>
  );
}

export function Details({
  t,
  locale,
  report,
  onDone,
}: {
  t: Dictionary;
  locale: Locale;
  report: Report;
  onDone: () => void;
}) {
  const head = headOf(report, t);
  const [minutes, setMinutes] = useState(String(report.minutes));
  const fair = /^\d{1,3}$/.test(minutes) && Number(minutes) >= 1 && Number(minutes) <= 130;
  const name = (key: Exclude<Named, 'notes'>, most: number) => (
    <TextField
      label={t.desk[key]}
      value={report.example && !report.named ? head[key] : report[key]}
      most={most}
      onChange={(value, first) => editNames(t, { [key]: value }, first)}
    />
  );
  return (
    <form
      className="fields"
      onSubmit={(event) => {
        event.preventDefault();
        if (fair) onDone();
      }}
    >
      {name('player', 80)}
      <div className="fields__pair">
        {name('position', 60)}
        <TextField
          label={t.desk.shirt}
          value={report.shirt}
          most={3}
          numeric
          onChange={(value, first) => edit(() => ({ shirt: value.replace(/\D/g, '') }), first)}
        />
      </div>
      {name('team', 80)}
      {name('match', 120)}
      <div className="fields__pair fields__pair--wide">
        <DateField
          label={t.desk.date}
          value={report.date}
          min="1990-01-01"
          max="2039-12-31"
          locale={locale}
          texts={t.desk}
          onChange={(date) => edit(() => ({ date }))}
        />
        <TextField
          label={t.desk.minutes}
          value={minutes}
          most={3}
          numeric
          fault={fair ? undefined : t.desk.minutesFault}
          onChange={(value, first) => {
            setMinutes(value);
            const next = Number(value);
            if (/^\d{1,3}$/.test(value) && next >= 1 && next <= 130)
              edit(() => ({ minutes: next }), first);
          }}
        />
      </div>
      <p className="field__note">{t.desk.minutesHint}</p>
      <button type="submit" className="button button--main button--big">
        {t.desk.save}
      </button>
    </form>
  );
}
