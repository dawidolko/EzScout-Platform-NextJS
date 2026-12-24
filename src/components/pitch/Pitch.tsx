/*
 * The flat pitch: lines to scale in metres, mown stripes, and on top of it the events or the
 * heat map. It has no state, so the built pages already contain the finished drawing.
 */
import { BOX, GOAL, PITCH, type MatchEvent, type Spot } from '@/lib/events';
import { heatPaths } from '@/lib/heat';
import { lying, standing, type Place } from './marks';
import './pitch.css';

const { length: L, width: W } = PITCH;
const LINES: Spot[][] = [
  [
    [0, 0],
    [L, 0],
    [L, W],
    [0, W],
    [0, 0],
  ],
  [
    [L / 2, 0],
    [L / 2, W],
  ],
  [
    [0, 34 - BOX.half],
    [BOX.depth, 34 - BOX.half],
    [BOX.depth, 34 + BOX.half],
    [0, 34 + BOX.half],
  ],
  [
    [L, 34 - BOX.half],
    [L - BOX.depth, 34 - BOX.half],
    [L - BOX.depth, 34 + BOX.half],
    [L, 34 + BOX.half],
  ],
  [
    [0, 24.84],
    [5.5, 24.84],
    [5.5, 43.16],
    [0, 43.16],
  ],
  [
    [L, 24.84],
    [L - 5.5, 24.84],
    [L - 5.5, 43.16],
    [L, 43.16],
  ],
  [
    [0, 30.34],
    [-2, 30.34],
    [-2, 37.66],
    [0, 37.66],
  ],
  [
    [L, 30.34],
    [L + 2, 30.34],
    [L + 2, 37.66],
    [L, 37.66],
  ],
];
/** Circles and the arcs of the boxes and corners, as points, so they turn with the pitch. */
const arc = (x: number, y: number, radius: number, from: number, to: number): Spot[] => {
  /* A point every seven degrees: smooth on the largest pitch and still a short path. */
  const steps = Math.ceil((to - from) / 0.125);
  return Array.from({ length: steps + 1 }, (_, step) => {
    const angle = from + ((to - from) * step) / steps;
    return [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius];
  });
};
const D = Math.acos(5.5 / 9.15);
export const ARCS: Spot[][] = [
  arc(L / 2, 34, 9.15, 0, Math.PI * 2),
  arc(11, 34, 9.15, -D, D),
  arc(L - 11, 34, 9.15, Math.PI - D, Math.PI + D),
  arc(0, 0, 1, 0, Math.PI / 2),
  arc(0, W, 1, -Math.PI / 2, 0),
  arc(L, 0, 1, Math.PI / 2, Math.PI),
  arc(L, W, 1, Math.PI, Math.PI * 1.5),
];
export const PITCH_LINES = LINES;
const draw = (spots: Spot[], place: Place) =>
  `M${spots
    .map((spot) =>
      place(spot)
        .map((value) => value.toFixed(2))
        .join(' '),
    )
    .join('L')}`;

export function Pitch({
  tall = false,
  pale = false,
  label,
  children,
}: {
  tall?: boolean;
  /** The quiet ground for heat maps and paper. */
  pale?: boolean;
  /** Without a label the drawing is left to the text around it. */
  label?: string;
  children?: React.ReactNode;
}) {
  const place = tall ? standing : lying;
  const [width, height] = tall ? [W, L] : [L, W];
  const all = [...LINES, ...ARCS].map((spots) => draw(spots, place)).join('');
  return (
    <svg
      className={`pitch${pale ? ' pitch--pale' : ''}`}
      viewBox={`-3 -3 ${width + 6} ${height + 6}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <rect className="pitch__out" x="-3" y="-3" width={width + 6} height={height + 6} />
      {Array.from({ length: 10 }, (_, index) => {
        const from = place([(L / 10) * index, 0]);
        const to = place([(L / 10) * (index + 1), W]);
        return (
          <rect
            key={index}
            className="pitch__grass"
            data-odd={index % 2 || undefined}
            x={Math.min(from[0], to[0])}
            y={Math.min(from[1], to[1])}
            width={Math.abs(to[0] - from[0])}
            height={Math.abs(to[1] - from[1])}
          />
        );
      })}
      <svg
        x="0"
        y="0"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="pitch__under"
      >
        {pale && children}
      </svg>
      <path className="pitch__lines" d={all} />
      {[
        [L / 2, 34],
        [11, 34],
        [L - 11, 34],
      ].map((spot) => {
        const [cx, cy] = place(spot as Spot);
        return <circle key={spot[0]} className="pitch__spot" cx={cx} cy={cy} r="0.45" />;
      })}
      {!pale && children}
    </svg>
  );
}

export function Heat({ events, tall = false }: { events: MatchEvent[]; tall?: boolean }) {
  const paths = heatPaths(
    events.map((event) => event.spot),
    tall ? standing : lying,
  );
  return paths.map((path, level) => (
    <path key={level} className="heat" data-level={level} d={path} fillRule="evenodd" />
  ));
}

/** One event. Shape and line carry the meaning as well as the colour. */
export function Mark({
  event,
  place,
  chosen,
}: {
  event: MatchEvent;
  place: Place;
  chosen?: boolean;
}) {
  const [x, y] = place(event.spot);
  const target: Spot | undefined =
    event.to ?? (event.type === 'shot' ? [GOAL.x, GOAL.y + (event.ok ? 0 : 5.5)] : undefined);
  const end = target && place(target);
  /* The line of a pass stops inside its arrowhead, or it would blunt the tip. */
  const far = end ? Math.hypot(end[0] - x, end[1] - y) : 0;
  const stop = end && event.type === 'pass' && far > 2 ? 1 - 1.4 / far : 1;
  const angle = end ? (Math.atan2(end[1] - y, end[0] - x) * 180) / Math.PI : 0;
  return (
    <g
      className="mark"
      data-event={event.id}
      data-type={event.type}
      data-bad={!event.ok || undefined}
      data-chosen={chosen || undefined}
    >
      {chosen && <circle className="mark__ring" cx={x} cy={y} r="2.4" />}
      {end && (
        <path
          className="mark__line"
          d={`M${x} ${y}L${(x + (end[0] - x) * stop).toFixed(2)} ${(y + (end[1] - y) * stop).toFixed(2)}`}
        />
      )}
      {end && event.type === 'pass' && (
        <path
          className="mark__head"
          d="M0 0L-2.1 -1.05V1.05Z"
          transform={`translate(${end[0]} ${end[1]}) rotate(${angle.toFixed(1)})`}
        />
      )}
      {event.type === 'duel' ? (
        <rect className="mark__body" x={x - 0.95} y={y - 0.95} width="1.9" height="1.9" />
      ) : (
        <circle
          className="mark__body"
          cx={x}
          cy={y}
          r={{ pass: 0.65, shot: 1.15, touch: 0.8 }[event.type as 'pass']}
        />
      )}
      {event.goal && <circle className="mark__goal" cx={x} cy={y} r="1.9" />}
    </g>
  );
}

export function Marks({
  events,
  tall = false,
  chosen,
}: {
  events: MatchEvent[];
  tall?: boolean;
  chosen?: number | null;
}) {
  const place = tall ? standing : lying;
  return events.map((event) => (
    <Mark key={event.id} event={event} place={place} chosen={event.id === chosen} />
  ));
}

/** The small sign of an event kind for buttons, lists and legends. */
export function Sign({
  type,
  bad,
  size = 20,
}: {
  type: MatchEvent['type'];
  bad?: boolean;
  size?: number;
}) {
  return (
    <svg
      className="sign"
      data-type={type}
      data-bad={bad || undefined}
      viewBox="0 0 20 20"
      width={size}
      height={size}
      aria-hidden="true"
    >
      {type === 'pass' && (
        <>
          <path className="mark__line" d="M4 14.5 13 7" />
          <path className="mark__head" d="M17 3.7 10.6 5.4l3.7 4.4Z" />
          <circle className="mark__body" cx="4" cy="14.5" r="2" />
        </>
      )}
      {type === 'shot' && <circle className="mark__body" cx="10" cy="10" r="5.4" />}
      {type === 'duel' && <rect className="mark__body" x="5" y="5" width="10" height="10" />}
      {type === 'touch' && <circle className="mark__body" cx="10" cy="10" r="3.4" />}
    </svg>
  );
}
