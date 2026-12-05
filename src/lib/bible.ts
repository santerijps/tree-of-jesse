/** Bible references: parsing, book names and display formatting. Shared by the site and scripts. */

import type { Lang } from '../i18n/routes';

export type BookCode =
  | 'GEN' | 'EXO' | 'RUT' | '1SA' | '1KI' | '2KI' | 'PSA' | 'ISA' | 'DAN' | 'JON' | 'MIC' | 'HAB'
  | 'TOB' | 'BAR' | 'AZA' | 'MAT' | 'LUK' | 'JHN';

export const bookNames: Record<BookCode, Record<Lang, string>> = {
  GEN: { en: 'Genesis', fi: '1. Mooseksen kirja' },
  EXO: { en: 'Exodus', fi: '2. Mooseksen kirja' },
  RUT: { en: 'Ruth', fi: 'Ruutin kirja' },
  '1SA': { en: '1 Samuel', fi: '1. Samuelin kirja' },
  '1KI': { en: '1 Kings', fi: '1. Kuninkaiden kirja' },
  '2KI': { en: '2 Kings', fi: '2. Kuninkaiden kirja' },
  PSA: { en: 'Psalm', fi: 'Psalmi' },
  ISA: { en: 'Isaiah', fi: 'Jesaja' },
  DAN: { en: 'Daniel', fi: 'Daniel' },
  JON: { en: 'Jonah', fi: 'Joona' },
  MIC: { en: 'Micah', fi: 'Miika' },
  HAB: { en: 'Habakkuk', fi: 'Habakuk' },
  TOB: { en: 'Tobit', fi: 'Tobiaan kirja' },
  BAR: { en: 'Baruch', fi: 'Barukin kirja' },
  AZA: {
    en: 'The Prayer of Azariah and the Song of the Three Youths',
    fi: 'Asarjan rukous ja kolmen nuorukaisen kiitosvirsi',
  },
  MAT: { en: 'Matthew', fi: 'Matteus' },
  LUK: { en: 'Luke', fi: 'Luukas' },
  JHN: { en: 'John', fi: 'Johannes' },
};

/** One contiguous range. `endVerse` undefined = to the end of `endChapter`. */
export interface Range {
  book: BookCode;
  startChapter: number;
  startVerse?: number;
  endChapter: number;
  endVerse?: number;
}

/**
 * "GEN 1:1-2:4" | "GEN 1:1-31" | "GEN 7" | "RUT 1-4" | "1KI 2:10"
 */
export function parseRef(ref: string): Range {
  const m = ref.match(/^([1-3]?[A-Z]{2,3}) (\d+)(?::(\d+))?(?:-(\d+)(?::(\d+))?)?$/);
  if (!m) throw new Error(`Bad reference: ${ref}`);
  const [, book, c1, v1, x, v2] = m;
  if (!(book in bookNames)) throw new Error(`Unknown book in ${ref}`);
  const startChapter = Number(c1);
  const startVerse = v1 ? Number(v1) : undefined;
  if (x === undefined) {
    return { book: book as BookCode, startChapter, startVerse, endChapter: startChapter, endVerse: startVerse };
  }
  if (v2 !== undefined) {
    return { book: book as BookCode, startChapter, startVerse, endChapter: Number(x), endVerse: Number(v2) };
  }
  // "c:v-v" (verse range in one chapter) or "c-c" (chapter range)
  return startVerse !== undefined
    ? { book: book as BookCode, startChapter, startVerse, endChapter: startChapter, endVerse: Number(x) }
    : { book: book as BookCode, startChapter, endChapter: Number(x) };
}

/** A verse as shown: the number printed in this translation (may differ from the lookup key). */
export interface Verse {
  c: number;
  v: number;
  text: string;
}

const dash = '–';

/** Books of one chapter, cited by verse only ("1–62"). */
export const singleChapterBooks: BookCode[] = ['AZA'];

/** "6:9–22", "7", "1–4", "1:1–2:4", "2:10" from the first and last verses actually shown. */
export function formatSpan(first: Verse, last: Verse, wholeChapters: boolean, singleChapter = false): string {
  if (singleChapter) {
    return first.v === last.v ? `${first.v}` : `${first.v}${dash}${last.v}`;
  }
  if (wholeChapters) {
    return first.c === last.c ? `${first.c}` : `${first.c}${dash}${last.c}`;
  }
  if (first.c === last.c) {
    return first.v === last.v ? `${first.c}:${first.v}` : `${first.c}:${first.v}${dash}${last.v}`;
  }
  return `${first.c}:${first.v}${dash}${last.c}:${last.v}`;
}

/**
 * Join section labels, naming the book only when it changes:
 * "Genesis 6:9–22; 7; 8", "Isaiah 9:6–7; 11:1–10", "Luke 2:20–21; Genesis 17:1–14".
 */
export function formatReference(lang: Lang, parts: { book: BookCode; span: string }[]): string {
  let previous: BookCode | null = null;
  return parts
    .map(({ book, span }) => {
      const label = book === previous ? span : `${bookNames[book][lang]} ${span}`;
      previous = book;
      return label;
    })
    .join('; ');
}
