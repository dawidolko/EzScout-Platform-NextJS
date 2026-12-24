/* Names of reports for the lists on the desk, the report page and the comparison. */
import { headOf, type Dictionary } from '@/content';
import type { Report } from '@/lib/events';
import { longDate, type Locale } from '@/lib/i18n';

export const reportOptions = (reports: Report[], t: Dictionary, locale: Locale) =>
  reports.map((report) => ({
    value: report.id,
    label:
      report.player || (report.example && !report.named)
        ? headOf(report, t).player
        : `${t.desk.unnamed}, ${longDate(report.date, locale)}`,
  }));
