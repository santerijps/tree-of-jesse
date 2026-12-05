import { test, expect } from '@playwright/test';
import {
  allSeasonDays,
  daysUntilNativity,
  daysUntilNextFast,
  monthDayOf,
  neighbours,
  seasonDayFor,
} from '../src/lib/season';

const d = (y: number, m: number, day: number) => new Date(y, m - 1, day, 12);

test('season boundaries', () => {
  expect(seasonDayFor(d(2026, 11, 14))).toBeNull();
  expect(seasonDayFor(d(2026, 11, 15))).toEqual({ kind: 'fast', n: 1 });
  expect(seasonDayFor(d(2026, 11, 30))).toEqual({ kind: 'fast', n: 16 });
  expect(seasonDayFor(d(2026, 12, 1))).toEqual({ kind: 'fast', n: 17 });
  expect(seasonDayFor(d(2026, 12, 24))).toEqual({ kind: 'fast', n: 40 });
  expect(seasonDayFor(d(2026, 12, 25))).toEqual({ kind: 'christmas', n: 1 });
  expect(seasonDayFor(d(2026, 12, 31))).toEqual({ kind: 'christmas', n: 7 });
  expect(seasonDayFor(d(2027, 1, 1))).toEqual({ kind: 'christmas', n: 8 });
  expect(seasonDayFor(d(2027, 1, 5))).toEqual({ kind: 'christmas', n: 12 });
  expect(seasonDayFor(d(2027, 1, 6))).toBeNull();
});

test('every season day maps back to its own date', () => {
  for (const day of allSeasonDays()) {
    const { month, day: dom } = monthDayOf(day);
    const year = month === 1 ? 2027 : 2026;
    expect(seasonDayFor(d(year, month, dom))).toEqual(day);
  }
});

test('countdowns', () => {
  expect(daysUntilNextFast(d(2026, 7, 1))).toBe(137);
  expect(daysUntilNextFast(d(2026, 11, 15))).toBe(0);
  expect(daysUntilNextFast(d(2027, 1, 6))).toBe(313);
  expect(daysUntilNativity(d(2026, 12, 5))).toBe(20);
  expect(daysUntilNativity(d(2026, 12, 25))).toBe(0);
  // Across the daylight-saving change at the end of October.
  expect(daysUntilNextFast(d(2026, 10, 20))).toBe(26);
});

test('neighbours cross the fast/Christmas boundary', () => {
  expect(neighbours({ kind: 'fast', n: 1 }).prev).toBeNull();
  expect(neighbours({ kind: 'fast', n: 40 }).next).toEqual({ kind: 'christmas', n: 1 });
  expect(neighbours({ kind: 'christmas', n: 1 }).prev).toEqual({ kind: 'fast', n: 40 });
  expect(neighbours({ kind: 'christmas', n: 12 }).next).toBeNull();
});
