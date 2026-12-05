/**
 * Writes the day symbols to public/symbols/<name>.svg.
 *
 * Usage:  bun scripts/build-symbols.ts [--sheet <file.html> [--from <n>]]
 *
 * The drawings live in scripts/symbols/*.ts (one function per symbol); this script wraps each in
 * the shared gilded frame. --sheet also writes an HTML contact sheet for reviewing them.
 * Licence of the generated images: CC BY-SA 4.0.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { relative, dirname } from 'node:path';
import { days } from '../src/data/days';
import { frame } from './symbols/frame';
import * as batch1 from './symbols/batch1';
import * as batch2 from './symbols/batch2';
import * as batch3 from './symbols/batch3';
import * as batch4 from './symbols/batch4';
import * as batch5 from './symbols/batch5';

/** Symbol key (as in days.ts) → drawing. */
const drawings: Record<string, () => string> = {
  sun: batch1.sun,
  'first-people': batch1.firstPeople,
  fruit: batch1.fruit,
  rainbow: batch1.rainbow,
  stars: batch1.stars,
  altar: batch1.altar,
  ladder: batch1.ladder,
  coat: batch1.coat,
  cow: batch1.cow,
  lion: batch1.lion,
  basket: batch2.basket,
  'burning-bush': batch2.burningBush,
  frog: batch2.frog,
  'parted-sea': batch2.partedSea,
  staff: batch2.staff,
  tablets: batch2.tablets,
  wheat: batch2.wheat,
  horn: batch2.horn,
  lamp: batch2.lamp,
  sheep: batch2.sheep,
  sling: batch3.sling,
  footstool: batch3.footstool,
  crown: batch3.crown,
  'burning-altar': batch3.burningAltar,
  whale: batch3.whale,
  fish: batch3.fish,
  scroll: batch3.scroll,
  throne: batch3.throne,
  'kings-camels': batch3.kingsCamels,
  'stone-statue': batch3.stoneStatue,
  flames: batch4.flames,
  ark: batch4.ark,
  'mountain-cave': batch4.mountainCave,
  'open-book': batch4.openBook,
  'star-of-david': batch4.starOfDavid,
  censer: batch4.censer,
  angel: batch4.angel,
  theotokos: batch4.theotokos,
  joseph: batch4.joseph,
  manger: batch4.manger,
  infant: batch5.infant,
  'radiant-light': batch5.radiantLight,
  'angel-trumpet': batch5.angelTrumpet,
  'shepherd-standing': batch5.shepherdStanding,
  'shepherd-kneeling': batch5.shepherdKneeling,
  'star-bethlehem': batch5.starBethlehem,
  palace: batch5.palace,
  banner: batch5.banner,
  gifts: batch5.gifts,
  sword: batch5.sword,
  dove: batch5.dove,
  sandal: batch5.sandal,
};

const outDir = fileURLToPath(new URL('../public/symbols/', import.meta.url));
mkdirSync(outDir, { recursive: true });

const done: typeof days = [];
const todo: string[] = [];
for (const day of days) {
  const draw = drawings[day.symbol];
  if (!draw) {
    todo.push(day.symbol);
    continue;
  }
  const title = day.symbolName.en.replace(/^(a|an|the) /, '');
  writeFileSync(`${outDir}${day.symbol}.svg`, frame(draw(), title.charAt(0).toUpperCase() + title.slice(1)));
  done.push(day);
}
console.log(`Wrote ${done.length} symbols to public/symbols/. Not drawn yet: ${todo.length}`);

const sheetIndex = process.argv.indexOf('--sheet');
if (sheetIndex > 0) {
  const sheet = process.argv[sheetIndex + 1];
  const fromIndex = process.argv.indexOf('--from');
  const shown = fromIndex > 0 ? done.slice(Number(process.argv[fromIndex + 1]) - 1) : done;
  const rel = (name: string) => relative(dirname(sheet), `${outDir}${name}.svg`).replace(/\\/g, '/');
  const cell = (d: (typeof days)[number]) => `
    <figure>
      <img src="${rel(d.symbol)}" width="150" height="150" alt="">
      <div class="small"><img src="${rel(d.symbol)}" width="44" height="44" alt=""><img class="future" src="${rel(d.symbol)}" width="44" height="44" alt=""></div>
      <figcaption><b>${d.kind === 'fast' ? 'Day' : 'Christmas'} ${d.n}</b> · ${d.title.en}<br><i>${d.symbolName.en}</i></figcaption>
    </figure>`;
  writeFileSync(
    sheet,
    `<!doctype html><meta charset="utf-8"><title>Symbols</title>
<style>
  body { margin: 0; font: 15px/1.35 Georgia, serif; }
  section { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px 16px; padding: 24px; }
  .light { background: #f6eedc; color: #2b1d14; }
  .dark { background: #121a2b; color: #f1e6cf; }
  figure { margin: 0; text-align: center; }
  figure > img { display: block; margin: 0 auto; }
  .small { display: flex; justify-content: center; gap: 8px; margin: 8px 0 4px; }
  .future { filter: grayscale(1); opacity: 0.45; }
</style>
<section class="light">${shown.map(cell).join('')}</section>
<section class="dark">${shown.map(cell).join('')}</section>`,
  );
  console.log(`Sheet: ${sheet}`);
}
