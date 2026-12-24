/* Where things stand in the drawing: a lying pitch attacks to the right, a standing one up. */
import { PITCH, type Spot } from '@/lib/events';

export type Place = (spot: Spot) => Spot;
export const lying: Place = (spot) => spot;
export const standing: Place = ([x, y]) => [y, PITCH.length - x];
/** From the drawing back to the pitch. */
export const fromDrawing = ([a, b]: Spot, tall: boolean): Spot =>
  tall ? [PITCH.length - b, a] : [a, b];
