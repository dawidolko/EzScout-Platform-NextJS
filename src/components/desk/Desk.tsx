/*
 * The scouting desk: choose an event, mark it on the pitch, and the list, the timeline, the
 * heat map and the figures follow. Everything is kept in the browser as it happens.
 */
'use client';

import { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import { Sign } from '@/components/pitch/Pitch';
import { Minutes, Ticks } from '@/components/pitch/Timeline';
import { FigureTable } from '@/components/report/FigureTable';
import { reportOptions } from '@/components/report/options';
import { Icon } from '@/components/ui/Icon';
import { Range } from '@/components/ui/Range';
import { Segments } from '@/components/ui/Segments';
import { Select } from '@/components/ui/Select';
import { Sheet } from '@/components/ui/Sheet';
import { Toast, type Message } from '@/components/ui/Toast';
import { resultOf, textsOf, zoneText } from '@/content';
import {
  MOST_EVENTS,
  TYPES,
  clockText,
  type EventType,
  type MatchEvent,
  type Report,
  type Spot,
} from '@/lib/events';
import { readJson } from '@/lib/files';
import type { Locale } from '@/lib/i18n';
import { pathOf } from '@/lib/routes';
import {
  addEvent,
  addReport,
  edit,
  freshId,
  missingExamples,
  openOf,
  openReport,
  redo,
  removeEvent,
  removeReport,
  restoreExamples,
  today,
  undo,
  useCanRedo,
  useCanUndo,
  useKept,
  useReports,
} from '@/lib/store';
import { Clock } from './Clock';
import { Details } from './Details';
import { EventList, fromOutcome, outcomes, type Outcome } from './EventList';
import { Field } from './Field';
import { Judgement } from './Judgement';
import { MoreMenu } from './MoreMenu';
import './desk.css';

/** A narrow window gets the standing pitch. Null until the browser has answered. */
const NARROW = '(max-width: 719px)';
const useTall = () =>
  useSyncExternalStore<boolean | null>(
    (tell) => {
      const query = window.matchMedia(NARROW);
      query.addEventListener('change', tell);
      return () => query.removeEventListener('change', tell);
    },
    () => window.matchMedia(NARROW).matches,
    () => null,
  );

/** The timeline is at least a whole match and grows with extra time, in steps of 5 minutes. */
const lengthOf = ({ events, minutes, clock }: Report) =>
  Math.ceil(Math.max(90, minutes, (events.at(-1)?.at ?? 0) / 60, clock / 60) / 5) * 5;

export function Desk({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const state = useReports();
  const report = openOf(state);
  const canUndo = useCanUndo();
  const canRedo = useCanRedo();
  const kept = useKept();
  const tall = useTall();

  const [type, setType] = useState<EventType>('pass');
  const [outcome, setOutcome] = useState<Outcome>('good');
  const [start, setStart] = useState<Spot | null>(null);
  const [view, setView] = useState<'events' | 'heat'>('events');
  const [show, setShow] = useState<EventType | 'all'>('all');
  const [part, setPart] = useState<[number, number] | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const [fresh, setFresh] = useState<number | null>(null);
  const [tab, setTab] = useState<'events' | 'figures' | 'verdict'>('events');
  const [details, setDetails] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const file = useRef<HTMLInputElement>(null);
  const clear = useCallback(() => setMessage(null), []);

  const length = lengthOf(report);
  const [from, to] = part ? [part[0], Math.min(part[1], length)] : [0, length];
  const inPart = report.events.filter(({ at }) => !part || (at >= from * 60 && at <= to * 60));
  const shown = inPart.filter((event) => show === 'all' || event.type === show);
  const last = report.events.find((event) => event.id === fresh);

  /** What belongs to one report must not stay when another one is opened. */
  function reset() {
    setStart(null);
    setPart(null);
    setChosen(null);
    setFresh(null);
  }
  const say = (text: string, back = false) =>
    setMessage({ text, ...(back ? { action: { label: t.desk.undo, run: undo } } : {}) });

  function choose(next: EventType) {
    setType(next);
    setOutcome('good');
    setStart(null);
  }
  function flip() {
    const all = outcomes(type, t);
    if (type === 'touch') return;
    setOutcome(all[(all.findIndex(({ value }) => value === outcome) + 1) % all.length].value);
  }

  function mark(spot: Spot) {
    if (report.events.length >= MOST_EVENTS) return say(t.desk.full);
    if (type === 'pass' && !start) {
      setFresh(null);
      setChosen(null);
      return setStart(spot);
    }
    const event: Omit<MatchEvent, 'id'> = {
      type,
      at: report.clock,
      spot: start ?? spot,
      ...(start ? { to: spot } : {}),
      ...fromOutcome(type === 'touch' ? 'good' : outcome),
    };
    setFresh(addEvent(event));
    setChosen(null);
    setStart(null);
    setOutcome('good');
    /* A new event must never land where the filters hide it. */
    if (part && (event.at < from * 60 || event.at > to * 60)) setPart(null);
    if (show !== 'all' && show !== type) setShow('all');
  }

  function startNew() {
    addReport();
    reset();
    setTab('events');
    say(t.desk.freshDone);
    setDetails(true);
  }

  async function load(input: HTMLInputElement) {
    const picked = input.files?.[0];
    input.value = '';
    if (!picked) return;
    /* Nothing this site writes comes near two megabytes. */
    const found =
      picked.size < 2_000_000 ? readJson(await picked.text(), freshId(), today()) : null;
    if (!found) return say(t.desk.importFailed);
    addReport(found);
    reset();
    say(t.desk.imported);
  }

  const describe = (event: MatchEvent) =>
    t.desk.added(
      [t.types[event.type], resultOf(event, t).toLowerCase()].filter(Boolean).join(', '),
      clockText(event.at),
      zoneText(event.spot, t),
    );

  const field = (upright: boolean) => (
    <Field
      t={t}
      tall={upright}
      events={shown}
      heat={view === 'heat'}
      type={type}
      start={start}
      chosen={chosen ?? fresh}
      onSpot={mark}
      onCancel={() => setStart(null)}
      onType={choose}
      onFlip={flip}
    />
  );
  const partText = part ? t.desk.partOnly(from, to) : t.desk.whole;

  return (
    <div className="desk wrap">
      <header className="desk__bar">
        <h1>{t.desk.title}</h1>
        <div className="desk__which">
          <Select
            label={t.desk.report}
            hideLabel
            value={report.id}
            options={reportOptions(state.reports, t, locale)}
            onChange={(id) => {
              openReport(id);
              reset();
            }}
          />
          <button type="button" className="button button--line" onClick={() => setDetails(true)}>
            <Icon name="edit" size={18} />
            {t.desk.details}
          </button>
        </div>
        <div className="desk__acts">
          <MoreMenu
            label={t.desk.more}
            actions={[
              { name: t.desk.fresh, icon: 'plus', run: startNew },
              { name: t.desk.importFile, icon: 'open', run: () => file.current?.click() },
              ...(missingExamples(state).length
                ? [
                    {
                      name: t.desk.restore,
                      icon: 'repeat' as const,
                      run: () => {
                        restoreExamples();
                        say(t.desk.restored);
                      },
                    },
                  ]
                : []),
              {
                name: t.desk.clear,
                icon: 'close',
                off: !report.events.length,
                run: () => {
                  edit(() => ({ events: [], clock: 0 }));
                  reset();
                  say(t.desk.cleared, true);
                },
              },
              {
                name: t.desk.remove,
                icon: 'bin',
                run: () => {
                  removeReport(report.id);
                  reset();
                  say(t.desk.removed, true);
                },
              },
            ]}
          />
          <a className="button button--main" href={pathOf('report', locale)}>
            {t.desk.open}
            <Icon name="arrow" size={18} />
          </a>
        </div>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => load(event.target)}
        />
      </header>

      {report.example && (
        <div className="desk__example">
          <span className="stamp">{t.common.example}</span>
          <p>{t.desk.exampleBar}</p>
          <button type="button" className="link" onClick={startNew}>
            {t.desk.fresh}
          </button>
        </div>
      )}
      {!kept && (
        <p className="note note--warn" role="alert">
          <Icon name="warning" />
          {t.desk.notKept}
        </p>
      )}

      <div className="desk__main">
        <div className="desk__pitch">
          <div className="desk__tools">
            <fieldset className="kinds">
              <legend className="sr">{t.desk.tool}</legend>
              {TYPES.map((kind) => (
                <label key={kind}>
                  <input
                    type="radio"
                    name="kind"
                    checked={kind === type}
                    onChange={() => choose(kind)}
                  />
                  <span>
                    <Sign type={kind} size={24} />
                    {t.types[kind]}
                  </span>
                </label>
              ))}
            </fieldset>
            <div className="desk__outcome">
              {type === 'touch' ? null : (
                <Segments
                  label={t.desk.outcome}
                  hideLabel
                  value={outcome}
                  options={outcomes(type, t)}
                  onChange={setOutcome}
                />
              )}
            </div>
            <div className="desk__steps">
              <button
                type="button"
                className="icon-button icon-button--line"
                aria-label={t.desk.undo}
                title={t.desk.undo}
                disabled={!canUndo}
                onClick={() => {
                  undo();
                  setStart(null);
                }}
              >
                <Icon name="undo" />
              </button>
              <button
                type="button"
                className="icon-button icon-button--line"
                aria-label={t.desk.redo}
                title={t.desk.redo}
                disabled={!canRedo}
                onClick={() => {
                  redo();
                  setStart(null);
                }}
              >
                <Icon name="redo" />
              </button>
            </div>
          </div>

          <div className="desk__field" data-heat={view === 'heat' || undefined}>
            {tall !== true && <div className="only-wide">{field(false)}</div>}
            {tall !== false && <div className="only-tall">{field(true)}</div>}
          </div>

          <div className="desk__status">
            <div role="status">
              {start ? (
                <strong>{t.desk.passEnd}</strong>
              ) : last ? (
                <strong>{describe(last)}</strong>
              ) : (
                <>
                  <span className="for-mouse">{t.desk.helpShort}</span>
                  <span className="for-touch">{t.desk.helpTouch}</span>
                </>
              )}
            </div>
            {start && (
              <button type="button" className="link" onClick={() => setStart(null)}>
                {t.desk.cancel}
              </button>
            )}
            <span className="desk__attack">
              {t.desk.attack}
              <Icon name="arrow" size={18} />
            </span>
          </div>

          <Clock key={report.id} t={t} clock={report.clock} length={length} />

          <div className="desk__look">
            <Segments
              label={t.desk.view}
              value={view}
              options={[
                { value: 'events', label: t.desk.views.events },
                { value: 'heat', label: t.desk.views.heat },
              ]}
              onChange={setView}
            />
            <Select
              label={t.desk.show}
              value={show}
              options={[
                { value: 'all', label: t.desk.all },
                ...TYPES.map((kind) => ({ value: kind, label: t.many[kind] })),
              ]}
              onChange={setShow}
            />
            <div className="desk__line">
              <div className="desk__line-head">
                <h2>{t.desk.timeline}</h2>
                <span>{partText}</span>
                {part && (
                  <button type="button" className="link" onClick={() => setPart(null)}>
                    {t.desk.whole}
                  </button>
                )}
              </div>
              <Range
                from={from}
                to={to}
                max={length}
                gap={5}
                labels={[t.desk.from, t.desk.to]}
                text={(minute) => `${minute} ${t.common.minute}`}
                onChange={(low, high) => setPart(low === 0 && high === length ? null : [low, high])}
              >
                <Ticks events={report.events} length={length * 60} chosen={chosen ?? fresh} />
                <i
                  className="desk__now"
                  style={{ left: `${(report.clock / (length * 60)) * 100}%` }}
                />
              </Range>
              <Minutes length={length * 60} />
            </div>
          </div>
        </div>

        <section className="desk__side" aria-label={t.desk.side}>
          <Segments
            label={t.desk.side}
            hideLabel
            value={tab}
            options={(['events', 'figures', 'verdict'] as const).map((value) => ({
              value,
              label: t.desk.tabs[value],
            }))}
            onChange={setTab}
          />
          <div className="desk__panel">
            {tab === 'verdict' ? (
              <Judgement key={report.id} t={t} report={report} />
            ) : !shown.length && !inPart.length ? (
              <p className="desk__empty">
                {report.events.length ? t.desk.emptyPart : t.desk.empty}
              </p>
            ) : tab === 'events' ? (
              <EventList
                events={shown}
                t={t}
                chosen={chosen}
                fresh={fresh}
                onChoose={setChosen}
                onDelete={(id) => {
                  removeEvent(id);
                  setChosen(null);
                  say(t.desk.deleted, true);
                }}
              />
            ) : (
              <>
                {part && <p className="field__note">{partText}</p>}
                <FigureTable
                  events={inPart}
                  minutes={part ? to - from : report.minutes}
                  t={t}
                  locale={locale}
                />
              </>
            )}
          </div>
        </section>
      </div>

      <Sheet
        open={details}
        title={t.desk.details}
        close={t.nav.close}
        onClose={() => setDetails(false)}
      >
        <Details
          key={report.id}
          t={t}
          locale={locale}
          report={report}
          onDone={() => setDetails(false)}
        />
      </Sheet>
      <Toast message={message} clear={clear} />
    </div>
  );
}
