/**
 * universalCharacter.ts
 * ---------------------------------------------------------------------------
 * MASTER UNIVERSAL RIGGED CHARACTER – modular, parametric SVG template.
 *
 *  • Coordinate system : hips at (0, 0), +Y points DOWN, ground at y ≈ 207.
 *  • Rig               : identical hierarchy + pivots for EVERY configuration.
 *                        Only paint (colours, clothes, hair, props) changes.
 *  • Joints            : <g id="{prefix}{joint}" transform="translate(x, y) rotate(0)">
 *  • Gradients         : only on <path>/<rect>/<circle> (never <line>), all in
 *                        userSpaceOnUse so they can never collapse to nothing.
 *  • Joint caps        : every limb segment owns round caps at both ends, so the
 *                        silhouette stays gap-free through -180° … +180°.
 *
 * Extra named slots inside the rig (all optional to use, always present):
 *   {p}hairBack  – hair layer BEHIND the face      {p}hair  – hair layer in FRONT
 *   {p}hat       – empty accessory slot (child of head, drawn above hair)
 *   {p}propL / {p}propR – prop grips, pivot at the palm centre, authored along +Y
 *   {p}fingerL1..4 (+ "b" distal phalanx) / {p}thumbL (+ "b")  and the R twins
 *   {p}pupilL / {p}pupilR  (class="pupil")  – move them with transform/cx/cy
 */

/* ═══════════════════════════════ Types ═══════════════════════════════ */

export type Gender = 'male' | 'female';
export type HairStyle = 'short' | 'long' | 'slick' | 'curly' | 'none';
export type EyeType = 'normal' | 'serious' | 'cataract' | 'angry';
export type MouthType = 'neutral' | 'smile' | 'teeth' | 'open';
export type TopType = 'shirt' | 'armor' | 'coat' | 'tattered' | 'suit';
export type BottomType = 'pants' | 'skirt' | 'armor' | 'torn';
export type ShoesType = 'boots' | 'sneakers' | 'armor_boots' | 'barefoot';
export type PropType = 'sword' | 'shield' | 'magnifier' | 'pipe' | 'flintlock' | 'hook' | 'none';

export interface UniversalCharacterConfig {
  /** Prefix for every id in the markup (letters, digits, _ - . only). */
  idPrefix: string;
  gender: Gender;
  /** Solid colour (#rgb, #rrggbb, rgb()) – light/shadow tones are derived automatically. */
  skinColor: string;
  hairStyle: HairStyle;
  hairColor: string;
  eyeType: EyeType;
  /** Optional iris colour override (ignored for 'cataract'). */
  eyeColor?: string;
  mouthType: MouthType;
  topType: TopType;
  topColor: string;
  bottomType: BottomType;
  bottomColor: string;
  shoesType: ShoesType;
  shoesColor: string;
  hasCape: boolean;
  capeColor: string;
  propL: PropType;
  propR: PropType;

  // Modular custom accessories
  hatType?: 'none' | 'pirate_tricorne' | 'bandana' | 'deerstalker' | 'crown';
  hatColor?: string;
  eyePatch?: boolean;
  earring?: boolean;
  beardType?: 'none' | 'pirate_beard' | 'goatee' | 'stubble';
  customHatSvg?: string;
}

export const UNIVERSAL_CHARACTER_DEFAULTS: Readonly<UniversalCharacterConfig> = Object.freeze({
  idPrefix: 'hero-',
  gender: 'male',
  skinColor: '#D7A07E',
  hairStyle: 'short',
  hairColor: '#293346',
  eyeType: 'normal',
  mouthType: 'neutral',
  topType: 'shirt',
  topColor: '#327E87',
  bottomType: 'pants',
  bottomColor: '#344458',
  shoesType: 'boots',
  shoesColor: '#493A35',
  hasCape: false,
  capeColor: '#803C4D',
  propL: 'none',
  propR: 'none',
  hatType: 'none',
  eyePatch: false,
  earring: false,
  beardType: 'none',
});

/* ═══════════════════════════════ Rig ═══════════════════════════════ */

/** Exact pivot (relative to the parent joint) of every joint in the rig. */
export const RIG_PIVOTS = {
  root: [0, 0],
  cape: [0, -115],
  legL: [-16, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
  footR: [0, 95],
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  hair: [0, 0],
  hat: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 70],
  wristL: [0, 70],
  armR: [24, -110],
  forearmR: [0, 70],
  wristR: [0, 70],
} as const;

export const UNIVERSAL_JOINTS = RIG_PIVOTS;
export type UniversalJointName = keyof typeof RIG_PIVOTS;
export type RigJointName = keyof typeof RIG_PIVOTS;

/** Parent of every joint (null for the root). Handy for building the studio's bone tree. */
export const RIG_HIERARCHY: Readonly<Record<RigJointName, RigJointName | null>> = {
  root: null,
  cape: 'torso',
  legL: 'root',
  shinL: 'legL',
  footL: 'shinL',
  legR: 'root',
  shinR: 'legR',
  footR: 'shinR',
  torso: 'root',
  head: 'torso',
  jaw: 'head',
  hair: 'head',
  hat: 'head',
  armL: 'torso',
  forearmL: 'armL',
  wristL: 'forearmL',
  armR: 'torso',
  forearmR: 'armR',
  wristR: 'forearmR',
};

/* ═══════════════════════════ Colour helpers ═══════════════════════════ */

const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));

function parseColor(input: string): [number, number, number] | null {
  const s = input.trim();
  let m = /^#([0-9a-f]{3})$/i.exec(s);
  if (m) {
    const [r, g, b] = m[1].split('').map((ch) => parseInt(ch + ch, 16));
    return [r, g, b];
  }
  m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})(?:[0-9a-f]{2})?$/i.exec(s);
  if (m) return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(s);
  if (m) return [clamp(+m[1], 0, 255), clamp(+m[2], 0, 255), clamp(+m[3], 0, 255)];
  return null;
}

const isColor = (c: string): boolean => parseColor(c) !== null;

const toHex = (rgb: number[]): string =>
  '#' + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');

/** Lighten (amount > 0) or darken (amount < 0) a colour. Unparseable colours pass through. */
export function tone(color: string, amount: number): string {
  const rgb = parseColor(color);
  if (!rgb) return color;
  const target = amount < 0 ? 0 : 255;
  const k = Math.abs(amount);
  return toHex(rgb.map((v) => v + (target - v) * k));
}

export const adjustColor = tone;

/** Linear blend of two colours (t = 0 → a, t = 1 → b). */
export function mix(a: string, b: string, t: number): string {
  const x = parseColor(a);
  const y = parseColor(b);
  if (!x || !y) return a;
  return toHex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t));
}

/* ═════════════════════ Body proportions per gender ═════════════════════ */

interface Dims {
  sh: number; // shoulder half-width (torso silhouette, y = -111)
  ch: number; // chest half-width
  wa: number; // waist half-width
  hi: number; // hip half-width
  nk: number; // neck half-width
  uaT: number; // upper-arm half-width at shoulder
  uaB: number; // … at elbow
  uaBulge: number;
  faT: number; // forearm half-width at elbow
  faB: number; // … at wrist
  faBulge: number;
  thT: number; // thigh half-width at hip
  thB: number; // … at knee
  thBulge: number;
  shT: number; // shin half-width at knee
  shB: number; // … at ankle
  shBulge: number;
  cr: number; // cranium half-width
  jw: number; // jaw half-width (y = -15)
  cw: number; // chin half-width
  eyeX: number;
  palm: number; // palm half-width
}

const DIMS: Record<Gender, Dims> = {
  male: {
    sh: 27, ch: 25, wa: 18, hi: 28, nk: 9,
    uaT: 11.5, uaB: 8.5, uaBulge: 2.6, faT: 8.5, faB: 5.8, faBulge: 2,
    thT: 12.5, thB: 9.5, thBulge: 2.4, shT: 9.5, shB: 6.2, shBulge: 3,
    cr: 23.5, jw: 18, cw: 8.5, eyeX: 10, palm: 7,
  },
  female: {
    sh: 23, ch: 20, wa: 14.5, hi: 30, nk: 7.5,
    uaT: 9, uaB: 7, uaBulge: 1.4, faT: 7, faB: 4.8, faBulge: 1.4,
    thT: 14, thB: 8.6, thBulge: 2, shT: 8.6, shB: 5.4, shBulge: 2.4,
    cr: 22, jw: 14.5, cw: 5.8, eyeX: 9.2, palm: 6,
  },
};

/* ═══════════════════════════ Build context ═══════════════════════════ */

type Side = -1 | 1; // -1 = Left (screen-left, x < 0), +1 = Right
const sfx = (s: Side): 'L' | 'R' => (s < 0 ? 'L' : 'R');

interface Ctx {
  p: string;
  cfg: UniversalCharacterConfig;
  female: boolean;
  d: Dims;
  defs: string[];
  h: (color: string, r: number, hi?: number, lo?: number) => string;
  v: (color: string, y1: number, y2: number, hi?: number, lo?: number) => string;
  metal: (color: string, r: number) => string;
  clip: (name: string, shape: string) => string;
}

const attrSafe = (s: string): string => s.replace(/["<>&]/g, '');

function createCtx(input: UniversalCharacterConfig): Ctx {
  const cfg: UniversalCharacterConfig = {
    ...UNIVERSAL_CHARACTER_DEFAULTS,
    ...input,
    idPrefix: (input.idPrefix ?? '').replace(/[^\w.-]/g, ''),
    skinColor: attrSafe(input.skinColor),
    hairColor: attrSafe(input.hairColor),
    topColor: attrSafe(input.topColor),
    bottomColor: attrSafe(input.bottomColor),
    shoesColor: attrSafe(input.shoesColor),
    capeColor: attrSafe(input.capeColor),
    eyeColor: input.eyeColor === undefined ? undefined : attrSafe(input.eyeColor),
  };
  const p = cfg.idPrefix;
  const defs: string[] = [];
  const seen = new Map<string, string>();
  const clipIds = new Set<string>();

  const once = (key: string, make: (id: string) => string): string => {
    let id = seen.get(key);
    if (id === undefined) {
      id = `${p}grad${seen.size}`;
      seen.set(key, id);
      defs.push(make(id));
    }
    return id;
  };

  return {
    p,
    cfg,
    female: cfg.gender === 'female',
    d: DIMS[cfg.gender],
    defs,
    h: (color, r, hi = 0.2, lo = -0.26) => {
      if (!isColor(color)) return color;
      const id = once(
        `h|${color}|${r}|${hi}|${lo}`,
        (i) =>
          `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${-r}" y1="0" x2="${r}" y2="0">` +
          `<stop offset="0" stop-color="${tone(color, hi)}"/>` +
          `<stop offset="0.42" stop-color="${color}"/>` +
          `<stop offset="1" stop-color="${tone(color, lo)}"/></linearGradient>`,
      );
      return `url(#${id})`;
    },
    v: (color, y1, y2, hi = 0.2, lo = -0.26) => {
      if (!isColor(color)) return color;
      const id = once(
        `v|${color}|${y1}|${y2}|${hi}|${lo}`,
        (i) =>
          `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">` +
          `<stop offset="0" stop-color="${tone(color, hi)}"/>` +
          `<stop offset="1" stop-color="${tone(color, lo)}"/></linearGradient>`,
      );
      return `url(#${id})`;
    },
    metal: (color, r) => {
      if (!isColor(color)) return color;
      const id = once(
        `m|${color}|${r}`,
        (i) =>
          `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${-r}" y1="0" x2="${r}" y2="0">` +
          `<stop offset="0" stop-color="${tone(color, 0.5)}"/>` +
          `<stop offset="0.22" stop-color="${tone(color, 0.18)}"/>` +
          `<stop offset="0.48" stop-color="${color}"/>` +
          `<stop offset="0.74" stop-color="${tone(color, -0.22)}"/>` +
          `<stop offset="1" stop-color="${tone(color, -0.42)}"/></linearGradient>`,
      );
      return `url(#${id})`;
    },
    clip: (name, shape) => {
      const id = `${p}clip_${name}`;
      if (!clipIds.has(id)) {
        clipIds.add(id);
        defs.push(`<clipPath id="${id}">${shape}</clipPath>`);
      }
      return `url(#${id})`;
    },
  };
}

/* ═══════════════════════════ Shape primitives ═══════════════════════════ */

function joint(c: Ctx, name: RigJointName): string {
  const [x, y] = RIG_PIVOTS[name];
  return `<g id="${c.p}${name}" transform="translate(${x}, ${y}) rotate(0)">`;
}

function limbPath(a: number, b: number, len: number, bulge = 0): string {
  const y1 = len * 0.32;
  const y2 = len * 0.66;
  return (
    `M ${-a} 0 C ${-a - bulge} ${y1} ${-b - bulge * 0.45} ${y2} ${-b} ${len} ` +
    `L ${b} ${len} C ${b + bulge * 0.45} ${y2} ${a + bulge} ${y1} ${a} 0 Z`
  );
}

function tube(c: Ctx, a: number, b: number, len: number, bulge: number, color: string, y0 = 0): string {
  const fill = c.h(color, Math.max(a, b) + bulge * 0.5);
  const body =
    `<path d="${limbPath(a, b, len, bulge)}" fill="${fill}"/>` +
    `<circle cx="0" cy="0" r="${a}" fill="${fill}"/>` +
    `<circle cx="0" cy="${len}" r="${b}" fill="${fill}"/>` +
    `<circle cx="0" cy="0" r="${a * 0.52}" fill="${tone(color, -0.12)}" opacity="0.24"/>`;
  return y0 === 0 ? body : `<g transform="translate(0, ${y0})">${body}</g>`;
}

const cloth = (d: string, fill: string): string =>
  `<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="1.4" stroke-linejoin="round"/>`;

const plate = (c: Ctx, d: string, color: string, r: number): string =>
  `<path d="${d}" fill="${c.metal(color, r)}" stroke="${tone(color, -0.5)}" stroke-width="1" stroke-linejoin="round"/>`;

const crease = (d: string, o = 0.12, w = 1.2): string =>
  `<path d="${d}" fill="none" stroke="#000" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;

const glint = (d: string, o = 0.3, w = 1.4): string =>
  `<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;

const bandClip = (c: Ctx, name: string, y1: number, y2: number): string =>
  c.clip(name, `<rect x="-90" y="${y1}" width="180" height="${y2 - y1}"/>`);

function raggedRegion(c: Ctx, name: string, endY: number, amp: number, seed: number, w: number): string {
  const n = 8;
  const pts = [`${-w} -60`, `${w} -60`];
  for (let i = 0; i <= n; i++) {
    const x = w - (i * 2 * w) / n;
    const y = endY + (i % 2 === 0 ? -amp * 0.4 : amp) + (((i + seed) * 7) % 5) - 2;
    pts.push(`${x} ${y}`);
  }
  return c.clip(name, `<polygon points="${pts.join(' ')}"/>`);
}

/* ═════════════════════════════ Torso outline ═════════════════════════════ */

function torsoOutline(d: Dims): string {
  const { sh: s, ch: c, wa: w, hi: h, nk } = d;
  return (
    `M ${-nk} -135 L ${-nk} -121 C ${-nk - 6} -118 ${-s + 5} -117 ${-s} -111 ` +
    `C ${-s - 1} -104 ${-c} -98 ${-c} -90 C ${-c} -76 ${-w - 2} -62 ${-w} -42 ` +
    `C ${-w} -30 ${-h} -16 ${-h} -3 C ${-h} 6 ${-h + 5} 12 -9 15 Q 0 19 9 15 ` +
    `C ${h - 5} 12 ${h} 6 ${h} -3 C ${h} -16 ${w} -30 ${w} -42 ` +
    `C ${w + 2} -62 ${c} -76 ${c} -90 C ${c} -98 ${s + 1} -104 ${s} -111 ` +
    `C ${s - 5} -117 ${nk + 6} -118 ${nk} -121 L ${nk} -135 Z`
  );
}

function halfWidthAt(d: Dims, y: number): number {
  const segs: number[][] = [
    [d.sh, -111, d.sh + 1, -104, d.ch, -98, d.ch, -90],
    [d.ch, -90, d.ch, -76, d.wa + 2, -62, d.wa, -42],
    [d.wa, -42, d.wa, -30, d.hi, -16, d.hi, -3],
    [d.hi, -3, d.hi, 6, d.hi - 5, 12, 9, 15],
  ];
  const seg = segs.find((q) => y >= q[1] && y <= q[7]) ?? segs[segs.length - 1];
  const at = (t: number, i: number): number => {
    const u = 1 - t;
    return u * u * u * seg[i] + 3 * u * u * t * seg[i + 2] + 3 * u * t * t * seg[i + 4] + t * t * t * seg[i + 6];
  };
  let lo = 0;
  let hi = 1;
  for (let k = 0; k < 24; k++) {
    const m = (lo + hi) / 2;
    if (at(m, 1) < y) lo = m;
    else hi = m;
  }
  return at((lo + hi) / 2, 0);
}

/* ═════════════════════════════════ Cape ═════════════════════════════════ */

function buildCape(c: Ctx): string {
  const open = joint(c, 'cape');
  if (!c.cfg.hasCape) return `${open}</g>`;
  const col = c.cfg.capeColor;
  const outer = c.v(col, -6, 178, 0.16, -0.34);
  const lining = c.v(tone(col, -0.3), -6, 178, 0.1, -0.3);
  const shape =
    'M -15 -5 C -34 1 -35 14 -37 32 C -41 72 -53 122 -57 172 Q -43 185 -29 176 Q -14 187 0 177 ' +
    'Q 14 187 29 176 Q 43 185 57 172 C 53 122 41 72 37 32 C 35 14 34 1 15 -5 Z';
  const inner =
    'M -10 -1 C -25 5 -27 16 -29 34 C -33 74 -44 122 -47 166 Q -35 176 -23 169 Q -11 177 0 169 ' +
    'Q 11 177 23 169 Q 35 176 47 166 C 44 122 33 74 29 34 C 27 16 25 5 10 -1 Z';
  return (
    `${open}` +
    `<path d="${shape}" fill="${outer}" stroke="${tone(col, -0.5)}" stroke-width="1" stroke-linejoin="round"/>` +
    `<path d="${inner}" fill="${lining}"/>` +
    crease('M -18 12 C -22 70 -28 120 -31 168', 0.16, 1.6) +
    crease('M 18 12 C 22 70 28 120 31 168', 0.2, 1.6) +
    crease('M 0 8 L 0 170', 0.1, 1.4) +
    glint('M -30 36 C -35 76 -44 120 -47 160', 0.22, 1.6) +
    `<path d="M -22 -3 C -12 12 12 12 22 -3 C 25 -9 18 -12 12 -8 C 6 -2 -6 -2 -12 -8 C -18 -12 -25 -9 -22 -3 Z" ` +
    `fill="${c.h(tone(col, -0.12), 22)}" stroke="${tone(col, -0.5)}" stroke-width="1" stroke-linejoin="round"/>` +
    `</g>`
  );
}

/* ═══════════════════════════════ Legs & feet ═══════════════════════════════ */

function buildFoot(c: Ctx, s: Side): string {
  const { cfg, d } = c;
  const X = (x: number): number => s * x;
  const sc = cfg.shoesColor;
  const shoe = cfg.shoesType;
  const ankleR = shoe === 'barefoot' ? d.shB : shoe === 'sneakers' ? d.shB + 1.8 : d.shB + 3.4;
  const upper =
    `M ${X(-9)} -4 L ${X(9)} -4 C ${X(10)} 2 ${X(14)} 5 ${X(21)} 8 C ${X(27)} 10 ${X(29)} 14.5 ${X(24)} 16 ` +
    `L ${X(-10)} 16 C ${X(-12)} 11 ${X(-10.5)} 3 ${X(-9)} -4 Z`;
  const solePath = (col: string): string =>
    `<path d="M ${X(-11.4)} 12 L ${X(25.6)} 12.4 C ${X(29.4)} 13 ${X(29.4)} 16.6 ${X(24)} 17 L ${X(-10)} 17 ` +
    `C ${X(-12.4)} 16.4 ${X(-12.4)} 13.2 ${X(-11.4)} 12 Z" fill="${col}"/>`;
  let body = '';
  let cap = c.h(sc, ankleR);

  switch (shoe) {
    case 'boots':
      body =
        `<path d="${upper}" fill="${c.v(sc, -4, 16, 0.22, -0.3)}" stroke="${tone(sc, -0.5)}" stroke-width="0.9" stroke-linejoin="round"/>` +
        solePath(tone(sc, -0.55)) +
        glint(`M ${X(13)} 5.5 C ${X(19)} 7.5 ${X(24)} 9 ${X(26)} 11`, 0.28, 1.5) +
        crease(`M ${X(-10)} 8 L ${X(-4)} 8.4`, 0.25, 1);
      break;
    case 'sneakers':
      body =
        `<path d="${upper}" fill="${c.v(sc, -4, 16, 0.22, -0.3)}" stroke="${tone(sc, -0.5)}" stroke-width="0.9" stroke-linejoin="round"/>` +
        `<path d="M ${X(14)} 5.2 C ${X(21)} 7.8 ${X(29)} 10 ${X(25.5)} 15.5 L ${X(14)} 15.5 Z" fill="#f4f2ee"/>` +
        solePath('#f4f2ee') +
        crease(`M ${X(-11)} 14.6 L ${X(26)} 14.8`, 0.18, 0.9) +
        `<path d="M ${X(4)} -0.5 L ${X(10)} 2" fill="none" stroke="#f7f7f3" stroke-width="1.5" stroke-linecap="round"/>` +
        `<path d="M ${X(6)} 3 L ${X(12.4)} 5" fill="none" stroke="#f7f7f3" stroke-width="1.5" stroke-linecap="round"/>` +
        `<path d="M ${X(8.4)} 6 L ${X(14.6)} 8" fill="none" stroke="#f7f7f3" stroke-width="1.5" stroke-linecap="round"/>`;
      cap = `${c.h(tone(sc, -0.2), ankleR)}`;
      break;
    case 'armor_boots':
      body =
        `<path d="M ${X(-9)} -4 L ${X(9)} -4 C ${X(10)} 2 ${X(13)} 5 ${X(19)} 8 L ${X(32)} 14.2 L ${X(30.5)} 16.8 L ${X(-10)} 16.8 ` +
        `C ${X(-12)} 11 ${X(-10.5)} 3 ${X(-9)} -4 Z" fill="${c.metal(sc, 20)}" stroke="${tone(sc, -0.5)}" stroke-width="1" stroke-linejoin="round"/>` +
        crease(`M ${X(2)} -2 L ${X(4)} 16`, 0.3, 1) +
        crease(`M ${X(10)} 3 L ${X(12)} 16`, 0.3, 1) +
        crease(`M ${X(18)} 7 L ${X(19)} 16`, 0.3, 1) +
        glint(`M ${X(-6)} -1 L ${X(7)} -1`, 0.45, 1.4) +
        glint(`M ${X(21)} 9.5 L ${X(29)} 13.6`, 0.4, 1.2);
      cap = c.metal(sc, ankleR);
      break;
    case 'barefoot': {
      const skin = cfg.skinColor;
      const toes: Array<[number, number, number]> = [[24.2, 8.8, 2.4], [26.2, 11.6, 2.1], [26, 14, 1.9], [24, 15.4, 1.6]];
      body =
        `<path d="M ${X(-8)} -3 L ${X(8)} -3 C ${X(9)} 3 ${X(13)} 6 ${X(20)} 9 C ${X(24)} 11 ${X(26)} 14 ${X(22)} 15.5 ` +
        `L ${X(-9)} 15.5 C ${X(-11)} 11 ${X(-9.5)} 3 ${X(-8)} -3 Z" fill="${c.v(skin, -3, 16, 0.12, -0.2)}"/>` +
        toes.map(([x, y, r]) => `<circle cx="${X(x)}" cy="${y}" r="${r}" fill="${c.h(skin, r)}"/>`).join('') +
        crease(`M ${X(12)} 6 C ${X(16)} 8 ${X(19)} 9 ${X(21)} 10`, 0.14, 1);
      cap = c.h(skin, ankleR);
      break;
    }
  }

  return (
    `${joint(c, s < 0 ? 'footL' : 'footR')}${body}` +
    `<circle cx="0" cy="0" r="${ankleR}" fill="${cap}"/>` +
    `<circle cx="0" cy="0" r="${ankleR * 0.5}" fill="#000" opacity="0.1"/></g>`
  );
}

function buildLeg(c: Ctx, s: Side): string {
  const { cfg, d } = c;
  const n = sfx(s);
  const skin = cfg.skinColor;
  const bc = cfg.bottomColor;
  const kind = cfg.bottomType;
  const shoe = cfg.shoesType;

  /* thigh */
  let thigh: string;
  switch (kind) {
    case 'pants':
      thigh =
        tube(c, d.thT + 1, d.thB + 1, 95, d.thBulge, bc) +
        crease(`M ${s * 8} 8 C ${s * 9} 40 ${s * 8} 70 ${s * 7} 90`, 0.1) +
        crease(`M ${-s * 5} 22 Q ${-s * 1} 26 ${s * 4} 22`, 0.1) +
        crease('M -7 86 Q 0 92 7 86', 0.14);
      break;
    case 'skirt':
      thigh = tube(c, d.thT, d.thB, 95, d.thBulge, skin) + crease('M -5 88 Q 0 92 5 88', 0.1);
      break;
    case 'armor':
      thigh =
        tube(c, d.thT + 1, d.thB + 1, 95, d.thBulge, tone(bc, -0.45)) +
        `<g transform="translate(0, 14)">${plate(c, limbPath(d.thT + 2.6, d.thB + 2.8, 66, d.thBulge), bc, d.thT + 5)}` +
        glint('M -6 6 C -7 24 -6 44 -5 60', 0.4, 1.8) +
        crease('M 0 4 L 0 64', 0.18, 1) +
        `<circle cx="${-s * 5}" cy="8" r="1.6" fill="${tone(bc, 0.35)}"/><circle cx="${-s * 5}" cy="58" r="1.6" fill="${tone(bc, 0.35)}"/></g>`;
      break;
    case 'torn': {
      const cx = s * 2;
      const patch = `M ${cx - 8} 36 L ${cx + 1} 32 L ${cx + 9} 40 L ${cx + 6} 51 L ${cx - 2} 58 L ${cx - 9} 48 Z`;
      thigh =
        tube(c, d.thT + 1, d.thB + 1, 95, d.thBulge, bc) +
        `<path d="${patch}" fill="${c.h(skin, d.thT)}" stroke="${tone(bc, -0.35)}" stroke-width="1.1" stroke-linejoin="round"/>` +
        crease(`M ${cx - 6} 42 L ${cx + 5} 46`, 0.28, 1) +
        crease(`M ${cx - 4} 49 L ${cx + 4} 53`, 0.22, 0.9) +
        crease(`M ${s * 8} 8 C ${s * 9} 40 ${s * 8} 70 ${s * 7} 90`, 0.1);
      break;
    }
  }

  /* shin */
  let shin = tube(c, d.shT, d.shB, 95, d.shBulge, skin);
  switch (kind) {
    case 'pants':
      shin +=
        tube(c, d.shT + 1, d.shB + 3.2, 88, d.shBulge, bc) +
        `<path d="M ${-(d.shB + 3.2)} 85 L ${d.shB + 3.2} 85 L ${d.shB + 3.2} 88.6 L ${-(d.shB + 3.2)} 88.6 Z" fill="${tone(bc, -0.25)}"/>`;
      break;
    case 'armor':
      shin += tube(c, d.shT + 1, d.shB + 2, 90, d.shBulge, tone(bc, -0.45));
      if (shoe !== 'boots' && shoe !== 'armor_boots') {
        shin +=
          `<g transform="translate(0, 10)">${plate(c, limbPath(d.shT + 2.2, d.shB + 3, 78, d.shBulge), bc, d.shT + 4)}` +
          glint('M -4 4 C -5 24 -4 50 -3 74', 0.42, 1.6) + crease('M 1 2 L 1 76', 0.16, 1) + '</g>';
      }
      break;
    case 'torn': {
      const clipId = raggedRegion(c, `ragShin${n}`, s < 0 ? 52 : 70, 6, s < 0 ? 2 : 5, 30);
      shin +=
        `<g clip-path="${clipId}">${tube(c, d.shT + 1, d.shB + 3.2, 95, d.shBulge, bc)}</g>` +
        crease(`M ${-s * 4} 20 L ${-s * 1} 30`, 0.2, 1) +
        `<path d="M ${-d.shT} 18 Q ${-d.shT - 1} 24 ${-d.shT + 2} 30 L ${-d.shT + 5} 22 Z" fill="${c.h(skin, d.shT)}" stroke="${tone(bc, -0.3)}" stroke-width="0.9"/>`;
      break;
    }
    default:
      break;
  }

  /* shoe shafts / socks */
  switch (shoe) {
    case 'boots': {
      const w1 = d.shT + 2.4;
      const w2 = d.shB + 3.4;
      const sc = cfg.shoesColor;
      shin +=
        `<g transform="translate(0, 48)"><path d="${limbPath(w1, w2, 47, 1.2)}" fill="${c.h(sc, w1 + 1)}"/>` +
        `<circle cx="0" cy="47" r="${w2}" fill="${c.h(sc, w1 + 1)}"/>` +
        `<rect x="${-(w1 + 1.4)}" y="-3" width="${(w1 + 1.4) * 2}" height="7" rx="3.2" fill="${c.h(tone(sc, 0.08), w1 + 2)}" stroke="${tone(sc, -0.5)}" stroke-width="0.8"/>` +
        glint(`M ${-w1 + 3} 6 C ${-w1 + 2} 22 ${-w2 + 2} 34 ${-w2 + 2} 44`, 0.26, 1.6) +
        crease(`M ${w1 - 3} 6 C ${w1 - 2} 22 ${w2 - 2} 34 ${w2 - 2} 44`, 0.16, 1.4) + '</g>';
      break;
    }
    case 'armor_boots': {
      const sc = cfg.shoesColor;
      const w1 = d.shT + 2.2;
      const w2 = d.shB + 3.4;
      shin +=
        `<g transform="translate(0, 5)">${plate(c, limbPath(w1, w2, 86, d.shBulge), sc, w1 + 3)}` +
        glint('M -4 6 C -5 30 -4 60 -3 82', 0.45, 1.6) + crease('M 1 4 L 1 84', 0.2, 1) +
        crease(`M ${-w2} 70 L ${w2} 70`, 0.25, 1) + '</g>' +
        `<circle cx="0" cy="0" r="${d.shT + 3.4}" fill="${c.metal(sc, d.shT + 4)}" stroke="${tone(sc, -0.5)}" stroke-width="1"/>` +
        `<circle cx="0" cy="0" r="${(d.shT + 3.4) * 0.55}" fill="${tone(sc, 0.15)}" stroke="${tone(sc, -0.45)}" stroke-width="0.8"/>`;
      break;
    }
    case 'sneakers':
      shin +=
        `<g transform="translate(0, 66)"><path d="${limbPath(d.shB + 3, d.shB + 1.8, 29, 0)}" fill="${c.h('#f4f2ee', d.shB + 3)}"/>` +
        `<path d="M ${-(d.shB + 3)} 0 L ${d.shB + 3} 0 L ${d.shB + 3} 3 L ${-(d.shB + 3)} 3 Z" fill="${tone(cfg.shoesColor, 0)}" opacity="0.85"/></g>`;
      break;
    default:
      break;
  }

  const legName = s < 0 ? 'legL' : 'legR';
  const shinName = s < 0 ? 'shinL' : 'shinR';
  return (
    `${joint(c, legName)}${thigh}` +
    `${joint(c, shinName)}${shin}${buildFoot(c, s)}</g></g>`
  );
}

/* ═════════════════════════════ Hands & props ═════════════════════════════ */

function propMarkup(c: Ctx, type: PropType, s: Side): string {
  switch (type) {
    case 'sword': {
      const steel = c.h('#c9d0d7', 6, 0.3, -0.32);
      const gold = c.h('#c9a24a', 14, 0.3, -0.32);
      return (
        `<path d="M -4.6 14 L 4.6 14 L 3.8 98 L 0 116 L -3.8 98 Z" fill="${steel}" stroke="#76818c" stroke-width="0.8" stroke-linejoin="round"/>` +
        `<path d="M 0 16 L 0 104" fill="none" stroke="#76818c" stroke-width="1" stroke-opacity="0.55" stroke-linecap="round"/>` +
        `<path d="M -14 9 Q -14 6 -11 6 L 11 6 Q 14 6 14 9 L 14 13 Q 14 16 11 16 L -11 16 Q -14 16 -14 13 Z" fill="${gold}" stroke="#7d6125" stroke-width="0.9"/>` +
        `<rect x="-2.7" y="-12" width="5.4" height="18" rx="2.4" fill="${c.h('#4a2f1d', 3)}"/>` +
        crease('M -2.7 -7 L 2.7 -5 M -2.7 -2 L 2.7 0', 0.35, 1) +
        `<circle cx="0" cy="-14" r="3.8" fill="${gold}" stroke="#7d6125" stroke-width="0.8"/>`
      );
    }
    case 'shield': {
      const body = 'M -25 -14 L 25 -14 L 25 14 C 25 38 9 50 0 56 C -9 50 -25 38 -25 14 Z';
      return (
        `<path d="${body}" fill="${c.h('#35517c', 25, 0.22, -0.28)}" stroke="#9aa5b1" stroke-width="3.2" stroke-linejoin="round"/>` +
        `<path d="M -20 -9 L 20 -9 L 20 14 C 20 33 8 43 0 48 C -8 43 -20 33 -20 14 Z" fill="none" stroke="#d6b24a" stroke-width="1.2" stroke-opacity="0.8" stroke-linejoin="round"/>` +
        `<path d="M -3 4 L 3 4 L 3 12 L 11 12 L 11 18 L 3 18 L 3 36 L -3 36 L -3 18 L -11 18 L -11 12 L -3 12 Z" fill="#d6b24a" stroke="#8a6d22" stroke-width="0.8" stroke-linejoin="round"/>` +
        `<circle cx="0" cy="15" r="5.6" fill="${c.metal('#aeb8c2', 6)}" stroke="#5d6772" stroke-width="0.9"/>` +
        glint('M -19 -6 C -21 8 -17 22 -10 32', 0.28, 2.2) +
        `<circle cx="${-s * 20}" cy="-8" r="1.5" fill="#d9e0e6"/><circle cx="${s * 20}" cy="-8" r="1.5" fill="#d9e0e6"/>`
      );
    }
    case 'magnifier':
      return (
        `<rect x="-2.4" y="-12" width="4.8" height="42" rx="2.4" fill="${c.h('#6b3f22', 3)}"/>` +
        `<rect x="-3.4" y="26" width="6.8" height="6" rx="2" fill="${c.h('#b9923b', 4)}"/>` +
        `<circle cx="0" cy="48" r="16" fill="#cfe8f3" fill-opacity="0.35" stroke="#b9923b" stroke-width="3.6"/>` +
        `<circle cx="0" cy="48" r="13.2" fill="none" stroke="#8f6f26" stroke-width="0.8" stroke-opacity="0.6"/>` +
        `<path d="M -9 42 Q -6 35 1 33" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.75"/>`
      );
    case 'pipe':
      return (
        `<rect x="-1.9" y="-12" width="3.8" height="40" rx="1.9" fill="${c.h('#2a1d16', 2)}"/>` +
        `<rect x="-2.3" y="-12" width="4.6" height="6" rx="2.2" fill="#111"/>` +
        `<rect x="${s > 0 ? 0 : -16}" y="26" width="16" height="17" rx="5" fill="${c.h('#6b3f22', 8)}" stroke="#3b2313" stroke-width="0.9"/>` +
        `<ellipse cx="${s * 16}" cy="34.5" rx="2.3" ry="7.4" fill="#2d1c12" stroke="#3b2313" stroke-width="0.8"/>` +
        `<circle cx="${s * 16}" cy="34.5" r="1.4" fill="#ff7a2a"/>` +
        glint(`M ${s * 4} 29 C ${s * 8} 28 ${s * 12} 29 ${s * 13} 31`, 0.25, 1.2) +
        `<path d="M ${s * 19} 31 C ${s * 26} 23 ${s * 16} 16 ${s * 23} 8" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="1.6" stroke-linecap="round"/>`
      );
    case 'flintlock':
      return (
        `<rect x="-8" y="9" width="22" height="5" rx="2" fill="#5c2d16" />` +
        `<rect x="14" y="8" width="16" height="4" rx="1" fill="${c.metal('#94a3b8', 6)}" />` +
        `<circle cx="20" cy="13" r="3" fill="${c.h('#c9a24a', 3)}" />`
      );
    case 'hook':
      return (
        `<rect x="-7" y="-2" width="14" height="12" rx="3" fill="#3b2314"/>` +
        `<circle cx="0" cy="10" r="5" fill="${c.metal('#c9a24a', 5)}"/>` +
        `<path d="M 0 12 C -12 28 6 38 6 22" fill="none" stroke="${c.metal('#c9d0d7', 6)}" stroke-width="4.5" stroke-linecap="round"/>`
      );
    default:
      return '';
  }
}

function buildHand(c: Ctx, s: Side, prop: PropType): string {
  const { cfg, d, p } = c;
  const n = sfx(s);
  const armor = cfg.topType === 'armor';
  const handColor = armor ? tone(cfg.topColor, -0.12) : cfg.skinColor;
  const fillOf = (r: number): string => (armor ? c.metal(handColor, r) : c.h(handColor, r));
  const holding = prop !== 'none';
  const pw = d.palm;

  const palm = `<rect x="${-pw}" y="-3" width="${pw * 2}" height="19" rx="${pw * 0.85}" fill="${fillOf(pw)}"/>`;

  const phalanx = (w: number, len: number): string =>
    `<rect x="${-w / 2}" y="0" width="${w}" height="${len}" rx="${w / 2}" fill="${fillOf(w / 2)}"/>`;

  const tkx = -s * pw * 0.85;
  const tsg = tkx > 0 ? 1 : -1;
  const thumb =
    `<g id="${p}thumb${n}" transform="translate(${tkx}, 3) rotate(${tsg * (holding ? 50 : -28)})">` +
    phalanx(pw * 0.62, 9) +
    `<g id="${p}thumb${n}b" transform="translate(0, 9) rotate(${tsg * (holding ? 35 : 8)})">${phalanx(pw * 0.56, 7)}</g></g>`;

  const lens: Array<[number, number]> = [[9, 7], [10.4, 7.8], [9.2, 7], [7.4, 5.8]];
  const fingers = lens
    .map(([l1, l2], i) => {
      const kx = -s * (pw * 0.62 - i * pw * 0.41);
      const sg = kx > 0 ? 1 : -1;
      const w1 = pw * 0.56;
      const w2 = pw * 0.5;
      return (
        `<g id="${p}finger${n}${i + 1}" transform="translate(${kx}, 14) rotate(${sg * (holding ? 62 : 5)})">` +
        phalanx(w1, l1) +
        `<g id="${p}finger${n}${i + 1}b" transform="translate(0, ${l1}) rotate(${sg * (holding ? 46 : 12)})">${phalanx(w2, l2)}</g></g>`
      );
    })
    .join('');

  const slot = `<g id="${p}prop${n}" transform="translate(0, 10) rotate(0)">${propMarkup(c, prop, s)}</g>`;
  return prop === 'shield' ? `${palm}${thumb}${fingers}${slot}` : `${palm}${slot}${thumb}${fingers}`;
}

/* ═════════════════════════════════ Arms ═════════════════════════════════ */

function buildArm(c: Ctx, s: Side): string {
  const { cfg, d } = c;
  const n = sfx(s);
  const skin = cfg.skinColor;
  const tc = cfg.topColor;
  const prop = s < 0 ? cfg.propL : cfg.propR;

  let upper = tube(c, d.uaT, d.uaB, 70, d.uaBulge, skin);
  let fore = tube(c, d.faT, d.faB, 70, d.faBulge, skin);
  let shoulderTop = '';
  let elbowTop = '';
  let wristCap = c.h(skin, d.faB);
  let wristR = d.faB;

  switch (cfg.topType) {
    case 'shirt': {
      const t = 1.6;
      const mid = d.uaT - ((d.uaT - d.uaB) * 38) / 70;
      const f = c.h(tc, d.uaT + t + 2);
      upper +=
        `<path d="${limbPath(d.uaT + t, mid + t, 38, d.uaBulge * 0.8)}" fill="${f}"/>` +
        `<circle cx="0" cy="0" r="${d.uaT + t}" fill="${f}"/>` +
        `<path d="M ${-(mid + t)} 35 L ${mid + t} 35 L ${mid + t} 38 L ${-(mid + t)} 38 Z" fill="${tone(tc, -0.22)}"/>` +
        crease(`M ${-s * 2} 12 Q ${-s * 4} 24 ${-s * 3} 33`, 0.1);
      break;
    }
    case 'suit':
    case 'coat': {
      const coat = cfg.topType === 'coat';
      const t = coat ? 2.4 : 1.7;
      const cr = d.faB + t + 0.3;
      upper += tube(c, d.uaT + t, d.uaB + t, 70, d.uaBulge, tc) + crease(`M ${-s * 3} 16 Q ${-s * 5} 36 ${-s * 3} 58`, 0.12);
      fore +=
        tube(c, d.faT + t, d.faB + t + 0.6, 60, d.faBulge, tc) +
        `<rect x="${-cr}" y="56" width="${cr * 2}" height="9" rx="3.2" fill="${coat ? tone(tc, -0.3) : '#efece6'}" stroke="${tone(tc, -0.45)}" stroke-width="0.7"/>` +
        crease(`M ${-s * 2} 14 Q ${-s * 4} 32 ${-s * 2} 50`, 0.1);
      break;
    }
    case 'armor': {
      const pad = tone(tc, -0.5);
      const R = d.uaT + 5;
      upper += tube(c, d.uaT + 1.2, d.uaB + 1.2, 70, d.uaBulge, pad);
      fore += tube(c, d.faT + 1.2, d.faB + 1.2, 70, d.faBulge, pad);
      shoulderTop =
        `<path d="M ${-R} 4 A ${R} ${R} 0 0 1 ${R} 4 L ${R - 2} 20 Q 0 28 ${-R + 2} 20 Z" fill="${c.metal(tc, R)}" stroke="${tone(tc, -0.5)}" stroke-width="1" stroke-linejoin="round"/>` +
        crease(`M ${-R + 2} 13 Q 0 21 ${R - 2} 13`, 0.3, 1) +
        glint(`M ${-R + 4} 2 Q ${-R + 5} ${-R + 8} -2 ${4 - R + 2}`, 0.5, 1.6) +
        `<circle cx="0" cy="${4 - R + 6}" r="1.9" fill="${tone(tc, 0.35)}" stroke="${tone(tc, -0.45)}" stroke-width="0.7"/>`;
      elbowTop =
        `<g transform="translate(0, 15)">${plate(c, limbPath(d.faT + 2.4, d.faB + 2.6, 42, 1.6), tc, d.faT + 4)}` +
        glint('M -4 4 C -5 16 -4 28 -3 38', 0.4, 1.4) + '</g>' +
        `<rect x="${-(d.faB + 2.8)}" y="56" width="${(d.faB + 2.8) * 2}" height="8" rx="2.4" fill="${c.metal(tc, d.faB + 3)}" stroke="${tone(tc, -0.5)}" stroke-width="0.9"/>` +
        `<circle cx="0" cy="0" r="${d.faT + 3.2}" fill="${c.metal(tc, d.faT + 4)}" stroke="${tone(tc, -0.5)}" stroke-width="1"/>` +
        `<circle cx="0" cy="0" r="${(d.faT + 3.2) * 0.55}" fill="${tone(tc, 0.12)}" stroke="${tone(tc, -0.45)}" stroke-width="0.8"/>`;
      wristR = d.faB + 2.4;
      wristCap = c.metal(tone(tc, -0.12), wristR);
      break;
    }
    case 'tattered': {
      const t = 1.5;
      if (s > 0) {
        const clipUa = raggedRegion(c, 'ragUaR', 40, 5, 3, 30);
        upper += `<g clip-path="${clipUa}">${tube(c, d.uaT + t, d.uaB + t, 70, d.uaBulge, tc)}</g>`;
      } else {
        upper += tube(c, d.uaT + t, d.uaB + t, 70, d.uaBulge, tc);
        const clipFa = raggedRegion(c, 'ragFaL', 26, 5, 1, 30);
        fore += `<g clip-path="${clipFa}">${tube(c, d.faT + t, d.faB + t, 70, d.faBulge, tc)}</g>`;
      }
      upper += `<ellipse cx="${-s * 2}" cy="14" rx="4.5" ry="3" fill="#000" opacity="0.14"/>` + crease(`M ${s * 4} 22 L ${s * 1} 28`, 0.28, 1);
      break;
    }
  }

  const armName = s < 0 ? 'armL' : 'armR';
  const foreName = s < 0 ? 'forearmL' : 'forearmR';
  const wristName = s < 0 ? 'wristL' : 'wristR';
  return (
    `${joint(c, armName)}${upper}${shoulderTop}` +
    `${joint(c, foreName)}${fore}${elbowTop}` +
    `${joint(c, wristName)}<circle cx="0" cy="0" r="${wristR}" fill="${wristCap}"/>` +
    `<circle cx="0" cy="0" r="${wristR * 0.5}" fill="#000" opacity="0.08"/>${buildHand(c, s, prop)}</g></g></g>`
  );
}

/* ═════════════════════════ Clothing layers on the torso ═════════════════════════ */

const crewRegion = (nk: number, hem: number): string =>
  `M -90 -121 L ${-nk} -121 Q 0 -108 ${nk} -121 L 90 -121 L 90 ${hem} L -90 ${hem} Z`;

const veeRegion = (nk: number, hem: number, apex: number): string =>
  `M -90 -121 L ${-nk - 1} -121 L 0 ${apex} L ${nk + 1} -121 L 90 -121 L 90 ${hem} L -90 ${hem} Z`;

function topShirt(c: Ctx, outline: string): string {
  const { d, cfg } = c;
  const tc = cfg.topColor;
  const region = c.clip('topShirt', `<path d="${crewRegion(d.nk, -20)}"/>`);
  return (
    `<g clip-path="${region}">${cloth(outline, c.h(tc, 30))}` +
    `<path d="M ${-d.nk} -121 Q 0 -108 ${d.nk} -121" fill="none" stroke="${tone(tc, -0.3)}" stroke-width="2.4" stroke-linecap="round"/>` +
    crease(`M ${-d.wa + 2} -50 Q -4 -44 ${d.wa - 2} -50`, 0.1) +
    crease(`M ${-d.ch + 3} -88 Q ${-d.ch + 1} -70 ${-d.wa + 2} -52`, 0.1) +
    crease('M 12 -80 Q 16 -64 11 -46', 0.08) +
    glint(`M ${-d.sh + 3} -108 C ${-d.sh + 2} -100 ${-d.ch + 2} -96 ${-d.ch + 2} -88`, 0.22, 1.6) +
    `<path d="M ${-halfWidthAt(d, -21)} -21 L ${halfWidthAt(d, -21)} -21" fill="none" stroke="${tone(tc, -0.3)}" stroke-width="1.6" stroke-opacity="0.6"/>` +
    '</g>'
  );
}

function topSuit(c: Ctx, outline: string): string {
  const { d, cfg } = c;
  const tc = cfg.topColor;
  const nk = d.nk;
  const region = c.clip('topSuit', `<path d="${veeRegion(nk, 3, -66)}"/>`);
  const lapel = (s: Side): string =>
    `<path d="M ${s * (nk + 1)} -121 L ${s * (nk + 9)} -117 L ${s * 22} -100 L ${s * 13} -90 L ${s * 7} -80 L 0 -66 Z" ` +
    `fill="${c.h(tone(tc, 0.07), 24)}" stroke="${tone(tc, -0.4)}" stroke-width="0.9" stroke-linejoin="round"/>`;
  return (
    `<path d="M ${-nk - 1} -121 L 0 -66 L ${nk + 1} -121 Z" fill="#f1efe9"/>` +
    `<path d="M ${-nk - 1} -124 L ${-nk - 1} -117 L -3 -111 L -1 -118 Z" fill="#fbfaf6" stroke="#c9c5ba" stroke-width="0.6"/>` +
    `<path d="M ${nk + 1} -124 L ${nk + 1} -117 L 3 -111 L 1 -118 Z" fill="#fbfaf6" stroke="#c9c5ba" stroke-width="0.6"/>` +
    `<path d="M -3.2 -119 L 3.2 -119 L 2.4 -111 L -2.4 -111 Z" fill="#7a1f2e"/>` +
    `<path d="M -2.4 -111 L 2.4 -111 L 4.2 -84 L 0 -76 L -4.2 -84 Z" fill="${c.h('#7a1f2e', 4.2)}"/>` +
    glint('M -0.6 -108 L -1.2 -86', 0.3, 1) +
    `<g clip-path="${region}">${cloth(outline, c.h(tc, 30))}` +
    lapel(-1) + lapel(1) +
    crease(`M ${-d.wa + 3} -56 Q ${-d.wa} -40 ${-d.wa + 1} -22`, 0.14) +
    crease(`M ${d.wa - 3} -56 Q ${d.wa} -40 ${d.wa - 1} -22`, 0.14) +
    crease('M 9 -44 L 19 -46', 0.3, 1) + crease('M -19 -46 L -9 -44', 0.3, 1) +
    `<circle cx="3.5" cy="-50" r="1.8" fill="${tone(tc, -0.5)}"/><circle cx="3.5" cy="-36" r="1.8" fill="${tone(tc, -0.5)}"/>` +
    glint(`M ${-d.sh + 3} -108 C ${-d.sh + 2} -100 ${-d.ch + 2} -96 ${-d.ch + 2} -88`, 0.22, 1.6) +
    `<path d="M ${-halfWidthAt(d, 2)} 2 L ${halfWidthAt(d, 2)} 2" fill="none" stroke="${tone(tc, -0.35)}" stroke-width="1.6" stroke-opacity="0.6"/>` +
    '</g>'
  );
}

function topArmor(c: Ctx, outline: string): string {
  const { d, cfg } = c;
  const tc = cfg.topColor;
  const edge = tone(tc, -0.5);
  const f = c.metal(tc, 30);
  const region = c.clip('topArmor', `<path d="${crewRegion(d.nk, -28)}"/>`);
  let out =
    `<g clip-path="${region}">${cloth(outline, f)}` +
    `<path d="${outline}" fill="none" stroke="${edge}" stroke-width="1.2"/>` +
    crease('M 0 -118 L 0 -30', 0.28, 1.2) +
    glint('M -3 -116 L -3 -34', 0.45, 1.6) +
    crease(`M ${-d.ch + 3} -96 Q 0 -84 ${d.ch - 3} -96`, 0.28, 1.2) +
    crease(`M ${-d.wa - 1} -62 Q 0 -54 ${d.wa + 1} -62`, 0.26, 1.1) +
    crease(`M ${-d.wa} -48 Q 0 -41 ${d.wa} -48`, 0.26, 1.1) +
    glint(`M ${-d.ch + 4} -100 C ${-d.ch + 3} -90 ${-d.wa + 4} -76 ${-d.wa + 4} -62`, 0.4, 2.4) +
    `<circle cx="${-d.ch + 5}" cy="-102" r="1.7" fill="${tone(tc, 0.35)}"/><circle cx="${d.ch - 5}" cy="-102" r="1.7" fill="${tone(tc, 0.35)}"/>` +
    `<path d="M -60 -28.5 L 60 -28.5" fill="none" stroke="${edge}" stroke-width="1.2"/></g>` +
    `<path d="M ${-d.nk - 5} -119 Q 0 -108 ${d.nk + 5} -119 L ${d.nk + 4} -128 Q 0 -122 ${-d.nk - 4} -128 Z" fill="${c.metal(tc, d.nk + 6)}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/>`;
  const lames: Array<[number, number]> = [[-30, -20], [-22, -11], [-13, -2]];
  lames.forEach(([y1, y2], i) => {
    const clipId = bandClip(c, `fauld${i}`, y1, y2);
    const hw = halfWidthAt(d, y2 - 1);
    out +=
      `<g clip-path="${clipId}">${cloth(outline, c.metal(tone(tc, i * -0.05), 30))}</g>` +
      `<path d="M ${-hw} ${y2} L ${hw} ${y2}" fill="none" stroke="${edge}" stroke-width="1.1"/>`;
  });
  return out;
}

function topTattered(c: Ctx, outline: string): string {
  const { d, cfg } = c;
  const tc = cfg.topColor;
  const nk = d.nk;
  const region = c.clip(
    'topTattered',
    `<path d="M -90 -121 L ${-nk} -121 Q -2 -112 ${nk} -121 L 90 -121 L 90 -26 L 52 -14 L 44 -27 L 34 -10 L 24 -26 L 14 -12 L 4 -25 ` +
      'L -6 -9 L -16 -27 L -26 -13 L -36 -28 L -48 -15 L -90 -26 Z"/>',
  );
  const rip = (pts: string): string =>
    `<path d="${pts}" fill="${c.h(cfg.skinColor, 24)}" stroke="${tone(tc, -0.4)}" stroke-width="1" stroke-linejoin="round"/>`;
  return (
    `<g clip-path="${region}">${cloth(outline, c.h(tc, 30))}` +
    rip('M -18 -98 L -8 -102 L -3 -92 L -9 -82 L -17 -86 Z') +
    rip('M 7 -62 L 17 -66 L 19 -54 L 11 -45 L 6 -52 Z') +
    rip(`M ${-d.sh + 2} -112 L ${-d.sh + 12} -108 L ${-d.sh + 8} -98 L ${-d.sh} -102 Z`) +
    crease('M -15 -96 L -7 -88 M -14 -90 L -9 -84', 0.35, 0.9) +
    crease('M 9 -60 L 16 -52', 0.35, 0.9) +
    `<ellipse cx="14" cy="-92" rx="7" ry="5" fill="#000" opacity="0.12"/>` +
    `<ellipse cx="-12" cy="-40" rx="9" ry="6" fill="#000" opacity="0.14"/>` +
    `<path d="M 22 -84 L 24 -70" fill="none" stroke="${tone(tc, -0.55)}" stroke-width="1.2" stroke-dasharray="2 2"/>` +
    glint(`M ${-d.sh + 3} -108 C ${-d.sh + 2} -100 ${-d.ch + 2} -96 ${-d.ch + 2} -88`, 0.16, 1.6) +
    '</g>' +
    `<path d="M ${-nk} -121 Q -2 -112 ${nk} -121" fill="none" stroke="${tone(tc, -0.3)}" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 2"/>`
  );
}

function coatOutline(d: Dims): string {
  const { sh: s, ch: c, wa: w, hi: h, nk } = d;
  return (
    `M ${-nk - 1} -122 C ${-nk - 7} -119 ${-s + 5} -118 ${-s - 1} -111 C ${-s - 3} -104 ${-c - 2} -98 ${-c - 2} -90 ` +
    `C ${-c - 2} -76 ${-w - 4} -62 ${-w - 3} -42 C ${-w - 3} -26 ${-h - 5} -8 ${-h - 8} 20 C ${-h - 10} 44 ${-h - 13} 62 ${-h - 16} 84 ` +
    `Q 0 90 ${h + 16} 84 C ${h + 13} 62 ${h + 10} 44 ${h + 8} 20 C ${h + 5} -8 ${w + 3} -26 ${w + 3} -42 ` +
    `C ${w + 4} -62 ${c + 2} -76 ${c + 2} -90 C ${c + 2} -98 ${s + 3} -104 ${s + 1} -111 C ${s - 5} -118 ${nk + 7} -119 ${nk + 1} -122 Z`
  );
}

function topCoat(c: Ctx): string {
  const { d, cfg } = c;
  const tc = cfg.topColor;
  const nk = d.nk;
  const outline = coatOutline(d);
  const dark = tone(tc, -0.45);
  const region = c.clip('topCoat', `<path d="${veeRegion(nk, 120, -74)}"/>`);
  const belt = bandClip(c, 'coatBelt', -27, -17);
  const lapel = (s: Side): string =>
    `<path d="M ${s * (nk + 1)} -121 L ${s * (nk + 10)} -117 L ${s * 26} -100 L ${s * 14} -90 L ${s * 8} -82 L 0 -74 Z" ` +
    `fill="${c.h(tone(tc, 0.08), 28)}" stroke="${dark}" stroke-width="1" stroke-linejoin="round"/>`;
  const collar = (s: Side): string =>
    `<path d="M ${s * (nk + 8)} -119 C ${s * (nk + 10)} -130 ${s * (nk + 5)} -136 ${s * (nk - 1)} -134 L ${s * (nk - 2)} -122 Z" ` +
    `fill="${c.h(tone(tc, -0.08), 14)}" stroke="${dark}" stroke-width="0.9" stroke-linejoin="round"/>`;
  const buttons = [-56, -40, 4, 30]
    .map((y) =>
      [-1, 1]
        .map((s) => `<circle cx="${s * 6.5}" cy="${y}" r="1.9" fill="${tone(tc, -0.5)}"/><circle cx="${s * 6.5 - 0.5}" cy="${y - 0.5}" r="0.6" fill="#fff" opacity="0.45"/>`)
        .join(''),
    )
    .join('');
  return (
    `<path d="M ${-nk - 1} -121 L 0 -74 L ${nk + 1} -121 Z" fill="#d9d5c9"/>` +
    `<g clip-path="${region}">${cloth(outline, c.h(tc, 40))}` +
    lapel(-1) + lapel(1) +
    crease('M 0 -74 L 0 86', 0.28, 1.3) +
    crease('M -15 6 Q -18 44 -23 84', 0.14, 1.4) + crease('M 15 6 Q 18 44 23 84', 0.18, 1.4) +
    crease('M -25 10 L -13 8', 0.3, 1) + crease('M 13 8 L 25 10', 0.3, 1) +
    glint(`M ${-d.sh + 2} -108 C ${-d.sh + 1} -100 ${-d.ch} -96 ${-d.ch} -88`, 0.2, 1.8) +
    buttons +
    `<g clip-path="${belt}">${cloth(outline, c.h(dark, 40))}</g>` +
    `<rect x="-5.5" y="-27.5" width="11" height="10" rx="1.6" fill="#c9a64a" stroke="#8a6d22" stroke-width="0.9"/>` +
    `<rect x="-2.6" y="-25" width="5.2" height="5" rx="0.8" fill="#6e5518"/>` +
    `<path d="M ${-d.hi - 12} 81 Q 0 87 ${d.hi + 12} 81" fill="none" stroke="${dark}" stroke-width="1" stroke-dasharray="3 2"/>` +
    '</g>' +
    collar(-1) + collar(1)
  );
}

function skirtLayer(c: Ctx): string {
  const { d, cfg } = c;
  const bc = cfg.bottomColor;
  const { wa: w, hi: h } = d;
  const skirt =
    `M ${-w - 1} -22 C ${-w - 2} -12 ${-h - 6} 4 ${-h - 12} 52 Q ${-h - 14} 60 ${-h - 6} 62 Q ${-h / 2} 67 0 62 ` +
    `Q ${h / 2} 67 ${h + 6} 62 Q ${h + 14} 60 ${h + 12} 52 C ${h + 6} 4 ${w + 2} -12 ${w + 1} -22 Z`;
  let pleats = '';
  for (let i = -4; i <= 4; i++) {
    pleats += crease(`M ${i * 3.4} -18 C ${i * 5} 10 ${i * 8} 40 ${i * 9.6} 62`, i % 2 === 0 ? 0.14 : 0.08, 1.2);
  }
  return (
    `<path d="${skirt}" fill="${c.h(bc, h + 12, 0.18, -0.3)}" stroke="${tone(bc, -0.4)}" stroke-width="0.9" stroke-linejoin="round"/>` +
    pleats +
    glint(`M ${-w - 4} -8 C ${-h - 6} 14 ${-h - 9} 38 ${-h - 10} 54`, 0.22, 1.6) +
    `<path d="M ${-w - 1.5} -27 L ${w + 1.5} -27 L ${w + 1.5} -18 L ${-w - 1.5} -18 Z" fill="${tone(bc, -0.32)}" stroke="${tone(bc, -0.5)}" stroke-width="0.8" stroke-linejoin="round"/>` +
    `<circle cx="0" cy="-22.5" r="2.3" fill="#c9a64a" stroke="#8a6d22" stroke-width="0.7"/>`
  );
}

/* ═════════════════════════════════ Head ═════════════════════════════════ */

function headOutline(d: Dims): string {
  const { cr, jw, cw } = d;
  return (
    `M 0 -64 C ${cr * 0.6} -64 ${cr} -56 ${cr} -41 C ${cr} -31 ${jw + 2.5} -22 ${jw} -15 ` +
    `C ${jw - 2.5} -9 ${cw + 3} -5.5 ${cw} -5.5 Q 0 -2.5 ${-cw} -5.5 C ${-cw - 3} -5.5 ${-jw + 2.5} -9 ${-jw} -15 ` +
    `C ${-jw - 2.5} -22 ${-cr} -31 ${-cr} -41 C ${-cr} -56 ${-cr * 0.6} -64 0 -64 Z`
  );
}

interface HairLayers {
  back: string;
  front: string;
}

function buildHair(c: Ctx): HairLayers {
  const { cfg, d } = c;
  const hc = cfg.hairColor;
  const W = d.cr + 2.5;
  const fill = c.v(hc, -76, 24, 0.26, -0.32);
  const line = tone(hc, -0.4);
  const rim = (path: string): string =>
    `<path d="${path}" fill="none" stroke="${tone(hc, 0.55)}" stroke-opacity="0.5" stroke-width="1.5" stroke-linecap="round"/>`;
  const strand = (path: string): string =>
    `<path d="${path}" fill="none" stroke="${line}" stroke-opacity="0.45" stroke-width="0.9" stroke-linecap="round"/>`;
  const solid = (path: string): string =>
    `<path d="${path}" fill="${fill}" stroke="${line}" stroke-width="0.8" stroke-linejoin="round"/>`;

  switch (cfg.hairStyle) {
    case 'short':
      return {
        back: '',
        front:
          solid(
            `M ${-W} -34 C ${-W - 2} -62 ${-W + 8} -73 2 -72 C ${W - 8} -73 ${W + 2} -62 ${W} -34 L ${W - 2.5} -34 ` +
              `C ${W - 3} -43 ${W - 5} -50 ${W - 9} -54 C ${W - 14} -54 6 -58 0 -60 C -6 -58 ${-W + 13} -55 ${-W + 9} -54 ` +
              `C ${-W + 5} -50 ${-W + 3} -43 ${-W + 2.5} -34 Z`,
          ) +
          strand('M -6 -68 Q -4 -62 -10 -57') + strand('M 5 -70 Q 7 -64 1 -60') + strand('M 15 -65 Q 17 -60 11 -56') +
          rim(`M ${-W + 3} -48 C ${-W + 3} -62 -10 -70 4 -69`),
      };
    case 'slick':
      return {
        back: '',
        front:
          solid(
            `M ${-W} -36 C ${-W - 2} -63 ${-W + 7} -75 3 -74 C ${W - 7} -75 ${W + 2} -63 ${W} -36 L ${W - 2} -36 ` +
              `C ${W - 3} -47 ${W - 5} -55 ${W - 9} -58 C ${W - 14} -62 ${-W + 14} -62 ${-W + 9} -58 ` +
              `C ${-W + 5} -55 ${-W + 3} -47 ${-W + 2} -36 Z`,
          ) +
          strand('M -10 -72 Q -12 -65 -8 -61') + strand('M -4 -73 Q 6 -68 14 -62') + strand('M 2 -73 Q 12 -70 19 -63') +
          glint('M -18 -66 Q 0 -78 20 -64', 0.4, 2) + rim(`M ${-W + 3} -50 C ${-W + 3} -64 -10 -72 4 -72`),
      };
    case 'long':
      return {
        back: solid(
          `M ${-W} -40 C ${-W - 4} -66 -14 -74 0 -74 C 14 -74 ${W + 4} -66 ${W} -40 C ${W + 5} -18 ${W + 6} 12 ${W + 2} 30 ` +
            `C ${W - 1} 36 ${W - 9} 36 ${W - 12} 30 C ${W - 13} 18 12 8 11 -6 L -11 -6 C -12 8 ${-W + 13} 18 ${-W + 12} 30 ` +
            `C ${-W + 9} 36 ${-W + 1} 36 ${-W - 2} 30 C ${-W - 6} 12 ${-W - 5} -18 ${-W} -40 Z`,
        ) + strand(`M ${W + 1} -14 C ${W + 2} 6 ${W} 20 ${W - 3} 31`) + strand(`M ${-W - 1} -14 C ${-W - 2} 6 ${-W} 20 ${-W + 3} 31`),
        front:
          solid(
            `M ${-W + 1} -34 C ${-W - 1} -64 -12 -74 0 -72 C 12 -74 ${W + 1} -64 ${W - 1} -34 C ${W - 3} -42 ${W - 6} -50 ${W - 10} -54 ` +
              `C 8 -62 3 -60 0 -56 C -3 -60 -8 -62 ${-W + 10} -54 C ${-W + 6} -50 ${-W + 3} -42 ${-W + 1} -34 Z`,
          ) +
          strand('M 0 -66 Q -8 -62 -14 -56') + strand('M 0 -66 Q 8 -62 14 -56') + strand('M -4 -71 Q -14 -64 -19 -52') +
          rim(`M ${-W + 3} -46 C ${-W + 3} -62 -10 -72 2 -71`),
      };
    case 'curly': {
      const puffs: Array<[number, number, number]> = [];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI + (Math.PI * i) / 10;
        puffs.push([Math.cos(a) * (d.cr + 3.5), -38 + Math.sin(a) * 31, 9.5]);
      }
      for (let i = 0; i < 7; i++) {
        const a = Math.PI + (Math.PI * (i + 0.5)) / 7;
        puffs.push([Math.cos(a) * (d.cr - 3), -40 + Math.sin(a) * 27, 8.2]);
      }
      puffs.push([-(d.cr + 4.5), -30, 6.5], [d.cr + 4.5, -30, 6.5], [-(d.cr + 4), -21, 5.2], [d.cr + 4, -21, 5.2]);
      const circle = ([x, y, r]: [number, number, number]): string =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${line}" stroke-width="0.7"/>`;
      const fringe: Array<[number, number, number]> = [[-15, -57, 6.5], [-8, -61, 6.8], [0, -63, 7], [8, -61, 6.8], [15, -57, 6.5]];
      return {
        back: puffs.map(circle).join(''),
        front:
          fringe.map(circle).join('') +
          fringe.map(([x, y, r]) => `<circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.35}" fill="#fff" opacity="0.12"/>`).join(''),
      };
    }
    default:
      return { back: '', front: '' };
  }
}

function buildEye(c: Ctx, s: Side): string {
  const { cfg, d, p, female } = c;
  const n = sfx(s);
  const ex = s * d.eyeX;
  const ey = -39;
  const type = cfg.eyeType;

  // Pirate Eye Patch support on left eye
  if (s < 0 && cfg.eyePatch) {
    return `<g id="${p}eye${n}">` +
      `<path d="M ${ex - 15} ${ey - 10} L ${ex + 26} ${ey + 18}" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M ${ex - 15} ${ey + 16} L ${ex + 24} ${ey - 8}" stroke="#1c1917" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M ${ex - 8} ${ey - 8} C ${ex} ${ey - 11}, ${ex + 9} ${ey - 8}, ${ex + 8} ${ey + 11} C ${ex} ${ey + 11}, ${ex - 8} ${ey + 11}, ${ex - 8} ${ey - 8} Z" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>` +
      `<circle cx="${ex}" cy="${ey}" r="2" fill="#27272a" opacity="0.5"/>` +
      `</g>`;
  }

  const almond = `M ${ex - 5.8} ${ey} Q ${ex} ${ey - 6.4} ${ex + 5.8} ${ey} Q ${ex} ${ey + 5.4} ${ex - 5.8} ${ey} Z`;
  const eyeClip = c.clip(`eye${n}`, `<path d="${almond}"/>`);

  const xo = ex + s * 7;
  const xi = ex - s * 7;
  let yo = ey - 6;
  let yi = ey - 6;
  if (type === 'serious') {
    yo = ey - 1.9;
    yi = ey - 1.9;
  } else if (type === 'angry') {
    yo = ey - 4.6;
    yi = ey + 1;
  }
  const lidded = type === 'serious' || type === 'angry';
  const slope = (yi - yo) / (xi - xo);
  const yAt = (x: number): number => yo + slope * (x - xo);
  const lidPlane = lidded
    ? c.clip(
        `lid${n}`,
        `<polygon points="${ex + s * 10} ${yAt(ex + s * 10)} ${ex - s * 10} ${yAt(ex - s * 10)} ${ex - s * 10} ${ey + 12} ${ex + s * 10} ${ey + 12}"/>`,
      )
    : '';

  const irisColor =
    type === 'cataract' ? '#cfd8dc' : cfg.eyeColor ?? (type === 'angry' ? '#9a2d1f' : type === 'serious' ? '#5a4632' : '#3f6f8f');
  const sclera = type === 'cataract' ? '#dfe6e8' : '#f4f1ea';
  const ix = ex - s * 0.4;
  const iy = ey + 0.4;

  let inner =
    `<path d="${almond}" fill="${sclera}"/>` +
    `<circle class="iris" cx="${ix}" cy="${iy}" r="3.4" fill="${irisColor}" stroke="${tone(irisColor, -0.45)}" stroke-width="0.7"/>`;
  if (type === 'cataract') {
    inner +=
      `<circle id="${p}pupil${n}" class="pupil" cx="${ix}" cy="${iy}" r="1.3" fill="#8c989e"/>` +
      `<circle cx="${ix}" cy="${iy}" r="3.4" fill="#fff" opacity="0.5"/>`;
  } else {
    inner +=
      `<circle id="${p}pupil${n}" class="pupil" cx="${ix}" cy="${iy}" r="1.7" fill="#0b0b0e"/>` +
      `<circle cx="${ix + 1.1}" cy="${iy - 1.1}" r="0.9" fill="#fff" opacity="0.92"/>` +
      `<circle cx="${ix - 0.9}" cy="${iy + 0.9}" r="0.45" fill="#fff" opacity="0.7"/>`;
  }
  inner += `<rect x="${ex - 8}" y="${ey - 7}" width="16" height="3.4" fill="#000" opacity="0.12"/>`;

  const wrapped = lidded ? `<g clip-path="${lidPlane}">${inner}</g>` : inner;
  const lash = lidded
    ? `<path d="M ${xo} ${yo} L ${xi} ${yi}" fill="none" stroke="#1a1213" stroke-width="1.8" stroke-linecap="round"/>`
    : `<path d="M ${ex - 5.8} ${ey} Q ${ex} ${ey - 6.4} ${ex + 5.8} ${ey}" fill="none" stroke="#1a1213" stroke-width="1.5" stroke-linecap="round"/>`;
  const flick = female
    ? `<path d="M ${ex + s * 5.6} ${ey - 0.4} L ${ex + s * 8.2} ${ey - 2.4}" fill="none" stroke="#1a1213" stroke-width="1.3" stroke-linecap="round"/>`
    : '';
  const lower = `<path d="M ${ex - 5} ${ey + 1} Q ${ex} ${ey + 5.4} ${ex + 5} ${ey + 1}" fill="none" stroke="${tone(cfg.skinColor, -0.45)}" stroke-opacity="0.45" stroke-width="0.8" stroke-linecap="round"/>`;

  return `<g id="${p}eye${n}"><g clip-path="${eyeClip}">${wrapped}</g>${lash}${flick}${lower}</g>`;
}

function buildBrow(c: Ctx, s: Side): string {
  const { cfg, d, p } = c;
  const n = sfx(s);
  const ex = s * d.eyeX;
  const ey = -39;
  const xo = ex + s * 7.5;
  const xi = ex - s * 7.5;
  let yo = ey - 9.5;
  let yi = ey - 9.8;
  let arch = 2;
  let t = 2.2;
  switch (cfg.eyeType) {
    case 'serious':
      yo = ey - 9;
      yi = ey - 9;
      arch = 0.4;
      t = 3;
      break;
    case 'angry':
      yo = ey - 11.5;
      yi = ey - 6.8;
      arch = 0.6;
      t = 3;
      break;
    case 'cataract':
      yo = ey - 10.5;
      yi = ey - 10.5;
      arch = 2.6;
      t = 1.6;
      break;
    default:
      break;
  }
  const col = cfg.hairStyle === 'none' ? tone(cfg.skinColor, -0.5) : tone(cfg.hairColor, -0.15);
  const xm = (xo + xi) / 2;
  const ym = (yo + yi) / 2 - arch;
  return (
    `<path id="${p}brow${n}" d="M ${xo} ${yo} Q ${xm} ${ym} ${xi} ${yi} L ${xi} ${yi + t} Q ${xm} ${ym + t} ${xo} ${yo + t} Z" ` +
    `fill="${col}" stroke="${col}" stroke-width="0.6" stroke-linejoin="round"/>`
  );
}

function buildHead(c: Ctx): string {
  const { cfg, d, p, female } = c;
  const skin = cfg.skinColor;
  const { cr, jw, cw, nk } = d;
  const outline = headOutline(d);
  const clipHead = c.clip('head', `<path d="${outline}"/>`);
  const faceFill = c.h(skin, cr + 1, 0.12, -0.2);
  const shade = tone(skin, -0.5);
  const lipCol = mix(skin, '#b0505a', 0.5);
  const hair = buildHair(c);

  const drop = { neutral: 0, smile: 0, teeth: 3.2, open: 8 }[cfg.mouthType];
  const mw = female ? 6 : 7.2;

  const ear = (s: Side): string =>
    `<ellipse cx="${s * (cr + 0.6)}" cy="-38" rx="4.2" ry="7" fill="${c.h(skin, 5)}"/>` +
    `<ellipse cx="${s * (cr + 1)}" cy="-38" rx="1.9" ry="4.2" fill="${shade}" opacity="0.28"/>` +
    (cfg.earring && s > 0 ? `<circle cx="${cr + 4.8}" cy="-34" r="3.8" fill="none" stroke="${c.metal('#c9a24a', 4)}" stroke-width="1.8"/>` : '');

  const cavity =
    `<path d="M ${-jw + 3.5} -17.5 L ${jw - 3.5} -17.5 C ${jw - 4} -12 ${cw} -9 ${cw - 2} -7 L ${-cw + 2} -7 ` +
    `C ${-cw} -9 ${-jw + 4} -12 ${-jw + 3.5} -17.5 Z" fill="#2b0d12"/>`;
  const upperTeeth =
    cfg.mouthType === 'teeth' || cfg.mouthType === 'open'
      ? `<path d="M ${-mw} -17.5 L ${mw} -17.5 L ${mw - 0.6} -14.4 Q 0 -13.2 ${-mw + 0.6} -14.4 Z" fill="#f4f1ea" stroke="#cfc9bb" stroke-width="0.5"/>` +
        (cfg.mouthType === 'teeth' ? `<rect x="-1.5" y="-17.5" width="3.2" height="3" fill="${c.metal('#eab308', 3)}"/>` : '') +
        crease('M 0 -17.5 L 0 -14', 0.15, 0.6)
      : '';
  const upperLip = `<path d="M ${-mw - 0.5} -17.5 Q ${-mw / 2} -20.8 0 -19.4 Q ${mw / 2} -20.8 ${mw + 0.5} -17.5 Q 0 -16.7 ${-mw - 0.5} -17.5 Z" fill="${lipCol}" opacity="0.85"/>`;

  const jawClip = c.clip('jaw', '<rect x="-40" y="-17.5" width="80" height="40"/>');
  let mouthLine = '';
  if (cfg.mouthType === 'neutral') {
    mouthLine = `<path d="M ${-mw} -17.5 Q 0 -16.5 ${mw} -17.5" fill="none" stroke="${shade}" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (cfg.mouthType === 'smile') {
    mouthLine =
      `<path d="M ${-mw - 2} -19 Q 0 -13.4 ${mw + 2} -19" fill="none" stroke="${shade}" stroke-width="1.6" stroke-linecap="round"/>` +
      crease(`M ${-mw - 4} -19 q -1.4 1 -0.8 2.6 M ${mw + 4} -19 q 1.4 1 0.8 2.6`, 0.22, 1);
  }
  const lowerLip =
    cfg.mouthType === 'neutral' || cfg.mouthType === 'smile'
      ? `<path d="M ${-mw + 1} -17 Q 0 -16.6 ${mw - 1} -17 Q ${mw / 2} -13 0 -13 Q ${-mw / 2} -13 ${-mw + 1} -17 Z" fill="${lipCol}" opacity="0.6"/>`
      : '';
  const lowerTeeth =
    cfg.mouthType === 'teeth' || cfg.mouthType === 'open'
      ? `<path d="M ${-mw + 0.6} -17.5 L ${mw - 0.6} -17.5 L ${mw - 1.2} ${cfg.mouthType === 'open' ? -15 : -14.4} L ${-mw + 1.2} ${cfg.mouthType === 'open' ? -15 : -14.4} Z" fill="#f1eee6" stroke="#cfc9bb" stroke-width="0.5"/>`
      : '';
  const tongue =
    cfg.mouthType === 'open' ? `<ellipse cx="0" cy="-17.8" rx="5.6" ry="3.2" fill="#c4575f"/>` : '';

  // Facial beard
  const beard = cfg.beardType === 'pirate_beard'
    ? `<path d="M -11 -17 C -3 -21 3 -21 11 -17 C 8 -11 -8 -11 -11 -17 Z" fill="${cfg.hairColor}"/>` +
      `<path d="M -6 -13 C -9 11 -3 27 0 33 C 3 27 9 11 6 -13 Z" fill="${cfg.hairColor}" stroke="${tone(cfg.hairColor, -0.4)}" stroke-width="0.9"/>` +
      `<rect x="-4.5" y="16" width="9" height="5" rx="1.5" fill="${c.metal('#eab308', 5)}"/>`
    : '';

  const jaw =
    `${joint(c, 'jaw')}<g transform="translate(0, ${drop})">${tongue}` +
    `<g clip-path="${jawClip}"><path d="${outline}" fill="${faceFill}"/>` +
    `<ellipse cx="0" cy="-3" rx="${jw}" ry="5" fill="#000" opacity="0.1"/>` +
    `<ellipse cx="-2.5" cy="-9.5" rx="3.2" ry="1.6" fill="#fff" opacity="0.12"/></g>` +
    `${lowerLip}${mouthLine}${lowerTeeth}${beard}</g></g>`;

  const nose =
    `<path d="M -1.2 -38 Q -2.6 -30 -4.6 -26.4 Q -5.6 -24.4 -3 -23.8 Q 0 -22.6 3 -23.8 Q 5.6 -24.4 4.6 -26.4 Q 2.6 -30 1.2 -38 Z" fill="#000" opacity="0.08"/>` +
    `<ellipse cx="0" cy="-25.4" rx="3.2" ry="2.1" fill="${tone(skin, 0.14)}" opacity="0.7"/>` +
    `<ellipse cx="-2.3" cy="-23.9" rx="1.1" ry="0.7" fill="${shade}" opacity="0.7"/><ellipse cx="2.3" cy="-23.9" rx="1.1" ry="0.7" fill="${shade}" opacity="0.7"/>` +
    `<path d="M -4.4 -26.5 Q -5.2 -24.5 -3 -23.7" fill="none" stroke="${shade}" stroke-opacity="0.5" stroke-width="0.9" stroke-linecap="round"/>` +
    `<path d="M 4.4 -26.5 Q 5.2 -24.5 3 -23.7" fill="none" stroke="${shade}" stroke-opacity="0.5" stroke-width="0.9" stroke-linecap="round"/>` +
    glint('M -0.8 -37 Q -1.6 -31 -2.6 -28', 0.22, 1.1);
  const blush = mix(skin, '#d0505a', 0.5);
  const cheeks =
    `<ellipse cx="${-(cr - 8.5)}" cy="-26" rx="5" ry="3.2" fill="${blush}" opacity="${female ? 0.34 : 0.2}"/>` +
    `<ellipse cx="${cr - 8.5}" cy="-26" rx="5" ry="3.2" fill="${blush}" opacity="${female ? 0.34 : 0.2}"/>`;

  const face =
    `<path d="${outline}" fill="${faceFill}"/>` +
    `<g clip-path="${clipHead}">` +
    `<ellipse cx="-4" cy="-56" rx="11" ry="5" fill="#fff" opacity="0.13"/>` +
    `<ellipse cx="${cr - 1}" cy="-30" rx="5" ry="22" fill="#000" opacity="0.08"/>` +
    `<ellipse cx="${-(cr - 1)}" cy="-30" rx="3" ry="20" fill="#fff" opacity="0.06"/>` +
    `<path d="M ${-cr} -52 Q 0 -48 ${cr} -52 L ${cr} -64 L ${-cr} -64 Z" fill="#000" opacity="0.04"/></g>` +
    cavity + upperTeeth + upperLip;

  // Custom accessory hat
  let hatContent = cfg.customHatSvg || '';
  if (!hatContent && cfg.hatType === 'pirate_tricorne') {
    hatContent =
      `<path d="M -48 -46 C 0 -84, 0 -84, 48 -46 C 36 -64, -36 -64, -48 -46 Z" fill="#0f172a" />` +
      `<path d="M -30 -49 C 0 -86, 0 -86, 30 -49 L 24 -39 C 0 -48, 0 -48, -24 -39 Z" fill="#1e293b" />` +
      `<path d="M -54 -45 C -32 -71, 32 -71, 54 -45 C 38 -31, -38 -31, -54 -45 Z" fill="#0f172a" stroke="#020617" stroke-width="1.5" />` +
      `<path d="M -52 -46 C -32 -69, 32 -69, 52 -46" fill="none" stroke="${c.metal('#c9a24a', 30)}" stroke-width="2.6" stroke-linecap="round" />` +
      `<path d="M 23 -52 C 45 -92, 58 -82, 26 -46 Z" fill="#dc2626" />` +
      `<circle cx="0" cy="-48" r="5" fill="#f8fafc" />` +
      `<rect x="-2.8" y="-45" width="5.6" height="3.8" rx="1" fill="#f8fafc" />` +
      `<circle cx="-1.8" cy="-48" r="1.1" fill="#0f172a" />` +
      `<circle cx="1.8" cy="-48" r="1.1" fill="#0f172a" />`;
  }

  return (
    `${joint(c, 'head')}` +
    `<g id="${p}hairBack">${hair.back}</g>` +
    `<rect x="${-nk}" y="-14" width="${nk * 2}" height="16" fill="${c.h(skin, nk)}"/>` +
    `<circle cx="0" cy="0" r="${nk}" fill="${c.h(skin, nk)}"/>` +
    `<ellipse cx="0" cy="-5" rx="${nk - 0.4}" ry="5" fill="#000" opacity="0.2"/>` +
    ear(-1) + ear(1) + face + jaw + cheeks + nose +
    buildEye(c, -1) + buildEye(c, 1) + buildBrow(c, -1) + buildBrow(c, 1) +
    `<g id="${p}hair">${hair.front}</g><g id="${p}hat">${hatContent}</g></g>`
  );
}

/* ═════════════════════════════════ Torso ═════════════════════════════════ */

function buildTorso(c: Ctx): string {
  const { cfg, d, female } = c;
  const skin = cfg.skinColor;
  const bc = cfg.bottomColor;
  const outline = torsoOutline(d);
  const clipT = c.clip('torso', `<path d="${outline}"/>`);
  const { sh: s, ch: ch, wa: w } = d;

  let anatomy = '';
  anatomy += crease(`M -3 -118 Q -12 -114 ${-s + 4} -110 M 3 -118 Q 12 -114 ${s - 4} -110`, 0.14);
  if (female) {
    anatomy +=
      crease(`M ${-ch + 3} -86 Q -9 -76 -1 -86 M ${ch - 3} -86 Q 9 -76 1 -86`, 0.16, 1.4) +
      `<ellipse cx="-9" cy="-90" rx="7" ry="5" fill="#fff" opacity="0.1"/><ellipse cx="9" cy="-90" rx="7" ry="5" fill="#fff" opacity="0.07"/>`;
  } else {
    anatomy +=
      crease(`M -2 -88 Q -12 -80 ${-ch + 3} -90 M 2 -88 Q 12 -80 ${ch - 3} -90`, 0.15, 1.4) +
      crease('M 0 -86 L 0 -36', 0.1) + crease('M -6 -68 L 6 -68 M -6.5 -56 L 6.5 -56 M -6.5 -44 L 6.5 -44', 0.1);
  }
  anatomy += glint(`M ${-s + 3} -110 C ${-s + 2} -104 ${-ch + 2} -98 ${-ch + 2} -90 C ${-ch + 2} -76 ${-w - 1} -62 ${-w + 1.5} -42`, 0.24, 1.6);
  let out =
    `${joint(c, 'torso')}` +
    buildCape(c) +
    buildArm(c, -1) +
    `<path d="${outline}" fill="${c.h(skin, 30)}"/>` +
    `<g clip-path="${clipT}">${anatomy}<ellipse cx="0" cy="-122" rx="9" ry="3.5" fill="#000" opacity="0.12"/></g>`;

  const lower = bandClip(c, 'lower', -30, 40);
  const beltBand = bandClip(c, 'belt', -27, -19);
  const beltFill = c.h(tone(bc, -0.5), 30);
  const belt =
    `<g clip-path="${beltBand}">${cloth(outline, beltFill)}</g>` +
    `<rect x="-5" y="-27.5" width="10" height="9" rx="1.5" fill="#c9a64a" stroke="#8a6d22" stroke-width="0.8"/>` +
    `<rect x="-2.4" y="-25.2" width="4.8" height="4.5" rx="0.8" fill="#6e5518"/>`;
  let beltBeforeTop = false;
  let skirt = '';
  switch (cfg.bottomType) {
    case 'pants':
      out += `<g clip-path="${lower}">${cloth(outline, c.h(bc, 30))}${crease('M 0 -16 L 0 14', 0.12)}${crease('M -16 -14 Q -12 -2 -14 6 M 16 -14 Q 12 -2 14 6', 0.1)}</g>`;
      break;
    case 'torn':
      out +=
        `<g clip-path="${lower}">${cloth(outline, c.h(bc, 30))}` +
        `<path d="M ${-s + 6} -10 L ${-s + 14} -14 L ${-s + 18} -4 L ${-s + 10} 4 Z" fill="${c.h(skin, 20)}" stroke="${tone(bc, -0.4)}" stroke-width="1"/>` +
        crease('M -20 -8 L -12 -2', 0.3, 0.9) + `<ellipse cx="14" cy="2" rx="7" ry="4" fill="#000" opacity="0.14"/></g>`;
      break;
    case 'armor':
      out += `<g clip-path="${lower}">${cloth(outline, c.h(tone(bc, -0.45), 30))}</g>`;
      break;
    case 'skirt':
      out += `<g clip-path="${lower}">${cloth(outline, c.h(tone(bc, -0.3), 30))}</g>`;
      skirt = skirtLayer(c);
      break;
  }
  const hasBelt = cfg.bottomType !== 'skirt' && cfg.topType !== 'coat';
  beltBeforeTop = cfg.topType === 'tattered';
  if (hasBelt && beltBeforeTop) out += belt;

  switch (cfg.topType) {
    case 'shirt':
      out += topShirt(c, outline);
      break;
    case 'suit':
      out += topSuit(c, outline);
      break;
    case 'armor':
      out += topArmor(c, outline);
      break;
    case 'tattered':
      out += topTattered(c, outline);
      break;
    case 'coat':
      break;
  }
  if (hasBelt && !beltBeforeTop && cfg.topType !== 'armor') out += belt;
  if (hasBelt && cfg.topType === 'armor') out += belt;
  out += skirt;

  if (cfg.bottomType === 'armor') {
    ([-1, 1] as const).forEach((sd) => {
      out +=
        `<g transform="translate(${sd * 20}, 0)">` +
        plate(c, 'M -13 -3 L 13 -3 L 15 30 Q 0 38 -14 30 Z', bc, 15) +
        crease('M -13 12 Q 0 17 14 12', 0.28, 1) + glint('M -9 0 L -10 26', 0.4, 1.6) + '</g>';
    });
  }

  if (cfg.topType === 'coat') out += topCoat(c);

  out += buildHead(c);
  out += buildArm(c, 1);
  return `${out}</g>`;
}

/* ═══════════════════════════════ Public API ═══════════════════════════════ */

const tidyNumbers = (svg: string): string =>
  svg.replace(/-?\d+\.\d{3,}/g, (m) => String(Math.round(parseFloat(m) * 100) / 100));

/**
 * Returns the complete rigged character as an SVG fragment:
 * a single <g id="{idPrefix}root"> that contains its own <defs> (gradients + clip paths).
 * Place it inside any <svg>.
 */
export function getUniversalCharacterMarkup(config: UniversalCharacterConfig): string {
  const c = createCtx(config);
  const body =
    buildLeg(c, -1) + buildLeg(c, 1) + buildTorso(c);
  const root = `${joint(c, 'root')}<defs>${c.defs.join('')}</defs>${body}</g>`;
  return tidyNumbers(root);
}

export interface PreviewOptions {
  width?: number;
  height?: number;
  background?: string;
  groundShadow?: boolean;
}

/** Convenience: wraps the character in a standalone <svg> document (previews, thumbnails, tests). */
export function wrapCharacterSvg(config: UniversalCharacterConfig, options: PreviewOptions = {}): string {
  const { width = 360, height = 720, background = 'none', groundShadow = true } = options;
  const bg = background === 'none' ? '' : `<rect x="-110" y="-235" width="220" height="460" fill="${attrSafe(background)}"/>`;
  const shadow = groundShadow ? '<ellipse cx="0" cy="208" rx="42" ry="5" fill="#000" opacity="0.22"/>' : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -235 220 460" width="${width}" height="${height}">` +
    `${bg}${shadow}${getUniversalCharacterMarkup(config)}</svg>`
  );
}

/** Ready-made configs showing the range of the template (all share the identical rig). */
export const CHARACTER_PRESETS: Readonly<Record<string, UniversalCharacterConfig>> = {
  warrior: {
    idPrefix: 'warrior_', gender: 'male', skinColor: '#e0ac84', hairStyle: 'short', hairColor: '#4a2c1a',
    eyeType: 'serious', mouthType: 'neutral', topType: 'armor', topColor: '#8c97a6', bottomType: 'armor',
    bottomColor: '#7a8594', shoesType: 'armor_boots', shoesColor: '#6c7684', hasCape: true, capeColor: '#9b2335',
    propL: 'shield', propR: 'sword',
  },
  detective: {
    idPrefix: 'det_', gender: 'male', skinColor: '#d9a27c', hairStyle: 'slick', hairColor: '#2a211c',
    eyeType: 'normal', mouthType: 'neutral', topType: 'coat', topColor: '#8a6a45', bottomType: 'pants',
    bottomColor: '#3b3a40', shoesType: 'boots', shoesColor: '#3a2618', hasCape: false, capeColor: '#000000',
    propL: 'none', propR: 'magnifier',
  },
  zombie: {
    idPrefix: 'zom_', gender: 'male', skinColor: '#8fa584', hairStyle: 'none', hairColor: '#2d2a22',
    eyeType: 'cataract', mouthType: 'open', topType: 'tattered', topColor: '#6d5f4c', bottomType: 'torn',
    bottomColor: '#4a4f58', shoesType: 'barefoot', shoesColor: '#000000', hasCape: false, capeColor: '#000000',
    propL: 'none', propR: 'none',
  },
  doctor: {
    idPrefix: 'doc_', gender: 'female', skinColor: '#f0c3a0', hairStyle: 'long', hairColor: '#7a4a24',
    eyeType: 'normal', mouthType: 'smile', topType: 'suit', topColor: '#2f4a6b', bottomType: 'skirt',
    bottomColor: '#2f4a6b', shoesType: 'sneakers', shoesColor: '#d6dde6', hasCape: false, capeColor: '#000000',
    propL: 'none', propR: 'pipe',
  },
  pirate: {
    idPrefix: 'pirate_', gender: 'male', skinColor: '#c88e6a', hairStyle: 'curly', hairColor: '#241b18',
    eyeType: 'serious', mouthType: 'teeth', topType: 'coat', topColor: '#7f1d1d', bottomType: 'pants',
    bottomColor: '#1e293b', shoesType: 'boots', shoesColor: '#3b2314', hasCape: false, capeColor: '#991b1b',
    propL: 'none', propR: 'sword', hatType: 'pirate_tricorne', eyePatch: true, earring: true, beardType: 'pirate_beard',
  },
};

/**
 * Universal rig bo'yicha personaj bo'g'inlarini transformatsiya qilish (Forward Kinematics).
 * RIG_PIVOTS offsetlariga 100% aniq tayanadi.
 */
export function applyUniversalPose(
  container: SVGElement | Document,
  pose: Record<string, number | undefined>,
  idPrefix: string = ''
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${id}`);

  // Root translation
  const root = find(`${idPrefix}root`);
  if (root && (pose.hx !== undefined || pose.hy !== undefined)) {
    root.setAttribute('transform', `translate(${pose.hx || 0}, ${pose.hy || 0}) rotate(0)`);
  }

  // Bo'g'inlarning burchaklari (RIG_PIVOTS orqali)
  for (const [joint, [ox, oy]] of Object.entries(RIG_PIVOTS)) {
    if (joint === 'root') continue;
    const elem = find(`${idPrefix}${joint}`);
    if (elem) {
      const angle = pose[joint] ?? 0;
      elem.setAttribute('transform', `translate(${ox}, ${oy}) rotate(${angle})`);
    }
  }

  // Qurol / buyum burchagi (propR / propL)
  if (pose.sword !== undefined || pose.pipe !== undefined) {
    const propElem = find(`${idPrefix}propR`) || find(`${idPrefix}propL`);
    if (propElem) {
      const pAngle = pose.sword !== undefined ? pose.sword : pose.pipe;
      propElem.setAttribute('transform', `translate(0, 10) rotate(${pAngle || 0})`);
    }
  }

  // Lip-sync / jag' ochilishi (jaw)
  if (pose.mouth !== undefined) {
    const jaw = find(`${idPrefix}jaw`);
    if (jaw) {
      const drop = Math.max(0, Math.min(25, pose.mouth));
      jaw.setAttribute('transform', `translate(0, 0) rotate(${drop})`);
    }
  }
}
