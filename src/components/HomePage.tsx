/* One page serves both languages. `/` and `/pl/` differ only in the `t` object, so a layout change always
   reaches both versions. The page starts where a scout starts: a match seen from the stand, with three things
   worth writing down. The sample report, the packages, the steps, the record, the questions and the order
   form follow.
   The numbers carry the order of the steps, so this stays an ordered list. */
import type { Content } from './content';
import { ContactForm } from './ContactForm';
import { MatchMarks, PositionMap } from './Drawings';

export function HomePage({ t }: { t: Content }) {
  return (
    <>
      <section aria-labelledby="hero-h" className="hero">
        <div className="wrap hero-head">
          <h1 id="hero-h">{t.hero.title}</h1>
          <div className="hero-words">
            <p>{t.hero.text}</p>
            <div className="hero-ways">
              <a href="#packages" className="btn">{t.hero.ctaMain}</a>
              <a href="#how-we-work" className="btn btn--line">{t.hero.ctaSecond}</a>
            </div>
          </div>
        </div>

        <figure className="match">
          <div className="match-frame">
            <div className="match-view">
              <img
                src="/img/match-1920.webp"
                srcSet="/img/match-1280.webp 1280w, /img/match-1920.webp 1920w, /img/match-2880.webp 2880w"
                sizes="(max-width: 47.99rem) 215vw, 100vw"
                width="1920"
                height="827"
                alt={t.match.alt}
                fetchPriority="high"
              />
              <MatchMarks />
            </div>
          </div>
          <figcaption className="wrap">
            <ol className="match-notes">
              {t.match.notes.map((u) => (
                <li key={u.title}>
                  <strong>{u.title}</strong>
                  <span>{u.text}</span>
                </li>
              ))}
            </ol>
            <small>{t.match.caption}</small>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="sample-h" className="sect sample">
        <div className="wrap sample-row">
          <div className="sample-side">
            <h2 id="sample-h">{t.sample.title}</h2>
            <p>{t.sample.text}</p>
            <img
              src="/img/marking-560.webp"
              srcSet="/img/marking-560.webp 560w, /img/marking-1020.webp 1020w"
              sizes="(max-width: 59.99rem) 100vw, 26rem"
              width="1020"
              height="1134"
              loading="lazy"
              alt={t.sample.markingAlt}
            />
          </div>

          <article className="report">
            <header>
              <p>{t.hero.cardIntro}</p>
              <h3>{t.hero.cardTitle}</h3>
              <p className="report-mark">{t.hero.cardMark}</p>
            </header>
            <dl className="ratings">
              {t.hero.cardRatings.map(([name, score]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    {score}
                    <span>/100</span>
                  </dd>
                  <dd className="bar" aria-hidden="true">
                    <i style={{ width: `${score}%` }} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="report-end">
              <figure>
                <PositionMap label={t.sample.mapAlt} />
                <figcaption>{t.sample.map}</figcaption>
              </figure>
              <div>
                <h4>{t.sample.conclusion}</h4>
                <p>{t.hero.cardConclusion}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="packages" aria-labelledby="packages-h" className="sect">
        <div className="wrap">
          <div className="sect-head">
            <h2 id="packages-h">{t.packages.title}</h2>
            <p>{t.packages.text}</p>
          </div>
          <ul className="packs">
            {t.packageList.map((p) => (
              <li key={p.name} className={p.marked ? 'pack pack--marked' : 'pack'}>
                <div className="pack-name">
                  <h3>{p.name}</h3>
                  <p className="pack-price">{p.price}</p>
                  {p.marked && <p className="pack-tag">{t.packages.marked}</p>}
                </div>
                <p className="pack-text">{p.text}</p>
                <ul className="pack-list">
                  {p.terms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
                <a href="#contact" className={p.marked ? 'btn' : 'btn btn--line'}>
                  {t.packages.order} <span className="sr-only">{t.packages.orderSr.replace('{n}', p.name)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-we-work" aria-labelledby="how-h" className="sect sect--pitch">
        <div className="wrap steps-row">
          <div>
            <h2 id="how-h">{t.how.title}</h2>
            <p>{t.how.text}</p>
          </div>
          <ol className="steps">
            {t.how.steps.map((k) => (
              <li key={k.title}>
                <h3>{k.title}</h3>
                <p>{k.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="results" aria-labelledby="results-h" className="sect">
        <div className="wrap record-row">
          <div className="record-text">
            <h2 id="results-h">{t.results.title}</h2>
            <p>{t.results.paragraph1}</p>
            <p>{t.results.paragraph2}</p>
          </div>
          <dl className="record">
            {t.figures.map((l) => (
              <div key={l.label}>
                <dt>{l.label}</dt>
                <dd className="record-value">{l.value}</dd>
                <dd>{l.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-h" className="sect sect--grey">
        <div className="wrap faq-row">
          <h2 id="faq-h">{t.faq.title}</h2>
          <div className="faq">
            {t.faq.questions.map((p) => (
              <details key={p.question}>
                <summary>
                  <span>{p.question}</span>
                </summary>
                <p>{p.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-h" className="order">
        <img
          src="/img/keeper-720.webp"
          srcSet="/img/keeper-720.webp 720w, /img/keeper-1500.webp 1500w"
          sizes="(max-width: 59.99rem) 100vw, 50vw"
          width="1500"
          height="1000"
          loading="lazy"
          alt={t.keeperAlt}
        />
        <div className="order-words">
          <h2 id="contact-h">{t.contact.title}</h2>
          <p>{t.contact.text}</p>
          <ContactForm t={t} />
        </div>
      </section>
    </>
  );
}
