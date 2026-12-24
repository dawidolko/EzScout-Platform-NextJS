/* The part of a report that no figure can give: marks, a verdict and notes. */
'use client';

import { useId } from 'react';
import { Segments } from '@/components/ui/Segments';
import { Select } from '@/components/ui/Select';
import { headOf, type Dictionary } from '@/content';
import { SKILLS, type Report, type Verdict } from '@/lib/events';
import { edit } from '@/lib/store';
import { editNames, useVisit } from './Details';

const VERDICTS: Verdict[] = ['', 'sign', 'watch', 'leave'];

export function Judgement({ t, report }: { t: Dictionary; report: Report }) {
  const id = useId();
  const visit = useVisit();
  return (
    <div className="judgement">
      <Select
        label={t.desk.verdict}
        value={report.verdict || 'none'}
        options={VERDICTS.map((value) => ({ value: value || 'none', label: t.verdicts[value] }))}
        onChange={(value) => edit(() => ({ verdict: value === 'none' ? '' : (value as Verdict) }))}
      />
      <div role="group" aria-labelledby={`${id}-marks`}>
        <h3 id={`${id}-marks`}>{t.desk.ratings}</h3>
        <p className="field__note">{t.desk.ratingsText}</p>
        {SKILLS.map((skill) => (
          <Segments
            key={skill}
            label={t.skills[skill]}
            value={report.ratings[skill] ?? 0}
            options={[0, 1, 2, 3, 4, 5].map((mark) => ({
              value: mark,
              label: mark ? String(mark) : '–',
              long: mark ? `${mark}, ${t.marks[mark]}` : t.desk.noMark,
            }))}
            onChange={(mark) =>
              edit(({ ratings }) => {
                const next = { ...ratings };
                if (mark) next[skill] = mark;
                else delete next[skill];
                return { ratings: next };
              })
            }
          />
        ))}
      </div>
      <div className="field">
        <label className="field__label" htmlFor={`${id}-notes`}>
          {t.desk.notes}
        </label>
        <textarea
          id={`${id}-notes`}
          className="control"
          rows={8}
          maxLength={4000}
          value={report.example && !report.named ? headOf(report, t).notes : report.notes}
          aria-describedby={`${id}-hint`}
          onFocus={visit.enter}
          onChange={(event) => editNames(t, { notes: event.target.value }, visit.first())}
        />
        <p id={`${id}-hint`} className="field__note">
          {t.desk.notesHint}
        </p>
      </div>
    </div>
  );
}
