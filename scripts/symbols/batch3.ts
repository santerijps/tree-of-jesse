/** Symbols for days 21–30: David and Goliath to Daniel. */
import { C, chordX, f, ink, star } from './frame';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A thick ink line with a coloured core (cords, stems, handles). */
const rod = (d: string, color: string, width = 4) =>
  `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${width + 3}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Ground filling the bottom of the medallion from y down, with a gentle hump. */
const ground = (y: number, color: string, hump = 8) => {
  const [x1, x2] = chordX(y);
  return `<path d="M${x1},${y} Q64,${y - hump} ${x2},${y} L120,128 L8,128 Z" fill="${color}" ${ink(1.6)}/>`;
};

/** Water filling the bottom of the medallion from y down. */
function water(y: number, color: string = C.lapis): string {
  const [x1, x2] = chordX(y);
  let d = `M${x1 - 4},${y}`;
  for (let x = x1 - 4; x < x2 + 4; x += 16) d += ` q4,-4 8,0 t8,0`;
  return `<path d="${d} L${x2 + 12},128 L${x1 - 12},128 Z" fill="${color}" ${ink(1.6)}/>`;
}

/** Day 21 – David and Goliath: the sling and five smooth stones. */
export function sling(): string {
  const stones = [
    [34, 104, 6.5],
    [48, 108, 6],
    [62, 104, 6.5],
    [44, 98, 5],
    [76, 108, 5.5],
  ]
    .map(([x, y, r], i) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * 0.75)}" fill="${i % 2 ? C.stone : '#c2b6a2'}" ${ink(1.6)}/>`)
    .join('');
  return `
<circle cx="64" cy="56" r="44" fill="${C.goldLight}" opacity="0.4"/>
<path d="M30,24 A46,46 0 0 1 104,52" fill="none" stroke="${C.goldDeep}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 5" opacity="0.6"/>
${ground(106, '#d9c08a', 6)}
${stones}
${rod('M34,30 C34,52 54,74 74,78', C.wood, 3)}
${rod('M34,30 C48,32 76,48 86,66', C.wood, 3)}
<circle cx="34" cy="30" r="5" fill="none" stroke="${C.ink}" stroke-width="5.5"/>
<circle cx="34" cy="30" r="5" fill="none" stroke="${C.wood}" stroke-width="2.6"/>
<path d="M70,74 C74,62 86,60 92,66 C96,74 90,86 78,84 C74,82 70,80 70,74 Z" fill="${C.brown}" ${ink(2)}/>
<ellipse cx="81" cy="73" rx="8" ry="6.5" transform="rotate(-30 81 73)" fill="#c2b6a2" ${ink(1.8)}/>
<path d="M78,70 l3,-2" stroke="${C.white}" stroke-width="1.6" stroke-linecap="round"/>`;
}

/** Day 22 – "Sit at my right hand, until I make your enemies your footstool": the footstool. */
export function footstool(): string {
  return `
<circle cx="64" cy="40" r="44" fill="${C.goldLight}" opacity="0.45"/>
${ground(104, C.stone, 0)}
<path d="M26,64 L102,64 L108,74 L20,74 Z" fill="${C.cinnabar}" ${ink()}/>
<path d="M30,60 Q64,52 98,60 L102,64 L26,64 Z" fill="${C.cinnabarLight}" ${ink(1.6)}/>
<rect x="22" y="74" width="84" height="14" fill="${C.gold}" ${ink()}/>
${range(6)
  .map((i) => `<polygon points="${star(30 + i * 13.6, 81, 4, 1.8, 4, 45)}" fill="${C.goldDeep}"/>`)
  .join('')}
<path d="M28,88 L28,104 L36,104 L38,88 M90,88 L92,104 L100,104 L100,88" fill="${C.goldDeep}" ${ink(1.8)}/>
<circle cx="30" cy="64" r="2" fill="${C.sunGold}"/>
<circle cx="98" cy="64" r="2" fill="${C.sunGold}"/>
<path d="M40,20 l2,-5 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 Z M86,24 l1.4,-3.4 l1.4,3.4 l3.4,1.4 l-3.4,1.4 l-1.4,3.4 l-1.4,-3.4 l-3.4,-1.4 Z M64,34 l1.6,-4 l1.6,4 l4,1.6 l-4,1.6 l-1.6,4 l-1.6,-4 l-4,-1.6 Z" fill="${C.sunGold}"/>`;
}

/** Day 23 – King Solomon: the crown. */
export function crown(): string {
  const points = [26, 45, 64, 83, 102];
  const tips = points.map((x, i) => [x, i % 2 ? 40 : i === 2 ? 26 : 34]);
  const outline =
    `M26,88 L${tips.map(([x, y], i) => `${x},${y}${i < tips.length - 1 ? ` L${f((x + tips[i + 1][0]) / 2)},62` : ''}`).join(' L')} L102,88 Z`;
  const jewels = [
    [40, 80, C.cinnabar],
    [64, 80, C.lapis],
    [88, 80, C.green],
  ]
    .map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="6" fill="${c}" ${ink(1.6)}/>`)
    .join('');
  const pearls = tips.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${C.white}" ${ink(1.6)}/>`).join('');
  return `
<circle cx="64" cy="64" r="48" fill="${C.goldLight}" opacity="0.4"/>
<path d="${outline}" fill="${C.sunGold}" ${ink()}/>
<path d="M30,84 L30,66 M98,84 L98,66" stroke="#f5cd5e" stroke-width="3" stroke-linecap="round"/>
${pearls}
<rect x="22" y="86" width="84" height="14" rx="3" fill="${C.gold}" ${ink()}/>
${range(9)
  .map((i) => `<circle cx="${28 + i * 9}" cy="93" r="2" fill="${C.goldDeep}"/>`)
  .join('')}
${jewels}
<path d="M38,77 l2,-2" stroke="${C.white}" stroke-width="1.4" stroke-linecap="round"/>
<path d="M62,77 l2,-2" stroke="${C.white}" stroke-width="1.4" stroke-linecap="round"/>
<path d="M86,77 l2,-2" stroke="${C.white}" stroke-width="1.4" stroke-linecap="round"/>`;
}

/** Day 24 – Elijah on Carmel: fire from heaven on the altar of twelve stones. */
export function burningAltar(): string {
  const stones = [
    // 12 stones: rows of 5, 4, 3
    ...range(5).map((i) => [30 + i * 14, 94, 14, 12]),
    ...range(4).map((i) => [37 + i * 14, 82, 14, 12]),
    ...range(3).map((i) => [44 + i * 14, 70, 14, 12]),
  ]
    .map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${i % 3 === 0 ? '#c2b6a2' : i % 3 === 1 ? C.stone : '#b3a691'}" ${ink(1.6)}/>`)
    .join('');
  return `
<path d="M54,0 L74,0 L68,40 L60,40 Z" fill="${C.goldLight}" opacity="0.9"/>
<path d="M60,6 L66,22 L58,24 L66,42" fill="none" stroke="${C.sunGold}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M64,30 C72,42 84,48 80,62 C78,68 72,70 64,70 C56,70 50,68 48,62 C44,48 56,42 64,30 Z" fill="${C.orange}" ${ink(1.8)}/>
<path d="M64,44 C69,51 74,56 71,63 C70,67 58,67 57,63 C54,56 60,51 64,44 Z" fill="${C.sunGold}"/>
<path d="M64,54 C66,58 68,61 67,64 C66,66 62,66 61,64 C60,61 62,58 64,54 Z" fill="${C.goldLight}"/>
<path d="M30,68 C34,62 38,62 40,66 M90,66 C92,62 96,62 98,68" fill="none" stroke="${C.orange}" stroke-width="2.4" stroke-linecap="round"/>
${ground(108, C.stoneDark, 0)}
${stones}
<path d="M${chordX(110)[0]},110 L${chordX(110)[1]},110 L${chordX(116)[1]},116 L${chordX(116)[0]},116 Z" fill="${C.lapis}" ${ink(1.4)}/>`;
}

/** Day 25 – Jonah: the great fish in the deep. */
export function whale(): string {
  return `
<rect x="0" y="0" width="128" height="128" fill="${C.sky}" opacity="0.35"/>
${water(46, C.lapis)}
<path d="M${chordX(60)[0]},60 q8,-3 16,0 M80,72 q8,-3 16,0 M24,96 q8,-3 16,0 M70,112 q8,-3 16,0" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M22,78 C24,58 50,50 72,56 C88,60 96,68 100,72 L114,58 C118,66 116,76 110,80 C116,84 118,94 114,102 L100,88 C92,96 76,102 58,100 C36,98 20,92 22,78 Z" fill="#5d7fa8" ${ink()}/>
<path d="M24,82 C34,94 56,96 78,90 C86,88 94,84 100,80 C92,94 72,100 56,98 C38,97 26,92 24,82 Z" fill="#c9d8e8"/>
<path d="M30,84 L34,92 M38,86 L42,94 M46,88 L50,96 M54,88 L58,96 M62,88 L66,96" stroke="#8aa3c0" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="36" cy="70" r="3.4" fill="${C.ink}"/>
<circle cx="37" cy="69" r="1" fill="${C.white}"/>
<path d="M22,80 Q30,82 40,80" fill="none" ${ink(1.8)}/>
<path d="M60,82 C66,80 72,84 70,90 C62,90 60,86 60,82 Z" fill="#4b6a90" ${ink(1.4)}/>
<path d="M50,52 C48,42 44,36 40,30 M50,52 C52,42 58,36 64,32 M50,52 C50,40 50,32 50,24" fill="none" stroke="${C.white}" stroke-width="2.4" stroke-linecap="round"/>`;
}

/** Day 26 – Tobias: the fish from the Tigris. */
export function fish(): string {
  const scales = range(4)
    .flatMap((col) =>
      range(3).map((row) => {
        const x = 46 + col * 11;
        const y = 56 + row * 9 + (col % 2) * 4.5;
        return `<path d="M${x},${f(y)} q5,4 0,8" fill="none" stroke="${C.goldDeep}" stroke-width="1.4" opacity="0.7"/>`;
      }),
    )
    .join('');
  return `
<circle cx="64" cy="64" r="48" fill="${C.sky}" opacity="0.35"/>
${water(100, C.lapis)}
<path d="M24,66 C34,44 66,40 88,56 L106,42 C104,54 104,74 106,86 L88,72 C66,88 34,88 24,66 Z" fill="#c9a24a" ${ink()}/>
<path d="M28,70 C40,82 66,84 86,70 C66,80 42,80 28,70 Z" fill="#ead39a"/>
<path d="M52,46 C58,36 70,36 76,46 Z" fill="#b08a34" ${ink(1.6)}/>
<path d="M54,82 C58,90 64,92 70,86 Z" fill="#b08a34" ${ink(1.6)}/>
${scales}
<path d="M40,52 C36,60 36,72 40,80" fill="none" ${ink(1.6)}/>
<circle cx="33" cy="62" r="3.4" fill="${C.ink}"/>
<circle cx="34" cy="61" r="1" fill="${C.white}"/>
<path d="M24,66 L30,68" ${ink(1.6)}/>
<path d="M94,52 L100,66 M96,74 L100,66" stroke="#b08a34" stroke-width="1.4"/>
<circle cx="22" cy="48" r="2.6" fill="none" stroke="${C.white}" stroke-width="1.4"/>
<circle cx="16" cy="40" r="1.8" fill="none" stroke="${C.white}" stroke-width="1.2"/>`;
}

/** Day 27 – Emmanuel: Isaiah's scroll. */
export function scroll(): string {
  const lines = range(6)
    .map((i) => {
      const y = 46 + i * 8;
      const w = i === 5 ? 22 : i % 2 ? 40 : 46;
      return `<line x1="${64 - w / 2}" y1="${y}" x2="${64 + w / 2}" y2="${y}" stroke="${i === 0 ? C.cinnabar : C.ink}" stroke-width="${i === 0 ? 3 : 2.2}" stroke-linecap="round" opacity="${i === 0 ? 1 : 0.75}"/>`;
    })
    .join('');
  const roller = (x: number) => `
<rect x="${x - 7}" y="30" width="14" height="68" rx="7" fill="#e8d3a2" ${ink()}/>
<path d="M${x - 3},34 L${x - 3},94" stroke="${C.white}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
<rect x="${x - 3}" y="20" width="6" height="12" rx="2" fill="${C.brown}" ${ink(1.4)}/>
<rect x="${x - 3}" y="96" width="6" height="12" rx="2" fill="${C.brown}" ${ink(1.4)}/>
<circle cx="${x}" cy="19" r="4" fill="${C.gold}" ${ink(1.4)}/>
<circle cx="${x}" cy="109" r="4" fill="${C.gold}" ${ink(1.4)}/>`;
  return `
<circle cx="64" cy="64" r="48" fill="${C.goldLight}" opacity="0.4"/>
<path d="M32,34 L96,34 L96,94 L32,94 Z" fill="#f3e3bd" ${ink()}/>
${lines}
${roller(30)}${roller(98)}`;
}

/** Day 28 – "Of the increase of his government … on the throne of David": the throne. */
export function throne(): string {
  return `
<circle cx="64" cy="54" r="46" fill="${C.goldLight}" opacity="0.45"/>
${ground(108, C.stone, 0)}
<path d="M38,96 L90,96 L94,108 L34,108 Z" fill="${C.goldDeep}" ${ink(1.8)}/>
<path d="M40,26 Q64,10 88,26 L88,78 L40,78 Z" fill="${C.cinnabar}" ${ink()}/>
<path d="M46,30 Q64,18 82,30 L82,72 L46,72 Z" fill="${C.cinnabarLight}" opacity="0.5"/>
<polygon points="${star(64, 40, 8, 3.4, 8)}" fill="${C.sunGold}" ${ink(1)}/>
<rect x="32" y="22" width="9" height="76" rx="2" fill="${C.gold}" ${ink()}/>
<rect x="87" y="22" width="9" height="76" rx="2" fill="${C.gold}" ${ink()}/>
<circle cx="36.5" cy="20" r="6" fill="${C.sunGold}" ${ink(1.6)}/>
<circle cx="91.5" cy="20" r="6" fill="${C.sunGold}" ${ink(1.6)}/>
<path d="M28,76 Q64,70 100,76 L100,86 Q64,92 28,86 Z" fill="${C.lapis}" ${ink()}/>
<path d="M30,86 L98,86 L96,96 L32,96 Z" fill="${C.gold}" ${ink(1.8)}/>
${range(5)
  .map((i) => `<circle cx="${40 + i * 12}" cy="91" r="2" fill="${C.goldDeep}"/>`)
  .join('')}
<path d="M40,80 Q64,76 88,80" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>`;
}

/** Day 29 – "Nations shall come to your light … the multitude of camels": a crowned king on a camel. */
export function kingsCamels(): string {
  const camel = `
<path d="M28,74 C26,62 34,54 42,58 C46,46 56,46 60,56 C64,48 72,48 76,58 C80,62 82,66 84,70 L84,52 C84,44 90,38 98,40 L104,44 L104,50 L96,50 C94,56 94,70 92,80 C90,86 84,88 78,88 L36,88 C30,86 28,80 28,74 Z" fill="#c99a5a" ${ink()}/>`;
  const legs = [36, 46, 74, 84]
    .map((x, i) => `<path d="M${x},86 L${x + (i % 2 ? 2 : -2)},112" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M${x},86 L${x + (i % 2 ? 2 : -2)},112" fill="none" stroke="#c99a5a" stroke-width="4" stroke-linecap="round"/>`)
    .join('');
  return `
<circle cx="64" cy="64" r="56" fill="${C.lapisDeep}"/>
<polygon points="${star(94, 20, 8, 3, 8)}" fill="${C.goldLight}" ${ink(1)}/>
<path d="M94,30 L94,40 M86,22 L80,24 M102,22 L108,24" stroke="${C.goldLight}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
${[
  [24, 30],
  [40, 18],
  [70, 26],
  [110, 44],
  [20, 52],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${C.goldLight}"/>`)
  .join('')}
${ground(108, '#d9b86a', 6)}
${legs}
${camel}
<circle cx="99" cy="44" r="1.6" fill="${C.ink}"/>
<path d="M40,58 Q50,54 60,58 L60,64 Q50,62 40,64 Z" fill="${C.cinnabar}" ${ink(1.4)}/>
<path d="M44,58 C42,44 46,36 52,34 C58,36 62,44 60,58 Z" fill="${C.violet}" ${ink(1.8)}/>
<circle cx="52" cy="28" r="6.5" fill="#a8744a" ${ink(1.6)}/>
<path d="M45,24 L46,16 L49,20 L52,14 L55,20 L58,16 L59,24 Z" fill="${C.sunGold}" ${ink(1.2)}/>
<path d="M56,46 L64,50 L62,54" fill="none" ${ink(1.6)}/>
<rect x="62" y="46" width="8" height="8" rx="1.5" fill="${C.gold}" ${ink(1.2)}/>`;
}


/** Day 30 – Daniel: the stone cut without hands that strikes the statue. */
export function stoneStatue(): string {
  // Head of gold, chest and arms of silver, belly of bronze, legs of iron, feet of iron and clay.
  return `
<circle cx="64" cy="64" r="56" fill="${C.sky}" opacity="0.35"/>
${ground(110, C.stoneDark, 0)}
<rect x="30" y="104" width="44" height="8" fill="${C.stone}" ${ink(1.6)}/>
<path d="M38,38 L66,38 L70,62 L34,62 Z" fill="#d7dbe0" ${ink(1.8)}/>
<path d="M38,38 L28,60 L33,63 L40,48 M66,38 L76,60 L71,63 L64,48" fill="#d7dbe0" ${ink(1.6)}/>
<circle cx="30.5" cy="62" r="3.4" fill="#d7dbe0" ${ink(1.4)}/>
<circle cx="73.5" cy="62" r="3.4" fill="#d7dbe0" ${ink(1.4)}/>
<path d="M34,62 L70,62 L68,78 L36,78 Z" fill="#c07a3a" ${ink(1.8)}/>
<path d="M38,78 L50,78 L50,96 L40,96 Z M54,78 L66,78 L64,96 L54,96 Z" fill="#6e7680" ${ink(1.8)}/>
<path d="M38,96 L51,96 L51,104 L35,104 Z M53,96 L65,96 L69,104 L53,104 Z" fill="#a67c5a" ${ink(1.8)}/>
<path d="M42,97 L45,100 L42,103 M58,97 L61,100 L58,103 M64,97 L66,103" fill="none" ${ink(1.2)}/>
<path d="M44,14 L60,14 L62,30 Q52,40 42,30 Z" fill="${C.sunGold}" ${ink(1.8)}/>
<path d="M42,16 L44,10 L48,14 L52,8 L56,14 L60,10 L62,16 Z" fill="${C.sunGold}" ${ink(1.4)}/>
<path d="M46,22 L50,22 M54,22 L58,22 M52,24 L52,28 M48,31 Q52,33 56,31" fill="none" stroke="${C.goldDeep}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M86,46 Q94,62 92,82 M96,40 Q106,58 104,80" fill="none" stroke="${C.goldDeep}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="3 4"/>
<path d="M70,98 C68,86 78,80 88,82 C98,84 102,94 98,102 C94,110 82,110 76,106 C72,104 70,102 70,98 Z" fill="#c2b6a2" ${ink(2.2)}/>
<path d="M80,88 L86,92 M90,96 L94,100" stroke="${C.white}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M66,94 L60,88 M66,106 L58,112 M68,100 L60,100" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round"/>`;
}
