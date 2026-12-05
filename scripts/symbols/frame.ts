/**
 * Shared look of every symbol: a round gilded medallion with a vellum ground, like a painted
 * Jesse Tree ornament. Artwork is drawn in a 128 × 128 box, centred on (64, 64), and clipped
 * to the inner circle (radius 55), so it may bleed past the edge.
 */

export const C = {
  ink: '#2b1d14',
  vellum: '#f6eedc',
  vellumLight: '#fbf6ea',
  gold: '#d4a845',
  goldDeep: '#7a5a12',
  goldLight: '#f3dcaa',
  sunGold: '#e9b23c',
  cinnabar: '#b3362d',
  cinnabarLight: '#e0786a',
  lapis: '#2f5596',
  lapisDeep: '#1f3366',
  sky: '#9cc0e6',
  green: '#4f7a3a',
  greenLight: '#8bb05a',
  violet: '#5b3570',
  brown: '#7a4a26',
  wood: '#a0673a',
  stone: '#a89c8a',
  stoneDark: '#7d7262',
  skin: '#e2b48c',
  orange: '#e07b2a',
  white: '#fffaf0',
} as const;

/** Standard ink outline. */
export const ink = (width = 2) =>
  `stroke="${C.ink}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;

export const R = { outer: 63, ring: 61, inner: 55.5, clip: 55 };

export function frame(art: string, title: string): string {
  const dots = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return `<circle cx="${(64 + 58.2 * Math.cos(a)).toFixed(2)}" cy="${(64 + 58.2 * Math.sin(a)).toFixed(2)}" r="1.5" fill="${C.goldLight}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
<title>${title}</title>
<defs>
<clipPath id="inside"><circle cx="64" cy="64" r="${R.clip}"/></clipPath>
<radialGradient id="ground" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${C.vellumLight}"/><stop offset="1" stop-color="${C.vellum}"/></radialGradient>
</defs>
<circle cx="64" cy="64" r="${R.outer}" fill="${C.goldDeep}"/>
<circle cx="64" cy="64" r="${R.ring}" fill="${C.gold}"/>
${dots}
<circle cx="64" cy="64" r="${R.inner}" fill="url(#ground)" stroke="${C.goldDeep}" stroke-width="1.5"/>
<g clip-path="url(#inside)">
${art.trim()}
</g>
<circle cx="64" cy="64" r="${R.inner}" fill="none" stroke="${C.goldDeep}" stroke-width="1.5"/>
</svg>
`;
}

// ---- geometry helpers ----------------------------------------------------------------------

export const f = (n: number) => Number(n.toFixed(2));

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))];
}

export function star(cx: number, cy: number, outer: number, inner: number, points = 5, rotate = 0): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const [x, y] = polar(cx, cy, i % 2 === 0 ? outer : inner, rotate + (i * 180) / points);
    pts.push(`${x},${y}`);
  }
  return pts.join(' ');
}

/** x where a horizontal line at y meets the clip circle. */
export function chordX(y: number): [number, number] {
  const dx = Math.sqrt(Math.max(0, R.clip * R.clip - (y - 64) ** 2));
  return [f(64 - dx), f(64 + dx)];
}
