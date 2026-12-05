/**
 * Month grids for the calendar view (weeks start on Monday). The season's dates are the same
 * every year, but their weekdays are not, so the grid depends on the season's year: the year in
 * which its 15 November falls.
 */
import { seasonDayFor, type SeasonDay } from './season';

export interface CalendarCell {
  day: number;
  /** The season day on this date, or null for a date outside the season. */
  season: SeasonDay | null;
}

/** null = padding before the 1st or after the last day of the month. */
export type CalendarWeek = (CalendarCell | null)[];

/** The season's months, as [month, year offset from the season year]. */
export const SEASON_MONTHS: [month: number, yearOffset: number][] = [
  [11, 0],
  [12, 0],
  [1, 1],
];

/** The year of the season that `date` is in, or of the next one: 1–5 January belongs to the previous year's season. */
export function seasonYear(date: Date): number {
  const y = date.getFullYear();
  return date.getMonth() === 0 && date.getDate() <= 5 ? y - 1 : y;
}

/** Monday-first weeks of `month` (1–12) in `year` that contain at least one season day. */
export function monthWeeks(year: number, month: number): CalendarWeek[] {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const firstWeekday = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7; // Monday = 0
  const cells: (CalendarCell | null)[] = Array.from({ length: firstWeekday }, () => null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, season: seasonDayFor(new Date(year, month - 1, d)) });
  }
  while (cells.length % 7) cells.push(null);
  const weeks: CalendarWeek[] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks.filter((week) => week.some((cell) => cell?.season));
}

/** Key used in data-day attributes: "fast-21", "christmas-3". */
export const dayKey = (day: SeasonDay) => `${day.kind}-${day.n}`;
