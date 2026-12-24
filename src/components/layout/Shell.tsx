/* The frame of every page: skip link, header, demonstration note, breadcrumbs, footer. */
import SupportLinks from '@/components/support/SupportLinks';
import { Thumb } from '@/components/report/Thumb';
import { textsOf } from '@/content';
import type { Locale } from '@/lib/i18n';
import { GUIDES, nameOf, pathOf, trail, type PageKey } from '@/lib/routes';
import { structured } from '@/lib/seo';
import { Header } from './Header';
import { Logo } from './Logo';
import { SharedWidgets } from './SharedWidgets';

const REPOSITORY = 'https://github.com/dawidolko/EzScout-Platform-NextJS';

export function Shell({
  locale,
  page,
  faq,
  bare = false,
  children,
}: {
  locale: Locale;
  page: PageKey;
  /** The questions shown on the page, repeated for search engines. */
  faq?: [string, string][];
  /** Leaves out the breadcrumbs, where every line of height counts. */
  bare?: boolean;
  children: React.ReactNode;
}) {
  const t = textsOf(locale);
  const tools = (['desk', 'report', 'compare', 'template'] as const).map((key) => ({
    key,
    name: nameOf(key, locale),
    note: t.nav.notes[key],
    picture: <Thumb page={key} />,
  }));
  const steps = trail(page);

  return (
    <>
      <a className="skip" href="#main-content">
        {t.skip}
      </a>
      <Header locale={locale} page={page} tools={tools} />
      <main id="main-content" tabIndex={-1}>
        {steps.length > 1 && !bare && (
          <nav className="wrap crumbs" aria-label={t.nav.crumbs}>
            <ol>
              {steps.map((key) => (
                <li key={key}>
                  {key === page ? (
                    <span aria-current="page">{nameOf(key, locale)}</span>
                  ) : (
                    <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {children}
      </main>
      <footer className="footer">
        <div className="wrap footer__top">
          <div className="footer__about">
            <Logo />
            <p>{t.footer.about}</p>
            <p>{t.footer.health}</p>
            <p>{t.footer.privacy}</p>
          </div>
          <nav aria-label={t.nav.tools}>
            <h2>{t.nav.tools}</h2>
            <ul>
              {(['desk', 'report', 'compare', 'template'] as PageKey[]).map((key) => (
                <li key={key}>
                  <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.nav.read}>
            <h2>{t.nav.read}</h2>
            <ul>
              {[...GUIDES, 'about' as PageKey].map((key) => (
                <li key={key}>
                  <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <SupportLinks
            text={{
              lead: t.support.lead,
              install: t.support.install,
              newTab: t.support.newTab,
              hint: t.support.hint,
            }}
          />
        </div>
        <div className="wrap footer__end">
          <p>
            {t.footer.author} <a href="https://dawidolko.pl">Dawid Olko</a>
          </p>
          <p>
            <a href={REPOSITORY}>{t.footer.code}</a>, {t.footer.licence}
          </p>
        </div>
      </footer>
      <SharedWidgets />
      {structured(page, locale, faq).map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}

export function DemoNote({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  return (
    <p className="demo">
      <span className="wrap">
        <strong>{t.demo.label}.</strong> {t.demo.text}{' '}
        <a href={pathOf('about', locale)}>{t.demo.link}</a>
      </span>
    </p>
  );
}
