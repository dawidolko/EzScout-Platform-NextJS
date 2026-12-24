/*
 * The pitch of the first screen in perspective, seen from behind the own goal. Every pass is
 * a curve through the air with its shadow on the grass; the newest ones draw themselves.
 */
import { ARCS, PITCH_LINES } from '@/components/pitch/Pitch';
import { PITCH, type MatchEvent, type Spot } from '@/lib/events';
import { flight, path, project, ring } from '@/lib/view';

const { length: L, width: W } = PITCH;
const net = (x: number, depth: number) => {
  const [low, high, back] = [0, 2.44, 1.9];
  const posts: [number, number][] = [
    [x, 30.34],
    [x, 37.66],
  ];
  return [
    path([
      project(posts[0], low),
      project(posts[0], high),
      project(posts[1], high),
      project(posts[1], low),
    ]),
    path([
      project(posts[0], high),
      project([x + depth, 30.34], back),
      project([x + depth, 37.66], back),
      project(posts[1], high),
    ]),
    path([
      project([x + depth, 30.34], back),
      project([x + depth, 30.34], low),
      project([x + depth, 37.66], low),
      project([x + depth, 37.66], back),
    ]),
  ];
};

export const VIEW = { x: -440, y: -690, width: 880, height: 750 };

export function Stadium({
  events,
  now,
  since,
}: {
  events: MatchEvent[];
  now: number;
  since: number;
}) {
  const [far, farBack, farSide] = net(L, 2.4);
  const [near, nearBack, nearSide] = net(0, -2.4);
  const corners: Spot[] = [
    [0, 0],
    [L, 0],
    [L, W],
    [0, W],
  ];
  return (
    <>
      {Array.from({ length: 12 }, (_, index) => {
        const [a, b] = [(L / 12) * index, (L / 12) * (index + 1)];
        return (
          <path
            key={index}
            className="pitch__grass"
            data-odd={index % 2 || undefined}
            d={path(
              (
                [
                  [a, -4],
                  [b, -4],
                  [b, W + 4],
                  [a, W + 4],
                ] as Spot[]
              ).map((spot) => project(spot)),
              true,
            )}
          />
        );
      })}
      <path
        className="stadium__lines"
        d={[...PITCH_LINES.slice(0, 6), ...ARCS]
          .map((line) => path(line.map((spot) => project(spot))))
          .join('')}
      />
      <path className="stadium__net" d={farBack + farSide} />
      <path className="stadium__goal" d={far} />
      {corners.map((spot, index) => {
        const [x, y] = project(spot);
        const [, top] = project(spot, 2.6);
        return (
          <g key={index} className="stadium__flag">
            <path d={`M${x} ${y}V${top}`} />
            <path d={`M${x} ${top}l14 5-14 5Z`} />
          </g>
        );
      })}
      {events.map((event) => {
        const [x, y] = project(event.spot);
        const old = event.at <= since || undefined;
        const faded = now - event.at > 1300 || undefined;
        if (event.type === 'pass' || event.type === 'shot') {
          const { air, ground, end } = flight(event);
          return (
            <g
              key={event.id}
              className="flight"
              data-type={event.type}
              data-bad={!event.ok || undefined}
              data-old={old}
              data-faded={faded}
            >
              <path className="flight__ground" d={ground} />
              <path className="flight__air" d={air} pathLength={1} />
              <circle
                className="flight__ball"
                cx={end[0].toFixed(1)}
                cy={end[1].toFixed(1)}
                r={event.goal ? 8 : 4.5}
              />
            </g>
          );
        }
        return (
          <g
            key={event.id}
            className="stamp-mark"
            data-type={event.type}
            data-bad={!event.ok || undefined}
            data-old={old}
            data-faded={faded}
            style={{ transformOrigin: `${x.toFixed(1)}px ${y.toFixed(1)}px` }}
          >
            <path
              d={path(
                event.type === 'duel'
                  ? [
                      [-1.1, -1.1],
                      [1.1, -1.1],
                      [1.1, 1.1],
                      [-1.1, 1.1],
                    ].map(([a, b]) => project([event.spot[0] + a, event.spot[1] + b]))
                  : ring(event.spot, 1),
                true,
              )}
            />
          </g>
        );
      })}
      <path className="stadium__net" d={nearBack + nearSide} />
      <path className="stadium__goal" d={near} />
    </>
  );
}
