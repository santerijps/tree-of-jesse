/**
 * Calendar logic for the Nativity Fast (new calendar).
 *
 * - Fast:      15 November – 24 December → days 1–40
 * - Christmas: 25 December – 5 January   → days 1–12
 *
 * All functions work on the visitor's local calendar date. Day differences are computed
 * with Date.UTC so that daylight-saving changes never shift a result by one.
 */

export type SeasonKind = 'fast' | 'christmas';

export interface SeasonDay {
  kind: SeasonKind;
  /** 1–40 for the fast, 1–12 for Christmas. */
  n: number;
}

export const FAST_DAYS = 40;
export const CHRISTMAS_DAYS = 12;

const MS_PER_DAY = 86_400_000;

function utcDay(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day);
}

function localUtcDay(date: Date): number {
  return utcDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

/** The season day for a local date, or null outside 15.11.–5.1. */
export function seasonDayFor(date: Date): SeasonDay | null {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();

  if ((m === 11 && d >= 15) || (m === 12 && d <= 24)) {
    return { kind: 'fast', n: (localUtcDay(date) - utcDay(y, 11, 15)) / MS_PER_DAY + 1 };
  }
  if (m === 12 && d >= 25) return { kind: 'christmas', n: d - 24 };
  if (m === 1 && d <= 5) return { kind: 'christmas', n: d + 7 };
  return null;
}

/** Month (1–12) and day of month on which a season day falls. Same every year. */
export function monthDayOf(day: SeasonDay): { month: number; day: number } {
  if (day.kind === 'fast') {
    return day.n <= 16 ? { month: 11, day: 14 + day.n } : { month: 12, day: day.n - 16 };
  }
  return day.n <= 7 ? { month: 12, day: 24 + day.n } : { month: 1, day: day.n - 7 };
}

/** Whole days from `from` (local date) to the next 15 November, or 0 if it is today. */
export function daysUntilNextFast(from: Date): number {
  const y = from.getFullYear();
  const today = localUtcDay(from);
  let start = utcDay(y, 11, 15);
  if (start < today) start = utcDay(y + 1, 11, 15);
  return (start - today) / MS_PER_DAY;
}

/** Whole days from `from` to the coming Nativity (25 December). 0 on the day itself. */
export function daysUntilNativity(from: Date): number {
  const y = from.getFullYear();
  const today = localUtcDay(from);
  let nativity = utcDay(y, 12, 25);
  if (nativity < today) nativity = utcDay(y + 1, 12, 25);
  return (nativity - today) / MS_PER_DAY;
}

/** All season days in order: fast 1–40, then Christmas 1–12. */
export function allSeasonDays(): SeasonDay[] {
  return [
    ...Array.from({ length: FAST_DAYS }, (_, i) => ({ kind: 'fast' as const, n: i + 1 })),
    ...Array.from({ length: CHRISTMAS_DAYS }, (_, i) => ({ kind: 'christmas' as const, n: i + 1 })),
  ];
}

/** The day before and after, across the fast/Christmas boundary. */
export function neighbours(day: SeasonDay): { prev: SeasonDay | null; next: SeasonDay | null } {
  const all = allSeasonDays();
  const i = all.findIndex((d) => d.kind === day.kind && d.n === day.n);
  return { prev: all[i - 1] ?? null, next: all[i + 1] ?? null };
}
