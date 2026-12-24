/*
 * The pitch of the first screen, seen from behind the own goal. A spot in metres goes through
 * a simple camera to the drawing, and a click goes the same way back.
 */
import { GOAL, PITCH, distanceTo, toSpot, type MatchEvent, type Spot } from './events';

/** Drawing units per metre at the near goal line, distance and angle of the camera. */
const SCALE = 11.2;
const FAR = 150;
const ANGLE = 0.86;
const [SIN, COS] = [Math.sin(ANGLE), Math.cos(ANGLE)];

/** From metres, with a height above the grass, to the drawing. The near goal is at the bottom. */
export function project([x, y]: Spot, up = 0): Spot {
  const near = FAR / (FAR + x * COS);
  return [(y - PITCH.width / 2) * SCALE * near, -(x * SIN + up * COS * 1.35) * SCALE * near];
}

/** From the drawing back to the grass. Null outside the pitch. */
export function unproject([a, b]: Spot): Spot | null {
  const down = -b / SCALE;
  const x = (down * FAR) / (FAR * SIN - down * COS);
  const y = a / (SCALE * (FAR / (FAR + x * COS))) + PITCH.width / 2;
  const inside = x >= 0 && x <= PITCH.length && y >= 0 && y <= PITCH.width;
  return inside ? toSpot(x, y) : null;
}

export const path = (spots: Spot[], close = false) =>
  `M${spots.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${close ? 'Z' : ''}`;

/** The flight of the ball: a curve through the air and its line on the grass. */
export function flight(event: MatchEvent): { air: string; ground: string; end: Spot } {
  const to: Spot = event.to ?? [GOAL.x, GOAL.y + (event.ok ? 1.5 : 6.5)];
  const height = Math.min(9, distanceTo(event.spot, to) * (event.type === 'shot' ? 0.12 : 0.26));
  const steps = 14;
  const air = Array.from({ length: steps + 1 }, (_, step) => {
    const part = step / steps;
    return project(
      [
        event.spot[0] + (to[0] - event.spot[0]) * part,
        event.spot[1] + (to[1] - event.spot[1]) * part,
      ],
      4 * height * part * (1 - part) + (event.type === 'shot' ? part * 1.4 : 0),
    );
  });
  return { air: path(air), ground: path([project(event.spot), project(to)]), end: air[steps] };
}

/** A circle on the grass, or a part of it. */
export const ring = ([x, y]: Spot, radius: number, from = 0, to = Math.PI * 2): Spot[] =>
  Array.from({ length: 33 }, (_, step) => {
    const angle = from + ((to - from) * step) / 32;
    return project([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
  });
