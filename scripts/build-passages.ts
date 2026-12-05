/**
 * Extracts the daily passages from the Bible source files and writes
 * src/data/passages/{en,fi}/{fast|christmas}-{n}.json.
 *
 * Usage:  bun scripts/build-passages.ts <sources-dir>
 *
 * <sources-dir> must contain (all public domain):
 *   web/engwebu_vpl.txt  World English Bible Updated, verse-per-line   https://ebible.org/engwebu/
 *   pr1933.json          Raamattu 1933/38, getBible v2 JSON            https://api.getbible.net/v2/pyharaamattu1933.json
 *   biblia1776.json      Biblia 1776, getBible v2 JSON                 https://api.getbible.net/v2/finnish1776.json
 *
 * The output is committed, so building the site never needs these files. Re-run this script
 * only when the reading table or a source changes, and review the diff.
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { days, type DayEntry } from '../src/data/days';
import { bookNames, formatReference, formatSpan, parseRef, singleChapterBooks, type BookCode, type Range, type Verse } from '../src/lib/bible';
import type { Lang } from '../src/i18n/routes';

type SourceId = 'web' | 'pr1933' | 'biblia1776';
/** chapter → verse (lookup number) → shown verse */
type Book = Map<number, Map<number, Verse>>;
type Bible = Map<string, Book>;

const sourcesDir = process.argv[2];
if (!sourcesDir) {
  console.error('Usage: bun scripts/build-passages.ts <sources-dir>');
  process.exit(1);
}
const outDir = fileURLToPath(new URL('../src/data/passages', import.meta.url));

// ---------------------------------------------------------------------------------------------
// Loading

const clean = (text: string) =>
  text
    .replace(/ /g, ' ')
    .replace(/\s*[*§]\s*/g, ' ') // Biblia 1776 note markers
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

function put(bible: Bible, book: string, lookupC: number, lookupV: number, verse: Verse) {
  if (!bible.has(book)) bible.set(book, new Map());
  const b = bible.get(book)!;
  if (!b.has(lookupC)) b.set(lookupC, new Map());
  b.get(lookupC)!.set(lookupV, verse);
}

/** WEB VPL uses its own book codes; map the ones we need to ours. */
const webCodes: Record<string, string> = { JOH: 'JHN', DNG: 'DAN-GREEK' };

function loadWeb(): Bible {
  const bible: Bible = new Map();
  const text = readFileSync(join(sourcesDir, 'web', 'engwebu_vpl.txt'), 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^(\S+) (\d+):(\d+) (.*)$/);
    if (!m) continue;
    const book = webCodes[m[1]] ?? m[1];
    const c = Number(m[2]);
    const v = Number(m[3]);
    put(bible, book, c, v, { c, v, text: clean(m[4]) });
  }
  return bible;
}

/** getBible book numbers for the books we use. */
const getBibleNumbers: Partial<Record<BookCode, number>> = {
  GEN: 1, EXO: 2, RUT: 8, '1SA': 9, '1KI': 11, '2KI': 12, PSA: 19, ISA: 23, DAN: 27, JON: 32, MIC: 33,
  HAB: 35, MAT: 40, LUK: 42, JHN: 43, TOB: 69, BAR: 75, AZA: 76,
};

interface GetBibleJson {
  books: { nr: number; chapters: { chapter: number; verses: { chapter: number; verse: number; text: string }[] }[] }[];
}

function loadGetBible(file: string): Bible {
  const json = JSON.parse(readFileSync(join(sourcesDir, file), 'utf8')) as GetBibleJson;
  const byNumber = new Map(Object.entries(getBibleNumbers).map(([code, nr]) => [nr, code]));
  const bible: Bible = new Map();
  for (const book of json.books) {
    const code = byNumber.get(book.nr);
    if (!code) continue;
    for (const chapter of book.chapters) {
      for (const verse of chapter.verses) {
        // Lookup uses NRSVA numbering; "{9:5}" at the start records the original Finnish number.
        const marker = verse.text.match(/^\s*\{(\d+):(\d+)\}\s*/);
        const shown = marker
          ? { c: Number(marker[1]), v: Number(marker[2]) }
          : { c: chapter.chapter, v: verse.verse };
        const text = clean(marker ? verse.text.slice(marker[0].length) : verse.text);
        put(bible, code, chapter.chapter, verse.verse, { ...shown, text });
      }
    }
  }
  return bible;
}

// ---------------------------------------------------------------------------------------------
// Known defects in the sources. Sections listed here are reported as missing, not published.

// Both the getBible file and CrossWire's FinBiblia module (which it is made from) have these
// defects, and the module's original source (finbible.fi) is gone. Verses typed into
// scripts/manual-verses.json replace them.

const knownBroken: { source: SourceId; book: BookCode; chapter: number; reason: string }[] = [
  {
    source: 'biblia1776',
    book: 'BAR',
    chapter: 3,
    reason: 'the digital Biblia 1776 repeats Baruch 3:1 for every verse of chapter 3',
  },
];

/** Single verses absent from a source. The rest of the section is still published. */
const knownMissingVerses: { source: SourceId; book: BookCode; c: number; v: number; reason: string }[] = [
  {
    source: 'biblia1776',
    book: 'TOB',
    c: 12,
    v: 15,
    reason: 'Tobit 12:15 is empty in the digital Biblia 1776',
  },
];

// ---------------------------------------------------------------------------------------------
// Extraction

const deuterocanonical: BookCode[] = ['TOB', 'BAR', 'AZA'];

function sourceFor(lang: Lang, book: BookCode): SourceId {
  if (lang === 'en') return 'web';
  return deuterocanonical.includes(book) ? 'biblia1776' : 'pr1933';
}

function lookupBook(lang: Lang, range: Range, day: DayEntry): string {
  // Daniel 3:1–88 in English comes from WEB's Greek Daniel, which has Septuagint numbering.
  if (lang === 'en' && range.book === 'DAN' && day.n === 31 && day.kind === 'fast') return 'DAN-GREEK';
  return range.book;
}

function extract(
  bible: Bible,
  bookKey: string,
  range: Range,
  label: string,
  skip: (c: number, v: number) => boolean,
): Verse[] {
  const book = bible.get(bookKey);
  if (!book) throw new Error(`${label}: book ${bookKey} not in source`);
  const verses: Verse[] = [];
  for (let c = range.startChapter; c <= range.endChapter; c++) {
    const chapter = book.get(c);
    if (!chapter) throw new Error(`${label}: chapter ${c} not in source`);
    const numbers = [...chapter.keys()].sort((a, b) => a - b);
    const from = c === range.startChapter && range.startVerse !== undefined ? range.startVerse : numbers[0];
    const to = c === range.endChapter && range.endVerse !== undefined ? range.endVerse : numbers[numbers.length - 1];
    for (let v = from; v <= to; v++) {
      const verse = chapter.get(v);
      if (!verse && skip(c, v)) continue;
      if (!verse || !verse.text) throw new Error(`${label}: ${c}:${v} missing or empty`);
      verses.push(verse);
    }
  }
  return verses;
}

interface Section {
  book: BookCode;
  label: string;
  source: SourceId;
  verses: Verse[];
}

interface Passage {
  lang: Lang;
  reference: string;
  sources: SourceId[];
  sections: Section[];
  /** Parts of the reading that could not be produced from the sources. */
  missing?: { ref: string; reason: string }[];
}

const bibles: Record<SourceId, Bible> = {
  web: loadWeb(),
  pr1933: loadGetBible('pr1933.json'),
  biblia1776: loadGetBible('biblia1776.json'),
};

// Apply hand-entered verses (non-empty entries only).
const manualFile = fileURLToPath(new URL('./manual-verses.json', import.meta.url));
const manual = JSON.parse(readFileSync(manualFile, 'utf8')) as Record<string, unknown>;
const manualKeys = new Set<string>();
for (const source of Object.keys(bibles) as SourceId[]) {
  const entries = (manual[source] ?? {}) as Record<string, string>;
  for (const [key, text] of Object.entries(entries)) {
    if (!text.trim()) continue;
    const m = key.match(/^(\S+) (\d+):(\d+)$/);
    if (!m) throw new Error(`manual-verses.json: bad key "${key}"`);
    const [c, v] = [Number(m[2]), Number(m[3])];
    put(bibles[source], m[1], c, v, { c, v, text: clean(text) });
    manualKeys.add(`${source} ${key}`);
  }
}

/** True when every verse of `range` in a broken chapter has been entered by hand. */
function repairedByHand(source: SourceId, range: Range, chapter: number): boolean {
  if (range.startVerse === undefined || range.startChapter !== range.endChapter) return false;
  for (let v = range.startVerse; v <= (range.endVerse ?? range.startVerse); v++) {
    if (!manualKeys.has(`${source} ${range.book} ${chapter}:${v}`)) return false;
  }
  return true;
}

const problems: string[] = [];
let written = 0;

for (const lang of ['en', 'fi'] as const) {
  mkdirSync(join(outDir, lang), { recursive: true });
  for (const day of days) {
    const refs = lang === 'fi' && day.refsFi ? day.refsFi : day.refs;
    const id = `${day.kind}-${day.n}`;
    const sections: Section[] = [];
    const missing: { ref: string; reason: string }[] = [];

    for (const ref of refs) {
      const range = parseRef(ref);
      const source = sourceFor(lang, range.book);
      const broken = knownBroken.find(
        (b) => b.source === source && b.book === range.book && range.startChapter <= b.chapter && b.chapter <= range.endChapter,
      );
      if (broken && !repairedByHand(source, range, broken.chapter)) {
        missing.push({ ref, reason: broken.reason });
        continue;
      }
      try {
        const gaps = knownMissingVerses.filter((g) => g.source === source && g.book === range.book);
        const verses = extract(bibles[source], lookupBook(lang, range, day), range, `${lang} ${id} ${ref}`, (c, v) => {
          const gap = gaps.find((g) => g.c === c && g.v === v);
          if (gap) missing.push({ ref: `${range.book} ${c}:${v}`, reason: gap.reason });
          return !!gap;
        });
        const wholeChapters = range.startVerse === undefined;
        const span = formatSpan(verses[0], verses[verses.length - 1], wholeChapters, singleChapterBooks.includes(range.book));
        sections.push({ book: range.book, label: `${bookNames[range.book][lang]} ${span}`, source, verses });
      } catch (error) {
        problems.push((error as Error).message);
      }
    }

    // The same long text three or more times indicates a corrupt source. (Twice can be genuine:
    // 1 Kings 19:10 and 19:14 are identical.)
    const texts = sections.flatMap((s) => s.verses.map((v) => v.text));
    const counts = new Map<string, number>();
    for (const t of texts) if (t.length > 40) counts.set(t, (counts.get(t) ?? 0) + 1);
    const dupe = [...counts].find(([, n]) => n >= 3);
    if (dupe) problems.push(`${lang} ${id}: verse text repeated ${dupe[1]} times: "${dupe[0].slice(0, 50)}…"`);

    const passage: Passage = {
      lang,
      reference: formatReference(
        lang,
        sections.map((s) => ({ book: s.book, span: s.label.slice(bookNames[s.book][lang].length + 1) })),
      ),
      sources: [...new Set(sections.map((s) => s.source))],
      sections,
      ...(missing.length ? { missing } : {}),
    };
    writeFileSync(join(outDir, lang, `${id}.json`), JSON.stringify(passage, null, 2) + '\n');
    written++;
    if (missing.length) console.warn(`! ${lang} ${id}: missing ${missing.map((m) => m.ref).join(', ')}`);
  }
}

console.log(`Wrote ${written} passage files to ${outDir}`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
