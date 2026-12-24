/* The home page: a match on the pitch, a part of it, the report, two players, how to record. */
import { Faq } from '@/components/content/Article';
import { Related } from '@/components/content/Related';
import { Hero } from '@/components/home/Hero';
import { PartDemo } from '@/components/home/PartDemo';
import { WayPicture } from '@/components/home/Ways';
import { DemoNote, Shell } from '@/components/layout/Shell';
import { CompareBars } from '@/components/report/CompareBars';
import { ReportSheet } from '@/components/report/ReportSheet';
import { Icon } from '@/components/ui/Icon';
import { headOf, textsOf } from '@/content';
import { HOME_FAQ } from '@/content/pages';
import { exampleReport } from '@/lib/examples';
import type { Locale } from '@/lib/i18n';
import { GUIDES, pathOf, type PageKey } from '@/lib/routes';
import { pairs } from '@/lib/stats';
import '@/components/home/home.css';

export function HomePage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const [seven, eleven] = [exampleReport('winger-7'), exampleReport('winger-11')];
  const names = [seven, eleven].map((report) => headOf(report, t).player) as [string, string];
  const more = (key: PageKey, text: string) => (
    <a className="more" href={pathOf(key, locale)}>
      {text}
      <Icon name="arrow" size={18} />
    </a>
  );
  return (
    <Shell locale={locale} page="home" faq={HOME_FAQ[locale]}>
      <Hero
        locale={locale}
        deskHref={pathOf('desk', locale)}
        reportHref={pathOf('report', locale)}
      />
      <DemoNote locale={locale} />

      <section className="wrap band">
        <div className="band__head">
          <h2>{t.home.rangeTitle}</h2>
          <p>{t.home.rangeText}</p>
        </div>
        <PartDemo locale={locale} />
      </section>

      <section className="band band--tint sample">
        <div className="wrap band__two">
          <div>
            <h2>{t.home.reportTitle}</h2>
            <p>{t.home.reportText}</p>
            {more('report', t.home.reportLink)}
          </div>
          <div className="mini" inert aria-hidden="true">
            <ReportSheet report={seven} t={t} locale={locale} heading="p" />
          </div>
        </div>
      </section>

      <section className="wrap band">
        <div className="band__head">
          <h2>{t.home.compareTitle}</h2>
          <p>{t.home.compareText}</p>
        </div>
        <div className="versus-demo">
          <p className="versus-names">
            <span>{names[0]}</span>
            <span>{names[1]}</span>
          </p>
          <CompareBars
            rows={pairs(seven, eleven)}
            names={names}
            only={['passes', 'passShare', 'progressive', 'shots', 'duelShare', 'boxTouches']}
            t={t}
            locale={locale}
          />
        </div>
        {more('compare', t.home.compareLink)}
      </section>

      <section className="band band--tint">
        <div className="wrap">
          <div className="band__head">
            <h2>{t.home.desksTitle}</h2>
          </div>
          <ul className="ways">
            {t.home.desks.map(([name, text], index) => (
              <li key={name}>
                <WayPicture way={index} />
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--claret">
        <div className="wrap">
          <h2>{t.home.honestTitle}</h2>
          <dl className="honest">
            {t.home.honest.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap band last">
        <Faq items={HOME_FAQ[locale]} title={t.common.questions} />
        <Related keys={GUIDES} locale={locale} title={t.home.guidesTitle} />
      </div>
    </Shell>
  );
}
