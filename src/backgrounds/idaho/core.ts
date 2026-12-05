// core.ts — barcha fonlar uchun umumiy yordamchilar (hech qanday kutubxona kerak emas)
export const W = 1280;
export const H = 720;
const NS = 'http://www.w3.org/2000/svg';

export type Attrs = Record<string, string | number>;

/** Ixtiyoriy "rejissyor" qiymatlari (0..1). Berilmasa fon o'zi aylanib turadi. */
export interface BgState {
  dawn?: number; // house: 0 = tun, 1 = ertalab + politsiya lentasi
  treeGrowth?: number; // lab: oila daraxti o'sishi (bo'lmasa o'zi takrorlanadi)
  sirens?: number; // home: politsiya chiroqlari
  vigil?: number; // town: 4 ta sham (6-sahna yakuni)
}
export interface BgInstance {
  /** t — soniyalarda vaqt. Bir xil t har doim bir xil kadr beradi (video eksport uchun qulay). */
  update(t: number, state?: BgState): void;
}
export interface BgDef {
  id: string;
  name: string;
  sceneNo: number;
  build(root: SVGElement): BgInstance;
}

export function mk(parent: Element, tag: string, a: Attrs = {}): SVGElement {
  const e = parent.ownerDocument.createElementNS(NS, tag) as SVGElement;
  for (const k in a) e.setAttribute(k, String(a[k]));
  parent.appendChild(e);
  return e;
}
export function set(e: Element, a: Attrs): void {
  for (const k in a) e.setAttribute(k, String(a[k]));
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
export const f2 = (n: number) => n.toFixed(2);

/** Deterministik tasodifiy sonlar (har safar bir xil joylashuv). */
export function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mixHex(a: string, b: string, k: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a);
  const y = p(b);
  return '#' + x.map((v, i) => Math.round(lerp(v, y[i], k)).toString(16).padStart(2, '0')).join('');
}

type Stop = [number, string, number?];
function addStops(g: SVGElement, s: Stop[]) {
  for (const [o, c, op] of s) mk(g, 'stop', { offset: o, 'stop-color': c, 'stop-opacity': op ?? 1 });
}
export function lin(d: Element, id: string, s: Stop[], x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
  const g = mk(d, 'linearGradient', { id, x1, y1, x2, y2 });
  addStops(g, s);
  return g;
}
export function rad(d: Element, id: string, s: Stop[], cx = 0.5, cy = 0.5, r = 0.5) {
  const g = mk(d, 'radialGradient', { id, cx, cy, r });
  addStops(g, s);
  return g;
}

/** Ranglarni 0..1 oralig'ida aralashtirib turadi (tun -> tong). */
export class Tweens {
  private l: [Element, string, string, string][] = [];
  add(e: Element, attr: string, c0: string, c1: string) {
    this.l.push([e, attr, c0, c1]);
    e.setAttribute(attr, c0);
    return e;
  }
  apply(k: number) {
    for (const [e, a, c0, c1] of this.l) e.setAttribute(a, mixHex(c0, c1, k));
  }
}

export function stars(p: Element, n: number, seed: number, yMax: number, color = '#fff') {
  const r = rng(seed);
  const g = mk(p, 'g');
  const it = Array.from({ length: n }, () => ({
    e: mk(g, 'circle', { cx: f2(r() * W), cy: f2(r() * yMax), r: f2(0.6 + r() * 1.4), fill: color }),
    ph: r() * 6.28,
    sp: 0.8 + r() * 2.2,
    b: 0.4 + r() * 0.6,
  }));
  return (t: number, vis = 1) => {
    for (const s of it) s.e.setAttribute('opacity', f2(s.b * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph)) * vis));
  };
}

export function clouds(p: Element, n: number, seed: number, y0: number, y1: number, fill: string, op: number, speed: number) {
  const r = rng(seed);
  const g = mk(p, 'g', { fill, opacity: op });
  const it = Array.from({ length: n }, () => {
    const c = mk(g, 'g');
    const w = 160 + r() * 200;
    for (let i = 0; i < 4; i++)
      mk(c, 'ellipse', { cx: f2((i - 1.5) * w * 0.22), cy: (i % 2) * -8, rx: f2(w * (0.18 + r() * 0.1)), ry: f2(22 + r() * 16) });
    return { c, x: r() * (W + 500), y: y0 + r() * (y1 - y0), s: speed * (0.6 + r() * 0.8) };
  });
  return {
    g,
    update(t: number) {
      for (const c of it) set(c.c, { transform: `translate(${f2(((c.x + t * c.s) % (W + 500)) - 250)} ${f2(c.y)})` });
    },
  };
}

export function snow(
  p: Element,
  n: number,
  seed: number,
  o: { r: [number, number]; v: [number, number]; sway?: number; wind?: number; color?: string; op?: number },
) {
  const rd = rng(seed);
  const g = mk(p, 'g', { fill: o.color ?? '#fff', opacity: o.op ?? 0.8 });
  const it = Array.from({ length: n }, () => ({
    e: mk(g, 'circle', { r: f2(o.r[0] + rd() * (o.r[1] - o.r[0])) }),
    x: rd() * W,
    y: rd() * H,
    v: o.v[0] + rd() * (o.v[1] - o.v[0]),
    ph: rd() * 6.28,
  }));
  const sw = o.sway ?? 14;
  const wd = o.wind ?? 6;
  const span = H + 30;
  return (t: number) => {
    for (const f of it)
      set(f.e, {
        cx: f2((((f.x + t * wd + Math.sin(t * 0.9 + f.ph) * sw) % W) + W) % W),
        cy: f2(-10 + ((f.y + t * f.v) % span)),
      });
  };
}

/** Devor soati: soat/minut mili va (ixtiyoriy) soniya mili "tik-tik" qiladi. */
export function clock(p: Element, cx: number, cy: number, r: number, face: string, ink: string, secHand = false) {
  const g = mk(p, 'g');
  mk(g, 'circle', { cx, cy, r: r + 4, fill: ink });
  mk(g, 'circle', { cx, cy, r, fill: face });
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    mk(g, 'line', {
      x1: f2(cx + Math.sin(a) * r * 0.82),
      y1: f2(cy - Math.cos(a) * r * 0.82),
      x2: f2(cx + Math.sin(a) * r * 0.94),
      y2: f2(cy - Math.cos(a) * r * 0.94),
      stroke: ink,
      'stroke-width': f2(r * 0.05),
    });
  }
  const hand = (len: number, w: number, col: string) =>
    mk(g, 'line', { x1: cx, y1: f2(cy + r * 0.08), x2: cx, y2: f2(cy - r * len), stroke: col, 'stroke-width': f2(w), 'stroke-linecap': 'round' });
  const h = hand(0.5, r * 0.09, ink);
  const m = hand(0.76, r * 0.06, ink);
  const s = secHand ? hand(0.86, r * 0.025, '#c0392b') : null;
  mk(g, 'circle', { cx, cy, r: f2(r * 0.07), fill: ink });
  const rot = (e: Element, a: number) => e.setAttribute('transform', `rotate(${f2(a)} ${cx} ${cy})`);
  return (t: number) => {
    rot(h, 30 + t * 2.5);
    rot(m, 120 + t * 30);
    if (s) rot(s, Math.floor(t) * 6 + 6 * Math.min(1, (t % 1) * 7));
  };
}

/** Yalang'och daraxt (shoxlari rekursiv). Chaqiruvchi g'ni rotate bilan chayqatadi. */
export function tree(p: Element, x: number, y: number, len: number, seed: number, col: string, depth = 4) {
  const r = rng(seed);
  const g = mk(p, 'g', { stroke: col, fill: 'none', 'stroke-linecap': 'round' });
  const br = (x0: number, y0: number, a: number, l: number, w: number, d: number) => {
    const x1 = x0 + Math.sin(a) * l;
    const y1 = y0 - Math.cos(a) * l;
    mk(g, 'line', { x1: f2(x0), y1: f2(y0), x2: f2(x1), y2: f2(y1), 'stroke-width': f2(w) });
    if (d > 0) {
      const n = d > 2 ? 2 : 3;
      for (let i = 0; i < n; i++)
        br(x1, y1, a + (r() - 0.5) * 1.3 + (i - (n - 1) / 2) * 0.55, l * (0.62 + r() * 0.15), Math.max(1, w * 0.62), d - 1);
    }
  };
  br(x, y, (r() - 0.5) * 0.15, len, 9, depth);
  return g;
}

/** Ko'cha chirog'i: miltillaydigan nur. update(t, k) — k = yorqinlik (0..1). */
export function lamp(p: Element, x: number, top: number, base: number, seed = 1) {
  const g = mk(p, 'g');
  const d = mk(g, 'defs');
  const id = `lamp${seed}`;
  rad(d, id, [[0, '#ffc058', 0.95], [0.3, '#ff9a2e', 0.38], [1, '#ff9a2e', 0]]);
  rad(d, id + 'p', [[0, '#ffb347', 0.55], [1, '#ffb347', 0]]);
  const glow = mk(g, 'circle', { cx: x, cy: top + 6, r: 190, fill: `url(#${id})` });
  const pool = mk(g, 'ellipse', { cx: x, cy: base, rx: 190, ry: 30, fill: `url(#${id}p)` });
  mk(g, 'rect', { x: x - 4, y: top + 22, width: 8, height: base - top - 22, fill: '#090d16' });
  mk(g, 'rect', { x: x - 12, y: base - 10, width: 24, height: 10, fill: '#090d16' });
  mk(g, 'path', { d: `M${x - 17} ${top + 22} L${x - 11} ${top - 14} L${x + 11} ${top - 14} L${x + 17} ${top + 22} Z`, fill: '#0a0e18', stroke: '#ffb347', 'stroke-width': 2 });
  const bulb = mk(g, 'ellipse', { cx: x, cy: top + 4, rx: 6, ry: 12, fill: '#fff4cc' });
  return (t: number, k = 1) => {
    const dip = (t % 9) / 9 > 0.95 ? 0.45 : 1; // ba'zan bir lahza o'chib-yonadi
    const f = (0.86 + 0.08 * Math.sin(t * 3.1) + 0.05 * Math.sin(t * 17.3 + 1)) * dip * k;
    set(glow, { opacity: f2(f) });
    set(pool, { opacity: f2(f * 0.9) });
    set(bulb, { opacity: f2(Math.min(1, f + 0.1)) });
  };
}
