import type { Tresc } from './tresc';
import { FormularzKontaktu } from './FormularzKontaktu';
import { MatchMarks, PositionMap } from './Drawings';

/*
 * One page serves both languages. `/` and `/pl/` differ only in the `t` object,
 * so a layout change always reaches both versions.
 *
 * The page starts where a scout starts: a match seen from the stand, with three
 * things worth writing down. The sample report, the packages, the steps, the
 * record, the questions and the order form follow.
 */

export function StronaGlowna({ t }: { t: Tresc }) {
  return (
    <>
      <section aria-labelledby="hero-h" className="hero">
        <div className="wrap hero-head">
          <h1 id="hero-h">{t.hero.tytul}</h1>
          <div className="hero-words">
            <p>{t.hero.opis}</p>
            <div className="hero-ways">
              <a href="#oferta" className="btn">{t.hero.ctaGlowne}</a>
              <a href="#jak-dzialamy" className="btn btn--line">{t.hero.ctaDrugie}</a>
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
                alt={t.mecz.alt}
                fetchPriority="high"
              />
              <MatchMarks />
            </div>
          </div>
          <figcaption className="wrap">
            <ol className="match-notes">
              {t.mecz.uwagi.map((u) => (
                <li key={u.tytul}>
                  <strong>{u.tytul}</strong>
                  <span>{u.opis}</span>
                </li>
              ))}
            </ol>
            <small>{t.mecz.podpis}</small>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="przyklad-h" className="sect sample">
        <div className="wrap sample-row">
          <div className="sample-side">
            <h2 id="przyklad-h">{t.przyklad.tytul}</h2>
            <p>{t.przyklad.opis}</p>
            <img
              src="/img/marking-560.webp"
              srcSet="/img/marking-560.webp 560w, /img/marking-1020.webp 1020w"
              sizes="(max-width: 59.99rem) 100vw, 26rem"
              width="1020"
              height="1134"
              loading="lazy"
              alt={t.przyklad.krycieAlt}
            />
          </div>

          <article className="report">
            <header>
              <p>{t.hero.kartaNadtytul}</p>
              <h3>{t.hero.kartaTytul}</h3>
              <p className="report-mark">{t.hero.kartaZnacznik}</p>
            </header>
            <dl className="ratings">
              {t.hero.kartaOceny.map(([name, score]) => (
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
                <PositionMap label={t.przyklad.mapaAlt} />
                <figcaption>{t.przyklad.mapa}</figcaption>
              </figure>
              <div>
                <h4>{t.przyklad.wniosek}</h4>
                <p>{t.hero.kartaWniosek}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="oferta" aria-labelledby="oferta-h" className="sect">
        <div className="wrap">
          <div className="sect-head">
            <h2 id="oferta-h">{t.oferta.tytul}</h2>
            <p>{t.oferta.opis}</p>
          </div>
          <ul className="packs">
            {t.pakiety.map((p) => (
              <li key={p.nazwa} className={p.wyrozniony ? 'pack pack--marked' : 'pack'}>
                <div className="pack-name">
                  <h3>{p.nazwa}</h3>
                  <p className="pack-price">{p.cena}</p>
                  {p.wyrozniony && <p className="pack-tag">{t.oferta.wyrozniony}</p>}
                </div>
                <p className="pack-text">{p.opis}</p>
                <ul className="pack-list">
                  {p.punkty.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
                <a href="#kontakt" className={p.wyrozniony ? 'btn' : 'btn btn--line'}>
                  {t.oferta.zamow} <span className="sr-only">{t.oferta.zamowSr.replace('{n}', p.nazwa)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="jak-dzialamy" aria-labelledby="jak-h" className="sect sect--pitch">
        <div className="wrap steps-row">
          <div>
            <h2 id="jak-h">{t.jak.tytul}</h2>
            <p>{t.jak.opis}</p>
          </div>
          {/* The numbers carry the order of the steps, so this stays an ordered list. */}
          <ol className="steps">
            {t.jak.kroki.map((k) => (
              <li key={k.tytul}>
                <h3>{k.tytul}</h3>
                <p>{k.opis}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skutecznosc" aria-labelledby="skut-h" className="sect">
        <div className="wrap record-row">
          <div className="record-text">
            <h2 id="skut-h">{t.skutecznosc.tytul}</h2>
            <p>{t.skutecznosc.akapit1}</p>
            <p>{t.skutecznosc.akapit2}</p>
          </div>
          <dl className="record">
            {t.liczby.map((l) => (
              <div key={l.etykieta}>
                <dt>{l.etykieta}</dt>
                <dd className="record-value">{l.wartosc}</dd>
                <dd>{l.opis}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-h" className="sect sect--grey">
        <div className="wrap faq-row">
          <h2 id="faq-h">{t.faq.tytul}</h2>
          <div className="faq">
            {t.faq.pytania.map((p) => (
              <details key={p.pytanie}>
                <summary>
                  <span>{p.pytanie}</span>
                </summary>
                <p>{p.odpowiedz}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" aria-labelledby="kontakt-h" className="order">
        <img
          src="/img/keeper-720.webp"
          srcSet="/img/keeper-720.webp 720w, /img/keeper-1500.webp 1500w"
          sizes="(max-width: 59.99rem) 100vw, 50vw"
          width="1500"
          height="1000"
          loading="lazy"
          alt={t.bramkarzAlt}
        />
        <div className="order-words">
          <h2 id="kontakt-h">{t.kontakt.tytul}</h2>
          <p>{t.kontakt.opis}</p>
          <FormularzKontaktu t={t} />
        </div>
      </section>
    </>
  );
}
