/** Symbols for the Twelve Days of Christmas: the Nativity to John the Baptist. */
import { C, chordX, f, ink, polar, star } from './frame';
import { face, ground, halo, rod } from './batch4';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Night sky over the whole medallion, with a few small stars. */
const night = (dots: [number, number][] = []) =>
  `<circle cx="64" cy="64" r="56" fill="${C.lapisDeep}"/>` +
  dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${C.goldLight}"/>`).join('');

/** An eight-pointed star (the Nativity star of the icons). */
const nativityStar = (cx: number, cy: number, r: number) =>
  `<polygon points="${star(cx, cy, r, r * 0.4, 8)}" fill="${C.goldLight}" ${ink(1.2)}/>` +
  `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.3)}" fill="${C.sunGold}"/>`;

/** A cruciform halo (the halo of Christ): gold disc with the arms of the cross. */
const crossHalo = (cx: number, cy: number, r: number) => {
  const arm = (deg: number) => {
    const [x1, y1] = polar(cx, cy, r * 0.62, deg - 14);
    const [x2, y2] = polar(cx, cy, r - 1, deg - 10);
    const [x3, y3] = polar(cx, cy, r - 1, deg + 10);
    const [x4, y4] = polar(cx, cy, r * 0.62, deg + 14);
    return `<polygon points="${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}" fill="${C.cinnabar}"/>`;
  };
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.gold}" ${ink(1.6)}/>${arm(0)}${arm(-90)}${arm(90)}`;
};

/** IC XC drawn with strokes (no font needed), centred on (cx, cy), letters h tall, with titlo bars. */
const icxc = (cx: number, cy: number, h: number, color: string) => {
  const w = h * 0.55; // width of C and X
  const sp = h * 0.22; // space between letters
  const gap = h * 0.6; // space between the two words
  const t = cy - h / 2;
  const b = cy + h / 2;
  const total = sp + w + gap + w + sp + w; // I is a single stroke
  const l = cx - total / 2;
  const I = (x: number) => `M${f(x)},${f(t)} L${f(x)},${f(b)}`;
  const Cc = (x: number) => `M${f(x + w)},${f(t + h * 0.12)} C${f(x - w * 0.35)},${f(t - h * 0.08)} ${f(x - w * 0.35)},${f(b + h * 0.08)} ${f(x + w)},${f(b - h * 0.12)}`;
  const X = (x: number) => `M${f(x)},${f(t)} L${f(x + w)},${f(b)} M${f(x + w)},${f(t)} L${f(x)},${f(b)}`;
  const c1 = l + sp;
  const x2 = c1 + w + gap;
  const c2 = x2 + w + sp;
  const bar = (x1: number, x2: number) => `M${f(x1)},${f(t - h * 0.22)} L${f(x2)},${f(t - h * 0.22)}`;
  const d = `${I(l)} ${Cc(c1)} ${X(x2)} ${Cc(c2)} ${bar(l - 1, c1 + w + 1)} ${bar(x2 - 1, c2 + w + 1)}`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(h * 0.15)}" stroke-linecap="round"/>`;
};

/** Christmas 1 – The Nativity: the Christ Child in swaddling clothes, in the manger in the cave. */
export function infant(): string {
  const bands = [
    'M48,74 Q60,70 80,80',
    'M46,82 Q62,76 82,88',
    'M48,90 Q64,84 80,94',
  ]
    .map((d) => `<path d="${d}" fill="none" stroke="${C.stoneDark}" stroke-width="1.6" stroke-linecap="round"/>`)
    .join('');
  return `
<rect x="0" y="0" width="128" height="128" fill="${C.goldLight}" opacity="0.5"/>
<path d="M${chordX(110)[0]},128 L14,60 Q22,18 64,14 Q106,18 114,60 L${chordX(110)[1]},128 Z" fill="${C.stoneDark}" ${ink()}/>
<path d="M28,128 L28,76 Q30,38 64,36 Q98,38 100,76 L100,128 Z" fill="#1f1712" ${ink(1.8)}/>
<path d="M64,0 L64,40 M60,0 L50,40 M68,0 L78,40" stroke="${C.goldLight}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
<polygon points="${star(64, 10, 8, 3, 8)}" fill="${C.goldLight}" ${ink(1)}/>
<path d="M30,98 L98,98 L94,114 L34,114 Z" fill="${C.stone}" ${ink()}/>
<path d="M34,104 L94,104" stroke="${C.stoneDark}" stroke-width="1.4"/>
<path d="M40,96 C38,84 46,70 58,68 C72,66 86,80 90,96 Z" fill="${C.white}" ${ink(1.8)}/>
${bands}
${crossHalo(46, 66, 14)}
<g transform="translate(46 67) scale(0.68) translate(-64 -46)">${face(64, 46, 0.5)}</g>`;
}

/** Christmas 2 – The Light of the World: radiant light shining in the darkness. */
export function radiantLight(): string {
  const rays = range(24)
    .map((i) => {
      const deg = i * 15;
      const long = i % 2 === 0;
      const tip = polar(64, 64, long ? 54 : 40, deg);
      const a = polar(64, 64, 20, deg - (long ? 5 : 4));
      const b = polar(64, 64, 20, deg + (long ? 5 : 4));
      return `<polygon points="${a} ${tip} ${b}" fill="${long ? C.goldLight : C.sunGold}" opacity="${long ? 1 : 0.85}"/>`;
    })
    .join('');
  return `
<circle cx="64" cy="64" r="56" fill="#0e1530"/>
<circle cx="64" cy="64" r="50" fill="${C.lapisDeep}"/>
<circle cx="64" cy="64" r="40" fill="${C.lapis}" opacity="0.7"/>
${rays}
<circle cx="64" cy="64" r="22" fill="${C.goldLight}" ${ink(1.6)}/>
<circle cx="64" cy="64" r="16" fill="${C.white}"/>
<path d="M64,52 L64,76 M52,64 L76,64" stroke="${C.sunGold}" stroke-width="3.4" stroke-linecap="round"/>`;
}

/** Christmas 3 – The angels' announcement: an angel with a trumpet. */
export function angelTrumpet(): string {
  const wing = (s: 1 | -1) => {
    const x = (n: number) => f(56 + s * n);
    return `<path d="M${x(8)},70 C${x(18)},46 ${x(30)},34 ${x(46)},30 C${x(42)},50 ${x(38)},70 ${x(30)},88 C${x(22)},94 ${x(14)},92 ${x(8)},86 Z" fill="${C.goldLight}" ${ink(1.8)}/>
<path d="M${x(14)},74 C${x(22)},58 ${x(30)},48 ${x(40)},38" fill="none" stroke="${C.gold}" stroke-width="1.4"/>`;
  };
  return `
${night([
  [24, 34],
  [100, 24],
  [108, 50],
  [30, 100],
  [98, 104],
])}
${wing(-1)}${wing(1)}
${halo(56, 50, 19)}
<path d="M24,128 C24,96 36,76 56,74 C76,76 88,96 88,128 Z" fill="${C.white}" ${ink()}/>
<path d="M30,128 C34,104 42,90 56,86 C52,100 50,114 50,128 Z" fill="${C.lapis}" ${ink(1.8)}/>
<path d="M46,40 C46,30 66,30 66,40 C68,46 68,52 64,56 L48,56 C44,52 44,46 46,40 Z" fill="${C.goldDeep}" ${ink(1.6)}/>
${face(56, 52, 1.2)}
<path d="M64,62 L102,32" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
<path d="M64,62 L102,32" stroke="${C.orange}" stroke-width="4.6" stroke-linecap="round"/>
<path d="M98,36 L108,14 C116,18 120,26 120,34 Z" fill="${C.orange}" ${ink(2)}/>
<path d="M108,14 C116,18 120,26 120,34" fill="none" stroke="${C.sunGold}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M76,58 C80,54 84,54 86,58 C84,62 80,62 76,58 Z" fill="${C.skin}" ${ink(1.4)}/>
<path d="M118,10 l4,-3 M120,20 l6,0 M114,4 l2,-4" stroke="${C.goldLight}" stroke-width="1.8" stroke-linecap="round"/>`;
}

/** A shepherd's head: face, short dark hair and beard. */
const shepherdHead = (cx: number, cy: number, look: number) => `
<path d="M${cx - 10},${cy - 2} C${cx - 11},${cy - 14} ${cx + 11},${cy - 14} ${cx + 10},${cy - 2} Z" fill="${C.brown}" ${ink(1.6)}/>
${face(cx, cy, look)}
<path d="M${cx - 9},${cy + 2} C${cx - 8},${cy + 12} ${cx - 4},${cy + 14} ${cx},${cy + 14} C${cx + 4},${cy + 14} ${cx + 8},${cy + 12} ${cx + 9},${cy + 2} C${cx + 6},${cy + 7} ${cx - 6},${cy + 7} ${cx - 9},${cy + 2} Z" fill="${C.brown}" ${ink(1.4)}/>`;

/** A sheepskin cloak over the shoulders, centred on the neck at (cx, cy). */
const fleece = (cx: number, cy: number) => {
  const curls = [
    [-12, 4], [-4, 2], [4, 2], [12, 4], [-15, 11], [-8, 9], [0, 8], [8, 9], [15, 11], [-11, 16], [11, 16],
  ]
    .map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="3.6" fill="#f4ecdc" ${ink(1.1)}/>`)
    .join('');
  return `<path d="M${cx - 18},${cy + 20} C${cx - 20},${cy + 6} ${cx - 12},${cy - 2} ${cx},${cy - 2} C${cx + 12},${cy - 2} ${cx + 20},${cy + 6} ${cx + 18},${cy + 20} Z" fill="#f4ecdc" ${ink(1.6)}/>${curls}`;
};

/** Christmas 4 – "Let us go to Bethlehem": a standing shepherd with his staff. */
export function shepherdStanding(): string {
  return `
<circle cx="64" cy="64" r="56" fill="${C.sky}" opacity="0.4"/>
<polygon points="${star(30, 30, 7, 2.6, 8)}" fill="${C.goldLight}" ${ink(1)}/>
${ground(108, C.greenLight, 6)}
<path d="M52,104 L50,120 M66,104 L68,120" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
<path d="M52,104 L50,120 M66,104 L68,120" stroke="${C.skin}" stroke-width="4" stroke-linecap="round"/>
<path d="M44,120 L54,120 M64,120 L74,120" stroke="${C.brown}" stroke-width="4" stroke-linecap="round"/>
<path d="M40,106 C38,80 44,58 59,56 C74,58 80,80 78,106 Z" fill="#c07a3a" ${ink()}/>
${fleece(59, 58)}
<path d="M44,90 L76,90" stroke="${C.brown}" stroke-width="2.4"/>
${shepherdHead(59, 40, 1)}
${rod('M86,120 L82,32', C.wood, 3.2)}
${rod('M82,32 C80,20 92,16 94,26', C.wood, 3.2)}
<path d="M76,74 C80,70 86,70 88,74 C86,78 80,78 76,74 Z" fill="${C.skin}" ${ink(1.4)}/>`;
}

/** Christmas 5 – The shepherds at the manger: a shepherd kneeling in prayer before the light. */
export function shepherdKneeling(): string {
  const limb = (d: string, color: string, w = 4) =>
    `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `
<circle cx="64" cy="64" r="56" fill="${C.goldLight}" opacity="0.45"/>
<path d="M104,0 L124,0 L96,128 L84,128 Z" fill="${C.goldLight}" opacity="0.9"/>
${ground(106, C.greenLight, 4)}
${rod('M16,110 L60,106', C.wood, 3)}
${rod('M16,110 C8,104 12,94 20,98', C.wood, 3)}
<!-- back leg: knee on the ground, shin trailing behind -->
${limb('M46,86 L44,104 L26,104', C.skin)}
<path d="M44,86 L50,86 L48,100 L42,100 Z" fill="#c07a3a" ${ink(1.6)}/>
<!-- front leg: knee raised, foot flat -->
${limb('M88,90 L88,104 L96,104', C.skin)}
<path d="M60,80 L90,82 Q94,88 90,94 L60,94 Z" fill="#c07a3a" ${ink(1.8)}/>
<path d="M40,92 C38,72 44,56 58,54 C72,56 76,72 74,92 Z" fill="#c07a3a" ${ink()}/>
<path d="M42,80 L74,80" stroke="${C.brown}" stroke-width="2.4"/>
${fleece(58, 56)}
${limb('M46,64 C52,72 58,72 62,68', '#c07a3a', 5)}
${limb('M70,64 C68,68 66,70 64,68', '#c07a3a', 5)}
<path d="M60,70 C60,62 64,58 68,60 C70,64 68,70 64,72 Z" fill="${C.skin}" ${ink(1.4)}/>
${shepherdHead(58, 38, 2)}`;
}

/** Christmas 6 – The star of Bethlehem, its beam pointing down to the place where the Child lay. */
export function starBethlehem(): string {
  return `
${night([
  [22, 40],
  [34, 22],
  [100, 30],
  [108, 60],
  [26, 70],
  [96, 82],
])}
<path d="M64,36 L48,100 L80,100 Z" fill="${C.goldLight}" opacity="0.3"/>
<path d="M64,40 L64,100" stroke="${C.goldLight}" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="64" cy="38" r="26" fill="${C.goldLight}" opacity="0.15"/>
${nativityStar(64, 38, 22)}
<path d="M${chordX(104)[0]},108 Q40,92 64,96 Q88,92 ${chordX(104)[1]},108 L120,128 L8,128 Z" fill="#2a2440" ${ink(1.6)}/>
<path d="M56,108 L56,100 Q56,94 64,94 Q72,94 72,100 L72,108 Z" fill="${C.sunGold}" ${ink(1.4)}/>`;
}

/** Christmas 7 – The wise men visit Herod: the king's palace. */
export function palace(): string {
  const crenels = (x: number, y: number, w: number, n: number) =>
    range(n)
      .map((i) => `<rect x="${f(x + (i * w) / n + w / n / 4)}" y="${y - 5}" width="${f(w / n / 2)}" height="5" fill="#d9c08a" ${ink(1.2)}/>`)
      .join('');
  const tower = (x: number, w: number, top: number) => `
${crenels(x, top, w, 3)}
<rect x="${x}" y="${top}" width="${w}" height="${108 - top}" fill="#d9c08a" ${ink(1.8)}/>
<path d="M${x + w / 2 - 3},${top + 14} L${x + w / 2 - 3},${top + 8} Q${x + w / 2},${top + 4} ${x + w / 2 + 3},${top + 8} L${x + w / 2 + 3},${top + 14} Z" fill="${C.ink}"/>`;
  return `
<rect x="0" y="0" width="128" height="128" fill="#e9a76a" opacity="0.5"/>
<circle cx="64" cy="40" r="40" fill="${C.goldLight}" opacity="0.5"/>
${ground(108, '#c9a46a', 0)}
${tower(16, 20, 40)}${tower(92, 20, 40)}
<rect x="34" y="58" width="60" height="50" fill="#e8d3a2" ${ink(2)}/>
${crenels(34, 58, 60, 7)}
<path d="M44,58 Q44,30 64,24 Q84,30 84,58 Z" fill="${C.sunGold}" ${ink(2)}/>
<path d="M52,50 Q54,34 64,28" fill="none" stroke="${C.goldLight}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M64,24 L64,14" ${ink(2)}/>
<circle cx="64" cy="13" r="3" fill="${C.sunGold}" ${ink(1.4)}/>
<path d="M54,108 L54,88 Q54,78 64,78 Q74,78 74,88 L74,108 Z" fill="${C.brown}" ${ink(1.8)}/>
<path d="M64,80 L64,108" stroke="${C.ink}" stroke-width="1.4"/>
${[40, 82]
  .map((x) => `<path d="M${x},80 L${x},72 Q${x + 3},68 ${x + 6},72 L${x + 6},80 Z" fill="${C.ink}"/>`)
  .join('')}
<rect x="34" y="62" width="60" height="4" fill="${C.cinnabar}" opacity="0.85"/>`;
}

/** Christmas 8 – The naming of Jesus: a banner bearing the Name. */
export function banner(): string {
  const flag = 'M40,28 L108,28 L96,50 L108,72 L40,72 Z';
  return `
<circle cx="64" cy="64" r="50" fill="${C.goldLight}" opacity="0.45"/>
<path d="${flag}" fill="${C.cinnabar}" ${ink()}/>
<path d="M44,32 L100,32 M44,68 L100,68" stroke="${C.sunGold}" stroke-width="1.6"/>
<path d="M40,72 L46,80 L58,72 Z" fill="#8a2722" ${ink(1.4)}/>
${icxc(74, 51, 16, C.goldLight)}
${rod('M38,122 L38,22', C.wood, 3.4)}
<path d="M38,6 L38,22 M32,12 L44,12" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
<path d="M38,6 L38,22 M32,12 L44,12" stroke="${C.sunGold}" stroke-width="3" stroke-linecap="round"/>`;
}

/** Christmas 9 – The visit of the wise men: gold, frankincense and myrrh. */
export function gifts(): string {
  return `
<circle cx="64" cy="64" r="56" fill="${C.violet}" opacity="0.25"/>
<polygon points="${star(64, 22, 9, 3.4, 8)}" fill="${C.goldLight}" ${ink(1.2)}/>
<path d="M${chordX(98)[0]},98 L${chordX(98)[1]},98 L120,128 L8,128 Z" fill="${C.cinnabar}" ${ink(1.6)}/>
<path d="M${chordX(104)[0] + 2},104 L${chordX(104)[1] - 2},104" stroke="${C.sunGold}" stroke-width="2" stroke-dasharray="3 3"/>
<!-- frankincense: a lidded censer-jar with smoke -->
<path d="M64,48 C60,42 66,38 62,32 M68,46 C72,40 66,36 70,30" fill="none" stroke="${C.stone}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M52,60 Q64,48 76,60 Z" fill="${C.gold}" ${ink(1.6)}/>
<circle cx="64" cy="52" r="2.6" fill="${C.sunGold}" ${ink(1.2)}/>
<path d="M50,60 L78,60 Q80,82 64,86 Q48,82 50,60 Z" fill="#cfd6dc" ${ink()}/>
<path d="M56,86 L72,86 L74,98 L54,98 Z" fill="#b4bcc4" ${ink(1.6)}/>
<path d="M54,68 L74,68" stroke="${C.lapis}" stroke-width="2"/>
<!-- gold: a jewelled casket -->
<path d="M18,74 Q30,64 42,74 Z" fill="${C.sunGold}" ${ink(1.6)}/>
<rect x="16" y="74" width="28" height="24" rx="2" fill="${C.sunGold}" ${ink()}/>
<rect x="16" y="80" width="28" height="4" fill="${C.goldDeep}" opacity="0.7"/>
<circle cx="30" cy="91" r="3" fill="${C.cinnabar}" ${ink(1.2)}/>
<!-- myrrh: a tall flask -->
<path d="M96,48 L104,48 L104,58 C114,62 116,78 112,90 L110,98 L90,98 L88,90 C84,78 86,62 96,58 Z" fill="${C.green}" ${ink()}/>
<rect x="94" y="42" width="12" height="7" rx="2" fill="${C.gold}" ${ink(1.4)}/>
<path d="M90,76 Q100,72 110,76" fill="none" stroke="${C.goldLight}" stroke-width="2"/>
<path d="M92,64 Q94,60 96,62" fill="none" stroke="${C.greenLight}" stroke-width="2" stroke-linecap="round"/>`;
}

/** Christmas 10 – The flight into Egypt: the sword of Herod. */
export function sword(): string {
  return `
<circle cx="64" cy="64" r="56" fill="${C.cinnabar}" opacity="0.15"/>
<path d="M58,40 L70,40 L70,104 L64,116 L58,104 Z" fill="#d7dbe0" ${ink()}/>
<path d="M64,42 L64,108" stroke="#a5adb6" stroke-width="2.4"/>
<path d="M60,46 L60,100" stroke="${C.white}" stroke-width="1.6" stroke-linecap="round"/>
<rect x="38" y="32" width="52" height="9" rx="4.5" fill="${C.sunGold}" ${ink(1.8)}/>
<circle cx="38" cy="36.5" r="5.5" fill="${C.sunGold}" ${ink(1.6)}/>
<circle cx="90" cy="36.5" r="5.5" fill="${C.sunGold}" ${ink(1.6)}/>
<rect x="59" y="12" width="10" height="20" rx="2" fill="${C.brown}" ${ink(1.8)}/>
<path d="M59,18 L69,16 M59,24 L69,22 M59,30 L69,28" stroke="${C.wood}" stroke-width="1.6"/>
<circle cx="64" cy="10" r="5.5" fill="${C.sunGold}" ${ink(1.6)}/>
<circle cx="64" cy="36.5" r="2.6" fill="${C.cinnabar}"/>`;
}

/** Christmas 11 – The Song of Zechariah ("the dayspring from on high"): a dove descending in light. */
export function dove(): string {
  // Seen from above as it descends, head down: as the Holy Spirit is shown in icons.
  const rays = range(9)
    .map((i) => {
      const [x, y] = polar(64, 8, 120, 140 + i * 10);
      return `<line x1="64" y1="8" x2="${x}" y2="${y}" stroke="${C.sunGold}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`;
    })
    .join('');
  const feathers = (s: 1 | -1) => {
    const x = (n: number) => f(64 + s * n);
    return range(4)
      .map((i) => `<path d="M${x(14 + i * 9)},${48 + i * 3} L${x(18 + i * 9)},${62 - i * 2}" stroke="${C.stone}" stroke-width="1.2" stroke-linecap="round"/>`)
      .join('');
  };
  return `
<circle cx="64" cy="64" r="56" fill="${C.sky}" opacity="0.45"/>
<circle cx="64" cy="8" r="34" fill="${C.goldLight}"/>
${rays}
<path d="M56,34 L64,14 L72,34 Q64,38 56,34 Z" fill="${C.white}" ${ink(1.8)}/>
<path d="M60,34 L62,20 M68,34 L66,20" stroke="${C.stone}" stroke-width="1"/>
<path d="M58,46 C44,34 26,32 12,40 C20,52 36,62 56,64 Z" fill="${C.white}" ${ink(1.8)}/>
<path d="M70,46 C84,34 102,32 116,40 C108,52 92,62 72,64 Z" fill="${C.white}" ${ink(1.8)}/>
${feathers(-1)}${feathers(1)}
<path d="M64,32 C72,32 76,42 75,54 C74,66 70,74 64,78 C58,74 54,66 53,54 C52,42 56,32 64,32 Z" fill="${C.white}" ${ink()}/>
<circle cx="64" cy="82" r="7.5" fill="${C.white}" ${ink(1.8)}/>
<path d="M61,88 L64,96 L67,88 Z" fill="${C.orange}" ${ink(1.2)}/>
<circle cx="59.5" cy="83" r="1.3" fill="${C.ink}"/>
<circle cx="68.5" cy="83" r="1.3" fill="${C.ink}"/>
<path d="M44,104 l2,-5 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 Z M82,110 l1.4,-3.4 l1.4,3.4 l3.4,1.4 l-3.4,1.4 l-1.4,3.4 l-1.4,-3.4 l-3.4,-1.4 Z" fill="${C.sunGold}"/>`;
}

/** Christmas 12 – John the Baptist ("whose sandal I am not worthy to untie"): a sandal by the Jordan. */
export function sandal(): string {
  // Seen from above: a leather sole with crossed straps, lying on the river bank.
  const [wx1, wx2] = chordX(30);
  let waves = `M${wx1 - 4},30`;
  for (let x = wx1 - 4; x < wx2 + 4; x += 16) waves += ` q4,-4 8,0 t8,0`;
  const sole = 'M64,24 C78,24 84,36 82,50 C80,62 78,70 80,82 C82,96 78,108 64,110 C50,108 46,96 48,82 C50,70 48,62 46,50 C44,36 50,24 64,24 Z';
  const strap = (d: string) =>
    `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.cinnabar}" stroke-width="5" stroke-linecap="round"/>`;
  return `
<rect x="0" y="0" width="128" height="128" fill="#e3cf9c"/>
<path d="${waves} L${wx2 + 12},0 L${wx1 - 12},0 Z" fill="${C.lapis}" ${ink(1.6)}/>
<path d="M30,18 q6,-3 12,0 M80,14 q6,-3 12,0" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M22,96 q3,-2 6,0 M98,70 q3,-2 6,0 M104,104 q3,-2 6,0 M20,60 q3,-2 6,0" fill="none" stroke="#b89a5e" stroke-width="1.6" stroke-linecap="round"/>
<path d="${sole}" fill="${C.brown}" ${ink(2.2)}/>
<path d="M64,30 C74,30 78,40 76,50 C74,62 72,72 74,82 C76,94 72,102 64,104 C56,102 52,94 54,82 C56,72 54,62 52,50 C50,40 54,30 64,30 Z" fill="${C.wood}"/>
${strap('M46,52 L82,64')}
${strap('M82,52 L46,64')}
${strap('M48,84 L80,84')}
${strap('M64,32 L64,46')}
<circle cx="64" cy="58" r="4" fill="${C.sunGold}" ${ink(1.4)}/>
<path d="M82,64 C94,70 100,80 106,78" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
<path d="M82,64 C94,70 100,80 106,78" fill="none" stroke="${C.cinnabar}" stroke-width="2.4" stroke-linecap="round"/>`;
}
