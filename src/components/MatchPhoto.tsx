/* The match photograph of the first screen. The three pins and the arrow of the run are buttons: one brings the
   photo closer to its place and opens the note an analyst makes there.
   SPOTS: Where each button sits and where the photo zooms, as shares of the 1300 x 560 crop, in the order of
   the notes in content.ts.
   All notes stay in the page and only the chosen one is visible, so the space for the longest is always kept
   and nothing below moves. Until the script runs the buttons are off and the list under the photo tells the
   same in short.
   showWhole: On a small screen the note lies under the photo, so the page moves to show as much of both as fits,
   but the photo never goes under the header. */
'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react';
import type { Content } from './content';
import { Chevron, Cross, RunArrow } from './Drawings';

const SPOTS = [
  { left: 697 / 1300, top: 176 / 560, x: 0.535, y: 0.54, zoom: 1.75 },
  { left: 592 / 1300, top: 70 / 560, x: 0.455, y: 0.3, zoom: 1.95 },
  { left: 866 / 1300, top: 98 / 560, x: 0.67, y: 0.36, zoom: 1.95 },
  { left: 440 / 1300, top: 308 / 560, x: 0.385, y: 0.64, zoom: 1.5 },
];
const ARROW = SPOTS.length - 1;

const percent = (share: number) => `${(share * 100).toFixed(3)}%`;

export function MatchPhoto({ match }: { match: Content['match'] }) {
  const { notes, panel } = match;
  const [ready, setReady] = useState(false);
  const [sharp, setSharp] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const [spoken, setSpoken] = useState('');
  const opener = useRef<HTMLButtonElement | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);

  const isOpen = open !== null;

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (isOpen) {
      note.current?.focus({ preventScroll: true });
      showWhole();
    } else {
      opener.current?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  function showWhole() {
    if (!frame.current || !note.current) return;
    const photo = frame.current.getBoundingClientRect();
    const text = note.current.getBoundingClientRect();
    const underHeader = photo.top - 73;
    const toBottom = Math.max(photo.bottom, text.bottom) + 16 - window.innerHeight;
    if (toBottom > 0 || underHeader < 0) window.scrollBy({ top: Math.min(underHeader, Math.max(toBottom, 0)) });
  }

  function choose(index: number, button: HTMLButtonElement) {
    if (open === index) {
      setOpen(null);
      return;
    }
    opener.current = button;
    setSharp(true);
    setSpoken('');
    setLast(index);
    setOpen(index);
  }

  function step(by: number) {
    const next = (last + by + notes.length) % notes.length;
    const { title, see, why, report } = notes[next];
    setLast(next);
    setOpen(next);
    setSpoken(`${count(next)}. ${title}. ${see} ${why} ${report}`);
  }

  function count(index: number) {
    return panel.count.replace('{n}', String(index + 1)).replace('{total}', String(notes.length));
  }

  function onKeyDown(e: KeyboardEvent) {
    if (!isOpen || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') setOpen(null);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else return;
    e.preventDefault();
  }

  function onPhotoClick(e: MouseEvent) {
    if (isOpen && !(e.target as Element).closest('button')) setOpen(null);
  }

  const { x, y, zoom } = SPOTS[last];

  return (
    <figure className="match" data-open={isOpen || undefined} onKeyDown={onKeyDown}>
      <div className="match-frame" ref={frame} onClick={onPhotoClick}>
        <div className="match-view" style={{ '--x': x, '--y': y, '--zoom': zoom } as CSSProperties}>
          <img
            src="/img/match-1920.webp"
            srcSet="/img/match-1280.webp 1280w, /img/match-1920.webp 1920w, /img/match-2880.webp 2880w"
            sizes={sharp ? '(max-width: 47.99rem) 430vw, 200vw' : '(max-width: 47.99rem) 215vw, 100vw'}
            width="1920"
            height="827"
            alt={match.alt}
            fetchPriority="high"
          />
          {SPOTS.map((spot, index) => (
            <button
              key={notes[index].title}
              type="button"
              className={index === ARROW ? 'match-arrow' : 'match-pin'}
              style={{ left: percent(spot.left), top: percent(spot.top) }}
              data-pin={index + 1}
              data-chosen={open === index || undefined}
              disabled={!ready}
              aria-expanded={open === index}
              aria-controls="match-note"
              aria-label={(index === ARROW ? panel.arrow : panel.pin).replace('{n}', String(index + 1)).replace('{title}', notes[index].title)}
              onClick={(e) => choose(index, e.currentTarget)}
            >
              {index === ARROW ? <RunArrow /> : <span>{index + 1}</span>}
            </button>
          ))}
        </div>
        <p className="match-hint" data-ready={ready || undefined}>{panel.hint}</p>
      </div>

      <div className="match-note" id="match-note" ref={note} role="group" aria-label={notes[last].title} tabIndex={-1}>
        <div className="note-ways">
          <button type="button" className="note-btn" aria-label={panel.previous} onClick={() => step(-1)}>
            <Chevron />
          </button>
          <p>{count(last)}</p>
          <button type="button" className="note-btn note-btn--next" aria-label={panel.next} onClick={() => step(1)}>
            <Chevron />
          </button>
          <button type="button" className="note-btn note-close" aria-label={panel.close} onClick={() => setOpen(null)}>
            <Cross />
          </button>
        </div>
        <div className="note-pages">
          {notes.map((n, index) => (
            <div key={n.title} className="note-page" data-chosen={open === index || undefined}>
              <p className="note-title">{n.title}</p>
              <dl>
                <div>
                  <dt>{panel.see}</dt>
                  <dd>{n.see}</dd>
                </div>
                <div>
                  <dt>{panel.why}</dt>
                  <dd>{n.why}</dd>
                </div>
                <div>
                  <dt>{panel.report}</dt>
                  <dd>{n.report}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{isOpen ? spoken : ''}</p>
      </div>

      <ol className="wrap match-notes">
        {notes.slice(0, ARROW).map((n, index) => (
          <li key={n.title}>
            <button
              type="button"
              disabled={!ready}
              aria-expanded={open === index}
              aria-controls="match-note"
              onClick={(e) => choose(index, e.currentTarget)}
            >
              {n.title}
            </button>
            <span>{n.text}</span>
          </li>
        ))}
      </ol>
      <figcaption className="wrap">{match.caption}</figcaption>
    </figure>
  );
}
