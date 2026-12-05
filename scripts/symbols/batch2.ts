/** Symbols for days 11–20: Moses and the Exodus to the anointing of David. */
import { C, chordX, f, ink, polar } from './frame';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A thick ink line with a coloured core (rods, stems, handles). */
const rod = (d: string, color: string, width = 4) =>
  `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${width + 3}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Water filling the bottom of the medallion from y down. */
function water(y: number, color: string = C.lapis): string {
  const [x1, x2] = chordX(y);
  let d = `M${x1 - 4},${y}`;
  for (let x = x1 - 4; x < x2 + 4; x += 16) d += ` q4,-4 8,0 t8,0`;
  return `<path d="${d} L${x2 + 12},128 L${x1 - 12},128 Z" fill="${color}" ${ink(1.6)}/>`;
}

/** Day 11 – The Infant Moses: the reed basket among the bulrushes. */
export function basket(): string {
  const reeds = [
    [26, 92, 30, 34],
    [33, 94, 36, 44],
    [96, 92, 98, 30],
    [103, 96, 108, 46],
  ]
    .map(([x0, y0, x1, y1]) => rod(`M${x0},${y0} Q${x0 - 2},${(y0 + y1) / 2} ${x1},${y1}`, C.green, 2.6))
    .join('');
  const heads = [
    [30, 34],
    [98, 30],
  ]
    .map(([x, y]) => `<rect x="${x - 3.5}" y="${y - 12}" width="7" height="16" rx="3.5" fill="${C.brown}" ${ink(1.4)}/>`)
    .join('');
  const weave = range(7)
    .map((i) => {
      const x = 42 + i * 7.3;
      return `<path d="M${f(x)},${i % 2 ? 72 : 74} L${f(x + 1)},88" stroke="${C.brown}" stroke-width="1.4" opacity="0.7"/>`;
    })
    .join('');
  return `
${reeds}${heads}
${water(92)}
<path d="M34,70 Q64,64 94,70 L88,92 Q64,98 40,92 Z" fill="${C.sunGold}" ${ink()}/>
<path d="M36,78 Q64,73 92,78 M38,86 Q64,81 90,86" fill="none" stroke="${C.brown}" stroke-width="1.6"/>
${weave}
<path d="M44,70 Q50,54 64,54 Q78,54 84,70 Z" fill="${C.white}" ${ink(1.8)}/>
<circle cx="64" cy="61" r="7.5" fill="${C.skin}" ${ink(1.6)}/>
<path d="M58,70 Q64,66 70,70" fill="none" stroke="${C.lapis}" stroke-width="2"/>
<path d="M${chordX(102)[0] + 6},102 q6,-3 12,0 M${chordX(108)[1] - 22},108 q6,-3 12,0" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>`;
}

/** Day 12 – Moses and the Burning Bush: the bush that burns and is not consumed. */
export function burningBush(): string {
  const [gx1, gx2] = chordX(104);
  const flames = [
    [64, 18, 22, 44],
    [44, 34, 15, 30],
    [84, 32, 15, 32],
  ]
    .map(
      ([x, top, w, h]) => `
<path d="M${x},${top} C${x + w * 0.5},${top + h * 0.4} ${x + w},${top + h * 0.6} ${x + w * 0.75},${top + h} L${x - w * 0.75},${top + h} C${x - w},${top + h * 0.6} ${x - w * 0.5},${top + h * 0.4} ${x},${top} Z" fill="${C.orange}" ${ink(1.6)}/>
<path d="M${x},${top + h * 0.35} C${x + w * 0.3},${top + h * 0.6} ${x + w * 0.5},${top + h * 0.75} ${x + w * 0.4},${top + h} L${x - w * 0.4},${top + h} C${x - w * 0.5},${top + h * 0.75} ${x - w * 0.3},${top + h * 0.6} ${x},${top + h * 0.35} Z" fill="${C.sunGold}"/>`,
    )
    .join('');
  const leaves = [
    [40, 66, 11],
    [54, 58, 12],
    [74, 58, 12],
    [88, 66, 11],
    [64, 66, 14],
    [46, 80, 12],
    [82, 80, 12],
    [64, 82, 13],
  ]
    .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? C.green : C.greenLight}" ${ink(1.6)}/>`)
    .join('');
  return `
<circle cx="64" cy="46" r="44" fill="${C.goldLight}" opacity="0.5"/>
${flames}
<path d="M${gx1},104 Q64,96 ${gx2},104 L120,128 L8,128 Z" fill="${C.stone}" ${ink(1.6)}/>
${rod('M64,104 L64,86 M64,96 L54,84 M64,94 L76,84', C.brown, 3)}
${leaves}
<circle cx="50" cy="70" r="2" fill="${C.cinnabar}"/>
<circle cx="70" cy="62" r="2" fill="${C.cinnabar}"/>
<circle cx="80" cy="78" r="2" fill="${C.cinnabar}"/>`;
}

/** Day 13 – The Plagues: a frog. */
export function frog(): string {
  const leg = (s: 1 | -1) => {
    const x = (n: number) => 64 + s * n;
    return `<path d="M${x(18)},84 C${x(34)},70 ${x(42)},88 ${x(30)},96 L${x(20)},96 Z" fill="${C.green}" ${ink(1.8)}/>
<path d="M${x(28)},96 L${x(40)},100 M${x(28)},96 L${x(36)},104 M${x(28)},96 L${x(26)},105" fill="none" ${ink(2.2)}/>`;
  };
  return `
<ellipse cx="64" cy="106" rx="44" ry="9" fill="${C.greenLight}" ${ink(1.6)}/>
<path d="M30,106 L40,102 L36,110 Z M88,103 L96,108 L86,110 Z" fill="${C.green}" opacity="0.6"/>
${leg(-1)}${leg(1)}
<path d="M64,48 C86,48 94,64 92,80 C90,94 78,100 64,100 C50,100 38,94 36,80 C34,64 42,48 64,48 Z" fill="${C.greenLight}" ${ink()}/>
<path d="M50,82 Q64,94 78,82 Q64,90 50,82 Z" fill="#d9e6a6"/>
<path d="M54,96 L50,104 L56,104 M74,96 L78,104 L72,104" fill="none" ${ink(2)}/>
<circle cx="50" cy="50" r="10" fill="${C.greenLight}" ${ink(1.8)}/>
<circle cx="78" cy="50" r="10" fill="${C.greenLight}" ${ink(1.8)}/>
<circle cx="50" cy="50" r="5.5" fill="${C.sunGold}" ${ink(1.2)}/>
<circle cx="78" cy="50" r="5.5" fill="${C.sunGold}" ${ink(1.2)}/>
<ellipse cx="50" cy="50" rx="1.6" ry="4" fill="${C.ink}"/>
<ellipse cx="78" cy="50" rx="1.6" ry="4" fill="${C.ink}"/>
<path d="M48,70 Q64,80 80,70" fill="none" ${ink(1.8)}/>
<circle cx="58" cy="63" r="1.2" fill="${C.ink}"/>
<circle cx="70" cy="63" r="1.2" fill="${C.ink}"/>
<circle cx="44" cy="76" r="2" fill="${C.green}"/>
<circle cx="84" cy="74" r="2.4" fill="${C.green}"/>
<circle cx="78" cy="86" r="1.6" fill="${C.green}"/>`;
}

/** Day 14 – Through the Red Sea: walls of water and a dry path. */
export function partedSea(): string {
  const wall = (s: 1 | -1) => {
    const x = (n: number) => f(64 + s * n);
    const sweep = s === 1 ? 0 : 1;
    return `
<path d="M${x(70)},6 L${x(70)},128 L${x(16)},128 C${x(14)},104 ${x(22)},70 ${x(20)},40 C${x(19)},30 ${x(26)},24 ${x(32)},28 C${x(24)},30 ${x(26)},38 ${x(30)},40 L${x(70)},40 Z" fill="${C.lapis}" ${ink(1.8)}/>
<path d="M${x(26)},56 C${x(30)},70 ${x(24)},90 ${x(26)},110 M${x(38)},50 C${x(42)},70 ${x(36)},92 ${x(38)},118 M${x(50)},46 C${x(54)},70 ${x(48)},96 ${x(50)},124" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M${x(32)},28 a4,4 0 1 ${sweep} ${s * -4},6" fill="none" stroke="${C.white}" stroke-width="2.2" stroke-linecap="round"/>`;
  };
  return `
<rect x="0" y="0" width="128" height="128" fill="${C.sky}" opacity="0.45"/>
<path d="M58,40 L70,40 L82,128 L46,128 Z" fill="#e8d3a2" ${ink(1.6)}/>
<path d="M60,58 L68,58 M58,78 L70,78 M55,100 L73,100" stroke="${C.wood}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
${wall(-1)}${wall(1)}
<path d="M44,40 Q64,10 84,40" fill="${C.goldLight}" opacity="0.9"/>
<path d="M64,6 C70,14 70,26 64,38 C58,26 58,14 64,6 Z" fill="${C.orange}" ${ink(1.6)}/>
<path d="M64,16 C67,22 67,28 64,34 C61,28 61,22 64,16 Z" fill="${C.sunGold}"/>`;
}

/** Day 15 – Water from the rock: Moses' staff striking the rock. */
export function staff(): string {
  return `
<path d="M14,100 L20,56 Q26,40 44,38 L70,36 Q92,38 98,56 L104,100 Z" fill="${C.stone}" ${ink()}/>
<path d="M30,60 L44,56 M80,52 L92,62 M26,84 L38,80 M88,86 L98,82" stroke="${C.stoneDark}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M60,58 L66,58 L64,72 Z" fill="${C.ink}"/>
<path d="M62,66 C60,80 52,90 44,100 L84,100 C76,90 68,80 66,66 Z" fill="${C.sky}" ${ink(1.6)}/>
<path d="M64,70 C63,82 60,90 56,98 M66,72 C68,84 72,92 76,98" fill="none" stroke="${C.white}" stroke-width="1.6" stroke-linecap="round"/>
${water(100, C.lapis)}
<path d="M28,110 q5,-3 10,0 M86,112 q5,-3 10,0" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>
${rod('M90,18 L66,62', C.brown, 4.5)}
${rod('M90,18 Q96,10 104,14 Q108,20 102,24', C.brown, 4.5)}
<path d="M60,54 l-6,-4 M58,60 l-8,0 M72,52 l4,-6" stroke="${C.sunGold}" stroke-width="2" stroke-linecap="round"/>`;
}

/** Day 16 – The Commandments: two stone tablets. */
export function tablets(): string {
  const tablet = (x: number) => {
    const lines = range(5)
      .map((i) => `<line x1="${x + 6}" y1="${60 + i * 9}" x2="${x + 22 - (i % 2) * 5}" y2="${60 + i * 9}" stroke="${C.goldDeep}" stroke-width="2.4" stroke-linecap="round"/>`)
      .join('');
    return `<path d="M${x},104 L${x},44 Q${x},30 ${x + 14},30 Q${x + 28},30 ${x + 28},44 L${x + 28},104 Z" fill="${C.stone}" ${ink()}/>
<path d="M${x + 4},100 L${x + 4},45 Q${x + 4},34 ${x + 14},34" fill="none" stroke="#c4b9a6" stroke-width="2" stroke-linecap="round"/>
${lines}`;
  };
  const rays = range(11)
    .map((i) => {
      const [x, y] = polar(64, 64, 60, -75 + i * 15);
      return `<line x1="64" y1="64" x2="${x}" y2="${y}" stroke="${C.sunGold}" stroke-width="2.2" opacity="0.55"/>`;
    })
    .join('');
  return `
<circle cx="64" cy="60" r="48" fill="${C.goldLight}" opacity="0.5"/>
${rays}
${tablet(33)}${tablet(67)}
<path d="M${chordX(106)[0]},108 Q64,100 ${chordX(106)[1]},108 L120,128 L8,128 Z" fill="${C.stoneDark}" ${ink(1.6)}/>`;
}

/** Day 17 – Ruth: a sheaf of wheat. */
export function wheat(): string {
  const stalks = range(9)
    .map((i) => {
      const t = (i - 4) / 4; // -1 … 1
      const top: [number, number] = [f(64 + t * 34), f(34 - (1 - Math.abs(t)) * 10 + Math.abs(t) * 6)];
      return { t, top };
    })
    .map(({ t, top }) => {
      const stem = `M${f(64 + t * 4)},104 Q${f(64 + t * 6)},76 ${top[0]},${top[1] + 14}`;
      const grains = range(5)
        .map((k) => {
          const y = top[1] + k * 4.4;
          const ang = t * 30;
          return `<ellipse cx="${f(top[0] - 3)}" cy="${f(y)}" rx="2.4" ry="4.2" transform="rotate(${f(ang - 25)} ${f(top[0] - 3)} ${f(y)})" fill="${C.sunGold}" ${ink(1)}/>
<ellipse cx="${f(top[0] + 3)}" cy="${f(y)}" rx="2.4" ry="4.2" transform="rotate(${f(ang + 25)} ${f(top[0] + 3)} ${f(y)})" fill="${C.sunGold}" ${ink(1)}/>`;
        })
        .join('');
      return `<path d="${stem}" fill="none" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round"/><path d="${stem}" fill="none" stroke="#c99a3a" stroke-width="1.6" stroke-linecap="round"/>${grains}
<path d="M${top[0]},${top[1] - 3} L${f(top[0] + t * 3)},${top[1] - 12}" stroke="${C.goldDeep}" stroke-width="1.2" stroke-linecap="round"/>`;
    })
    .join('');
  return `
<path d="M${chordX(104)[0]},104 Q64,98 ${chordX(104)[1]},104 L120,128 L8,128 Z" fill="#d9b86a" ${ink(1.6)}/>
${stalks}
<path d="M50,74 Q64,80 78,74 L78,84 Q64,90 50,84 Z" fill="${C.cinnabar}" ${ink(1.8)}/>
<path d="M60,86 L54,98 M68,86 L74,98" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
<path d="M60,86 L54,98 M68,86 L74,98" fill="none" stroke="${C.cinnabar}" stroke-width="2.6" stroke-linecap="round"/>`;
}

/** Day 18 – Samuel's birth and Hannah's song ("my horn is exalted"): the horn of oil. */
export function horn(): string {
  // A ram's horn curving up from a wide golden mouth (lower left) to a capped tip (upper right).
  const outline = 'M26,92 C20,64 36,38 64,30 C82,25 96,28 102,18 L110,26 C104,40 88,46 74,50 C56,56 46,72 50,94 Z';
  const ridges = [
    [33, 70, 50, 74],
    [40, 54, 56, 63],
    [52, 41, 64, 54],
    [66, 33, 74, 48],
    [80, 29, 86, 44],
    [92, 26, 96, 38],
  ]
    .map(([x1, y1, x2, y2]) => `<path d="M${x1},${y1} Q${(x1 + x2) / 2 + 3},${(y1 + y2) / 2 - 3} ${x2},${y2}" fill="none" stroke="${C.brown}" stroke-width="1.8" stroke-linecap="round"/>`)
    .join('');
  return `
<circle cx="64" cy="64" r="48" fill="${C.goldLight}" opacity="0.45"/>
<path d="${outline}" fill="#d9a85a" ${ink()}/>
<path d="M30,88 C26,66 38,46 58,38" fill="none" stroke="#f1d39a" stroke-width="4" stroke-linecap="round"/>
${ridges}
<path d="M102,18 L110,26 L116,16 Z" fill="${C.gold}" ${ink(1.6)}/>
<ellipse cx="38" cy="93" rx="12.5" ry="4.5" fill="${C.ink}"/>
<path d="M25,92 L51,94 L48,102 L28,100 Z" fill="${C.gold}" ${ink(1.8)}/>
<path d="M30,97 L46,98" stroke="${C.goldDeep}" stroke-width="1.4"/>
<path d="M38,104 C34,110 34,115 38,117 C42,115 42,110 38,104 Z" fill="${C.sunGold}" ${ink(1.4)}/>
<path d="M70,78 l2,-5 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 Z M88,64 l1.4,-3.4 l1.4,3.4 l3.4,1.4 l-3.4,1.4 l-1.4,3.4 l-1.4,-3.4 l-3.4,-1.4 Z" fill="${C.sunGold}"/>`;
}

/** Day 19 – Samuel and Eli: the lamp of God that had not yet gone out. */
export function lamp(): string {
  return `
<circle cx="64" cy="46" r="40" fill="${C.goldLight}" opacity="0.55"/>
<circle cx="64" cy="46" r="24" fill="${C.goldLight}" opacity="0.8"/>
<path d="M64,20 C72,32 76,42 70,52 C68,56 60,56 58,52 C52,42 56,32 64,20 Z" fill="${C.orange}" ${ink(1.8)}/>
<path d="M64,32 C68,40 70,46 66,52 L62,52 C58,46 60,40 64,32 Z" fill="${C.sunGold}"/>
<path d="M64,42 C66,46 66,50 64,52 C62,50 62,46 64,42 Z" fill="${C.goldLight}"/>
<path d="M58,56 L70,56 L68,62 L60,62 Z" fill="${C.ink}"/>
<path d="M60,60 C76,56 94,62 98,72 C100,80 90,86 72,88 C56,90 38,86 32,80 C26,74 30,66 40,66 C48,66 52,62 60,60 Z" fill="${C.wood}" ${ink()}/>
<path d="M98,72 C108,70 112,78 106,84 C102,88 96,84 94,82" fill="none" ${ink(5)}/>
<path d="M98,72 C108,70 112,78 106,84 C102,88 96,84 94,82" fill="none" stroke="${C.wood}" stroke-width="2.6" stroke-linecap="round"/>
<ellipse cx="76" cy="70" rx="9" ry="3.5" fill="${C.ink}"/>
<path d="M40,76 Q64,82 92,76" fill="none" stroke="${C.cinnabar}" stroke-width="2" stroke-linecap="round"/>
<path d="M48,90 L80,90 L76,98 L52,98 Z" fill="${C.brown}" ${ink(1.8)}/>
<path d="M${chordX(98)[0]},98 L${chordX(98)[1]},98 L120,128 L8,128 Z" fill="${C.brown}" opacity="0.35"/>
<line x1="${chordX(98)[0]}" y1="98" x2="${chordX(98)[1]}" y2="98" ${ink(1.6)}/>`;
}

/** Day 20 – David anointed: the shepherd boy's sheep. */
export function sheep(): string {
  const [gx1, gx2] = chordX(98);
  const fleece = [
    [44, 64, 11],
    [58, 58, 12],
    [74, 58, 12],
    [88, 64, 11],
    [92, 78, 10],
    [78, 84, 12],
    [62, 86, 12],
    [46, 80, 11],
    [66, 70, 16],
  ]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.white}" ${ink(1.6)}/>`)
    .join('');
  return `
<path d="M${gx1},98 Q64,90 ${gx2},98 L120,128 L8,128 Z" fill="${C.greenLight}" ${ink(1.6)}/>
<path d="M48,90 L48,106 M58,92 L58,108 M78,92 L78,108 M88,88 L88,104" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
${fleece}
<circle cx="66" cy="70" r="14" fill="${C.white}"/>
<path d="M28,58 C22,58 20,66 22,74 C24,82 34,84 38,78 C42,72 40,60 28,58 Z" fill="#3b2a20" ${ink(1.8)}/>
<path d="M28,62 C20,58 14,60 12,64 C16,68 22,68 26,66 Z" fill="#3b2a20" ${ink(1.6)}/>
<path d="M36,62 C42,58 46,58 48,62 C44,66 40,66 36,66 Z" fill="#3b2a20" ${ink(1.6)}/>
<circle cx="32" cy="62" r="5" fill="${C.white}" ${ink(1.4)}/>
<circle cx="27" cy="69" r="1.8" fill="${C.white}"/>
<circle cx="35" cy="70" r="1.8" fill="${C.white}"/>
<path d="M29,78 Q31,80 33,78" fill="none" stroke="${C.white}" stroke-width="1.2" stroke-linecap="round"/>`;
}
