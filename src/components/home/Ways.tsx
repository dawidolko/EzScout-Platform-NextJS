/* The three ways to record, each drawn on the same grass the desk uses. */
import { Marks, Pitch } from '@/components/pitch/Pitch';
import type { MatchEvent } from '@/lib/events';

const pass = (id: number, spot: [number, number], to: [number, number]): MatchEvent => ({
  id,
  type: 'pass',
  at: 0,
  spot,
  to,
  ok: true,
});
const spot = (id: number, type: 'duel' | 'touch', at: [number, number], ok = true): MatchEvent => ({
  id,
  type,
  at: 0,
  spot: at,
  ok,
});
const STROKES = [pass(1, [38, 14], [54, 20]), pass(2, [54, 22], [70, 12])];
const SPOTS = [
  spot(1, 'duel', [40, 20]),
  spot(2, 'touch', [47, 14]),
  spot(3, 'duel', [66, 18], false),
  spot(4, 'touch', [75, 24]),
  spot(5, 'duel', [36, 44], false),
];

export function WayPicture({ way }: { way: number }) {
  if (way === 1)
    return (
      <div className="way way--finger">
        <Pitch tall>
          <Marks events={[pass(1, [58, 20], [74, 34]), pass(2, [76, 36], [88, 24])]} tall />
          <circle className="way__tip" cx="24" cy="17" r="5.5" />
          <circle className="way__tip way__tip--out" cx="24" cy="17" r="9" />
        </Pitch>
      </div>
    );
  return (
    <div className="way">
      <Pitch>
        <Marks events={way === 0 ? STROKES : SPOTS} />
        {way === 0 ? (
          <>
            <path className="way__stroke" d="M40 52L66 40" />
            <circle className="way__from" cx="40" cy="52" r="1.6" />
            <path className="way__hand" d="M66 40v10.4l2.7-2.4 1.9 4.2 2-.9-1.9-4.1 3.6-.2Z" />
          </>
        ) : (
          <>
            <path className="way__stroke way__stroke--cross" d="M48 46h18M57 37v18" />
            <circle className="way__from" cx="57" cy="46" r="2.4" />
            {(
              [
                [80, 37, 'M0 1.8V-1.8M-1.5-.3L0-1.8 1.5-.3'],
                [71.4, 45.6, 'M1.8 0H-1.8M-.3-1.5L-1.8 0-.3 1.5'],
                [80, 45.6, 'M0-1.8V1.8M-1.5.3L0 1.8 1.5.3'],
                [88.6, 45.6, 'M-1.8 0H1.8M.3-1.5L1.8 0 .3 1.5'],
              ] as const
            ).map(([x, y, arrow]) => (
              <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
                <rect className="way__key" x="-3.9" y="-3.9" width="7.8" height="7.8" rx="1" />
                <path className="way__arrow" d={arrow} />
              </g>
            ))}
          </>
        )}
      </Pitch>
    </div>
  );
}
