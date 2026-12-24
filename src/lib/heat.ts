/*
 * The heat map: every event spreads a soft round hill over the pitch, the hills are added up
 * and the sum is cut at five heights. The edges are found with marching squares and drawn as
 * plain SVG shapes, so the map stays sharp on paper.
 */
import { PITCH, type Spot } from './events';

const CELL = 2.5;
const COLUMNS = PITCH.length / CELL;
const ROWS = Math.ceil(PITCH.width / CELL);
/** One empty ring around the pitch closes every shape. */
const RING = 1;
export const LEVELS = [0.1, 0.26, 0.45, 0.65, 0.85];

/** Metres over which one event spreads: wide for a few events, narrower for many. */
export const spread = (count: number) => Math.max(4.5, 9 - Math.sqrt(count) * 0.45);

type Field = { width: number; height: number; at: (column: number, row: number) => number };

export function field(spots: Spot[]): Field {
  const width = COLUMNS + 1 + RING * 2;
  const height = ROWS + 1 + RING * 2;
  const values = new Float64Array(width * height);
  const reach = 2 * spread(spots.length) ** 2;
  let most = 0;
  for (let row = RING; row < height - RING; row += 1)
    for (let column = RING; column < width - RING; column += 1) {
      const x = (column - RING) * CELL;
      const y = (row - RING) * CELL;
      let sum = 0;
      for (const [a, b] of spots) sum += Math.exp(-((x - a) ** 2 + (y - b) ** 2) / reach);
      values[row * width + column] = sum;
      most = Math.max(most, sum);
    }
  return {
    width,
    height,
    at: (column, row) => (most ? values[row * width + column] / most : 0),
  };
}

/** Which edges of a cell a line joins, by the corners above the level (1 2 4 8 clockwise). */
const JOINS: Record<number, [number, number][]> = {
  1: [[3, 0]],
  2: [[0, 1]],
  3: [[3, 1]],
  4: [[1, 2]],
  5: [
    [3, 0],
    [1, 2],
  ],
  6: [[0, 2]],
  7: [[3, 2]],
  8: [[2, 3]],
  9: [[2, 0]],
  10: [
    [0, 1],
    [2, 3],
  ],
  11: [[2, 1]],
  12: [[1, 3]],
  13: [[1, 0]],
  14: [[0, 3]],
};

/** The closed shapes in which the field is higher than the level, in metres of the pitch. */
export function outline({ width, height, at }: Field, level: number): Spot[][] {
  const next = new Map<string, string>();
  const points = new Map<string, Spot>();
  const edge = (column: number, row: number, side: number): string => {
    /* An edge is shared by two cells, so it is always named after the same corner. */
    const [c, r, upright] = [
      [column, row, 0],
      [column + 1, row, 1],
      [column, row + 1, 0],
      [column, row, 1],
    ][side];
    const name = `${c},${r},${upright}`;
    if (!points.has(name)) {
      const from = at(c, r);
      const to = upright ? at(c, r + 1) : at(c + 1, r);
      const part = (level - from) / (to - from || 1);
      points.set(name, [
        (c - RING + (upright ? 0 : part)) * CELL,
        (r - RING + (upright ? part : 0)) * CELL,
      ]);
    }
    return name;
  };
  for (let row = 0; row < height - 1; row += 1)
    for (let column = 0; column < width - 1; column += 1) {
      const corners =
        Number(at(column, row) >= level) +
        2 * Number(at(column + 1, row) >= level) +
        4 * Number(at(column + 1, row + 1) >= level) +
        8 * Number(at(column, row + 1) >= level);
      for (const [from, to] of JOINS[corners] ?? [])
        next.set(edge(column, row, from), edge(column, row, to));
    }
  const shapes: Spot[][] = [];
  while (next.size) {
    const shape: Spot[] = [];
    let name = next.keys().next().value as string;
    while (next.has(name)) {
      shape.push(points.get(name)!);
      const to = next.get(name)!;
      next.delete(name);
      name = to;
    }
    if (shape.length > 2) shapes.push(shape);
  }
  return shapes;
}

/** Shapes as one SVG path. Corners are rounded by running the curve through the midpoints. */
export function smooth(shapes: Spot[][], place: (spot: Spot) => Spot = (spot) => spot): string {
  return shapes
    .map((shape) => {
      const spots = shape.map(place);
      const middle = (index: number) => {
        const [a, b] = [spots[index % spots.length], spots[(index + 1) % spots.length]];
        return `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
      };
      const curve = spots
        .map((_, index) => {
          const [x, y] = spots[(index + 1) % spots.length];
          return `Q${x.toFixed(1)} ${y.toFixed(1)} ${middle(index + 1)}`;
        })
        .join('');
      return `M${middle(0)}${curve}Z`;
    })
    .join('');
}

/** One path per level, from the widest to the hottest. Empty without events. */
export function heatPaths(spots: Spot[], place?: (spot: Spot) => Spot): string[] {
  if (!spots.length) return [];
  const map = field(spots);
  return LEVELS.map((level) => smooth(outline(map, level), place));
}
