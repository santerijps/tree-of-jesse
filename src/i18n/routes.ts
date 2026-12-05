import type { SeasonDay } from '../lib/season';

export const languages = ['en', 'fi'] as const;
export type Lang = (typeof languages)[number];

/** URL segment of each route, per language. */
const segments = {
  home: { en: '', fi: '' },
  fastDay: { en: 'day', fi: 'paiva' },
  christmasDay: { en: 'christmas', fi: 'joulu' },
  calendar: { en: 'calendar', fi: 'kalenteri' },
  readings: { en: 'readings', fi: 'lukukappaleet' },
  nativityFast: { en: 'nativity-fast', fi: 'joulupaasto' },
  treeOfJesse: { en: 'tree-of-jesse', fi: 'iisain-puu' },
  about: { en: 'about', fi: 'tietoa' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof segments;

export interface Route {
  key: RouteKey;
  /** Day number for day routes. */
  param?: number;
}

/** BASE_URL with exactly one trailing slash, e.g. "/tree-of-jesse/". */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function pathFor(lang: Lang, route: Route): string {
  const parts = [lang, segments[route.key][lang], route.param?.toString()].filter(Boolean);
  return `${base}${parts.join('/')}/`;
}

export function dayRoute(day: SeasonDay): Route {
  return { key: day.kind === 'fast' ? 'fastDay' : 'christmasDay', param: day.n };
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'fi' : 'en';
}
