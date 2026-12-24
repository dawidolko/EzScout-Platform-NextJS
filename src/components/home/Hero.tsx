/*
 * The first screen: an example match played back on the pitch while the figures count. The
 * line of minutes can be moved, and a click on the grass adds a touch of the visitor's own.
 */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Sign } from '@/components/pitch/Pitch';
import { Minutes, Ticks } from '@/components/pitch/Timeline';
import { Icon } from '@/components/ui/Icon';
import { headOf, textsOf } from '@/content';
import { TYPES, clockText, type MatchEvent, type Spot } from '@/lib/events';
import { exampleReport } from '@/lib/examples';
import type { Locale } from '@/lib/i18n';
import { figures } from '@/lib/stats';
import { unproject } from '@/lib/view';
import { Stadium, VIEW } from './Stadium';
import './hero.css';

const report = exampleReport('winger-7');
const END = 90 * 60;
/** The built page already shows this much of the match. */
const START = 34 * 60;
/** Seconds of the match that pass in one real second. */
const PACE = 190;

export function Hero({
  locale,
  deskHref,
  reportHref,
}: {
  locale: Locale;
  deskHref: string;
  reportHref: string;
}) {
  const t = textsOf(locale);
  const [now, setNow] = useState(START);
  const [playing, setPlaying] = useState(false);
  const [since, setSince] = useState(START);
  const [own, setOwn] = useState<MatchEvent[]>([]);
  const scene = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const calm =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('a11yp-motion');
    const timer = setTimeout(() => (calm ? setNow(END) : setPlaying(true)), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const time = performance.now();
      /* A hidden tab wakes up late, so one step never covers more than half a second. */
      const step = (Math.min(time - last, 500) / 1000) * PACE;
      last = time;
      setNow((value) => Math.min(END, value + step));
    }, 90);
    return () => clearInterval(timer);
  }, [playing]);
  const running = playing && now < END;

  const all = [...report.events, ...own].sort((a, b) => a.at - b.at);
  const seen = all.filter((event) => event.at <= now);
  const found = figures(seen);
  const mine = own.at(-1);
  const board = {
    pass: `${seen.filter((event) => event.type === 'pass' && event.ok).length}/${found.passes}`,
    shot: `${found.onTarget}/${found.shots}`,
    duel: `${found.duels}/${seen.filter((event) => event.type === 'duel').length}`,
    touch: String(seen.filter((event) => event.type === 'touch').length),
  };

  function add(event: React.MouseEvent) {
    const matrix = scene.current?.getScreenCTM();
    if (!matrix) return;
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const spot: Spot | null = unproject([x, y]);
    if (!spot) return;
    setOwn([
      ...own.slice(-19),
      {
        id: 1000 + own.length + Math.round(now),
        type: 'touch',
        at: Math.floor(now),
        spot,
        ok: true,
      },
    ]);
  }
  const move = (value: number) => {
    setPlaying(false);
    setSince(value);
    setNow(value);
  };

  return (
    <section className="hero">
      <svg
        ref={scene}
        className="hero__scene"
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
        role="img"
        aria-label={t.hero.picture}
        onClick={add}
      >
        <Stadium events={seen} now={now} since={since} />
      </svg>
      <div className="wrap hero__front">
        <div className="hero__text">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.lead}</p>
          <div className="hero__links">
            <a className="button button--main button--big" href={deskHref}>
              {t.hero.open}
              <Icon name="arrow" size={18} />
            </a>
            <a className="button button--line button--big" href={reportHref}>
              {t.hero.see}
            </a>
          </div>
        </div>
        <dl className="hero__board">
          {TYPES.map((type) => (
            <div key={type}>
              <dt>
                <Sign type={type} />
                {t.many[type]}
              </dt>
              <dd>{board[type]}</dd>
            </div>
          ))}
        </dl>
        <p className="hero__who">
          <span className="stamp">{t.common.example}</span> {headOf(report, t).player}.{' '}
          <span aria-live="polite">{mine ? t.hero.added(clockText(mine.at)) : t.hero.tap}</span>
        </p>
      </div>
      <div className="hero__time">
        <div className="wrap">
          <button
            type="button"
            className="icon-button"
            aria-label={running ? t.hero.pause : now >= END ? t.hero.again : t.hero.play}
            onClick={() => {
              if (now >= END) {
                setSince(-1);
                setNow(0);
                setPlaying(true);
              } else setPlaying(!playing);
            }}
          >
            <Icon name={running ? 'pause' : now >= END ? 'repeat' : 'play'} />
          </button>
          <output className="hero__clock">{clockText(now)}</output>
          <div className="hero__line" style={{ '--at': now / END } as React.CSSProperties}>
            <Ticks events={all} length={END} />
            <input
              type="range"
              min={0}
              max={END}
              step={10}
              value={Math.round(now / 10) * 10}
              aria-label={t.hero.clock}
              aria-valuetext={clockText(now)}
              onChange={(event) => move(Number(event.target.value))}
            />
            <Minutes length={END} />
          </div>
        </div>
      </div>
    </section>
  );
}
