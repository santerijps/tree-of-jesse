/** Symbols for days 31–40: the Three Youths to the journey to Bethlehem. */
import { C, chordX, f, ink, polar, star } from './frame';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** A thick ink line with a coloured core (chains, staffs, poles). */
export const rod = (d: string, color: string, width = 4) =>
  `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${width + 3}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Ground filling the bottom of the medallion from y down, with a gentle hump. */
export const ground = (y: number, color: string, hump = 8) => {
  const [x1, x2] = chordX(y);
  return `<path d="M${x1},${y} Q64,${y - hump} ${x2},${y} L120,128 L8,128 Z" fill="${color}" ${ink(1.6)}/>`;
};

/** A flame with a gold core, its base centred on (x, y). */
export const flame = (x: number, y: number, w: number, h: number) => `
<path d="M${x},${y - h} C${x + w * 0.5},${y - h * 0.6} ${x + w},${y - h * 0.4} ${x + w * 0.8},${y - h * 0.12} C${x + w * 0.6},${y} ${x - w * 0.6},${y} ${x - w * 0.8},${y - h * 0.12} C${x - w},${y - h * 0.4} ${x - w * 0.5},${y - h * 0.6} ${x},${y - h} Z" fill="${C.orange}" ${ink(1.6)}/>
<path d="M${x},${y - h * 0.62} C${x + w * 0.35},${y - h * 0.4} ${x + w * 0.55},${y - h * 0.25} ${x + w * 0.4},${y - h * 0.08} C${x + w * 0.2},${y} ${x - w * 0.2},${y} ${x - w * 0.4},${y - h * 0.08} C${x - w * 0.55},${y - h * 0.25} ${x - w * 0.35},${y - h * 0.4} ${x},${y - h * 0.62} Z" fill="${C.sunGold}"/>`;

/** An icon-style halo: gold disc with an ink ring and a lighter inner ring. */
export const halo = (cx: number, cy: number, r: number) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.gold}" ${ink(1.8)}/><circle cx="${cx}" cy="${cy}" r="${r - 3.5}" fill="none" stroke="${C.goldLight}" stroke-width="1.4"/>`;

/** A calm icon face: oval, long nose, small mouth, almond eyes looking slightly aside. */
export const face = (cx: number, cy: number, look = 0) => `
<ellipse cx="${cx}" cy="${cy}" rx="9.5" ry="11.5" fill="${C.skin}" ${ink(1.6)}/>
<path d="M${cx - 6.5},${cy - 3.5} Q${cx - 4},${cy - 5.5} ${cx - 1.5},${cy - 3.5} M${cx + 1.5},${cy - 3.5} Q${cx + 4},${cy - 5.5} ${cx + 6.5},${cy - 3.5}" fill="none" stroke="${C.brown}" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="${cx - 4 + look}" cy="${cy - 1}" rx="1.3" ry="1.1" fill="${C.ink}"/>
<ellipse cx="${cx + 4 + look}" cy="${cy - 1}" rx="1.3" ry="1.1" fill="${C.ink}"/>
<path d="M${cx},${cy - 2} L${cx - 1},${cy + 4} L${cx + 1},${cy + 4.5}" fill="none" stroke="${C.brown}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M${cx - 2.2},${cy + 7.2} Q${cx},${cy + 8.2} ${cx + 2.2},${cy + 7.2}" fill="none" stroke="${C.cinnabar}" stroke-width="1.4" stroke-linecap="round"/>`;

/** Day 31 – The Three Holy Youths: three flames in the furnace, cooled by the angel's dew. */
export function flames(): string {
  const bricks = range(4)
    .flatMap((row) =>
      range(8).map((col) => {
        const x = 8 + col * 16 + (row % 2) * 8;
        const y = 24 + row * 10;
        return `<rect x="${x}" y="${y}" width="16" height="10" fill="${(row + col) % 3 ? '#9c5a3a' : '#8a4c30'}" stroke="${C.ink}" stroke-width="1.2"/>`;
      }),
    )
    .join('');
  const dew = [
    [40, 36],
    [64, 30],
    [88, 36],
    [52, 46],
    [76, 46],
  ]
    .map(([x, y]) => `<path d="M${x},${y - 4} C${x + 3},${y} ${x + 3},${y + 3} ${x},${y + 3} C${x - 3},${y + 3} ${x - 3},${y} ${x},${y - 4} Z" fill="${C.sky}" ${ink(1)}/>`)
    .join('');
  return `
<rect x="0" y="0" width="128" height="128" fill="#7a3a24"/>
${bricks}
<path d="M24,128 L24,72 Q24,46 64,46 Q104,46 104,72 L104,128 Z" fill="#3a1c12" ${ink(2)}/>
<path d="M30,128 L30,74 Q30,52 64,52 Q98,52 98,74 L98,128 Z" fill="${C.goldLight}" opacity="0.35"/>
${flame(44, 110, 13, 42)}${flame(84, 110, 13, 42)}${flame(64, 112, 15, 50)}
<path d="M20,112 L108,112 L108,128 L20,128 Z" fill="${C.stoneDark}" ${ink(1.6)}/>
<circle cx="64" cy="30" r="20" fill="${C.white}" opacity="0.35"/>
${dew}`;
}

/** Day 32 – God's dwelling: the Ark of the Covenant with its two cherubim. */
export function ark(): string {
  const cherub = (s: 1 | -1) => {
    const x = (n: number) => f(64 + s * n);
    return `<path d="M${x(6)},52 C${x(14)},30 ${x(30)},22 ${x(44)},26 C${x(36)},32 ${x(30)},40 ${x(28)},52 Z" fill="${C.sunGold}" ${ink(1.6)}/>
<path d="M${x(10)},48 C${x(18)},36 ${x(28)},30 ${x(38)},29 M${x(16)},50 C${x(22)},42 ${x(28)},38 ${x(34)},36" fill="none" stroke="${C.goldDeep}" stroke-width="1.2"/>
<circle cx="${x(24)}" cy="48" r="5.5" fill="${C.sunGold}" ${ink(1.4)}/>`;
  };
  return `
<circle cx="64" cy="44" r="40" fill="${C.goldLight}" opacity="0.6"/>
${ground(108, C.stone, 0)}
${cherub(-1)}${cherub(1)}
<rect x="26" y="52" width="76" height="8" rx="1.5" fill="${C.gold}" ${ink(1.8)}/>
<rect x="30" y="60" width="68" height="36" fill="${C.sunGold}" ${ink()}/>
<rect x="36" y="66" width="56" height="24" fill="none" stroke="${C.goldDeep}" stroke-width="1.6"/>
<polygon points="${star(64, 78, 6, 2.5, 4)}" fill="${C.goldDeep}"/>
${rod('M14,84 L114,84', C.wood, 3.4)}
<rect x="32" y="96" width="8" height="10" fill="${C.goldDeep}" ${ink(1.6)}/>
<rect x="88" y="96" width="8" height="10" fill="${C.goldDeep}" ${ink(1.6)}/>`;
}

/** Day 33 – Habakkuk: "God came from Teman, the Holy One from the shaded mountain" – a mountain with a cave. */
export function mountainCave(): string {
  const [gx1, gx2] = chordX(110);
  return `
<circle cx="64" cy="64" r="56" fill="${C.sky}" opacity="0.4"/>
<path d="M${f(chordX(64)[0])},128 L20,86 L34,62 L48,38 L58,26 Q64,20 70,26 L84,46 L96,62 L112,90 L${f(chordX(64)[1])},128 Z" fill="${C.stone}" ${ink()}/>
<path d="M58,26 L52,44 L60,52 L54,72 M70,26 L78,48 L72,62 L80,80 M34,62 L42,72 M96,62 L88,74" fill="none" stroke="${C.stoneDark}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M52,30 Q64,18 76,32 L70,26 Q64,20 58,26 Z" fill="${C.white}" opacity="0.8"/>
${[
  [30, 84, 7],
  [42, 76, 6],
  [90, 78, 6.5],
  [100, 90, 7],
  [26, 98, 6],
]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.green}" ${ink(1.4)}/>`)
  .join('')}
<path d="M46,110 L46,94 Q46,78 64,78 Q82,78 82,94 L82,110 Z" fill="#2b1d14" ${ink(2)}/>
<path d="M54,110 L54,98 Q54,88 64,88 Q74,88 74,98 L74,110 Z" fill="${C.sunGold}" opacity="0.55"/>
<polygon points="${star(64, 99, 5, 2, 8)}" fill="${C.goldLight}"/>
<path d="M${gx1},110 Q64,104 ${gx2},110 L120,128 L8,128 Z" fill="${C.greenLight}" ${ink(1.6)}/>`;
}

/** Day 34 – The Wisdom, Word and Power of God: the open book. */
export function openBook(): string {
  const lines = (x: number) =>
    range(6)
      .map((i) => `<line x1="${x}" y1="${54 + i * 7}" x2="${x + (i === 5 ? 14 : 24)}" y2="${f(54 + i * 7 + (x < 64 ? 1 : -1))}" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>`)
      .join('');
  const rays = range(9)
    .map((i) => {
      const [x, y] = polar(64, 46, 52, -80 + i * 20);
      return `<line x1="64" y1="46" x2="${x}" y2="${y}" stroke="${C.sunGold}" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>`;
    })
    .join('');
  return `
<circle cx="64" cy="46" r="44" fill="${C.goldLight}" opacity="0.6"/>
${rays}
<path d="M14,100 Q38,92 64,100 Q90,92 114,100 L114,106 Q90,98 64,106 Q38,98 14,106 Z" fill="${C.cinnabar}" ${ink(1.8)}/>
<path d="M20,50 Q42,42 64,52 L64,100 Q42,90 20,98 Z" fill="#fbf3de" ${ink()}/>
<path d="M108,50 Q86,42 64,52 L64,100 Q86,90 108,98 Z" fill="#f3e6c6" ${ink()}/>
${lines(30)}${lines(72)}
<path d="M38,32 L38,22 M33,27 L43,27" stroke="${C.cinnabar}" stroke-width="3" stroke-linecap="round"/>
<path d="M90,32 L90,22 M85,27 L95,27" stroke="${C.cinnabar}" stroke-width="3" stroke-linecap="round"/>
<path d="M64,52 L64,100" ${ink(1.6)}/>
<rect x="28" y="50" width="7" height="7" fill="${C.cinnabar}" opacity="0.85"/>`;
}

/** Day 35 – Bethlehem foretold: the star of David shining over the little town. */
export function starOfDavid(): string {
  const tri = (rot: number) =>
    range(3)
      .map((i) => polar(64, 50, 30, rot + i * 120).join(','))
      .join(' ');
  const rays = range(12)
    .map((i) => {
      const [x1, y1] = polar(64, 50, 34, i * 30 + 15);
      const [x2, y2] = polar(64, 50, 48, i * 30 + 15);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.goldLight}" stroke-width="2" stroke-linecap="round"/>`;
    })
    .join('');
  return `
<circle cx="64" cy="64" r="56" fill="${C.lapisDeep}"/>
<circle cx="64" cy="50" r="40" fill="${C.goldLight}" opacity="0.15"/>
${rays}
<polygon points="${tri(0)}" fill="${C.sunGold}" ${ink(1.8)}/>
<polygon points="${tri(180)}" fill="${C.sunGold}" ${ink(1.8)}/>
<polygon points="${tri(0)}" fill="none" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="64" cy="50" r="9" fill="${C.goldLight}"/>
<path d="M${chordX(100)[0]},104 L24,98 L30,92 L36,92 L36,86 L46,86 L46,94 L56,94 L58,84 L66,78 L74,84 L74,92 L84,92 L86,88 L96,88 L96,96 L104,96 L${chordX(100)[1]},102 L120,128 L8,128 Z" fill="#2a2440" ${ink(1.6)}/>
<rect x="64" y="86" width="3" height="4" fill="${C.sunGold}"/>
<rect x="40" y="90" width="3" height="3" fill="${C.sunGold}"/>
<rect x="89" y="92" width="3" height="3" fill="${C.sunGold}"/>`;
}

/** Day 36 – Zechariah in the temple: the censer. */
export function censer(): string {
  const smoke = `M64,26 C56,20 60,12 66,12 C74,12 74,4 68,0 M54,22 C46,16 50,6 44,2 M74,22 C84,16 80,8 88,4`;
  return `
<circle cx="64" cy="64" r="48" fill="${C.goldLight}" opacity="0.4"/>
<path d="${smoke}" fill="none" stroke="${C.stone}" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>
${rod('M64,14 L44,70 M64,14 L56,70 M64,14 L72,70 M64,14 L84,70', C.gold, 1.4)}
<circle cx="64" cy="12" r="5" fill="${C.gold}" ${ink(1.6)}/>
<path d="M46,56 Q64,46 82,56 L80,64 L48,64 Z" fill="${C.sunGold}" ${ink(1.8)}/>
<polygon points="${star(64, 50, 5, 2, 4)}" fill="${C.goldDeep}"/>
<path d="M40,66 L88,66 Q88,92 64,94 Q40,92 40,66 Z" fill="${C.sunGold}" ${ink()}/>
<rect x="38" y="64" width="52" height="6" rx="2" fill="${C.gold}" ${ink(1.6)}/>
<path d="M50,76 Q64,82 78,76" fill="none" stroke="${C.goldDeep}" stroke-width="1.6"/>
<circle cx="52" cy="84" r="2.4" fill="${C.cinnabar}" ${ink(1)}/>
<circle cx="64" cy="87" r="2.4" fill="${C.lapis}" ${ink(1)}/>
<circle cx="76" cy="84" r="2.4" fill="${C.cinnabar}" ${ink(1)}/>
<path d="M56,94 L72,94 L76,104 L52,104 Z" fill="${C.gold}" ${ink(1.8)}/>
<path d="M44,70 L40,74 M84,70 L88,74" stroke="${C.ink}" stroke-width="1.2"/>`;
}

/** Day 37 – The Annunciation: the Archangel Gabriel with his messenger's staff. */
export function angel(): string {
  const wing = (s: 1 | -1) => {
    const x = (n: number) => f(64 + s * n);
    return `<path d="M${x(10)},66 C${x(22)},40 ${x(36)},26 ${x(54)},22 C${x(50)},42 ${x(44)},64 ${x(36)},84 C${x(28)},92 ${x(18)},90 ${x(10)},84 Z" fill="${C.sunGold}" ${ink(1.8)}/>
<path d="M${x(16)},70 C${x(26)},52 ${x(36)},40 ${x(48)},30 M${x(20)},80 C${x(28)},66 ${x(36)},56 ${x(44)},46" fill="none" stroke="${C.goldDeep}" stroke-width="1.4"/>`;
  };
  return `
${wing(-1)}${wing(1)}
${halo(64, 44, 20)}
<path d="M30,128 C30,92 42,72 64,70 C86,72 98,92 98,128 Z" fill="${C.green}" ${ink()}/>
<path d="M40,128 C42,100 50,84 64,80 C70,90 76,104 78,128 Z" fill="${C.cinnabar}" ${ink(1.8)}/>
<path d="M64,80 C68,92 70,106 70,128" fill="none" stroke="${C.cinnabarLight}" stroke-width="1.6"/>
<path d="M52,34 C52,24 76,24 76,34 C78,40 78,48 74,52 L54,52 C50,48 50,40 52,34 Z" fill="${C.brown}" ${ink(1.6)}/>
${face(64, 46, -0.6)}
<path d="M54,38 Q64,30 74,38" fill="none" stroke="${C.lapis}" stroke-width="2.2" stroke-linecap="round"/>
${rod('M90,128 L106,24', C.cinnabar, 2)}
<path d="M106,24 C102,18 104,12 108,10 C112,12 112,18 106,24 Z" fill="${C.cinnabar}" ${ink(1.4)}/>
<path d="M84,104 C88,100 92,100 94,104 C92,108 88,108 84,104 Z" fill="${C.skin}" ${ink(1.4)}/>`;
}

/** Day 38 – The Visitation: the Theotokos, in her red maphorion with three stars. */
export function theotokos(): string {
  const starMark = (x: number, y: number) => `<polygon points="${star(x, y, 4, 1.4, 8)}" fill="${C.sunGold}"/>`;
  return `
<circle cx="64" cy="64" r="56" fill="${C.gold}" opacity="0.18"/>
${halo(64, 50, 32)}
<path d="M20,128 C20,96 30,72 40,56 C44,36 54,26 64,26 C74,26 84,36 88,56 C98,72 108,96 108,128 Z" fill="#7a2a22" ${ink(2)}/>
<path d="M50,128 C50,100 54,80 64,74 C74,80 78,100 78,128 Z" fill="${C.lapis}" ${ink(1.8)}/>
<path d="M48,56 C48,40 56,34 64,34 C72,34 80,40 80,56 C80,64 74,70 64,72 C54,70 48,64 48,56 Z" fill="${C.lapisDeep}" ${ink(1.6)}/>
${face(64, 52, 0.4)}
<path d="M40,56 C44,36 54,28 64,28 C74,28 84,36 88,56" fill="none" stroke="${C.sunGold}" stroke-width="2.2"/>
${starMark(64, 32)}${starMark(38, 80)}${starMark(90, 80)}
<path d="M30,120 C34,100 40,86 48,78 M98,120 C94,100 88,86 80,78" fill="none" stroke="${C.sunGold}" stroke-width="2" stroke-linecap="round"/>`;
}

/** Day 39 – Joseph the Betrothed: an elder with a white beard and a staff. */
export function joseph(): string {
  return `
${halo(60, 44, 21)}
<path d="M24,128 C24,96 36,74 60,70 C84,74 96,96 96,128 Z" fill="${C.green}" ${ink()}/>
<path d="M44,128 C46,100 52,82 66,76 C80,86 92,104 96,128 Z" fill="#b5873a" ${ink(1.8)}/>
<path d="M66,78 C74,90 82,104 86,128" fill="none" stroke="#d4a85a" stroke-width="1.6"/>
<path d="M48,38 C48,26 72,26 72,38 L72,44 L48,44 Z" fill="#e6e0d2" ${ink(1.6)}/>
${face(60, 46, 0.6)}
<path d="M50,50 C50,64 54,72 60,74 C66,72 70,64 70,50 C68,56 64,58 60,58 C56,58 52,56 50,50 Z" fill="#ece6d8" ${ink(1.6)}/>
<path d="M56,54.5 Q60,52.5 64,54.5" fill="none" stroke="${C.stoneDark}" stroke-width="1.2" stroke-linecap="round"/>
<path d="M56,62 L58,70 M64,62 L62,70" stroke="#c8bfae" stroke-width="1.1" stroke-linecap="round"/>
${rod('M98,128 L94,22', C.wood, 3.4)}
<path d="M94,22 Q96,12 104,14" fill="none" stroke="${C.ink}" stroke-width="6.4" stroke-linecap="round"/>
<path d="M94,22 Q96,12 104,14" fill="none" stroke="${C.wood}" stroke-width="3.4" stroke-linecap="round"/>
<path d="M88,92 C92,88 98,88 100,92 C98,98 92,98 88,92 Z" fill="${C.skin}" ${ink(1.4)}/>`;
}

/** Day 40 – The journey to Bethlehem: the manger awaiting the Child. */
export function manger(): string {
  const hay = range(12)
    .map((i) => {
      const x = 32 + i * 5.6;
      const [dx, dy] = [((i * 7) % 5) - 2, ((i * 3) % 4) + 2];
      return `<path d="M${f(x)},64 L${f(x + dx * 2)},${56 - dy}" stroke="#c99a3a" stroke-width="2" stroke-linecap="round"/>`;
    })
    .join('');
  return `
<circle cx="64" cy="64" r="56" fill="${C.lapisDeep}" opacity="0.9"/>
<path d="M64,18 L30,64 L98,64 Z" fill="${C.goldLight}" opacity="0.25"/>
<polygon points="${star(64, 18, 9, 3.4, 8)}" fill="${C.goldLight}" ${ink(1.2)}/>
${ground(98, C.brown, 4)}
<path d="M30,60 Q64,52 98,60 L96,66 L32,66 Z" fill="#e8c766" ${ink(1.6)}/>
${hay}
<path d="M26,62 L102,62 L90,88 L38,88 Z" fill="${C.wood}" ${ink()}/>
<path d="M34,70 L94,70 M38,79 L90,79" stroke="${C.brown}" stroke-width="1.8"/>
${rod('M36,66 L26,104 M92,66 L102,104 M30,94 L48,66 M98,94 L80,66', C.brown, 3.2)}`;
}
