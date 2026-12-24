/* The report page: choose one, read it, print it or take it away as a file. */
'use client';

import { useCallback, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Select } from '@/components/ui/Select';
import { Toast, type Message } from '@/components/ui/Toast';
import { headOf, textsOf } from '@/content';
import { fileName, writeCsv, writeJson } from '@/lib/files';
import type { Locale } from '@/lib/i18n';
import { pathOf } from '@/lib/routes';
import { openOf, openReport, useReports } from '@/lib/store';
import { reportOptions } from './options';
import { ReportSheet } from './ReportSheet';

function save(text: string, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  /* Safari still reads the address after the click. */
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function ReportView({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const state = useReports();
  const report = openOf(state);
  const [message, setMessage] = useState<Message>(null);
  const clear = useCallback(() => setMessage(null), [setMessage]);
  const name = fileName(`${headOf(report, t).player} ${report.date}`);

  return (
    <div className="wrap report">
      <div className="actions">
        <Select
          label={t.report.choose}
          value={report.id}
          options={reportOptions(state.reports, t, locale)}
          onChange={openReport}
        />
        <a className="button button--line" href={pathOf('desk', locale)}>
          <Icon name="edit" size={18} />
          {t.report.edit}
        </a>
        <button type="button" className="button button--main" onClick={() => window.print()}>
          <Icon name="print" size={18} />
          {t.report.print}
        </button>
        <button
          type="button"
          className="button button--line"
          onClick={() => {
            save(writeJson(report), `${name}.json`, 'application/json');
            setMessage({ text: t.report.saved });
          }}
        >
          <Icon name="save" size={18} />
          {t.report.json}
        </button>
        <button
          type="button"
          className="button button--line"
          onClick={() => {
            save(writeCsv(report), `${name}.csv`, 'text/csv');
            setMessage({ text: t.report.saved });
          }}
        >
          <Icon name="save" size={18} />
          {t.report.csv}
        </button>
      </div>
      {!report.events.length && (
        <p className="note report__empty">
          <Icon name="info" />
          <span>
            {t.report.empty} <a href={pathOf('desk', locale)}>{t.report.emptyLink}</a>
          </span>
        </p>
      )}
      <ReportSheet report={report} t={t} locale={locale} />
      <Toast message={message} clear={clear} />
    </div>
  );
}
