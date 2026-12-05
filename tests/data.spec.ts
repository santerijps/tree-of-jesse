import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { days } from '../src/data/days';
import { parseRef } from '../src/lib/bible';
import { allSeasonDays } from '../src/lib/season';

const passage = (lang: string, id: string) =>
  JSON.parse(readFileSync(fileURLToPath(new URL(`../src/data/passages/${lang}/${id}.json`, import.meta.url)), 'utf8'));

test('the reading table covers every season day exactly once, in order', () => {
  expect(days.map((d) => `${d.kind}-${d.n}`)).toEqual(allSeasonDays().map((d) => `${d.kind}-${d.n}`));
});

test('every day has titles, a symbol and valid references', () => {
  for (const day of days) {
    expect(day.title.en && day.title.fi, `${day.kind}-${day.n}`).toBeTruthy();
    expect(day.symbolName.en && day.symbolName.fi).toBeTruthy();
    expect(day.symbol).toMatch(/^[a-z-]+$/);
    for (const ref of [...day.refs, ...(day.refsFi ?? [])]) expect(() => parseRef(ref), ref).not.toThrow();
  }
});

test('every day has a non-empty passage in both languages', () => {
  for (const day of days) {
    for (const lang of ['en', 'fi']) {
      const p = passage(lang, `${day.kind}-${day.n}`);
      const verses = p.sections.flatMap((s: { verses: { text: string }[] }) => s.verses);
      expect(verses.length, `${lang} ${day.kind}-${day.n}`).toBeGreaterThan(0);
      for (const v of verses) expect(v.text.trim().length).toBeGreaterThan(0);
      expect(p.reference).toBeTruthy();
    }
  }
});

test('only the known source gaps are missing', () => {
  const gaps: string[] = [];
  for (const day of days) {
    for (const lang of ['en', 'fi']) {
      for (const m of passage(lang, `${day.kind}-${day.n}`).missing ?? []) gaps.push(`${lang} ${day.kind}-${day.n} ${m.ref}`);
    }
  }
  expect(gaps).toEqual(['fi fast-26 TOB 12:15', 'fi fast-34 BAR 3:36-38']);
});

test('Finnish pages show Finnish verse numbering', () => {
  expect(passage('en', 'fast-28').reference).toBe('Isaiah 9:6–7; 11:1–10');
  expect(passage('fi', 'fast-28').reference).toBe('Jesaja 9:5–6; 11:1–10');
  expect(passage('en', 'fast-35').reference).toBe('Micah 5:2–5');
  expect(passage('fi', 'fast-35').reference).toBe('Miika 5:1–4');
});
