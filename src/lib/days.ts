import type { Lang } from '../i18n/routes';
import { formatMonthDay, useStrings } from '../i18n/ui';
import { monthDayOf, type SeasonDay } from './season';

/** "Day 21 of the Nativity Fast" (long) or "Day 21" (short). */
export function dayLabel(lang: Lang, day: SeasonDay, form: 'long' | 'short' = 'long'): string {
  const t = useStrings(lang);
  if (day.kind === 'fast') return t(form === 'long' ? 'fastDayLong' : 'fastDayShort', day.n);
  return t(form === 'long' ? 'christmasDayLong' : 'christmasDayShort', day.n);
}

/** "5 December" / "5. joulukuuta" */
export function dayDate(lang: Lang, day: SeasonDay): string {
  const { month, day: d } = monthDayOf(day);
  return formatMonthDay(lang, month, d);
}

/** Stages of salvation history, used to group the list view. */
export const stages: { kind: SeasonDay['kind']; from: number; to: number; title: Record<Lang, string> }[] = [
  { kind: 'fast', from: 1, to: 3, title: { en: 'Creation and the Fall', fi: 'Luominen ja syntiinlankeemus' } },
  { kind: 'fast', from: 4, to: 10, title: { en: 'Noah and the Patriarchs', fi: 'Nooa ja patriarkat' } },
  { kind: 'fast', from: 11, to: 16, title: { en: 'Moses and the Exodus', fi: 'Mooses ja Egyptistä lähtö' } },
  { kind: 'fast', from: 17, to: 23, title: { en: 'Judges and Kings', fi: 'Tuomarit ja kuninkaat' } },
  { kind: 'fast', from: 24, to: 35, title: { en: 'The Prophets', fi: 'Profeetat' } },
  { kind: 'fast', from: 36, to: 40, title: { en: 'The Gospel', fi: 'Evankeliumi' } },
  {
    kind: 'christmas',
    from: 1,
    to: 12,
    title: { en: 'The Twelve Days of Christmas', fi: 'Joulun kaksitoista päivää' },
  },
];
