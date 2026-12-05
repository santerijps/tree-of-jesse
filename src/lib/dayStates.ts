/**
 * Marks every element with a data-day="fast-21" attribute as past, today or future, by the
 * visitor's local date. Today's link also gets aria-current="date". Outside the season (and
 * without JavaScript) nothing is marked and every day is shown in full colour.
 */
import { allSeasonDays, seasonDayFor } from './season';
import { dayKey } from './calendar';

export function initDayStates(now = new Date()): void {
  const today = seasonDayFor(now);
  if (!today) return;
  const order = allSeasonDays().map(dayKey);
  const todayIndex = order.indexOf(dayKey(today));
  document.querySelectorAll<HTMLElement>('[data-day]').forEach((el) => {
    const index = order.indexOf(el.dataset.day ?? '');
    if (index < 0) return;
    const state = index < todayIndex ? 'past' : index === todayIndex ? 'today' : 'future';
    el.dataset.state = state;
    const link = el.matches('a') ? el : el.querySelector('a');
    if (state === 'today') link?.setAttribute('aria-current', 'date');
  });
  document.documentElement.dataset.inSeason = 'true';
}
