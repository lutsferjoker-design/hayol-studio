/**
 * universalCharacter.ts  (v2 — inked cartoon / comic style)
 * ---------------------------------------------------------------------------
 * MASTER UNIVERSAL RIGGED CHARACTER — modular SVG template.
 *
 * Origin (0,0) = hips, +Y points DOWN, ground line y ≈ 205.
 * Rig hierarchy and pivots never change; only the art inside the joints does.
 * Every joint is  <g id="{idPrefix}{joint}" transform="translate(x, y) rotate(0)">.
 *
 * Two render styles share the same rig and geometry:
 *   'cartoon' — thick ink outline + flat colour (classic Flash look)
 *   'comic'   — ink outline + flat colour + hard cel shadows + rim light
 *
 * Outline technique (important for animation): every joint draws its ink
 * silhouette FIRST (one black underlay for all its shapes) and its colour
 * fills on top, so caps/overlaps never show inner outline rings. Child joints
 * clip their underlay at the joint line, so a bent elbow/knee keeps one clean
 * continuous contour at any angle from -180° to +180°.
 *
 * Extra animatable sub-joints that are always present:
 *   hairBack, hair, hat, eyeL/R, pupilL/R, browL/R, fingerL1..4 / fingerR1..4,
 *   thumbL / thumbR, propL / propR.
 * ---------------------------------------------------------------------------
 */

export type CharacterGender = 'male' | 'female';
export type HairStyle = 'short' | 'long' | 'slick' | 'curly' | 'none';
export type EyeType = 'normal' | 'serious' | 'cataract' | 'angry';
export type MouthType = 'neutral' | 'smile' | 'teeth' | 'open';
export type TopType = 'shirt' | 'armor' | 'coat' | 'tattered' | 'suit';
export type BottomType = 'pants' | 'skirt' | 'armor' | 'torn';
export type ShoesType = 'boots' | 'sneakers' | 'armor_boots' | 'barefoot';
export type PropType = 'sword' | 'shield' | 'magnifier' | 'pipe' | 'none';
export type RenderStyle = 'cartoon' | 'comic';

export interface UniversalCharacterConfig {
  /** Prefix for every SVG id (clip paths, joints). Must be unique per character on the page. */
  idPrefix: string;
  gender: CharacterGender;
  /** Any CSS paint: '#e8b894', 'rgb(…)'. */
  skinColor: string;
  hairStyle: HairStyle;
  hairColor: string;
  eyeType: EyeType;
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
  /** Optional iris colour. Default '#4b3a2a'. */
  eyeColor?: string;
  /** Optional trim colour (buckles, shield face, tie, rivets). Default gold '#c9a24a' (tie: '#b3283a'). */
  accentColor?: string;
  /** 'cartoon' (default) or 'comic'. */
  style?: RenderStyle;
  /** Ink colour of outlines. Default '#1a1320'. */
  inkColor?: string;
  /** Visible outline thickness in rig units. Default 3.2 (cartoon) / 2.8 (comic). */
  lineWidth?: number;
}

/** Exact pivot (local to parent) of every mandatory joint. */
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
  armL: [-24, -110],
  forearmL: [0, 70],
  wristL: [0, 70],
  armR: [24, -110],
  forearmR: [0, 70],
  wristR: [0, 70],
} as const;

export type JointName = keyof typeof RIG_PIVOTS;

export const DEFAULT_UNIVERSAL_CHARACTER_CONFIG: UniversalCharacterConfig = {
  idPrefix: 'c1_',
  gender: 'male',
  skinColor: '#f0b98d',
  hairStyle: 'short',
  hairColor: '#4a2f1e',
  eyeType: 'normal',
  mouthType: 'neutral',
  topType: 'shirt',
  topColor: '#3f78c4',
  bottomType: 'pants',
  bottomColor: '#3b4256',
  shoesType: 'boots',
  shoesColor: '#6a432a',
  hasCape: false,
  capeColor: '#a3202f',
  propL: 'none',
  propR: 'none',
  style: 'cartoon',
};

type Side = 'L' | 'R';
type ShapeMode = 'ink' | 'full' | 'none';

interface Layer {
  /** mode: 'ink' = in the ink underlay (clipped at the joint for child joints), 'full' = underlay never clipped, 'none' = colour only. */
  shape(d: string, fill: string, mode?: ShapeMode): Layer;
  circle(cx: number, cy: number, r: number, fill: string, mode?: ShapeMode): Layer;
  rect(x: number, y: number, w: number, h: number, r: number, fill: string, mode?: ShapeMode): Layer;
  add(s: string): Layer;
  out(): string;
}

/* ----------------------------- static geometry ---------------------------- */

const HEX_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Lighten (amount > 0) or darken (amount < 0) a hex colour. Non-hex paints are returned unchanged. */
function shade(color: string, amount: number): string {
  const c = color.trim();
  if (!HEX_RE.test(c)) return color;
  let h = c.slice(1);
  if (h.length === 3) h = h.split('').map((ch) => ch + ch).join('');
  const n = parseInt(h, 16);
  const target = amount < 0 ? 0 : 255;
  const k = Math.min(1, Math.abs(amount));
  const out = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (target - v) * k));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('');
}

const circ = (cx: number, cy: number, r: number): string =>
  `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;

const rr = (x: number, y: number, w: number, h: number, r: number): string =>
  `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} ` +
  `H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

function torsoPath(s: number, r: number, w: number, h: number): string {
  return [
    'M -8 -128',
    `C -8 -121 ${-(s - 14)} -119 ${-(s - 5)} -117`,
    `C ${-s} -115 ${-(s + 1)} -108 ${-s} -98`,
    `C ${-(s - 1)} -82 ${-(r + 4)} -66 ${-r} -54`,
    `C ${-(r - 2)} -44 ${-(w - 2)} -30 ${-w} -14`,
    `C ${-(w + 2)} -6 ${-(h + 2)} 6 ${-h} 14`,
    `C -14 21 14 21 ${h} 14`,
    `C ${h + 2} 6 ${w + 2} -6 ${w} -14`,
    `C ${w - 2} -30 ${r - 2} -44 ${r} -54`,
    `C ${r + 4} -66 ${s - 1} -82 ${s} -98`,
    `C ${s + 1} -108 ${s} -115 ${s - 5} -117`,
    `C ${s - 14} -119 8 -121 8 -128 Z`,
  ].join(' ');
}

const BIG = 'M -400 -400 H 400 V 400 H -400 Z';

const EYE_D = 'M -6.4 0 C -4.2 -4.6 4.2 -4.6 6.4 0 C 4.2 4.4 -4.2 4.4 -6.4 0 Z';

const FACE_M =
  'M 0 -66 C -14 -66 -22.5 -57 -22.5 -42 C -22.5 -31 -21 -24 -17.5 -16 C -14 -8.5 -9.5 -4 0 -4 ' +
  'C 9.5 -4 14 -8.5 17.5 -16 C 21 -24 22.5 -31 22.5 -42 C 22.5 -57 14 -66 0 -66 Z';
const FACE_F =
  'M 0 -66 C -14 -66 -21.5 -57 -21.5 -43 C -21.5 -32 -19.5 -24 -15.5 -16 C -12 -9 -7 -4 0 -4 ' +
  'C 7 -4 12 -9 15.5 -16 C 19.5 -24 21.5 -32 21.5 -43 C 21.5 -57 14 -66 0 -66 Z';

const EAR_R = 'M 21.8 -43 C 27.5 -44 29.5 -36 26.8 -30.5 C 25.2 -27.5 23 -28.5 21.8 -29 Z';
const EAR_L = 'M -21.8 -43 C -27.5 -44 -29.5 -36 -26.8 -30.5 C -25.2 -27.5 -23 -28.5 -21.8 -29 Z';

const HAIR_SHORT =
  'M -23 -33 C -27 -50 -19 -71 0 -73 C 19 -71 27 -50 23 -33 L 20.5 -36 C 21 -44 19 -50 14 -53 ' +
  'C 8 -57 -2 -57 -7 -52 C -11 -49 -17 -48 -21 -45 C -21 -40 -21.5 -37 -20.5 -36 Z';
const HAIR_SLICK =
  'M -23.5 -33 C -29 -52 -23 -78 0 -79 C 23 -78 29 -52 23.5 -33 L 21 -37 C 21.5 -46 19 -55 14 -59 ' +
  'C 7 -63 -4 -62 -10 -57 C -15 -54 -19 -49 -21 -44 L -20.8 -37 Z';
const HAIR_LONG_FRONT =
  'M -23.5 -30 C -29 -52 -21 -76 0 -77 C 21 -76 29 -52 23.5 -30 C 22.4 -38 21.4 -45 17 -50 ' +
  'C 12 -57 2 -59 -3 -56 C -8 -53 -14 -51 -22 -42 C -21.5 -38 -22 -34 -23.5 -30 Z';
const HAIR_LONG_BACK =
  'M -26 -40 C -34 -68 -14 -82 0 -82 C 14 -82 34 -68 26 -40 C 29 -20 31 6 28 30 C 23 37 16 35 14 28 ' +
  'C 12 14 10 -4 8 -14 L -8 -14 C -10 -4 -12 14 -14 28 C -16 35 -23 37 -28 30 C -31 6 -29 -20 -26 -40 Z';

const BOOT_UPPER =
  'M -9.2 -3 L 9.2 -3 C 11 4 16 6 17.5 9.5 C 18.5 12 17 14 14 14 L -8.5 14 C -10 14 -10.5 12 -10 9 C -9.5 4 -9.5 0 -9.2 -3 Z';
const BOOT_SOLE =
  'M -10.1 10 L 17.9 10 C 19 10.6 18.6 14.4 14.2 14.8 L -8.6 14.8 C -10.7 14.8 -10.8 11.2 -10.1 10 Z';
const SNEAKER_UPPER =
  'M -8.6 -2 L 8.6 -2 C 10 3 15 5 16.5 8.5 C 17.2 11 16.2 12.5 14 12.5 L -8 12.5 C -9.6 12.5 -10 11 -9.8 8.5 C -9.4 4 -9 1 -8.6 -2 Z';
const SNEAKER_SOLE =
  'M -10 10 L 17 10 C 18 10.4 17.8 14.2 14 14.5 L -8.5 14.5 C -10.5 14.5 -10.6 11 -10 10 Z';
const BARE_FOOT =
  'M -6.8 -2 L 6.8 -2 C 8 3 12 5 14 8 C 15.4 10.5 14.4 13.4 11 13.6 L -6 13.6 C -8.4 13.6 -8.6 11 -8 8.5 C -7.4 4 -7 1 -6.8 -2 Z';

const PALM_D = 'M -6.4 0 L -7.6 18 C -7.4 23 -4 25 0 25 C 4 25 7.4 23 7.6 18 L 6.4 0 A 6.4 6.4 0 0 0 -6.4 0 Z';

/* -------------------------------------------------------------------------- */

export function getUniversalCharacterMarkup(config: UniversalCharacterConfig): string {
  const p = config.idPrefix;
  const fem = config.gender === 'female';
  const comic = (config.style ?? 'cartoon') === 'comic';
  const INK = config.inkColor ?? '#1a1320';
  const LW = config.lineWidth ?? (comic ? 2.8 : 3.2);
  const SHADOW = '#2a1244';
  const skin = config.skinColor;
  const hairC = config.hairColor;
  const eyeC = config.eyeColor ?? '#4b3a2a';
  const accent = config.accentColor ?? '#c9a24a';
  const tieC = config.accentColor ?? '#b3283a';
  const tc = config.topColor;
  const bc = config.bottomColor;
  const sc = config.shoesColor;
  const tt = config.topType;
  const bt = config.bottomType;
  const st = config.shoesType;
  const trousers = bt === 'pants' || bt === 'torn' || bt === 'armor';
  const legBase = bt === 'armor' ? shade(bc, -0.4) : bc;

  /* ------------------------------- helpers -------------------------------- */

  const url = (id: string): string => `url(#${p}${id})`;

  const joint = (id: JointName, inner: string): string => {
    const [x, y] = RIG_PIVOTS[id];
    return `<g id="${p}${id}" transform="translate(${x}, ${y}) rotate(0)">${inner}</g>`;
  };

  /** Open ink line / stroke. */
  const line = (d: string, color = INK, w = LW * 0.55, op = 1): string =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /** Flat colour shape, no outline. */
  const tone = (d: string, color: string, op = 1): string =>
    `<path d="${d}" fill="${color}" fill-opacity="${op}"/>`;

  /** Closed shape with a thin ink edge (inner details such as buckles, buttons, plates). */
  const pl = (d: string, fill: string, w = LW * 0.5): string =>
    `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;

  // clip paths that are created on demand (cel shadows / highlights)
  const clipDefs: string[] = [];
  const clipIds = new Map<string, string>();
  const clipFor = (d: string): string => {
    let id = clipIds.get(d);
    if (!id) {
      id = `${p}k${clipIds.size}`;
      clipIds.set(d, id);
      clipDefs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);
    }
    return id;
  };

  /** Hard cel shadow = shape minus the same shape shifted toward the light. Comic style only. */
  const cel = (d: string, dx = -3.4, dy = -1.2, op = 0.28): string =>
    comic
      ? `<g clip-path="url(#${clipFor(d)})"><path transform="translate(${dx}, ${dy})" d="${BIG} ${d}" fill-rule="evenodd" fill="${SHADOW}" fill-opacity="${Math.min(0.55, op * 1.55)}"/></g>`
      : '';

  /** Hard rim light (opposite crescent). Comic style only. */
  const rim = (d: string, dx = 3, dy = 1, op = 0.32): string =>
    comic
      ? `<g clip-path="url(#${clipFor(d)})"><path transform="translate(${dx}, ${dy})" d="${BIG} ${d}" fill-rule="evenodd" fill="#fff" fill-opacity="${op}"/></g>`
      : '';

  /** One joint's art: a single ink underlay for all its shapes, then the colour fills in call order. */
  const layer = (clipBelow = false, lw = LW): Layer => {
    let a = '';
    let b = '';
    let fl = '';
    const L: Layer = {
      shape(d, fill, mode = 'ink') {
        if (mode === 'ink') a += `<path d="${d}"/>`;
        else if (mode === 'full') b += `<path d="${d}"/>`;
        fl += `<path d="${d}" fill="${fill}"/>`;
        return L;
      },
      circle(cx, cy, r, fill, mode = 'ink') {
        return L.shape(circ(cx, cy, r), fill, mode);
      },
      rect(x, y, w, h, r, fill, mode = 'ink') {
        return L.shape(rr(x, y, w, h, r), fill, mode);
      },
      add(s) {
        fl += s;
        return L;
      },
      out() {
        const attrs = `fill="${INK}" stroke="${INK}" stroke-width="${2 * lw}" stroke-linejoin="round" stroke-linecap="round"`;
        const clip = clipBelow ? ` clip-path="${url('clipBelow')}"` : '';
        return (a ? `<g ${attrs}${clip}>${a}</g>` : '') + (b ? `<g ${attrs}>${b}</g>` : '') + fl;
      },
    };
    return L;
  };

  /* ----------------------------- body geometry ---------------------------- */

  const TS = fem ? { s: 26, r: 19.5, w: 15, h: 27 } : { s: 30, r: 22, w: 21, h: 24 };
  const torsoD = torsoPath(TS.s, TS.r, TS.w, TS.h);
  const nw = fem ? 7.4 : 9;
  const neckD = `M ${-nw} -142 L ${nw} -142 L ${nw + 1.6} -116 L ${-nw - 1.6} -116 Z`;

  const T = fem
    ? { top: 13, mid: 14.5, knee: 9.6, calf: 11, ankle: 6.8 }
    : { top: 13.6, mid: 15, knee: 10.6, calf: 12, ankle: 7.6 };
  const thighD = (e = 0): string =>
    `M ${-(T.top + e)} 0 C ${-(T.mid + e)} 28 ${-(T.mid + e - 1)} 62 ${-(T.knee + e)} 95 L ${T.knee + e} 95 ` +
    `C ${T.mid + e - 1} 62 ${T.mid + e} 28 ${T.top + e} 0 Z`;
  const shinD = (e = 0): string =>
    `M ${-(T.knee + e)} 0 C ${-(T.calf + e)} 18 ${-(T.calf + e - 1)} 42 ${-(T.ankle + e)} 95 L ${T.ankle + e} 95 ` +
    `C ${T.calf + e - 1} 42 ${T.calf + e} 18 ${T.knee + e} 0 Z`;

  const R0 = fem ? 10.4 : 11.6; // shoulder cap radius
  const upperD = (e = 0): string =>
    `M ${-(R0 + e - 0.4)} 0 C ${-(R0 + e + 2)} 18 ${-(R0 + e + 0.4)} 45 ${-(8.8 + e)} 70 L ${8.8 + e} 70 ` +
    `C ${R0 + e + 0.4} 45 ${R0 + e + 2} 18 ${R0 + e - 0.4} 0 Z`;
  const foreD = (e = 0): string =>
    `M ${-(8.8 + e)} 0 C ${-(10.6 + e)} 12 ${-(8.6 + e)} 42 ${-(6.4 + e)} 70 L ${6.4 + e} 70 ` +
    `C ${8.6 + e} 42 ${10.6 + e} 12 ${8.8 + e} 0 Z`;

  /* -------------------------------- cape ---------------------------------- */

  const capeArt = (): string => {
    if (!config.hasCape) return '';
    const d =
      'M -26 -6 C -12 -12 12 -12 26 -6 C 34 40 42 120 54 200 C 42 214 32 204 21 214 C 10 224 -2 208 -11 217 ' +
      'C -22 226 -36 212 -54 200 C -42 120 -34 40 -26 -6 Z';
    const C = layer().shape(d, config.capeColor);
    C.add(cel(d, -8, 0, 0.3) + rim(d, 5, 0, 0.18));
    C.add(
      line('M -10 8 C -14 70 -20 130 -28 204', shade(config.capeColor, -0.4), 1.6, 0.6) +
        line('M 4 8 C 4 80 2 150 0 214', shade(config.capeColor, -0.4), 1.6, 0.6) +
        line('M 16 8 C 20 70 26 130 32 206', shade(config.capeColor, -0.4), 1.6, 0.6),
    );
    return C.out();
  };

  /* -------------------------------- props --------------------------------- */

  const propArt = (type: PropType, side: Side): { behind: string; front: string } => {
    const dir = side === 'L' ? -1 : 1;
    const slot = (inner: string): string => `<g id="${p}prop${side}" transform="translate(0, 16) rotate(0)">${inner}</g>`;
    if (type === 'sword') {
      const blade = 'M -4.6 18 L 4.6 18 L 4.2 96 L 0 108 L -4.2 96 Z';
      const S = layer(false, LW * 0.8)
        .circle(0, -10, 3.4, accent)
        .rect(-2.6, -8, 5.2, 22, 2.2, '#6b4423')
        .shape('M -13 14 C -8 11 8 11 13 14 L 12 18 C 6 16 -6 16 -12 18 Z', accent)
        .shape(blade, '#dbe4ee');
      S.add(
        tone('M 0 18 L 4.6 18 L 4.2 96 L 0 108 Z', '#9fb1c4') +
          line('M -2.2 22 L -1.8 90', '#fff', 1.4, 0.8) +
          line('M -2.6 -3 L 2.6 -3 M -2.6 1 L 2.6 1 M -2.6 5 L 2.6 5 M -2.6 9 L 2.6 9', INK, 1, 0.5),
      );
      return { behind: slot(S.out()), front: '' };
    }
    if (type === 'shield') {
      const S = layer(false, LW * 0.8).circle(0, 4, 30, '#aeb8c4').circle(0, 4, 24, accent, 'none');
      S.add(
        line(circ(0, 4, 24), INK, 1.6) +
          line('M 0 -16 L 0 24 M -20 4 L 20 4', '#aeb8c4', 3.4) +
          pl(circ(0, 4, 6.4), '#aeb8c4') +
          line('M -22 -8 C -16 -20 -4 -26 8 -26', '#fff', 2, 0.6) +
          cel(circ(0, 4, 30), -6, -2, 0.26),
      );
      return { behind: '', front: slot(S.out()) };
    }
    if (type === 'magnifier') {
      const S = layer(false, LW * 0.8)
        .rect(-3.2, -10, 6.4, 34, 3.2, '#6b4423')
        .rect(-4.6, 24, 9.2, 6, 2, accent)
        .shape('M -2.4 30 L 2.4 30 L 3.2 40 L -3.2 40 Z', accent)
        .circle(0, 58, 21, accent)
        .circle(0, 58, 16.6, '#cfeaf7', 'none');
      S.add(line(circ(0, 58, 16.6), INK, 1.4) + line('M -10 51 C -8 44 -2 41 5 41', '#fff', 2.4, 0.9));
      return { behind: slot(S.out()), front: '' };
    }
    if (type === 'pipe') {
      const bowl = 'M 1 26 C 6 24 14 24 16 28 L 16 44 C 16 49 12 52 8 52 C 4 52 1 49 1 44 Z';
      const S = layer(false, LW * 0.8)
        .rect(-1.8, -10, 3.6, 40, 1.8, '#2a1b12')
        .rect(-2.4, -13, 4.8, 6, 2, '#111')
        .shape(bowl, '#8a5430');
      S.add(
        pl('M 0.7 26.6 C 0.7 24 16.3 24 16.3 26.6 C 16.3 29 0.7 29 0.7 26.6 Z', '#1a1109', 1) +
          tone('M 3.2 26.6 C 3.2 25.2 13.8 25.2 13.8 26.6 C 13.8 28 3.2 28 3.2 26.6 Z', '#ff8a3a') +
          line('M 5 33 C 8 35 11 35 13 33 M 5 39 C 8 41 11 41 13 39', INK, 1, 0.45) +
          cel(bowl, -4, -1, 0.3),
      );
      return { behind: slot(`<g transform="scale(${dir}, 1)">${S.out()}</g>`), front: '' };
    }
    return { behind: '', front: slot('') };
  };

  /* -------------------------------- hands --------------------------------- */

  const buildHand = (side: Side): string => {
    const prop = side === 'L' ? config.propL : config.propR;
    const grip = prop !== 'none';
    const inner = side === 'L' ? 1 : -1; // toward the body = thumb side
    const lens = grip ? [9, 10, 9.4, 7.8] : [15.5, 18, 16.5, 13];
    const pa = propArt(prop, side);

    const H = layer(true, LW * 0.7).shape(PALM_D, skin);
    H.add(cel(PALM_D, -3, -1, 0.26));

    let fingers = '';
    for (let i = 0; i < 4; i++) {
      const l = lens[i];
      const fx = +(inner * (6.4 - i * 4.3)).toFixed(2);
      const fd = `M -2.15 0 L -2.15 ${l - 2.15} A 2.15 2.15 0 0 0 2.15 ${l - 2.15} L 2.15 0 Z`;
      const F = layer(true, LW * 0.5).circle(0, 0, 2.15, skin).shape(fd, skin);
      F.add(cel(fd, -1.6, 0, 0.26) + line(`M -1.2 ${l * 0.5} L 1.2 ${l * 0.5}`, INK, 0.7, 0.35));
      fingers += `<g id="${p}finger${side}${i + 1}" transform="translate(${fx}, 22) rotate(0)">${F.out()}</g>`;
    }
    const thumbD = 'M -2.7 0 L -2.7 8.4 A 2.7 2.7 0 0 0 2.7 8.4 L 2.7 0 Z';
    const TH = layer(true, LW * 0.5).circle(0, 0, 2.7, skin).shape(thumbD, skin);
    const thumb = `<g id="${p}thumb${side}" transform="translate(${inner * 7.2}, 6) rotate(${-inner * 22})">${TH.out()}</g>`;

    let cuff = '';
    const cuffLayer = (fill: string, d: string): string =>
      layer(true, LW * 0.7).shape(d, fill, 'full').add(line('M -9 -8.4 L 9 -8.4', INK, LW * 0.5)).out();
    if (tt === 'suit') cuff = cuffLayer('#f1f3f5', rr(-8.6, -8, 17.2, 7.4, 2));
    else if (tt === 'coat') cuff = cuffLayer(shade(tc, 0.14), rr(-9, -9, 18, 8.4, 2));
    else if (tt === 'armor') cuff = cuffLayer(tc, rr(-9, -9, 18, 9.4, 2.4)) + line('M -8.6 -4 L 8.6 -4', '#fff', 1.2, 0.5);
    else if (tt === 'tattered') {
      cuff = layer(true, LW * 0.7)
        .shape('M -8.4 -8 L 8.4 -8 L 8.6 -1 L 5 -3.5 L 2 0 L -2 -3.5 L -5 0 L -8.6 -2 Z', shade(tc, -0.2), 'full')
        .out();
    }

    return joint(`wrist${side}` as JointName, pa.behind + H.out() + thumb + fingers + cuff + pa.front);
  };

  /* --------------------------------- arms --------------------------------- */

  const buildArm = (side: Side): string => {
    const A = layer();
    const dark = shade(tc, -0.5);
    const fillUpper = tt === 'suit' || tt === 'coat' ? tc : tt === 'armor' ? dark : skin;
    const e = fillUpper === skin ? 0 : 1;

    A.shape(upperD(e), fillUpper).circle(0, 0, R0 + e, fillUpper).circle(0, 70, 8.8 + e, fillUpper);
    A.add(cel(upperD(e), -3.6, -1) + rim(upperD(e), 3, 1, 0.26));

    if (tt === 'shirt') {
      const sl =
        `M ${-(R0 + 0.6)} 0 C ${-(R0 + 2.6)} 18 ${-(R0 + 1.4)} 30 ${-(R0 + 1.2)} 40 L ${R0 + 1.2} 40 ` +
        `C ${R0 + 1.4} 30 ${R0 + 2.6} 18 ${R0 + 0.6} 0 Z`;
      A.shape(sl, tc).circle(0, 0, R0 + 0.8, tc);
      A.add(
        cel(sl, -3.6, -1) + rim(sl, 3, 1, 0.22) +
          line(`M ${-(R0 + 1.3)} 40 L ${R0 + 1.3} 40`, INK, LW * 0.6) +
          line(`M ${-(R0 + 1.2)} 36.4 L ${R0 + 1.2} 36.4`, shade(tc, -0.3), 1.2, 0.7),
      );
    } else if (tt === 'tattered') {
      A.add(`<g clip-path="${url('clipRagSleeve')}">${tone(upperD(1), tc)}${cel(upperD(1), -3.6, -1)}</g>`);
      A.circle(0, 0, R0 + 1, tc, 'none');
      A.add(
        tone('M -9 18 C -4 14 2 20 6 16 C 8 22 4 28 -2 26 C -6 28 -10 24 -9 18 Z', '#000', 0.2) +
          line('M -11 36 L -6.5 41 L -2 33 L 3 42 L 8.5 33 L 12 40', INK, LW * 0.55),
      );
    } else if (tt === 'armor') {
      const pd = circ(0, 1, R0 + 4.8);
      A.shape(pd, tc, 'full');
      A.add(
        cel(pd, -4.5, -1.5, 0.3) + rim(pd, 3, 1, 0.3) +
          line(pd, INK, LW * 0.6) +
          line(circ(0, 3, R0 + 1.6), INK, 1.2, 0.45) +
          line(`M ${-(R0 + 1)} -${R0 + 1.4} C ${-(R0 - 4)} -${R0 + 5} ${R0 - 4} -${R0 + 5} ${R0 + 1} -${R0 + 1.4}`, '#fff', 1.8, 0.65) +
          pl(circ(-R0 + 1, 3, 1.5), accent, 0.8) + pl(circ(R0 - 1, 3, 1.5), accent, 0.8),
      );
    }

    // ---- forearm
    const fe = tt === 'suit' || tt === 'coat' || tt === 'armor' ? 1 : 0;
    const fillFore = tt === 'suit' || tt === 'coat' ? tc : tt === 'armor' ? dark : skin;
    const Fo = layer(true);
    Fo.shape(foreD(fe), fillFore).circle(0, 0, 8.8 + fe, fillFore);
    Fo.add(cel(foreD(fe), -3.2, -1) + rim(foreD(fe), 2.6, 1, 0.26));
    if (tt === 'coat') Fo.add(tone('M -10 52 L 10 52 L 9 66 L -9 66 Z', '#fff', 0.12) + line('M -10 52 L 10 52', INK, LW * 0.5));
    if (tt === 'tattered') {
      Fo.shape(foreD(1), skin, 'none');
      Fo.add(`<g clip-path="${url('clipRagSleeve')}">${tone(foreD(1), tc)}${cel(foreD(1), -3.2, -1)}</g>`);
      Fo.add(line('M -10 36 L -6 41 L -1 33 L 4 42 L 9 34 L 11 39', INK, LW * 0.55));
    }
    if (tt === 'armor') {
      const vd = 'M -9.9 20 C -11 34 -9 54 -7.4 66 L 7.4 66 C 9 54 11 34 9.9 20 Z';
      const cop = circ(0, 0, 10.8);
      Fo.shape(vd, tc, 'full').shape(cop, tc, 'full');
      Fo.add(
        cel(vd, -3.4, -1, 0.3) + cel(cop, -4, -1.5, 0.3) + rim(vd, 2.8, 1, 0.3) +
          line(vd, INK, LW * 0.55) + line(cop, INK, LW * 0.6) +
          line('M -9.9 20 L 9.9 20', '#fff', 1.2, 0.5) +
          pl(circ(0, 0, 2.8), accent, 0.8),
      );
    }

    const hand = buildHand(side);
    const foreJoint = joint(`forearm${side}` as JointName, Fo.out() + hand);
    return joint(`arm${side}` as JointName, A.out() + foreJoint);
  };

  /* --------------------------------- feet --------------------------------- */

  const buildFoot = (side: Side): string => {
    const o = side === 'L' ? -1 : 1; // outward direction
    const F = layer(true);
    if (st === 'boots') {
      F.shape(BOOT_UPPER, sc).circle(0, 0, 8.8, sc).shape(BOOT_SOLE, '#2a2420');
      F.add(
        cel(BOOT_UPPER, -3, -1, 0.3) + rim(BOOT_UPPER, 2.5, 1, 0.26) +
          line('M -9.2 9.4 L 17.6 9.4', INK, LW * 0.5) + line('M 8 4 C 11 6 14 7 16 9', '#fff', 1.4, 0.3),
      );
    } else if (st === 'sneakers') {
      F.shape(SNEAKER_UPPER, sc).circle(0, 0, 7.8, sc).shape(SNEAKER_SOLE, '#f5f5f5');
      F.add(
        cel(SNEAKER_UPPER, -3, -1, 0.3) +
          tone('M 9 8 C 12 6 15 7 16.8 9 L 16.2 10.4 L 9 10.4 Z', '#f5f5f5') +
          line('M -9.8 9.9 L 17 9.9', INK, LW * 0.5) +
          line('M -3 1.5 L 5 3 M -3 4.5 L 6 6', '#fff', 1.3, 0.9),
      );
    } else if (st === 'armor_boots') {
      F.shape(BOOT_UPPER, sc).circle(0, 0, 8.8, sc).shape(BOOT_SOLE, '#2b3139');
      F.shape('M 15 8 L 21 12 L 14.5 13.8 Z', sc);
      F.add(
        cel(BOOT_UPPER, -3, -1, 0.3) + rim(BOOT_UPPER, 2.6, 1, 0.3) +
          line('M -9.6 3.5 L 12 7 M -9.8 7 L 14 9.6', INK, LW * 0.5, 0.8) +
          line('M -6 -1 L 6 -1', '#fff', 1.4, 0.55),
      );
    } else {
      F.shape(BARE_FOOT, skin).circle(0, 0, 6.8, skin);
      F.add(
        cel(BARE_FOOT, -3, -1, 0.26) +
          line('M 11.2 8.6 L 11.6 12.6 M 13 8.4 L 13.4 11.8 M 9.6 9 L 9.8 12.8', INK, 0.9, 0.6),
      );
    }
    if (trousers && (st === 'sneakers' || st === 'barefoot')) {
      const cd =
        bt === 'torn'
          ? 'M -9.4 -10 L 9.4 -10 L 9.8 3 L 6 -0.5 L 3 4 L -1 -0.5 L -4 3 L -7.6 -0.5 L -9.8 3.6 Z'
          : rr(-9.2, -10, 18.4, 11, 3);
      F.shape(cd, legBase, 'full');
      F.add(cel(cd, -3, -1, 0.3) + line('M -9 -9.4 L 9 -9.4', INK, LW * 0.5) + (bt === 'torn' ? line('M -9.6 2.6 L -7.6 -0.5 L -4 3 L -1 -0.5 L 3 4 L 6 -0.5 L 9.8 3', INK, LW * 0.5) : ''));
    }
    return joint(`foot${side}` as JointName, `<g transform="scale(${o}, 1)">${F.out()}</g>`);
  };

  /* --------------------------------- legs --------------------------------- */

  const buildShin = (side: Side): string => {
    const S = layer(true);
    const sd = trousers ? shinD(1) : shinD();
    if (bt === 'torn') {
      S.shape(shinD(1), skin).circle(0, 0, T.knee + 1, legBase);
      S.add(
        cel(shinD(), -3.2, -1) +
          `<g clip-path="${url('clipRagShin' + side)}">${tone(shinD(1), bc)}${cel(shinD(1), -3.2, -1)}` +
          `${tone('M -6 14 C -2 10 5 15 8 11 C 11 18 6 26 0 24 C -5 27 -8 20 -6 14 Z', '#000', 0.2)}</g>` +
          `<g clip-path="url(#${clipFor(shinD(1))})">` +
          line(side === 'L'
            ? 'M -22 52 L -15 59 L -9 54 L -3 62 L 3 53 L 9 60 L 14 52 L 22 56'
            : 'M -22 56 L -15 51 L -9 57 L -3 50 L 3 58 L 9 49 L 15 55 L 22 48', INK, LW * 0.6) +
          '</g>',
      );
    } else {
      const fill = trousers ? legBase : skin;
      S.shape(sd, fill).circle(0, 0, trousers ? T.knee + 1 : T.knee, fill);
      S.add(cel(sd, -3.2, -1) + rim(sd, 2.6, 1, 0.24));
      if (trousers) S.add(line('M -6 6 C -2 10 2 10 6 6', INK, 1.2, 0.35));
    }
    // footwear shaft
    if (st === 'boots') {
      const shaft = 'M -10.6 55 C -11.4 70 -10.2 86 -8.8 95 L 8.8 95 C 10.2 86 11.4 70 10.6 55 Z';
      const cuffB = 'M -11.4 51 L 11.4 51 L 10.8 60 L -10.8 60 Z';
      S.shape(shaft, sc).shape(cuffB, shade(sc, 0.12)).circle(0, 95, 8.8, sc);
      S.add(cel(shaft, -3.2, -1, 0.3) + cel(cuffB, -3.2, -1, 0.26) + line('M -10.9 60 L 10.9 60', INK, LW * 0.55) + line('M -9.6 53.4 L 9.6 53.4', '#fff', 1, 0.3));
    } else if (st === 'armor_boots') {
      const greave = 'M -10.8 34 C -12 60 -10.5 82 -9 95 L 9 95 C 10.5 82 12 60 10.8 34 Z';
      S.shape(greave, sc).circle(0, 95, 9, sc);
      S.add(
        cel(greave, -3.6, -1, 0.3) + rim(greave, 3, 1, 0.3) +
          line('M -10.9 34 L 10.9 34 M -11.2 62 L 11.2 62', INK, LW * 0.55) + line('M -2 40 L -2 90', '#fff', 1.4, 0.55),
      );
    } else if (st === 'sneakers' && !trousers) {
      S.shape('M -8.2 84 L 8.2 84 L 8 95 L -8 95 Z', '#f2f2f2').circle(0, 95, 7.8, '#f2f2f2');
      S.add(line('M -8.2 84 L 8.2 84', INK, LW * 0.5) + line('M -8 88 L 8 88', sc, 1.6));
    } else if (st === 'barefoot' && !trousers) {
      S.circle(0, 95, T.ankle, skin);
    }
    return joint(`shin${side}` as JointName, S.out() + buildFoot(side));
  };

  const buildLeg = (side: Side): string => {
    const sg = side === 'L' ? -1 : 1;
    const Lg = layer();
    const td = trousers ? thighD(1) : thighD();
    const fill = trousers ? legBase : skin;
    const e = trousers ? 1 : 0;
    Lg.shape(td, fill).circle(0, 0, T.top + e, fill).circle(0, 95, T.knee + e, fill);
    Lg.add(cel(td, -3.8, -1) + rim(td, 3, 1, 0.24));
    if (bt === 'pants' || bt === 'torn') {
      Lg.add(line('M 6 16 C 7 40 6 64 4 86', INK, 1.2, 0.2));
      if (bt === 'torn') {
        const px = (n: number): number => n * sg;
        const patch = `M ${px(-6)} 22 L ${px(2)} 18 L ${px(9)} 25 L ${px(6)} 36 L ${px(-2)} 41 L ${px(-8)} 32 Z`;
        Lg.add(
          pl(patch, skin, LW * 0.5) + tone(`M ${px(-6)} 22 L ${px(2)} 18 L ${px(9)} 25 L ${px(-1)} 27 Z`, '#000', 0.22) +
            line(`M ${px(-9)} 38 L ${px(-12)} 45 M ${px(9)} 33 L ${px(12)} 39`, INK, 1.3, 0.8),
        );
      }
    } else if (bt === 'armor') {
      const plate = 'M -15.6 6 C -17 28 -15.5 52 -12.8 72 L 12.8 72 C 15.5 52 17 28 15.6 6 Z';
      const cop = circ(0, 95, T.knee + 2.8);
      Lg.shape(plate, bc, 'full').shape(cop, bc, 'full');
      Lg.add(
        cel(plate, -4, -1, 0.3) + cel(cop, -4, -1.5, 0.3) + rim(plate, 3, 1, 0.3) +
          line(plate, INK, LW * 0.55) + line(cop, INK, LW * 0.6) +
          line('M -9 14 L -9 64', '#fff', 1.6, 0.5) + pl(circ(0, 95, 2.8), accent, 0.8),
      );
    }
    return joint(`leg${side}` as JointName, Lg.out() + buildShin(side));
  };

  /* --------------------------------- torso -------------------------------- */

  const band = (y0: number, y1: number, fill: string): string =>
    `<rect x="-40" y="${y0}" width="80" height="${y1 - y0}" fill="${fill}"/>`;
  const hem = (y: number, w = LW * 0.55): string => line(`M -40 ${y} L 40 ${y}`, INK, w);

  const bottomClipped = (): string => {
    const belt = shade(bc, -0.55);
    const buckle = pl(rr(-4.5, -9, 9, 10, 1.6), accent) + tone(rr(-2.4, -6.6, 4.8, 5.2, 1), belt);
    if (bt === 'pants' || bt === 'torn') {
      let s =
        band(-22, 26, bc) + line('M 0 3 L 0 24', INK, 1.3, 0.4) + band(-8, 0, belt) + hem(-8, 1.4) + hem(0, 1.4) + buckle;
      if (bt === 'torn') {
        s +=
          pl('M -19 -2 L -11 -6 L -6 2 L -12 9 L -20 5 Z', skin, LW * 0.5) +
          tone('M 8 8 C 12 4 18 8 16 14 C 12 18 6 15 8 8 Z', '#000', 0.22);
      }
      return s;
    }
    if (bt === 'armor') {
      let plates = '';
      for (let i = 0; i < 3; i++) {
        const y0 = -14 + i * 9;
        plates += tone(rr(-40, y0, 80, 11, 2), bc) + line(`M -40 ${y0 + 10.6} L 40 ${y0 + 10.6}`, INK, LW * 0.55) + line(`M -40 ${y0 + 1} L 40 ${y0 + 1}`, '#fff', 1, 0.3);
      }
      return band(-22, 26, shade(bc, -0.4)) + plates + pl(circ(0, -2, 3), accent, 0.8);
    }
    return '';
  };

  const bustArt = (): string =>
    fem
      ? line('M -17 -79 C -12 -75.5 -6 -75.5 -2 -79 M 17 -79 C 12 -75.5 6 -75.5 2 -79', INK, 1.3, 0.4)
      : line('M -20 -82 C -14 -78 -6 -78 -2 -82 M 20 -82 C 14 -78 6 -78 2 -82', INK, 1.2, 0.28);

  const topClipped = (): string => {
    switch (tt) {
      case 'shirt':
        return (
          band(-134, -6, tc) + bustArt() +
          tone('M -9 -130 L 9 -130 L 0 -106 Z', skin) + line('M -9.6 -130 L 0 -104.6 L 9.6 -130', INK, LW * 0.55) +
          hem(-6) + line('M -14 -60 C -10 -52 -8 -44 -9 -34 M 15 -64 C 12 -54 10 -44 12 -32', INK, 1.2, 0.25)
        );
      case 'armor': {
        const under = shade(tc, -0.5);
        const plate =
          'M -26 -119 C -14 -122 14 -122 26 -119 C 30 -100 27 -70 20 -52 C 17 -42 10 -34 0 -30 C -10 -34 -17 -42 -20 -52 C -27 -70 -30 -100 -26 -119 Z';
        return (
          band(-134, -12, under) + line('M -20 -26 L 20 -26 M -21 -19 L 21 -19', INK, 1.2, 0.4) +
          `<g transform="scale(${fem ? 0.9 : 1}, 1)">` +
          tone(plate, tc) + cel(plate, -5, -2, 0.3) + rim(plate, 3.5, 1.5, 0.3) +
          line(plate, INK, LW * 0.6) +
          line('M 0 -120 L 0 -32', '#fff', 1.5, 0.5) + line('M -20 -52 C -17 -42 -10 -34 0 -30 C 10 -34 17 -42 20 -52', INK, 1.3, 0.5) +
          pl('M 0 -90 L 7 -80 L 0 -70 L -7 -80 Z', accent) +
          '</g>' + (fem ? line('M -17 -78 C -10 -73 -3 -73 0 -76 C 3 -73 10 -73 17 -78', INK, 1.3, 0.4) : '')
        );
      }
      case 'coat':
        return (
          band(-134, 16, tc) + bustArt() +
          tone('M -9 -130 L 9 -130 L 0 -70 Z', '#ebe6d8') +
          pl('M -9 -130 L -23 -118 L -15 -92 L -4 -66 L 0 -70 Z', shade(tc, 0.12)) +
          pl('M 9 -130 L 23 -118 L 15 -92 L 4 -66 L 0 -70 Z', shade(tc, 0.12)) +
          line('M 0 -70 L 0 16', INK, LW * 0.55) +
          band(-22, -16, shade(tc, -0.4)) + hem(-22, 1.3) + hem(-16, 1.3) +
          pl(circ(-4.4, -52, 1.9), shade(tc, -0.55), 0.8) + pl(circ(-4.4, -36, 1.9), shade(tc, -0.55), 0.8) +
          pl(circ(4.4, -52, 1.9), shade(tc, -0.55), 0.8) + pl(circ(4.4, -36, 1.9), shade(tc, -0.55), 0.8)
        );
      case 'tattered': {
        const rip1 = 'M 6 -100 L 17 -108 L 24 -92 L 20 -76 L 11 -70 L 6 -82 L 11 -90 Z';
        const rip2 = 'M -30 -118 L -12 -126 L -6 -112 L -14 -100 L -22 -104 L -30 -96 Z';
        return (
          `<g clip-path="${url('clipRagHem')}">` + band(-134, 20, tc) + bustArt() +
          tone('M -22 -60 C -14 -70 -4 -58 -8 -44 C -14 -34 -24 -44 -22 -60 Z', '#000', 0.2) +
          tone('M 8 -40 C 16 -44 24 -34 18 -24 C 10 -20 4 -30 8 -40 Z', '#7a1a1a', 0.4) +
          pl(rip1, skin) + pl(rip2, skin) + line('M 8 -88 L 16 -88 M 9 -82 L 17 -83', INK, 1.2, 0.5) +
          '</g>' +
          line('M -42 -1 L -35 6 L -28 -2 L -20 7 L -12 -3 L -5 5 L 3 -4 L 11 6 L 19 -3 L 27 7 L 34 -2 L 42 4', INK, LW * 0.6) +
          pl('M -12 -2 L -9 11 L -6 -1 Z', tc, 1.2) + pl('M 6 3 L 9 14 L 12 4 Z', tc, 1.2) + pl('M -26 -1 L -24 9 L -20 1 Z', tc, 1.2)
        );
      }
      case 'suit':
        return (
          band(-134, 16, tc) + bustArt() +
          tone('M -9 -130 L 9 -130 L 0 -66 Z', '#f1f3f5') +
          pl('M -3.2 -120 L 3.2 -120 L 2.6 -112 L -2.6 -112 Z', tieC, 1) +
          pl('M -2.6 -112 L 2.6 -112 L 5 -76 L 0 -70 L -5 -76 Z', tieC, 1) +
          pl('M -9 -130 L -22 -120 L -17 -110 L -23 -100 L -6 -62 L 0 -66 Z', shade(tc, 0.1)) +
          pl('M 9 -130 L 22 -120 L 17 -110 L 23 -100 L 6 -62 L 0 -66 Z', shade(tc, 0.1)) +
          line('M 0 -66 L 0 16', INK, LW * 0.55) +
          pl('M 11 -85 L 19.5 -86 L 19 -83 L 11.4 -83 Z', '#f6f6f6', 1) +
          pl(circ(-3.2, -48, 1.9), shade(tc, -0.55), 0.8) + pl(circ(-3.2, -32, 1.9), shade(tc, -0.55), 0.8) +
          hem(15, LW * 0.5)
        );
      default:
        return '';
    }
  };

  const buildHairAndHead = (): string => {
    const face = fem ? FACE_F : FACE_M;

    /* ---- hair ---- */
    const strand = (d: string): string => line(d, INK, 1.2, 0.4);
    const glint = (d: string): string => line(d, '#fff', 2, 0.5);
    const curls = (n: number, cx: number, cy: number, rad: number, r: number, a0: number, a1: number, L: Layer): void => {
      for (let i = 0; i < n; i++) {
        const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180;
        const x = +(cx + Math.cos(a) * rad).toFixed(2);
        const y = +(cy + Math.sin(a) * rad).toFixed(2);
        L.circle(x, y, r, hairC);
        L.add(rim(circ(x, y, r), 2, 1.2, 0.3) + cel(circ(x, y, r), -2.2, -0.8, 0.28));
      }
    };
    const HB = layer();
    const HF = layer();
    switch (config.hairStyle) {
      case 'short':
        HF.shape(HAIR_SHORT, hairC);
        HF.add(
          cel(HAIR_SHORT, -4, -1.5, 0.3) + rim(HAIR_SHORT, 3, 1.2, 0.3) +
            strand('M -4 -69 C -8 -63 -10 -59 -9 -55 M 5 -70 C 2 -64 1 -60 3 -56 M 13 -67 C 11 -62 11 -58 13 -54') +
            glint('M -17 -64 C -12 -69 -5 -71.5 2 -71.6'),
        );
        break;
      case 'slick':
        HF.shape(HAIR_SLICK, hairC);
        HF.add(
          cel(HAIR_SLICK, -4, -1.5, 0.3) + rim(HAIR_SLICK, 3, 1.2, 0.3) +
            strand('M -13 -58 C -10 -68 0 -74 12 -72 M -8 -57 C -4 -66 4 -72 17 -66 M 2 -61 C 8 -65 15 -64 20 -58') +
            glint('M -18 -66 C -10 -75 6 -77 16 -72'),
        );
        break;
      case 'long':
        HB.shape(HAIR_LONG_BACK, hairC);
        HB.add(
          cel(HAIR_LONG_BACK, -5, 0, 0.3) + strand('M -22 -30 C -25 -10 -25 10 -23 28 M 22 -30 C 25 -10 25 10 23 28') +
            glint('M -27 -50 C -29 -62 -22 -76 -8 -80'),
        );
        HF.shape(HAIR_LONG_FRONT, hairC);
        HF.add(
          cel(HAIR_LONG_FRONT, -4, -1.5, 0.3) + strand('M -14 -58 C -8 -66 0 -70 8 -70 M -4 -57 C 2 -64 10 -66 17 -62') +
            glint('M -19 -64 C -12 -73 2 -75 12 -72'),
        );
        break;
      case 'curly':
        curls(13, 0, -40, 24, 9.5, 160, 380, HB);
        curls(9, 0, -45, 22, 6.5, 200, 340, HF);
        curls(7, 0, -42, 17, 5, 215, 325, HF);
        HF.circle(-23.5, -47, 4.2, hairC).circle(23.5, -47, 4.2, hairC);
        break;
      default:
        break;
    }

    /* ---- eyes / brows / mouth ---- */
    const buildEye = (side: Side): string => {
      const inn = side === 'L' ? 1 : -1;
      const out = -inn;
      const et = config.eyeType;
      const cat = et === 'cataract';
      let lid = '';
      if (et === 'serious') lid = `<path d="M -8 -6 L 8 -6 L 8 -1.7 L -8 -1.7 Z" fill="${skin}"/>`;
      else if (et === 'angry') lid = `<path d="M ${out * 8} -6 L ${inn * 8} -6 L ${inn * 8} 1.3 L ${out * 8} -2.8 Z" fill="${skin}"/>`;
      const lidLine =
        et === 'serious' ? line('M -7 -1.7 L 7 -1.7', INK, 2)
        : et === 'angry' ? line(`M ${out * 7} -2.8 L ${inn * 7} 1.1`, INK, 2.1)
        : line('M -7 -0.2 C -4.4 -5.2 4.4 -5.2 7 -0.2', INK, 2.2);
      const lash = fem ? line(`M ${out * 6.4} -1.3 L ${out * 8.8} -3.3`, INK, 1.6) : '';
      const bag = et !== 'normal' ? line('M -6 5.8 C -3 7.6 3 7.6 6 5.8', INK, 1.1, 0.35) : '';
      const pupilR = cat ? 1.3 : et === 'angry' ? 1.7 : 1.9;
      const inner =
        `<path d="${EYE_D}" fill="${cat ? '#ece9dc' : '#ffffff'}"/>` +
        `<g clip-path="${url('clipEye')}">` +
        `<g id="${p}pupil${side}" transform="translate(0, 0) rotate(0)">` +
        `<circle class="iris" cx="0" cy="0" r="3.7" fill="${cat ? '#c9d9e6' : eyeC}"/>` +
        `<circle class="pupil" cx="0" cy="0" r="${pupilR}" fill="${cat ? '#8fa3b3' : '#0d0b12'}"/>` +
        (cat ? '<circle cx="0" cy="0" r="3.8" fill="#fff" fill-opacity=".55"/>' : '') +
        '<circle class="reflection" cx="-1.2" cy="-1.3" r="1" fill="#fff"/>' +
        '<circle class="reflection" cx="1.3" cy="1.2" r="0.5" fill="#fff" fill-opacity=".8"/>' +
        '</g>' +
        (comic ? `<path d="M -8 -6 L 8 -6 L 8 -2.2 L -8 -2.2 Z" fill="${SHADOW}" fill-opacity=".3"/>` : '') +
        lid + '</g>' +
        `<path d="${EYE_D}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>` +
        lidLine + lash + bag;
      return `<g id="${p}eye${side}" transform="translate(${out * 10.2}, -37) rotate(0)">${inner}</g>`;
    };

    const buildBrow = (side: Side): string => {
      const inn = side === 'L' ? 1 : -1;
      const et = config.eyeType;
      const rot = et === 'angry' ? inn * 20 : et === 'serious' ? inn * 7 : inn * -3;
      const y = et === 'angry' ? -46 : et === 'serious' ? -45.6 : -47.2;
      const w = et === 'angry' ? 3.4 : fem ? 2.1 : 3;
      const col = et === 'cataract' ? shade(hairC, 0.3) : hairC;
      const bd = 'M -6.4 0.8 C -3 -1.8 3 -1.9 6.4 0.4';
      return `<g id="${p}brow${side}" transform="translate(${-inn * 10.2}, ${y}) rotate(${rot})">${line(bd, INK, w + 2.2)}${line(bd, col, w)}</g>`;
    };

    const dark = '#4a2326';
    const lip = fem ? '#c25566' : '#a65a58';
    const mouthArt = (): string => {
      switch (config.mouthType) {
        case 'smile':
          return (
            (fem ? tone('M -6 -17.6 C -2.6 -13 2.6 -13 6 -17.6 C 3 -15.2 -3 -15.2 -6 -17.6 Z', lip, 0.8) : '') +
            line('M -6.8 -18.4 C -3.4 -13.6 3.4 -13.6 6.8 -18.4', INK, 1.9) +
            line('M -7.7 -19.8 C -8.4 -18.9 -8.4 -18 -7.7 -17.3 M 7.7 -19.8 C 8.4 -18.9 8.4 -18 7.7 -17.3', INK, 1, 0.5)
          );
        case 'teeth':
          return (
            pl('M -7.5 -18.5 C -4 -15 4 -15 7.5 -18.5 C 6 -12.5 -6 -12.5 -7.5 -18.5 Z', '#fbf8f0', 1.6) +
            line('M -3 -16.4 L -3 -13.4 M 0 -16 L 0 -13 M 3 -16.4 L 3 -13.4', INK, 0.9, 0.45)
          );
        case 'open':
          return (
            pl('M -6 -19 C -6 -11.5 6 -11.5 6 -19 C 3 -20.3 -3 -20.3 -6 -19 Z', '#4a1520', 1.6) +
            tone('M -4.6 -19.6 L 4.6 -19.6 L 4.2 -17.4 L -4.2 -17.4 Z', '#fbf8f0') +
            tone('M -3.6 -13.2 C -2 -15.6 2 -15.6 3.6 -13.2 C 2 -12.2 -2 -12.2 -3.6 -13.2 Z', '#d9606f')
          );
        default:
          return (
            (fem ? tone('M -5 -17.6 C -2 -16.4 2 -16.4 5 -17.6 C 3 -14.6 -3 -14.6 -5 -17.6 Z', lip, 0.8) : '') +
            line('M -5.4 -17.6 C -2.2 -16.6 2.2 -16.6 5.4 -17.6', INK, 1.8) +
            line('M -2.6 -14.8 C -1 -14 1 -14 2.6 -14.8', INK, 1, 0.25)
          );
      }
    };

    /* ---- face layer ---- */
    const F = layer();
    F.circle(0, 0, nw, skin, 'none');
    F.shape(EAR_R, skin).shape(EAR_L, skin);
    F.add(line('M 23.4 -39 C 25.6 -38 25.4 -34 24 -33 M -23.4 -39 C -25.6 -38 -25.4 -34 -24 -33', INK, 1.1, 0.45));
    F.shape(face, skin);
    F.add(cel(face, -4.6, -1.6, 0.26) + rim(face, 3, 1, 0.22));
    if (comic) F.add(`<g clip-path="url(#${clipFor(face)})">${tone('M -23 -50 C -14 -45 14 -45 23 -50 L 23 -70 L -23 -70 Z', SHADOW, 0.16)}</g>`);
    // mouth cavity (visible when the jaw drops)
    F.add(
      tone('M -9 -22 C -9.5 -11 9.5 -11 9 -22 Z', '#3a0f18') +
        tone('M -3.8 -16.2 C -2.2 -18 2.2 -18 3.8 -16.2 C 2.2 -14.4 -2.2 -14.4 -3.8 -16.2 Z', '#d0606f') +
        tone('M -5.6 -22 L 5.6 -22 L 5.2 -19.2 C 2 -18.4 -2 -18.4 -5.2 -19.2 Z', '#fbf8f0'),
    );
    F.add(
      `<ellipse class="cheek" cx="-14" cy="-26.6" rx="5" ry="3" fill="#ff5d7a" fill-opacity="${comic ? 0.22 : 0.3}"/>` +
        `<ellipse class="cheek" cx="14" cy="-26.6" rx="5" ry="3" fill="#ff5d7a" fill-opacity="${comic ? 0.22 : 0.3}"/>` +
        line('M 0.6 -35 C 2.4 -31 3.8 -28 3.2 -25.6 C 2.4 -24 0.4 -23.6 -1.2 -24.4', INK, 1.5, 0.85) +
        (comic ? tone('M 0.6 -35 C 2.4 -31 3.8 -28 3.2 -25.6 C 2 -27 1.6 -31 0.6 -35 Z', SHADOW, 0.22) : '') +
        buildEye('L') + buildEye('R') + buildBrow('L') + buildBrow('R'),
    );

    // jaw (child joint): lower face + mouth, clipped under the mouth line
    const J = layer().shape(face, skin);
    J.add(cel(face, -4.6, -1.6, 0.26) + rim(face, 3, 1, 0.22));
    const jaw = joint('jaw', `<g clip-path="${url('clipJaw')}">${J.out()}</g>${mouthArt()}`);
    F.add(jaw);

    return joint(
      'head',
      `<g id="${p}hairBack">${HB.out()}</g>` + F.out() + `<g id="${p}hair">${HF.out()}</g>` + `<g id="${p}hat"></g>`,
    );
  };

  const buildTorso = (): string => {
    const L = layer();
    L.shape(neckD, skin).shape(torsoD, skin);

    let inner = bottomClipped() + topClipped();
    inner += cel(torsoD, -6, -2, 0.26) + rim(torsoD, 4, 1.5, 0.2);
    L.add(`<g clip-path="${url('clipTorso')}">${inner}</g>`);
    L.add(cel(neckD, -4, 0, 0.26) + (comic ? tone('M -9 -142 L 9 -142 L 10.6 -124 L -10.6 -124 Z', SHADOW, 0.2) : ''));
    L.add(line('M -17 -112 C -12 -108 -6 -109 -3 -111 M 17 -112 C 12 -108 6 -109 3 -111', INK, 1.2, 0.3));

    // pieces that leave the torso silhouette
    if (bt === 'skirt') {
      const d = 'M -22 -10 L 22 -10 C 26 20 36 46 44 64 C 30 72 12 68 0 72 C -12 68 -30 72 -44 64 C -36 46 -26 20 -22 -10 Z';
      L.shape(d, bc);
      let pleats = '';
      for (let i = -2; i <= 2; i++) pleats += `M ${i * 8} -6 L ${i * 18} 66 `;
      L.add(
        cel(d, -6, -1, 0.28) + line(pleats, INK, 1.2, 0.3) +
          tone('M -22.4 -12 L 22.4 -12 L 22.9 -4 L -22.9 -4 Z', shade(bc, -0.35)) + line('M -22.9 -4 L 22.9 -4', INK, LW * 0.5) + line('M -22 -10 L 22 -10', INK, LW * 0.5),
      );
    }
    if (tt === 'coat') {
      const k = fem ? 0.94 : 1;
      const tail = (sg: number): void => {
        const d =
          `M ${30 * k * sg} 4 C ${32 * k * sg} 30 ${36 * k * sg} 60 ${39 * k * sg} 88 Q ${21 * k * sg} 93 ${2.6 * sg} 88 ` +
          `C ${2.2 * sg} 60 ${1.8 * sg} 30 ${1 * sg} 4 Z`;
        L.shape(d, tc);
        L.add(cel(d, -5, -1, 0.28) + line(`M ${2.4 * sg} 10 L ${2.6 * sg} 88`, INK, LW * 0.5) + line(`M ${38 * k * sg} 86 Q ${21 * k * sg} 91 ${3 * sg} 86.4`, shade(tc, -0.4), 1.6));
      };
      tail(-1);
      tail(1);
      L.shape('M -8 -129 L -17 -123 L -22 -112 L -12 -106 L -4 -118 Z', shade(tc, -0.12));
      L.shape('M 8 -129 L 17 -123 L 22 -112 L 12 -106 L 4 -118 Z', shade(tc, -0.12));
      L.add(line('M -8 -129 L -17 -123 L -22 -112 L -12 -106 L -4 -118 M 8 -129 L 17 -123 L 22 -112 L 12 -106 L 4 -118', INK, LW * 0.5));
    }
    if (tt === 'armor') {
      const gd = 'M -13.5 -127 C -8 -122 8 -122 13.5 -127 L 15 -118 C 7 -112.5 -7 -112.5 -15 -118 Z';
      L.shape(gd, tc);
      L.add(cel(gd, -4, -1, 0.3) + line(gd, INK, LW * 0.5) + line('M -13 -126 C -7 -121 7 -121 13 -126', '#fff', 1.4, 0.55));
    }
    if (config.hasCape) {
      L.add(line('M -12 -118 C -6 -113 6 -113 12 -118', accent, 1.6));
      L.add(pl(circ(-12, -118, 2.8), accent, 0.9) + pl(circ(12, -118, 2.8), accent, 0.9));
    }

    return joint('torso', L.out() + buildHairAndHead());
  };

  /* -------------------------------- defs ---------------------------------- */

  const torso = buildTorso();
  const legL = buildLeg('L');
  const legR = buildLeg('R');
  const armL = buildArm('L');
  const armR = buildArm('R');
  const cape = joint('cape', capeArt());

  const defs =
    '<defs>' +
    `<clipPath id="${p}clipTorso"><path d="${torsoD}"/></clipPath>` +
    `<clipPath id="${p}clipJaw"><rect x="-40" y="-22" width="80" height="40"/></clipPath>` +
    `<clipPath id="${p}clipEye"><path d="${EYE_D}"/></clipPath>` +
    `<clipPath id="${p}clipBelow"><rect x="-80" y="0" width="160" height="400"/></clipPath>` +
    `<clipPath id="${p}clipRagHem"><path d="M -42 -136 L 42 -136 L 42 4 L 34 -2 L 27 7 L 19 -3 L 11 6 L 3 -4 L -5 5 L -12 -3 L -20 7 L -28 -2 L -35 6 L -42 -1 Z"/></clipPath>` +
    `<clipPath id="${p}clipRagSleeve"><path d="M -24 -22 L 24 -22 L 24 36 L 16 40 L 10 32 L 3 42 L -4 33 L -11 41 L -17 34 L -24 39 Z"/></clipPath>` +
    `<clipPath id="${p}clipRagShinL"><path d="M -22 -4 L 22 -4 L 22 56 L 14 52 L 9 60 L 3 53 L -3 62 L -9 54 L -15 59 L -22 52 Z"/></clipPath>` +
    `<clipPath id="${p}clipRagShinR"><path d="M -22 -4 L 22 -4 L 22 48 L 15 55 L 9 49 L 3 58 L -3 50 L -9 57 L -15 51 L -22 56 Z"/></clipPath>` +
    clipDefs.join('') +
    '</defs>';

  /* -------------------------------- assemble ------------------------------- */

  return `<g id="${p}root" transform="translate(0, 0) rotate(0)">${defs}${cape}${legL}${legR}${torso}${armL}${armR}</g>`;
}

/** Convenience wrapper: standalone <svg> around the rig (viewBox centred on the hips). */
export function getUniversalCharacterSVG(config: UniversalCharacterConfig, width = 260): string {
  const height = Math.round((width * 440) / 260);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="-130 -222 260 440">` +
    getUniversalCharacterMarkup(config) +
    '</svg>'
  );
}
