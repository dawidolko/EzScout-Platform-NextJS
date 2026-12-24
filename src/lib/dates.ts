/* The little calendar arithmetic that the date field needs. Days are ISO strings in UTC. */
export type Day = string;

const MS = 86_400_000;
const stamp = (day: Day) => Date.parse(`${day}T00:00:00Z`);

export const addDays = (day: Day, count: number): Day =>
  new Date(stamp(day) + count * MS).toISOString().slice(0, 10);

/** 1 is Monday, 7 is Sunday. */
export const weekday = (day: Day) => new Date(stamp(day)).getUTCDay() || 7;

export const monthOf = (day: Day) => day.slice(0, 7);

/** Six rows of seven days that cover a month, starting on Monday. */
export function monthGrid(month: string): Day[] {
  const first = `${month}-01`;
  const start = addDays(first, 1 - weekday(first));
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

export function shiftMonth(month: string, by: number): string {
  const [year, index] = month.split('-').map(Number);
  return new Date(Date.UTC(year, index - 1 + by, 1)).toISOString().slice(0, 7);
}
