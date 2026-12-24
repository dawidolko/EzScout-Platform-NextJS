/*
 * The match clock: started and stopped like the one on the stand, moved by ten seconds or
 * with a slider. It counts from the time of day, so a sleeping tab does not lose minutes.
 */
'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { Dictionary } from '@/content';
import { LONGEST, clockText } from '@/lib/events';
import { edit } from '@/lib/store';

export function Clock({ t, clock, length }: { t: Dictionary; clock: number; length: number }) {
  /** The moment of the last start or move, and what the clock said then. */
  const [begun, setBegun] = useState<{ at: number; from: number } | null>(null);

  useEffect(() => {
    if (!begun) return;
    let shown = -1;
    const timer = setInterval(() => {
      const now = Math.min(LONGEST, begun.from + Math.floor((Date.now() - begun.at) / 1000));
      if (now !== shown) edit(() => ({ clock: now }), false);
      shown = now;
      if (now === LONGEST) setBegun(null);
    }, 250);
    return () => clearInterval(timer);
  }, [begun]);

  const move = (value: number) => {
    const next = Math.min(LONGEST, Math.max(0, value));
    edit(() => ({ clock: next }), false);
    if (begun) setBegun({ at: Date.now(), from: next });
  };

  return (
    <div className="clock" data-running={Boolean(begun) || undefined}>
      <button
        type="button"
        className="clock__run"
        aria-label={begun ? t.desk.stop : t.desk.start}
        onClick={() => setBegun(begun ? null : { at: Date.now(), from: clock })}
      >
        <Icon name={begun ? 'pause' : 'play'} size={22} />
      </button>
      <span className="clock__time">
        <span className="sr">{t.desk.clock}: </span>
        {clockText(clock)}
      </span>
      <button
        type="button"
        className="clock__step"
        disabled={clock === 0}
        onClick={() => move(clock - 10)}
      >
        <span aria-hidden="true">−10 s</span>
        <span className="sr">{t.desk.back}</span>
      </button>
      <button
        type="button"
        className="clock__step"
        disabled={clock >= LONGEST}
        onClick={() => move(clock + 10)}
      >
        <span aria-hidden="true">+10 s</span>
        <span className="sr">{t.desk.forward}</span>
      </button>
      <input
        type="range"
        className="slider"
        min={0}
        max={length * 60}
        step={5}
        value={clock}
        style={{ '--at': Math.min(1, clock / (length * 60)) } as React.CSSProperties}
        aria-label={t.desk.clockSet}
        aria-valuetext={clockText(clock)}
        onChange={(event) => move(Number(event.target.value))}
      />
    </div>
  );
}
