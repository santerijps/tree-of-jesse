/**
 * Collects a batch of daily commentaries into one Markdown file for the clergy reviewer:
 * for each day the title, readings and symbol, then the Finnish text, then the English.
 *
 * Usage:  bun scripts/review.ts <fast|christmas> <from> <to>
 * Writes: docs/review/<kind>-<from>-<to>.md
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { days } from '../src/data/days';

const [kind, fromArg, toArg] = process.argv.slice(2);
if ((kind !== 'fast' && kind !== 'christmas') || !fromArg || !toArg) {
  console.error('Usage: bun scripts/review.ts <fast|christmas> <from> <to>');
  process.exit(1);
}
const from = Number(fromArg);
const to = Number(toArg);
const root = fileURLToPath(new URL('../', import.meta.url));
const pad = (n: number) => String(n).padStart(2, '0');

/** The commentary body without its frontmatter, headings demoted one level for this document. */
function body(lang: 'en' | 'fi', n: number): string {
  const file = `${root}src/content/commentary/${lang}/${kind === 'fast' ? 'day' : 'christmas'}-${pad(n)}.md`;
  if (!existsSync(file)) return '_(not written yet)_';
  const text = readFileSync(file, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  return text.replace(/^### /gm, '#### ').trim();
}

const label = (n: number) => (kind === 'fast' ? `Päivä ${n} / Day ${n}` : `Joulun ${n}. päivä / Christmas, day ${n}`);
const parts: string[] = [
  `# Päivien selitykset tarkistettavaksi / Commentaries for review`,
  '',
  `${kind === 'fast' ? 'Joulupaasto, päivät' : 'Joulun päivät'} ${from}–${to}.`,
  '',
  'Tarkistettavaa: teologinen sisältö, kirkkoisien ja veisujen viittaukset sekä suomen kieli ja ortodoksinen termistö. ' +
    'Raamatunlainaukset ovat suomeksi vuoden 1933/38 käännöksestä ja englanniksi World English Biblestä.',
  '',
  'To check: theological content, references to the Fathers and hymns, and the Finnish language and Orthodox terminology. ' +
    'Bible quotations are from the 1933/38 Finnish translation and the World English Bible.',
];

for (const day of days.filter((d) => d.kind === kind && d.n >= from && d.n <= to)) {
  // The reference as shown on the site, from the generated passage file.
  const refs = (lang: 'en' | 'fi') =>
    JSON.parse(readFileSync(`${root}src/data/passages/${lang}/${kind}-${day.n}.json`, 'utf8')).reference as string;
  parts.push(
    '',
    '---',
    '',
    `## ${label(day.n)}: ${day.title.fi} / ${day.title.en}`,
    '',
    `- Lukukappale: ${refs('fi')}`,
    `- Reading: ${refs('en')}`,
    `- Symboli / symbol: ${day.symbolName.fi} / ${day.symbolName.en}`,
    '',
    '### Suomeksi',
    '',
    body('fi', day.n),
    '',
    '### In English',
    '',
    body('en', day.n),
  );
}

const outDir = `${root}docs/review/`;
mkdirSync(outDir, { recursive: true });
const out = `${outDir}${kind}-${pad(from)}-${pad(to)}.md`;
writeFileSync(out, parts.join('\n') + '\n');
console.log(`Wrote ${out.replace(root, '')}`);
