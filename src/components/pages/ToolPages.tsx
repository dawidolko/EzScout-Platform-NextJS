/* The pages around the tools: desk, report, comparison and the template to print. */
import { Article, Faq } from '@/components/content/Article';
import { Related } from '@/components/content/Related';
import { Desk } from '@/components/desk/Desk';
import { DemoNote, Shell } from '@/components/layout/Shell';
import { Blank } from '@/components/report/Blank';
import { CompareView } from '@/components/report/CompareView';
import { PrintButton } from '@/components/report/PrintButton';
import { ReportView } from '@/components/report/ReportView';
import { textsOf } from '@/content';
import { COMPARE_TEXT, DESK_TEXT, REPORT_TEXT, TEMPLATE_TEXT } from '@/content/pages';
import type { Locale } from '@/lib/i18n';
import { pathOf, type PageKey } from '@/lib/routes';
import type { Article as Words } from '@/content/blocks';

function After({
  text,
  locale,
  next,
}: {
  text: Pick<Words, 'body' | 'faq'>;
  locale: Locale;
  next: PageKey[];
}) {
  return (
    <div className="wrap narrow prose after-tool">
      <Article blocks={text.body} locale={locale} />
      <Faq items={text.faq} title={textsOf(locale).common.questions} />
      <Related keys={next} locale={locale} />
    </div>
  );
}

const Head = ({ title, lead }: { title: string; lead: string }) => (
  <div className="wrap head head--tool">
    <h1>{title}</h1>
    <p>{lead}</p>
  </div>
);

export function DeskPage({ locale }: { locale: Locale }) {
  const text = DESK_TEXT[locale];
  return (
    <Shell locale={locale} page="desk" faq={text.faq} bare>
      <Desk locale={locale} />
      <After text={text} locale={locale} next={['report', 'compare', 'guide-events']} />
      <DemoNote locale={locale} />
    </Shell>
  );
}

export function ReportPage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const text = REPORT_TEXT[locale];
  return (
    <Shell locale={locale} page="report" faq={text.faq}>
      <Head title={t.report.title} lead={t.report.lead} />
      <ReportView locale={locale} />
      <After text={text} locale={locale} next={['guide-report', 'guide-heatmap', 'template']} />
    </Shell>
  );
}

export function ComparePage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const text = COMPARE_TEXT[locale];
  return (
    <Shell locale={locale} page="compare" faq={text.faq}>
      <Head title={t.compare.title} lead={t.compare.lead} />
      <CompareView locale={locale} />
      <After text={text} locale={locale} next={['guide-positions', 'guide-events', 'desk']} />
    </Shell>
  );
}

export function TemplatePage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const text = TEMPLATE_TEXT[locale];
  return (
    <Shell locale={locale} page="template" faq={text.faq}>
      <div className="wrap template">
        <div className="template__words prose">
          <header className="head head--tool">
            <h1>{text.h1}</h1>
            <p>{text.lead}</p>
          </header>
          <div className="template__acts">
            <PrintButton label={t.template.print} />
            <a className="button button--line button--big" href={pathOf('desk', locale)}>
              {t.template.fill}
            </a>
          </div>
        </div>
        <div className="template__sheet">
          <Blank t={t} />
        </div>
        <div className="template__words prose">
          <Article blocks={text.body} locale={locale} />
          <Faq items={text.faq} title={t.common.questions} />
          <Related keys={['guide-report', 'guide-positions', 'desk']} locale={locale} />
        </div>
      </div>
    </Shell>
  );
}
