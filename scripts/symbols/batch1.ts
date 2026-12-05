/** Symbols for days 1–10: Creation to the blessing of Judah. */
import { C, chordX, f, ink, polar, star } from './frame';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Day 1 – The Creation of the World: the sun. */
export function sun(): string {
  const rays = range(16)
    .map((i) => {
      const deg = i * 22.5;
      const tip = polar(64, 64, i % 2 === 0 ? 46 : 38, deg);
      const a = polar(64, 64, 23, deg - 8);
      const b = polar(64, 64, 23, deg + 8);
      return `<polygon points="${a} ${tip} ${b}" fill="${i % 2 === 0 ? C.sunGold : C.goldLight}" ${ink(1.6)}/>`;
    })
    .join('');
  return `
<circle cx="64" cy="64" r="50" fill="${C.goldLight}" opacity="0.35"/>
${rays}
<circle cx="64" cy="64" r="23" fill="${C.sunGold}" ${ink()}/>
<circle cx="64" cy="64" r="16" fill="#f5cd5e"/>
<circle cx="64" cy="64" r="8" fill="${C.goldLight}"/>`;
}

/** Day 2 – The Creation of Man: two people, hand in hand, in the garden. */
export function firstPeople(): string {
  const [gx1, gx2] = chordX(98);
  const figure = (x: number, robe: string, longHair: boolean) => `
<path d="M${x - 12},56 Q${x},49 ${x + 12},56 L${x + 15},100 Q${x},104 ${x - 15},100 Z" fill="${robe}" ${ink()}/>
${
  longHair
    ? `<path d="M${x - 10},40 Q${x - 11},28 ${x},27 Q${x + 11},28 ${x + 10},40 L${x + 11},56 Q${x},52 ${x - 11},56 Z" fill="${C.brown}" ${ink(1.6)}/>`
    : `<path d="M${x - 10},38 Q${x - 10},27 ${x},27 Q${x + 10},27 ${x + 10},38 Z" fill="${C.brown}" ${ink(1.6)}/>`
}
<circle cx="${x}" cy="40" r="9" fill="${C.skin}" ${ink(1.6)}/>`;
  return `
<path d="M${gx1},98 Q40,88 64,92 Q88,88 ${gx2},98 L${gx2},128 L${gx1},128 Z" fill="${C.greenLight}" ${ink(1.6)}/>
<circle cx="64" cy="40" r="13" fill="${C.green}" ${ink(1.6)}/>
<rect x="61.5" y="50" width="5" height="44" fill="${C.brown}" ${ink(1.4)}/>
<circle cx="58" cy="34" r="2.4" fill="${C.cinnabar}"/>
<circle cx="69" cy="40" r="2.4" fill="${C.cinnabar}"/>
${figure(43, C.lapis, false)}
${figure(85, C.cinnabar, true)}
<path d="M52,62 Q58,72 64,74 Q70,72 76,62" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
<path d="M52,62 Q58,72 64,74 Q70,72 76,62" fill="none" stroke="${C.skin}" stroke-width="4" stroke-linecap="round"/>`;
}

/** Day 3 – Expulsion from Paradise: the fruit. */
export function fruit(): string {
  return `
<path d="M64,46 C52,35 30,41 32,67 C34,92 52,105 64,98 C76,105 94,92 96,67 C98,41 76,35 64,46 Z" fill="${C.cinnabar}" ${ink()}/>
<path d="M44,56 C40,64 41,76 46,84" fill="none" stroke="${C.cinnabarLight}" stroke-width="5" stroke-linecap="round"/>
<path d="M64,47 Q62,36 67,27" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
<path d="M64,47 Q62,36 67,27" fill="none" stroke="${C.brown}" stroke-width="3" stroke-linecap="round"/>
<path d="M67,35 C74,22 91,21 97,28 C89,40 75,42 67,35 Z" fill="${C.green}" ${ink(1.8)}/>
<path d="M69,34 C77,31 85,28 93,28" fill="none" stroke="${C.greenLight}" stroke-width="1.6"/>`;
}

/** Day 4 – Noah: the rainbow over the ark on the waters. */
export function rainbow(): string {
  const cy = 90;
  const bands: [number, string][] = [
    [41, C.cinnabar],
    [35, C.sunGold],
    [29, C.green],
    [23, C.lapis],
  ];
  const arcs = bands
    .map(([r, color]) => `<path d="M${64 - r},${cy} A${r},${r} 0 0 1 ${64 + r},${cy}" fill="none" stroke="${color}" stroke-width="6.2"/>`)
    .join('');
  const [x1, x2] = chordX(96);
  const waves = `M${x1},96 Q${x1 + 8},91 ${x1 + 16},96 T${x1 + 32},96 T${x1 + 48},96 T${x1 + 64},96 T${x1 + 80},96 T${x1 + 96},96 L${x2 + 4},96 L${x2 + 4},128 L${x1 - 4},128 Z`;
  return `
<path d="M${64 - 44},${cy} A44,44 0 0 1 ${64 + 44},${cy}" fill="none" ${ink(1.6)}/>
<path d="M${64 - 20},${cy} A20,20 0 0 1 ${64 + 20},${cy}" fill="none" ${ink(1.6)}/>
${arcs}
<path d="${waves}" fill="${C.lapis}" ${ink(1.6)}/>
<path d="M${x1 + 6},106 Q${x1 + 14},102 ${x1 + 22},106 M${x2 - 24},110 Q${x2 - 16},106 ${x2 - 8},110" fill="none" stroke="${C.sky}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M44,92 L84,92 L78,103 L50,103 Z" fill="${C.brown}" ${ink(1.8)}/>
<path d="M53,92 L53,83 L75,83 L75,92 Z" fill="${C.wood}" ${ink(1.6)}/>
<path d="M50,84 L64,76 L78,84 Z" fill="${C.brown}" ${ink(1.6)}/>
<rect x="61" y="86" width="6" height="6" fill="${C.ink}"/>`;
}

/** Day 5 – Abraham: a sky full of stars. */
export function stars(): string {
  const list: [number, number, number][] = [
    [64, 40, 11],
    [38, 52, 6],
    [90, 50, 7],
    [50, 78, 5],
    [82, 82, 6],
    [30, 76, 4],
    [100, 74, 4.5],
    [64, 98, 5],
    [44, 30, 3.5],
    [84, 28, 4],
    [24, 58, 3],
    [104, 92, 3],
    [66, 68, 4],
  ];
  const drawn = list
    .map(([x, y, r], i) => `<polygon points="${star(x, y, r, r * 0.42, 5, i * 7)}" fill="${C.goldLight}" ${r > 6 ? ink(1.2) : ''}/>`)
    .join('');
  const dots = [
    [54, 56], [76, 40], [96, 62], [34, 96], [56, 110], [92, 104], [20, 88], [72, 18], [26, 40], [108, 58],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="${C.goldLight}"/>`)
    .join('');
  return `
<circle cx="64" cy="64" r="56" fill="${C.lapisDeep}"/>
<circle cx="64" cy="40" r="20" fill="${C.goldLight}" opacity="0.12"/>
${dots}
${drawn}`;
}

/** Day 6 – The Sacrifice of Isaac: the altar with wood and fire. */
export function altar(): string {
  const row = (y: number, h: number, xs: number[]) =>
    xs
      .slice(0, -1)
      .map((x, i) => `<rect x="${x}" y="${y}" width="${xs[i + 1] - x}" height="${h}" fill="${i % 2 ? C.stone : '#b9ad9a'}" ${ink(1.6)}/>`)
      .join('');
  return `
${row(92, 12, [34, 52, 72, 94])}
${row(80, 12, [38, 60, 78, 90])}
${row(70, 10, [40, 56, 74, 88])}
<rect x="36" y="64" width="56" height="6" rx="3" fill="${C.wood}" ${ink(1.6)}/>
<rect x="40" y="58" width="48" height="6" rx="3" fill="${C.brown}" ${ink(1.6)}/>
<circle cx="39" cy="67" r="2" fill="${C.goldLight}"/>
<circle cx="43" cy="61" r="2" fill="${C.goldLight}"/>
<path d="M64,20 C71,33 85,40 80,52 C78,57 72,59 64,59 C56,59 50,57 48,52 C43,41 58,35 64,20 Z" fill="${C.orange}" ${ink(1.8)}/>
<path d="M64,34 C68,42 75,47 72,53 C70,57 58,57 56,53 C53,47 61,43 64,34 Z" fill="${C.sunGold}"/>
<path d="M64,44 C66,49 68,51 67,54 C66,56 62,56 61,54 C60,51 63,49 64,44 Z" fill="${C.goldLight}"/>`;
}

/** Day 7 – Jacob's Ladder: a ladder reaching into the light of heaven. */
export function ladder(): string {
  const rail = (x0: number, x1: number) => ({ x0, x1 });
  const left = rail(46, 57);
  const right = rail(82, 71);
  const y0 = 112;
  const y1 = 20;
  const rungs = range(8)
    .map((i) => {
      const t = (i + 0.6) / 8.4;
      const y = f(y0 + (y1 - y0) * t);
      const xl = f(left.x0 + (left.x1 - left.x0) * t);
      const xr = f(right.x0 + (right.x1 - right.x0) * t);
      return `<line x1="${xl}" y1="${y}" x2="${xr}" y2="${y}" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/><line x1="${xl}" y1="${y}" x2="${xr}" y2="${y}" stroke="${C.wood}" stroke-width="2.8" stroke-linecap="round"/>`;
    })
    .join('');
  const railPath = (r: { x0: number; x1: number }) =>
    `<line x1="${r.x0}" y1="${y0}" x2="${r.x1}" y2="${y1}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><line x1="${r.x0}" y1="${y0}" x2="${r.x1}" y2="${y1}" stroke="${C.brown}" stroke-width="4" stroke-linecap="round"/>`;
  const beams = range(9)
    .map((i) => {
      const deg = 180 + (i - 4) * 18;
      const [x, y] = polar(64, 14, 40, deg + 180);
      return `<line x1="64" y1="14" x2="${x}" y2="${y}" stroke="${C.sunGold}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`;
    })
    .join('');
  return `
<circle cx="64" cy="14" r="34" fill="${C.goldLight}" opacity="0.55"/>
<circle cx="64" cy="14" r="22" fill="${C.goldLight}"/>
${beams}
<circle cx="64" cy="14" r="12" fill="${C.sunGold}" opacity="0.8"/>
${railPath(left)}
${railPath(right)}
${rungs}
<path d="M${chordX(112)[0]},112 Q64,106 ${chordX(112)[1]},112 L120,128 L8,128 Z" fill="${C.stone}" ${ink(1.6)}/>`;
}

/** Day 8 – Joseph and his brothers: the coat of many colours. */
export function coat(): string {
  // A long, long-sleeved robe (ankle length, sleeves to the wrist), not a modern shirt.
  const outline =
    'M45,28 L55,24 Q64,30 73,24 L83,28 Q92,34 98,52 L104,76 L92,79 L85,54 L89,110 Q64,114 39,110 L43,54 L36,79 L24,76 L30,52 Q36,34 45,28 Z';
  const colors = [C.cinnabar, C.sunGold, C.green, C.lapis, C.violet, C.orange, C.cinnabar, C.sunGold, C.green, C.lapis];
  const stripes = colors.map((c, i) => `<rect x="10" y="${22 + i * 9}" width="108" height="9" fill="${c}"/>`).join('');
  const trims = colors
    .map((_, i) => `<line x1="10" y1="${22 + i * 9}" x2="118" y2="${22 + i * 9}" stroke="${C.ink}" stroke-width="0.8" opacity="0.5"/>`)
    .join('');
  return `
<defs><clipPath id="coat"><path d="${outline}"/></clipPath></defs>
<g clip-path="url(#coat)">${stripes}${trims}</g>
<path d="${outline}" fill="none" ${ink(2.2)}/>
<path d="M55,24 Q64,36 73,24" fill="${C.vellum}" ${ink(1.8)}/>
<path d="M42,62 Q64,66 86,62 L86,69 Q64,73 42,69 Z" fill="${C.goldLight}" ${ink(1.6)}/>
<path d="M60,70 L57,84 M66,71 L68,85" fill="none" stroke="${C.goldLight}" stroke-width="3" stroke-linecap="round"/>
<path d="M43,54 L39,110 M85,54 L89,110" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.4"/>`;
}

/** Day 9 – Joseph's Elevation: a (well-fed) cow from Pharaoh's dream. */
export function cow(): string {
  const [gx1, gx2] = chordX(104);
  return `
<path d="M${gx1},104 Q64,96 ${gx2},104 L120,128 L8,128 Z" fill="${C.greenLight}" ${ink(1.6)}/>
<path d="M47,38 C40,34 31,30 26,19 C35,22 44,27 52,34 Z" fill="#f1e2c2" ${ink(1.6)}/>
<path d="M81,38 C88,34 97,30 102,19 C93,22 84,27 76,34 Z" fill="#f1e2c2" ${ink(1.6)}/>
<ellipse cx="34" cy="52" rx="12" ry="6" transform="rotate(-18 34 52)" fill="#a86f40" ${ink(1.6)}/>
<ellipse cx="94" cy="52" rx="12" ry="6" transform="rotate(18 94 52)" fill="#a86f40" ${ink(1.6)}/>
<ellipse cx="35" cy="52" rx="7" ry="3" transform="rotate(-18 35 52)" fill="#e9a99a"/>
<ellipse cx="93" cy="52" rx="7" ry="3" transform="rotate(18 93 52)" fill="#e9a99a"/>
<path d="M44,40 Q64,30 84,40 L83,74 Q81,100 64,104 Q47,100 45,74 Z" fill="#a86f40" ${ink()}/>
<path d="M59,37 Q64,35 69,37 L67,70 Q64,73 61,70 Z" fill="${C.vellum}"/>
<path d="M48,46 Q52,44 54,48" fill="none" stroke="${C.ink}" stroke-width="1.2" opacity="0.5"/>
<ellipse cx="64" cy="90" rx="16" ry="11" fill="#e8bfa0" ${ink(1.8)}/>
<ellipse cx="57.5" cy="90" rx="2.6" ry="3.6" fill="${C.ink}"/>
<ellipse cx="70.5" cy="90" rx="2.6" ry="3.6" fill="${C.ink}"/>
<circle cx="53" cy="62" r="3.4" fill="${C.ink}"/>
<circle cx="75" cy="62" r="3.4" fill="${C.ink}"/>
<circle cx="54" cy="61" r="1" fill="${C.white}"/>
<circle cx="76" cy="61" r="1" fill="${C.white}"/>
<path d="M58,36 Q60,30 64,33 Q68,29 70,36" fill="#7a4a26" ${ink(1.2)}/>`;
}

/** Day 10 – Israel's blessing for Judah: the lion. */
export function lion(): string {
  const petals = range(18)
    .map((i) => {
      const deg = i * 20;
      const [x, y] = polar(64, 64, 33, deg);
      return `<ellipse cx="${x}" cy="${y}" rx="10" ry="15" transform="rotate(${deg} ${x} ${y})" fill="${i % 2 ? '#b8632a' : '#c9772e'}" ${ink(1.6)}/>`;
    })
    .join('');
  return `
${petals}
<circle cx="64" cy="64" r="31" fill="#c9772e"/>
<circle cx="46" cy="44" r="6.5" fill="#e7b45a" ${ink(1.6)}/>
<circle cx="82" cy="44" r="6.5" fill="#e7b45a" ${ink(1.6)}/>
<circle cx="46" cy="44" r="3" fill="#b8632a"/>
<circle cx="82" cy="44" r="3" fill="#b8632a"/>
<path d="M64,40 C78,40 86,52 86,66 C86,82 76,92 64,92 C52,92 42,82 42,66 C42,52 50,40 64,40 Z" fill="#e7b45a" ${ink()}/>
<path d="M50,59 Q55,55 60,59 Q55,61 50,59 Z" fill="${C.ink}"/>
<path d="M68,59 Q73,55 78,59 Q73,61 68,59 Z" fill="${C.ink}"/>
<ellipse cx="64" cy="80" rx="12" ry="9" fill="${C.goldLight}"/>
<path d="M57,70 L71,70 L64,78 Z" fill="#5a3a22" ${ink(1.2)}/>
<path d="M64,78 L64,81 M64,81 Q60,87 54,85 M64,81 Q68,87 74,85" fill="none" ${ink(1.6)}/>
<path d="M58,48 Q64,45 70,48" fill="none" stroke="#b8632a" stroke-width="1.6" stroke-linecap="round"/>`;
}
