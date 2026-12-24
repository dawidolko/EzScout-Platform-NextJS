/* The pages made mostly of words: the guides and the page about the project. */
import { Article, Drawing, Faq, Sources } from '@/components/content/Article';
import { Related } from '@/components/content/Related';
import { Shell } from '@/components/layout/Shell';
import { Icon } from '@/components/ui/Icon';
import { textsOf } from '@/content';
import { GUIDE_TEXTS } from '@/content/guides';
import { ABOUT_TEXT, GUIDES_TEXT } from '@/content/pages';
import { longDate, type Locale } from '@/lib/i18n';
import { GUIDES, ROUTES, nameOf, pathOf, type GuideKey } from '@/lib/routes';

export function GuidesPage({ locale }: { locale: Locale }) {
  const { h1, lead } = GUIDES_TEXT[locale];
  return (
    <Shell locale={locale} page="guides">
      <div className="wrap head">
        <h1>{h1}</h1>
        <p>{lead}</p>
      </div>
      <ul className="wrap guide-list">
        {GUIDES.map((key) => {
          const { lead: text, body } = GUIDE_TEXTS[key][locale];
          const picture = body.find((block) => 'figure' in block);
          return (
            <li key={key}>
              <div className="guide-list__picture">
                {picture && <Drawing figure={picture.figure} />}
              </div>
              <div>
                <h2>
                  <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                </h2>
                <p>{text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="wrap guides__next">
        <Related keys={['desk', 'template', 'about']} locale={locale} />
      </div>
    </Shell>
  );
}

export function GuidePage({ locale, guide }: { locale: Locale; guide: GuideKey }) {
  const t = textsOf(locale);
  const text = GUIDE_TEXTS[guide][locale];
  return (
    <Shell locale={locale} page={guide} faq={text.faq}>
      <article className="wrap narrow prose">
        <header className="head">
          <h1>{text.h1}</h1>
          <p>{text.lead}</p>
          <p className="byline">
            {t.common.updated}: {longDate(ROUTES[guide].updated, locale)}, Dawid Olko
          </p>
        </header>
        <Article blocks={text.body} locale={locale} />
        <p className="guide__next">
          <a className="button button--main button--big" href={pathOf('desk', locale)}>
            {t.nav.cta}
            <Icon name="arrow" size={18} />
          </a>
        </p>
        <Faq items={text.faq} title={t.common.questions} />
        <Sources items={text.sources} title={t.common.sources} />
        <Related keys={GUIDES.filter((key) => key !== guide)} locale={locale} />
      </article>
    </Shell>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const { h1, lead, body } = ABOUT_TEXT[locale];
  return (
    <Shell locale={locale} page="about">
      <article className="wrap narrow prose">
        <header className="head">
          <h1>{h1}</h1>
          <p>{lead}</p>
        </header>
        <Article blocks={body} locale={locale} />
        <Related keys={['desk', 'guide-events', 'guides']} locale={locale} />
      </article>
    </Shell>
  );
}
