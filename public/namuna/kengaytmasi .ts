// idaho-backgrounds.all.ts — 6 ta jonli fon, BITTA faylda (core + 6 fon + ulash funksiyasi)
// Kutubxonasiz TypeScript. Qanday ishlashi: fayl oxiridagi mountBackground() va har bir fonning build()/update() qismlari.


// ======================================================================
// core.ts
// ======================================================================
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

// ======================================================================
// town.ts
// ======================================================================
// 1-sahna: Moskva shaharchasi, tun. (6-sahna yakunida state.vigil bilan 4 ta sham chiqadi)

export const town: BgDef = {
    id: 'moscow-night',
    name: 'Moskva shaharchasi · tun',
    sceneNo: 1,
    build(root) {
        const d = mk(root, 'defs');
        lin(d, 'tw-sky', [[0, '#0b1120'], [0.55, '#1b2946'], [1, '#3b4e74']]);
        lin(d, 'tw-gnd', [[0, '#4a5c80'], [1, '#222c44']]);
        rad(d, 'tw-moon', [[0, '#dfe8ff', 0.5], [1, '#dfe8ff', 0]]);
        rad(d, 'tw-can', [[0, '#ffb347', 0.65], [1, '#ffb347', 0]]);
        mk(root, 'rect', { width: W, height: H, fill: 'url(#tw-sky)' });
        const twinkle = stars(root, 80, 11, 320);
        mk(root, 'circle', { cx: 1040, cy: 105, r: 130, fill: 'url(#tw-moon)' });
        mk(root, 'circle', { cx: 1040, cy: 105, r: 30, fill: '#e9eef9' });
        mk(root, 'circle', { cx: 1031, cy: 98, r: 6, fill: '#cdd6e8' });
        mk(root, 'circle', { cx: 1050, cy: 116, r: 4, fill: '#cdd6e8' });
        const cl = clouds(root, 4, 5, 70, 230, '#1c2842', 0.75, 7);

        const GY = 490;
        const r = rng(9);
        // uzoqdagi uylar
        const far = mk(root, 'g', { fill: '#101a2e' });
        for (let x = -20; x < W; x += 90 + r() * 40) {
            const w = 70 + r() * 50;
            const h = 50 + r() * 60;
            mk(far, 'path', { d: `M${x} ${GY} V${GY - h} L${f2(x + w / 2)} ${f2(GY - h - 28)} L${f2(x + w)} ${GY - h} V${GY} Z` });
        }
        // yaqin uylar + miltillovchi derazalar
        const wins: { e: SVGElement; ph: number; sp: number }[] = [];
        const nh = mk(root, 'g', { fill: '#080c15' });
        for (const [x, w, h] of [[30, 150, 160], [200, 120, 125], [1000, 130, 170], [1140, 150, 140]]) {
            mk(nh, 'path', { d: `M${x} ${GY + 6} V${GY - h} L${x + w / 2} ${GY - h - 42} L${x + w} ${GY - h} V${GY + 6} Z` });
            for (let i = 0; i < 2; i++)
                wins.push({
                    e: mk(nh, 'rect', { x: f2(x + w * (0.2 + i * 0.42)), y: GY - h + 28, width: 24, height: 30, rx: 2, fill: '#e4c24a' }),
                    ph: r() * 6.28,
                    sp: 0.18 + r() * 0.25,
                });
        }
        // soat minorasi
        mk(root, 'path', { d: `M772 ${GY + 6} V232 L804 120 L836 232 V${GY + 6} Z`, fill: '#080c15' });
        for (const y of [310, 370, 430]) mk(root, 'rect', { x: 800, y, width: 8, height: 22, rx: 3, fill: '#e4c24a', opacity: 0.8 });
        mk(root, 'circle', { cx: 804, cy: 266, r: 46, fill: 'url(#tw-can)' });
        const clk = clock(root, 804, 266, 21, '#f4e3a1', '#0c1019');

        // yer, qor va yo'l
        mk(root, 'rect', { y: GY, width: W, height: H - GY, fill: 'url(#tw-gnd)' });
        mk(root, 'path', { d: `M0 ${GY + 30} Q320 ${GY - 6} 700 ${GY + 34} T1280 ${GY + 22} V${H} H0 Z`, fill: '#566a8e', opacity: 0.85 });
        mk(root, 'path', { d: `M0 585 H${W} V645 H0 Z`, fill: '#1b2438', opacity: 0.6 });
        for (let x = 20; x < W; x += 120) mk(root, 'rect', { x, y: 612, width: 60, height: 5, fill: '#8a99b5', opacity: 0.4 });
        mk(root, 'path', { d: `M0 668 Q400 640 820 676 T1280 660 V${H} H0 Z`, fill: '#6a7ea3', opacity: 0.5 });

        const lp = lamp(root, 150, 230, 640, 1);
        const sn = snow(root, 110, 3, { r: [1, 2.8], v: [18, 46], sway: 14, wind: 8, op: 0.85 });

        // 6-sahna oxiri: 4 ta sham
        const vig = mk(root, 'g', { opacity: 0 });
        const cs = [470, 570, 670, 770].map((x, i) => {
            const g = mk(vig, 'g');
            const glow = mk(g, 'circle', { cx: x, cy: 640, r: 85, fill: 'url(#tw-can)' });
            mk(g, 'rect', { x: x - 8, y: 652, width: 16, height: 52, rx: 2, fill: '#efe5cf' });
            mk(g, 'rect', { x: x - 1, y: 645, width: 2, height: 8, fill: '#222' });
            const f = mk(g, 'g');
            mk(f, 'ellipse', { cx: 0, cy: -10, rx: 6, ry: 12, fill: '#ffb53a' });
            mk(f, 'ellipse', { cx: 0, cy: -7, rx: 3, ry: 7, fill: '#fff3b0' });
            return { f, glow, x, i };
        });

        return {
            update(t, s) {
                twinkle(t);
                cl.update(t);
                for (const w of wins) set(w.e, { opacity: f2(0.15 + 0.85 * smooth(-0.65, -0.35, Math.sin(t * w.sp + w.ph))) });
                lp(t);
                clk(t);
                sn(t);
                const v = clamp(s?.vigil ?? 0);
                set(vig, { opacity: f2(v) });
                if (v > 0)
                    for (const c of cs) {
                        set(c.f, { transform: `translate(${c.x} 646) scale(${f2(1 + 0.12 * Math.sin(t * 11 + c.i))} ${f2(1 + 0.2 * Math.sin(t * 7 + c.i * 2))})` });
                        set(c.glow, { opacity: f2(0.7 + 0.25 * Math.sin(t * 9 + c.i)) });
                    }
            },
        };
    },
};

// ======================================================================
// house.ts
// ======================================================================
// 2-sahna: ijara uy. state.dawn: 0 = tun, 1 = ertalab + politsiya lentasi

export const house: BgDef = {
    id: 'rental-house',
    name: 'Ijara uy · tun → tong',
    sceneNo: 2,
    build(root) {
        const tw = new Tweens();
        const d = mk(root, 'defs');
        const sky = lin(d, 'hs-sky', [[0, '#05080f'], [0.6, '#111a2e'], [1, '#26334f']]);
        tw.add(sky.children[0], 'stop-color', '#05080f', '#7d91b2');
        tw.add(sky.children[1], 'stop-color', '#111a2e', '#b2c0d4');
        tw.add(sky.children[2], 'stop-color', '#26334f', '#e6d4be');
        rad(d, 'hs-moon', [[0, '#cfdcff', 0.45], [1, '#cfdcff', 0]]);
        rad(d, 'hs-fog', [[0, '#c8d4ec', 0.2], [1, '#c8d4ec', 0]]);
        rad(d, 'hs-porch', [[0, '#ffc86a', 0.9], [1, '#ffc86a', 0]]);
        rad(d, 'hs-lit', [[0, '#ffd27a', 0.5], [1, '#ffd27a', 0]]);
        mk(root, 'rect', { width: W, height: H, fill: 'url(#hs-sky)' });

        const twinkle = stars(root, 70, 21, 300);
        const moon = mk(root, 'g');
        mk(moon, 'circle', { cx: 230, cy: 120, r: 120, fill: 'url(#hs-moon)' });
        mk(moon, 'circle', { cx: 230, cy: 120, r: 28, fill: '#e6edfb' });
        const cl = clouds(root, 5, 8, 60, 260, '#0f1829', 0.8, 9);
        tw.add(cl.g, 'fill', '#0f1829', '#a3b1c8');

        // uzoqdagi daraxtlar chizig'i, yer, yo'l
        const rr = rng(4);
        let tl = 'M0 530 V470';
        for (let x = 0; x <= W; x += 28) tl += ` L${x} ${f2(470 - rr() * 55)}`;
        tw.add(mk(root, 'path', { d: tl + ' V530 Z' }), 'fill', '#070b13', '#56647c');
        tw.add(mk(root, 'rect', { y: 500, width: W, height: H - 500 }), 'fill', '#0b111c', '#8a98ad');
        tw.add(mk(root, 'path', { d: `M0 565 Q400 525 800 565 T1280 545 V${H} H0 Z` }), 'fill', '#0e1523', '#9aa8bd');
        tw.add(mk(root, 'rect', { y: 620, width: W, height: 70 }), 'fill', '#05080e', '#4e596c');
        for (let x = 30; x < W; x += 130) tw.add(mk(root, 'rect', { x, y: 652, width: 64, height: 5 }), 'fill', '#2a3448', '#cfd6e2');

        // o'rtadagi kichik daraxt (uy orqasida)
        const tMid = tree(root, 640, 520, 80, 7, '#05080f', 3);
        tw.add(tMid, 'stroke', '#05080f', '#3a455a');

        // uy
        tw.add(mk(root, 'path', { d: 'M740 520 V300 H1180 V520 Z' }), 'fill', '#0b101b', '#5c6a83');
        tw.add(mk(root, 'path', { d: 'M715 305 L960 195 L1205 305 Z' }), 'fill', '#070b13', '#3f4b61');
        tw.add(mk(root, 'rect', { x: 1060, y: 215, width: 34, height: 70 }), 'fill', '#070b13', '#3f4b61');
        const glass = (x: number, y: number, w: number, h: number) => {
            tw.add(mk(root, 'rect', { x, y, width: w, height: h }), 'fill', '#111a2b', '#8294ae');
            mk(root, 'path', { d: `M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, stroke: '#05080f', 'stroke-width': 3, opacity: 0.6 });
        };
        glass(775, 330, 60, 70);
        glass(1025, 330, 60, 70);
        glass(775, 430, 60, 60);
        glass(1035, 430, 60, 60);
        glass(900, 330, 60, 70);
        const litGlow = mk(root, 'circle', { cx: 930, cy: 365, r: 90, fill: 'url(#hs-lit)' });
        const lit = mk(root, 'rect', { x: 902, y: 332, width: 56, height: 66, fill: '#e3b95c' });
        mk(root, 'path', { d: 'M930 332V398M902 365H958', stroke: '#2a1f12', 'stroke-width': 3, opacity: 0.75 });
        tw.add(mk(root, 'rect', { x: 925, y: 410, width: 70, height: 110 }), 'fill', '#05080f', '#3b2f2a');
        tw.add(mk(root, 'rect', { x: 915, y: 520, width: 90, height: 12 }), 'fill', '#070b13', '#46526a');
        const porchGlow = mk(root, 'circle', { cx: 905, cy: 440, r: 80, fill: 'url(#hs-porch)' });
        const porch = mk(root, 'circle', { cx: 905, cy: 440, r: 5, fill: '#fff2c0' });

        const lp = lamp(root, 170, 250, 650, 2);

        // yaqin daraxtlar (shamolda chayqaladi)
        const tL = tree(root, 80, 640, 170, 3, '#05080f', 4);
        const tR = tree(root, 1220, 630, 150, 5, '#05080f', 4);
        tw.add(tL, 'stroke', '#05080f', '#2f394d');
        tw.add(tR, 'stroke', '#05080f', '#2f394d');

        // tuman
        const fog = mk(root, 'g');
        const fogs = [{ y: 540, x: 100, s: 9, rx: 420 }, { y: 600, x: 700, s: -7, rx: 520 }, { y: 500, x: 1000, s: 5, rx: 380 }].map((f) => ({
            e: mk(fog, 'ellipse', { cy: f.y, rx: f.rx, ry: 62, fill: 'url(#hs-fog)' }),
            ...f,
        }));

        // politsiya lentasi
        const tape = mk(root, 'g', { opacity: 0 });
        mk(tape, 'rect', { x: 733, y: 535, width: 8, height: 110, fill: '#1a1a1a' });
        mk(tape, 'rect', { x: 1196, y: 535, width: 8, height: 110, fill: '#1a1a1a' });
        const strands = [mk(tape, 'g'), mk(tape, 'g')].map((g) => ({
            y: mk(g, 'path', { fill: 'none', stroke: '#f2c200', 'stroke-width': 10 }),
            k: mk(g, 'path', { fill: 'none', stroke: '#141414', 'stroke-width': 10, 'stroke-dasharray': '9 13' }),
        }));

        return {
            update(t, s) {
                const k = clamp(s?.dawn ?? 0);
                tw.apply(k);
                twinkle(t, 1 - k);
                set(moon, { opacity: f2(1 - k) });
                cl.update(t);
                lp(t, 1 - 0.95 * k);
                const night = 1 - k;
                const fl = 0.55 + 0.12 * Math.sin(t * 2.3) + 0.06 * Math.sin(t * 13.7);
                set(lit, { opacity: f2(fl * night) });
                set(litGlow, { opacity: f2(fl * night) });
                const pf = (0.85 + 0.1 * Math.sin(t * 5) + 0.05 * Math.sin(t * 21)) * night;
                set(porch, { opacity: f2(pf) });
                set(porchGlow, { opacity: f2(pf) });
                set(tL, { transform: `rotate(${f2(Math.sin(t * 0.9) * 1.6)} 80 640)` });
                set(tR, { transform: `rotate(${f2(Math.sin(t * 0.8 + 2) * 1.4)} 1220 630)` });
                set(tMid, { transform: `rotate(${f2(Math.sin(t * 1.1 + 1) * 1.2)} 640 520)` });
                set(fog, { opacity: f2(0.75 + 0.3 * k) });
                for (const f of fogs) set(f.e, { cx: f2((((f.x + t * f.s) % (W + 800)) + W + 800) % (W + 800) - 400) });
                set(tape, { opacity: f2(smooth(0.55, 0.95, k)) });
                if (k > 0.5)
                    strands.forEach((st, i) => {
                        const y0 = 548 + i * 40;
                        const dd = `M737 ${y0} Q970 ${f2(y0 + 28 + Math.sin(t * 2.2 + i) * 6)} 1200 ${f2(y0 + 4 + Math.sin(t * 1.7 + i) * 3)}`;
                        set(st.y, { d: dd });
                        set(st.k, { d: dd });
                    });
            },
        };
    },
};

// ======================================================================
// station.ts
// ======================================================================
// 3-sahna: politsiya bo'limi (tergov doskasi, xarita, kameralar monitori)

function along(p: [number, number][], s: number): [number, number] {
    const L: number[] = [];
    let tot = 0;
    for (let i = 1; i < p.length; i++) {
        const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
        L.push(l);
        tot += l;
    }
    let d = s * tot;
    for (let i = 0; i < L.length; i++) {
        if (d <= L[i]) return [lerp(p[i][0], p[i + 1][0], d / L[i]), lerp(p[i][1], p[i + 1][1], d / L[i])];
        d -= L[i];
    }
    return p[p.length - 1];
}

export const station: BgDef = {
    id: 'police-station',
    name: 'Politsiya bo\'limi',
    sceneNo: 3,
    build(root) {
        const d = mk(root, 'defs');
        lin(d, 'st-wall', [[0, '#2d3956'], [1, '#1d2740']]);
        lin(d, 'st-beam', [[0, '#e8f2ff', 0.2], [1, '#e8f2ff', 0]]);
        rad(d, 'st-lamp', [[0, '#ffd9a0', 0.5], [1, '#ffd9a0', 0]]);
        mk(root, 'rect', { width: W, height: H, fill: 'url(#st-wall)' });
        // devorning pastki paneli va pol
        mk(root, 'rect', { y: 430, width: W, height: 140, fill: '#18202f' });
        mk(root, 'rect', { y: 426, width: W, height: 8, fill: '#3a465f' });
        mk(root, 'rect', { y: 560, width: W, height: H - 560, fill: '#1a1f2c' });
        for (let y = 585; y < H; y += 26) mk(root, 'rect', { y, width: W, height: 2, fill: '#252b3b' });

        // shifdagi lyuminessent chiroqlar
        const beams = [330, 710].map((x) => {
            mk(root, 'rect', { x, y: 0, width: 240, height: 12, fill: '#e8f2ff' });
            return mk(root, 'path', { d: `M${x} 12 L${x + 240} 12 L${x + 330} 560 L${x - 90} 560 Z`, fill: 'url(#st-beam)' });
        });

        // tergov doskasi
        mk(root, 'rect', { x: 60, y: 100, width: 390, height: 300, rx: 8, fill: '#5b4333' });
        mk(root, 'rect', { x: 72, y: 112, width: 366, height: 276, rx: 4, fill: '#a27a4f' });
        const rc = rng(2);
        for (let i = 0; i < 90; i++) mk(root, 'circle', { cx: f2(76 + rc() * 358), cy: f2(116 + rc() * 268), r: f2(0.8 + rc() * 1.6), fill: '#6b4a2a', opacity: 0.35 });
        type Card = { x: number; y: number; w: number; h: number; rot: number; kind: number };
        const cards: Card[] = [
            { x: 90, y: 125, w: 86, h: 104, rot: -3, kind: 0 },
            { x: 200, y: 122, w: 86, h: 104, rot: 2, kind: 1 },
            { x: 310, y: 130, w: 100, h: 96, rot: -2, kind: 2 },
            { x: 96, y: 262, w: 92, h: 104, rot: 2.5, kind: 3 },
            { x: 214, y: 262, w: 80, h: 104, rot: -2, kind: 0 },
            { x: 318, y: 256, w: 104, h: 112, rot: 1.5, kind: 3 },
        ];
        const cardEls = cards.map((c) => {
            const g = mk(root, 'g');
            mk(g, 'rect', { x: c.x + 3, y: c.y + 4, width: c.w, height: c.h, fill: '#000', opacity: 0.25 });
            mk(g, 'rect', { x: c.x, y: c.y, width: c.w, height: c.h, fill: '#efe9dc' });
            const px = c.x + 6, py = c.y + 12, pw = c.w - 12, ph = c.h - 38;
            mk(g, 'rect', { x: px, y: py, width: pw, height: ph, fill: c.kind === 1 ? '#27324a' : '#7f8c9e' });
            if (c.kind === 0) {
                mk(g, 'circle', { cx: px + pw / 2, cy: py + ph * 0.38, r: pw * 0.17, fill: '#3f4a5c' });
                mk(g, 'path', { d: `M${px + pw * 0.2} ${py + ph} Q${px + pw / 2} ${py + ph * 0.42} ${px + pw * 0.8} ${py + ph} Z`, fill: '#3f4a5c' });
            } else if (c.kind === 1) {
                mk(g, 'rect', { x: px + 8, y: py + ph * 0.5, width: pw - 16, height: ph * 0.22, rx: 5, fill: '#f1f4f8' });
                mk(g, 'path', { d: `M${px + pw * 0.28} ${py + ph * 0.5} l8 -${ph * 0.2} h${pw * 0.32} l9 ${ph * 0.2} Z`, fill: '#f1f4f8' });
                mk(g, 'circle', { cx: px + pw * 0.28, cy: py + ph * 0.74, r: 6, fill: '#0b0f18' });
                mk(g, 'circle', { cx: px + pw * 0.72, cy: py + ph * 0.74, r: 6, fill: '#0b0f18' });
            } else if (c.kind === 2) {
                mk(g, 'path', { d: `M${px + 6} ${py + ph} V${py + ph * 0.5} L${px + pw / 2} ${py + ph * 0.18} L${px + pw - 6} ${py + ph * 0.5} V${py + ph} Z`, fill: '#2d3850' });
                mk(g, 'rect', { x: px + pw * 0.42, y: py + ph * 0.6, width: pw * 0.16, height: ph * 0.4, fill: '#e3b95c' });
            } else {
                for (let i = 1; i < 4; i++) mk(g, 'path', { d: `M${px} ${py + (ph * i) / 4}H${px + pw}M${px + (pw * i) / 4} ${py}V${py + ph}`, stroke: '#aeb9c7', 'stroke-width': 1 });
                mk(g, 'path', { d: `M${px + 4} ${py + ph - 6} L${px + pw * 0.5} ${py + ph * 0.45} L${px + pw - 4} ${py + 8}`, stroke: '#c0392b', 'stroke-width': 2.5, fill: 'none' });
            }
            mk(g, 'rect', { x: c.x + 8, y: c.y + c.h - 20, width: c.w * 0.6, height: 4, fill: '#9aa5b5' });
            mk(g, 'rect', { x: c.x + 8, y: c.y + c.h - 11, width: c.w * 0.4, height: 4, fill: '#9aa5b5' });
            mk(g, 'circle', { cx: c.x + c.w / 2, cy: c.y + 6, r: 4.5, fill: '#d33' });
            return g;
        });
        const pins = cards.map((c) => [c.x + c.w / 2, c.y + 6]);
        const order = [0, 1, 2, 5, 4, 3, 0, 1, 4];
        mk(root, 'path', { d: order.map((i, n) => `${n ? 'L' : 'M'}${pins[i][0]} ${pins[i][1]}`).join(' '), stroke: '#c23b3b', 'stroke-width': 2, fill: 'none', opacity: 0.9 });

        // xarita
        mk(root, 'rect', { x: 498, y: 78, width: 304, height: 214, rx: 6, fill: '#101722' });
        mk(root, 'rect', { x: 504, y: 84, width: 292, height: 202, fill: '#1f2c42' });
        for (let i = 1; i < 10; i++) mk(root, 'path', { d: `M${504 + i * 29} 84V286M504 ${84 + i * 20}H796`, stroke: '#2f4262', 'stroke-width': 1 });
        mk(root, 'path', { d: 'M504 250 Q600 200 650 215 T796 150', stroke: '#46607f', 'stroke-width': 5, fill: 'none' });
        mk(root, 'path', { d: 'M560 84 Q580 180 640 286', stroke: '#3a7aa8', 'stroke-width': 7, fill: 'none', opacity: 0.6 });
        const route: [number, number][] = [[520, 270], [585, 225], [650, 218], [705, 165], [780, 130]];
        mk(root, 'path', { d: route.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' '), stroke: '#ffffff', 'stroke-width': 2, 'stroke-dasharray': '5 6', fill: 'none', opacity: 0.35 });
        const dots = [[560, 140], [610, 250], [700, 120], [750, 230], [668, 176]].map((p, i) => ({ e: mk(root, 'circle', { cx: p[0], cy: p[1], r: 5, fill: '#ff4d4d' }), i }));
        const carDot = mk(root, 'circle', { r: 6, fill: '#ffffff' });
        const carRing = mk(root, 'circle', { r: 10, fill: 'none', stroke: '#ffffff', 'stroke-width': 2 });

        const clk = clock(root, 1010, 130, 50, '#f1ead2', '#161b26', true);

        // kuzatuv monitorlari
        mk(root, 'rect', { x: 860, y: 470, width: 400, height: 20, fill: '#2b2f3a' });
        mk(root, 'rect', { x: 870, y: 490, width: 380, height: 130, fill: '#1e222c' });
        mk(root, 'rect', { x: 900, y: 462, width: 120, height: 8, rx: 3, fill: '#11151d' });
        const mons = [880, 1010, 1140].map((x, i) => {
            mk(root, 'rect', { x: x + 50, y: 414, width: 18, height: 50, fill: '#11151d' });
            mk(root, 'rect', { x: x - 4, y: 326, width: 126, height: 92, rx: 5, fill: '#11151d' });
            const cid = `st-m${i}`;
            mk(mk(d, 'clipPath', { id: cid }), 'rect', { x, y: 330, width: 118, height: 84 });
            mk(root, 'rect', { x, y: 330, width: 118, height: 84, fill: '#08130f' });
            const g = mk(root, 'g', { 'clip-path': `url(#${cid})` });
            mk(g, 'rect', { x, y: 380, width: 118, height: 34, fill: '#0d2119' });
            mk(g, 'rect', { x, y: 376, width: 118, height: 3, fill: '#2f5a47' });
            const car = mk(g, 'g');
            mk(car, 'rect', { x: 0, y: 0, width: 28, height: 8, rx: 3, fill: i === 1 ? '#f1f4f8' : '#7fa592' });
            mk(car, 'rect', { x: 6, y: -6, width: 15, height: 7, rx: 2, fill: i === 1 ? '#f1f4f8' : '#7fa592' });
            mk(car, 'circle', { cx: 26, cy: 4, r: 2, fill: '#ffe9a0' });
            const box = i === 1 ? mk(g, 'rect', { width: 54, height: 30, fill: 'none', stroke: '#ff4d4d', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }) : null;
            const scan = mk(g, 'rect', { x, width: 118, height: 14, fill: '#7dffc0', opacity: 0.1 });
            mk(root, 'rect', { x: x + 6, y: 336, width: 5, height: 5, rx: 2.5, fill: '#ff4d4d' });
            return { x, i, car, box, scan };
        });
        // yozuv stoli: krujka va bug'
        mk(root, 'rect', { x: 60, y: 468, width: 390, height: 20, fill: '#2b2f3a' });
        mk(root, 'rect', { x: 70, y: 488, width: 370, height: 70, fill: '#1e222c' });
        mk(root, 'rect', { x: 372, y: 440, width: 24, height: 28, rx: 4, fill: '#e8e2d2' });
        mk(root, 'path', { d: 'M396 448 q12 0 12 10 q0 10 -12 10', stroke: '#e8e2d2', 'stroke-width': 4, fill: 'none' });
        const steam = [0, 1, 2].map((i) => mk(root, 'path', { d: 'M0 0 q6 -10 0 -20 q-6 -10 0 -20', stroke: '#dfe8f2', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }));
        const rm = rng(6);
        const motes = Array.from({ length: 28 }, () => ({ e: mk(root, 'circle', { r: f2(0.8 + rm() * 1.2), fill: '#fff' }), x: 340 + rm() * 560, y: 20 + rm() * 520, s: 4 + rm() * 8, ph: rm() * 6.28 }));

        return {
            update(t) {
                const fl = t % 7 > 6.8 ? 0.55 + 0.45 * Math.sin(t * 90) : 1;
                for (const b of beams) set(b, { opacity: f2(0.9 * fl + 0.1 * Math.sin(t * 2)) });
                cardEls.forEach((g, i) => set(g, { transform: `rotate(${f2(cards[i].rot + Math.sin(t * 0.9 + i * 1.7) * 0.9)} ${pins[i][0]} ${pins[i][1]})` }));
                // xarita: miltillovchi nuqtalar va yurayotgan mashina
                for (const p of dots) set(p.e, { opacity: f2(0.25 + 0.75 * smooth(0.2, 0.8, 0.5 + 0.5 * Math.sin(t * 2.4 + p.i * 1.3))) });
                const [cx, cy] = along(route, (t * 0.07) % 1);
                set(carDot, { cx: f2(cx), cy: f2(cy) });
                set(carRing, { cx: f2(cx), cy: f2(cy), r: f2(9 + 4 * ((t * 1.3) % 1)), opacity: f2(1 - ((t * 1.3) % 1)) });
                clk(t);
                for (const m of mons) {
                    const sp = 18 + m.i * 9;
                    const x = m.x - 40 + ((t * sp + m.i * 50) % 190);
                    const cy = m.i === 1 ? 394 : 398 + m.i * 2;
                    set(m.car, { transform: `translate(${f2(x)} ${cy}) scale(1.5)` });
                    if (m.box) set(m.box, { x: f2(x - 6), y: cy - 16, opacity: f2(0.5 + 0.5 * Math.sin(t * 6)) });
                    set(m.scan, { y: f2(326 + ((t * 40 + m.i * 20) % 100)), opacity: f2(0.08 + 0.05 * Math.sin(t * 30)) });
                }
                steam.forEach((s, i) => {
                    const a = (t * 0.5 + i / 3) % 1;
                    set(s, { transform: `translate(${f2(384 + Math.sin(a * 6 + i) * 4)} ${f2(438 - a * 26)}) scale(0.6)`, opacity: f2((1 - a) * 0.55) });
                });
                for (const m of motes) set(m.e, { cx: f2(m.x + Math.sin(t * 0.4 + m.ph) * 14), cy: f2(20 + ((m.y - 20 + t * m.s) % 520)), opacity: f2(0.15 + 0.2 * Math.sin(t + m.ph)) });
            },
        };
    },
};

// ======================================================================
// lab.ts
// ======================================================================
// 4-sahna: DNK laboratoriyasi. state.treeGrowth (0..1) oila daraxti o'sishini boshqaradi

export const lab: BgDef = {
    id: 'dna-lab',
    name: 'DNK laboratoriyasi',
    sceneNo: 4,
    build(root) {
        const d = mk(root, 'defs');
        lin(d, 'lb-wall', [[0, '#d3e3ed'], [1, '#a9c2d3']]);
        lin(d, 'lb-scr', [[0, '#0a1b31'], [1, '#12315a']]);
        lin(d, 'lb-beam', [[0, '#ffffff', 0.3], [1, '#ffffff', 0]]);
        mk(root, 'rect', { width: W, height: H, fill: 'url(#lb-wall)' });
        for (let x = 0; x < W; x += 160) mk(root, 'rect', { x, y: 0, width: 2, height: 470, fill: '#9db6c7', opacity: 0.5 });
        // pol, shkaflar, stol usti
        mk(root, 'rect', { y: 590, width: W, height: H - 590, fill: '#8ea5b8' });
        for (let y = 620; y < H; y += 34) mk(root, 'rect', { y, width: W, height: 2, fill: '#7a93a8' });
        mk(root, 'rect', { y: 470, width: W, height: 120, fill: '#243447' });
        for (let x = 0; x < W; x += 160) {
            mk(root, 'rect', { x: x + 8, y: 480, width: 144, height: 100, rx: 4, fill: '#2d4157' });
            mk(root, 'rect', { x: x + 60, y: 496, width: 40, height: 6, rx: 3, fill: '#8aa2b8' });
        }
        mk(root, 'rect', { y: 440, width: W, height: 30, fill: '#e7eef3' });
        mk(root, 'rect', { y: 466, width: W, height: 5, fill: '#b8c7d3' });

        // shift chiroqlari
        const beams = [300, 720].map((x) => {
            mk(root, 'rect', { x, y: 0, width: 260, height: 14, fill: '#ffffff' });
            return mk(root, 'path', { d: `M${x} 14 L${x + 260} 14 L${x + 340} 440 L${x - 80} 440 Z`, fill: 'url(#lb-beam)' });
        });

        // 1-ekran: DNK spirali
        mk(root, 'rect', { x: 90, y: 60, width: 500, height: 270, rx: 10, fill: '#0e1522' });
        mk(root, 'rect', { x: 102, y: 72, width: 476, height: 246, rx: 4, fill: 'url(#lb-scr)' });
        mk(root, 'rect', { x: 330, y: 330, width: 20, height: 40, fill: '#0e1522' });
        mk(root, 'rect', { x: 300, y: 368, width: 80, height: 8, rx: 3, fill: '#0e1522' });
        const X0 = 135, X1 = 545, CY = 185, A = 58, N = 64, R = 28;
        const rungs = Array.from({ length: R }, (_, i) => mk(root, 'line', { stroke: i % 2 ? '#ffd24a' : '#7cf5a0', 'stroke-width': 3, 'stroke-linecap': 'round' }));
        const s1 = mk(root, 'path', { fill: 'none', stroke: '#46d2ff', 'stroke-width': 5, 'stroke-linecap': 'round' });
        const s2 = mk(root, 'path', { fill: 'none', stroke: '#ff5ea8', 'stroke-width': 5, 'stroke-linecap': 'round' });
        const barCols = ['#ffd24a', '#ff6b8a', '#5be0a2', '#59b8ff'];
        const rb = rng(3);
        const bars = Array.from({ length: 36 }, (_, i) => ({ e: mk(root, 'rect', { x: 135 + i * 11.4, width: 7, fill: barCols[(rb() * 4) | 0] }), ph: rb() * 6.28 }));

        // 2-ekran: oila daraxti
        mk(root, 'rect', { x: 650, y: 60, width: 540, height: 270, rx: 10, fill: '#0e1522' });
        mk(root, 'rect', { x: 662, y: 72, width: 516, height: 246, rx: 4, fill: 'url(#lb-scr)' });
        mk(root, 'rect', { x: 910, y: 330, width: 20, height: 40, fill: '#0e1522' });
        mk(root, 'rect', { x: 880, y: 368, width: 80, height: 8, rx: 3, fill: '#0e1522' });
        const lv: [number, number][][] = [
            [[920, 100]],
            [[800, 155], [1040, 155]],
            [[740, 212], [860, 212], [980, 212], [1100, 212]],
            [710, 770, 830, 890, 950, 1010, 1070, 1130].map((x) => [x, 268] as [number, number]),
        ];
        const gold = [[0, 0], [1, 1], [2, 2], [3, 5]]; // tanlangan oila: ildizdan bargacha
        const edges: { e: SVGElement; lvl: number; gold: boolean }[] = [];
        const nodes: { e: SVGElement; lvl: number; gold: boolean }[] = [];
        for (let l = 1; l < 4; l++)
            lv[l].forEach((c, i) => {
                const p = lv[l - 1][i >> 1];
                const isG = gold[l][1] === i && gold[l - 1][1] === (i >> 1);
                edges.push({ e: mk(root, 'line', { x1: p[0], y1: p[1], x2: c[0], y2: c[1], stroke: isG ? '#ffd24a' : '#59b8ff', 'stroke-width': isG ? 3.5 : 2 }), lvl: l, gold: isG });
            });
        lv.forEach((row, l) =>
            row.forEach((c, i) => nodes.push({ e: mk(root, 'circle', { cx: c[0], cy: c[1], r: 11 - l * 1.5, fill: gold[l][1] === i ? '#ffd24a' : '#59b8ff' }), lvl: l, gold: gold[l][1] === i })),
        );
        const scan = mk(root, 'rect', { x: 662, width: 516, height: 3, fill: '#7fe9ff', opacity: 0.2 });

        // stol ustidagi jihozlar: mikroskop
        mk(root, 'rect', { x: 128, y: 430, width: 76, height: 10, rx: 3, fill: '#34495e' });
        mk(root, 'path', { d: 'M180 432 V382 Q180 352 206 346', stroke: '#34495e', 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round' });
        mk(root, 'rect', { x: 197, y: 322, width: 15, height: 50, rx: 3, fill: '#2c3e50', transform: 'rotate(20 204 347)' });
        mk(root, 'rect', { x: 150, y: 407, width: 52, height: 7, rx: 2, fill: '#9fb2c1' });
        // sentrifuga
        mk(root, 'rect', { x: 330, y: 374, width: 112, height: 66, rx: 8, fill: '#e2eaf0', stroke: '#9fb2c1', 'stroke-width': 2 });
        mk(root, 'circle', { cx: 386, cy: 402, r: 24, fill: '#16222f' });
        const rotor = mk(root, 'g');
        for (let i = 0; i < 4; i++) mk(rotor, 'rect', { x: 384, y: 382, width: 4, height: 20, fill: i % 2 ? '#ff5ea8' : '#46d2ff', transform: `rotate(${i * 90} 386 402)` });
        mk(root, 'circle', { cx: 386, cy: 402, r: 4, fill: '#cfd9e2' });
        const led = mk(root, 'circle', { cx: 425, cy: 384, r: 3.5, fill: '#5be0a2' });
        // probirkalar
        mk(root, 'rect', { x: 518, y: 418, width: 164, height: 22, rx: 4, fill: '#2f4156' });
        const liq = ['#46d2ff', '#ff5ea8', '#ffd24a', '#7cf5a0', '#b58cff'];
        const bub: { e: SVGElement; x: number; ph: number; s: number }[] = [];
        liq.forEach((c, i) => {
            const x = 532 + i * 30;
            mk(root, 'rect', { x, y: 366, width: 16, height: 56, rx: 7, fill: '#e9f4fb', opacity: 0.55 });
            mk(root, 'rect', { x: x + 1, y: 392, width: 14, height: 30, rx: 6, fill: c, opacity: 0.9 });
            for (let j = 0; j < 2; j++) bub.push({ e: mk(root, 'circle', { r: 2, fill: '#fff' }), x: x + 8, ph: (i * 0.37 + j * 0.5) % 1, s: 0.5 + 0.1 * i });
        });
        // noutbuk
        mk(root, 'rect', { x: 766, y: 430, width: 128, height: 10, rx: 3, fill: '#394b5e' });
        mk(root, 'rect', { x: 776, y: 358, width: 108, height: 74, rx: 4, fill: '#0f1c2b' });
        mk(mk(d, 'clipPath', { id: 'lb-lap' }), 'rect', { x: 782, y: 364, width: 96, height: 62 });
        const lap = mk(root, 'g', { 'clip-path': 'url(#lb-lap)' });
        const lines = Array.from({ length: 7 }, (_, i) => ({ e: mk(lap, 'rect', { x: 788, height: 3, rx: 1.5, fill: '#5be0a2', width: 30 + ((i * 37) % 50) }), i }));
        // sekvenser
        mk(root, 'rect', { x: 960, y: 360, width: 220, height: 80, rx: 8, fill: '#cfd9e2', stroke: '#9fb2c1', 'stroke-width': 2 });
        mk(root, 'rect', { x: 975, y: 372, width: 104, height: 36, rx: 3, fill: '#0f1c2b' });
        const sb = Array.from({ length: 10 }, (_, i) => mk(root, 'rect', { x: 981 + i * 10, width: 6, fill: '#59b8ff' }));
        const leds = Array.from({ length: 6 }, (_, i) => mk(root, 'circle', { cx: 1105 + i * 12, cy: 382, r: 4, fill: i % 2 ? '#ffd24a' : '#5be0a2' }));
        mk(root, 'rect', { x: 975, y: 418, width: 190, height: 12, rx: 3, fill: '#9fb2c1' });

        return {
            update(t, s) {
                for (const b of beams) set(b, { opacity: f2(0.85 + 0.1 * Math.sin(t * 2.1)) });
                // spiral
                const ph = t * 1.5;
                let d1 = '', d2 = '';
                for (let i = 0; i <= N; i++) {
                    const x = X0 + ((X1 - X0) * i) / N;
                    const a = i * 0.28 + ph;
                    d1 += `${i ? 'L' : 'M'}${f2(x)} ${f2(CY + A * Math.sin(a))} `;
                    d2 += `${i ? 'L' : 'M'}${f2(x)} ${f2(CY - A * Math.sin(a))} `;
                }
                set(s1, { d: d1 });
                set(s2, { d: d2 });
                rungs.forEach((e, j) => {
                    const x = X0 + ((X1 - X0) * (j + 0.5)) / R;
                    const a = (j + 0.5) * (N / R) * 0.28 + ph;
                    set(e, { x1: f2(x), y1: f2(CY + A * Math.sin(a)), x2: f2(x), y2: f2(CY - A * Math.sin(a)), opacity: f2(0.3 + 0.7 * Math.abs(Math.cos(a))) });
                });
                for (const b of bars) {
                    const h = 6 + 16 * (0.5 + 0.5 * Math.sin(t * 2.2 + b.ph));
                    set(b.e, { y: f2(312 - h), height: f2(h), opacity: 0.85 });
                }
                // oila daraxti
                const p = s?.treeGrowth ?? Math.min(1, (t % 14) / 10);
                const sc = (l: number) => smooth(l / 4.2, (l + 0.9) / 4.2, p);
                for (const e of edges) set(e.e, { opacity: f2(sc(e.lvl)) });
                for (const n of nodes) {
                    const pulse = n.gold && n.lvl === 3 && p > 0.9 ? 1 + 0.35 * Math.sin(t * 7) : 1;
                    set(n.e, { opacity: f2(sc(n.lvl)), r: f2((11 - n.lvl * 1.5) * pulse) });
                }
                set(scan, { y: f2(72 + ((t * 60) % 243)) });
                // jihozlar
                set(rotor, { transform: `rotate(${f2(t * 540)} 386 402)` });
                set(led, { opacity: f2(0.4 + 0.6 * (Math.sin(t * 6) > 0 ? 1 : 0.2)) });
                for (const b of bub) {
                    const a = (t * b.s + b.ph) % 1;
                    set(b.e, { cx: f2(b.x + Math.sin(a * 9 + b.ph * 6) * 3), cy: f2(416 - a * 46), opacity: f2(Math.sin(a * Math.PI) * 0.8) });
                }
                for (const l of lines) set(l.e, { y: f2(366 + ((l.i * 9 + t * 12) % 60)) });
                sb.forEach((e, i) => {
                    const h = 6 + 22 * (0.5 + 0.5 * Math.sin(t * 3 + i * 0.9));
                    set(e, { y: f2(404 - h), height: f2(h) });
                });
                leds.forEach((e, i) => set(e, { opacity: f2((Math.floor(t * 3) + i * 2) % 5 < 2 ? 1 : 0.2) }));
            },
        };
    },
};

// ======================================================================
// home.ts
// ======================================================================
// 5-sahna: Pensilvaniya, ota-ona uyi, qishki tong. state.sirens (0..1) politsiya chiroqlarini yoqadi

export const home: BgDef = {
    id: 'pennsylvania-home',
    name: 'Pensilvaniya uyi · qishki tong',
    sceneNo: 5,
    build(root) {
        const d = mk(root, 'defs');
        lin(d, 'pn-sky', [[0, '#46598a'], [0.55, '#9db0cc'], [1, '#f3c9a4']]);
        lin(d, 'pn-gnd', [[0, '#e9eff7'], [1, '#bccbe0']]);
        rad(d, 'pn-sun', [[0, '#fff0c2', 0.95], [0.25, '#ffd9a0', 0.5], [1, '#ffd9a0', 0]]);
        rad(d, 'pn-win', [[0, '#ffd27a', 0.55], [1, '#ffd27a', 0]]);
        rad(d, 'pn-red', [[0, '#ff3b3b', 0.85], [1, '#ff3b3b', 0]]);
        rad(d, 'pn-blue', [[0, '#3b7bff', 0.85], [1, '#3b7bff', 0]]);
        mk(root, 'rect', { width: W, height: H, fill: 'url(#pn-sky)' });
        const sunG = mk(root, 'circle', { cx: 230, r: 220, fill: 'url(#pn-sun)' });
        const sun = mk(root, 'circle', { cx: 230, r: 30, fill: '#fff3cf' });

        // tepaliklar va qarag'aylar
        mk(root, 'path', { d: 'M0 470 Q200 380 420 440 T800 420 T1280 450 V520 H0 Z', fill: '#8497b8' });
        const rp = rng(12);
        let pines = '';
        for (let x = 10; x < W; x += 34 + rp() * 20) {
            const h = 40 + rp() * 44;
            pines += `M${f2(x - 16)} 500 L${f2(x)} ${f2(500 - h)} L${f2(x + 16)} 500 Z `;
        }
        mk(root, 'path', { d: pines, fill: '#4f6485' });
        mk(root, 'rect', { y: 495, width: W, height: H - 495, fill: 'url(#pn-gnd)' });
        mk(root, 'path', { d: `M0 560 Q320 520 700 560 T1280 545 V${H} H0 Z`, fill: '#f3f7fc', opacity: 0.8 });
        mk(root, 'path', { d: 'M760 520 L1000 520 L1200 720 L520 720 Z', fill: '#aebbd0', opacity: 0.55 }); // yo'l

        // uy
        mk(root, 'rect', { x: 760, y: 300, width: 410, height: 222, fill: '#a99f98' });
        mk(root, 'path', { d: 'M738 308 L965 198 L1192 308 Z', fill: '#3a3f4d' });
        mk(root, 'path', { d: 'M738 308 L965 198 L1192 308 L1176 308 L965 212 L754 308 Z', fill: '#f4f8fd' }); // tomdagi qor
        mk(root, 'rect', { x: 1085, y: 218, width: 34, height: 70, fill: '#7a4a3a' });
        mk(root, 'rect', { x: 1080, y: 210, width: 44, height: 10, rx: 4, fill: '#f4f8fd' });
        const win = (x: number, y: number, w: number, h: number) => {
            const g = mk(root, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 80, fill: 'url(#pn-win)' });
            mk(root, 'rect', { x: x - 4, y: y - 4, width: w + 8, height: h + 8, fill: '#f4f8fd' });
            const f = mk(root, 'rect', { x, y, width: w, height: h, fill: '#f0c366' });
            mk(root, 'path', { d: `M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, stroke: '#6d5030', 'stroke-width': 3 });
            return [g, f];
        };
        const wins = [win(790, 335, 62, 70), win(1070, 335, 62, 70), win(790, 438, 62, 62), win(1075, 438, 62, 62)];
        mk(root, 'rect', { x: 925, y: 420, width: 80, height: 102, fill: '#5a3a2a' });
        mk(root, 'rect', { x: 915, y: 522, width: 100, height: 10, fill: '#e5ecf5' });
        const porchG = mk(root, 'circle', { cx: 912, cy: 445, r: 55, fill: 'url(#pn-win)' });
        mk(root, 'circle', { cx: 912, cy: 445, r: 5, fill: '#fff2c0' });

        // axlat qutisi va pochta qutisi
        mk(root, 'rect', { x: 548, y: 548, width: 46, height: 62, rx: 5, fill: '#2f5a45' });
        mk(root, 'rect', { x: 543, y: 540, width: 56, height: 12, rx: 4, fill: '#244636' });
        mk(root, 'rect', { x: 566, y: 575, width: 10, height: 18, rx: 2, fill: '#244636' });
        mk(root, 'rect', { x: 688, y: 520, width: 5, height: 50, fill: '#4a3a2e' });
        mk(root, 'rect', { x: 676, y: 506, width: 30, height: 18, rx: 6, fill: '#3b4a63' });

        // politsiya mashinasi (chap tomonda)
        mk(root, 'path', { d: 'M28 640 V612 Q28 596 48 594 L98 590 L124 562 H238 L268 590 L300 596 Q316 600 316 616 V640 Z', fill: '#161c2a' });
        mk(root, 'path', { d: 'M132 568 H232 L256 592 H108 Z', fill: '#2c3a52' });
        mk(root, 'rect', { x: 28, y: 610, width: 288, height: 14, fill: '#dfe5ee' });
        mk(root, 'rect', { x: 138, y: 548, width: 40, height: 14, rx: 3, fill: '#c0392b' });
        mk(root, 'rect', { x: 182, y: 548, width: 40, height: 14, rx: 3, fill: '#2d63d6' });
        for (const cx of [84, 262]) {
            mk(root, 'circle', { cx, cy: 642, r: 20, fill: '#0a0d14' });
            mk(root, 'circle', { cx, cy: 642, r: 8, fill: '#8a94a6' });
        }
        const gr = mk(root, 'circle', { cx: 158, cy: 555, r: 140, fill: 'url(#pn-red)' });
        const gb = mk(root, 'circle', { cx: 202, cy: 555, r: 140, fill: 'url(#pn-blue)' });

        // daraxtlar (chayqaladi)
        const tL = tree(root, 70, 590, 150, 4, '#3b4560', 4);
        const tR = tree(root, 1230, 600, 130, 8, '#3b4560', 4);

        // mo'ri tutuni
        const smoke = Array.from({ length: 7 }, (_, i) => ({ e: mk(root, 'circle', { fill: '#dfe6f0' }), i }));
        const s1 = snow(root, 90, 5, { r: [1, 2.4], v: [20, 50], sway: 12, wind: 10, color: '#ffffff', op: 0.95 });
        const s2 = snow(root, 40, 6, { r: [2.4, 4], v: [50, 90], sway: 20, wind: 16, color: '#ffffff', op: 0.8 });

        return {
            update(t, s) {
                const y = lerp(440, 352, smooth(0, 40, t));
                set(sun, { cy: f2(y) });
                set(sunG, { cy: f2(y) });
                wins.forEach(([g, f], i) => {
                    const fl = 0.92 + 0.06 * Math.sin(t * 1.7 + i * 2);
                    set(f, { opacity: f2(fl) });
                    set(g, { opacity: f2(fl) });
                });
                set(porchG, { opacity: f2(0.8 + 0.2 * Math.sin(t * 4)) });
                set(tL, { transform: `rotate(${f2(Math.sin(t * 0.9) * 1.5)} 70 590)` });
                set(tR, { transform: `rotate(${f2(Math.sin(t * 0.7 + 2) * 1.3)} 1230 600)` });
                for (const p of smoke) {
                    const a = (t * 0.22 + p.i / 7) % 1;
                    set(p.e, { cx: f2(1102 + a * 55 + Math.sin(a * 5 + p.i) * 9), cy: f2(206 - a * 130), r: f2(7 + a * 24), opacity: f2((1 - a) * 0.5) });
                }
                s1(t);
                s2(t);
                const k = clamp(s?.sirens ?? 0);
                const ph = Math.floor(t * 4) % 2;
                set(gr, { opacity: f2(k * (ph ? 1 : 0.1)) });
                set(gb, { opacity: f2(k * (ph ? 0.1 : 1)) });
            },
        };
    },
};

// ======================================================================
// court.ts
// ======================================================================
// 6-sahna: sud zali (hilpirovchi bayroqlar, shamdon nuri, changli yorug'lik, tarozi)

const FLAG_TOP = 110;

export const court: BgDef = {
    id: 'courtroom',
    name: 'Sud zali',
    sceneNo: 6,
    build(root) {
        const d = mk(root, 'defs');
        lin(d, 'ct-wall', [[0, '#7a6554'], [1, '#5b483b']]);
        lin(d, 'ct-floor', [[0, '#1f2938'], [1, '#2d3a4f']]);
        lin(d, 'ct-shaft', [[0, '#ffe2a0', 0.34], [1, '#ffe2a0', 0]]);
        lin(d, 'ct-win', [[0, '#9fc3ea'], [1, '#e8f0f9']]);
        rad(d, 'ct-lamp', [[0, '#ffd9a0', 0.6], [1, '#ffd9a0', 0]]);
        mk(root, 'rect', { width: W, height: 720, fill: 'url(#ct-wall)' });
        // yog'och panel
        mk(root, 'rect', { y: 330, width: W, height: 240, fill: '#3a281d' });
        for (let x = 0; x < W; x += 80) mk(root, 'rect', { x: x + 6, y: 346, width: 68, height: 196, rx: 3, fill: '#47311f', stroke: '#2a1c14', 'stroke-width': 2 });
        mk(root, 'rect', { y: 326, width: W, height: 10, fill: '#2a1c14' });
        mk(root, 'rect', { y: 560, width: W, height: 160, fill: 'url(#ct-floor)' });
        for (let y = 590; y < 720; y += 30) mk(root, 'rect', { y, width: W, height: 2, fill: '#3a4860', opacity: 0.6 });

        // derazalar
        for (const x of [100, 1050]) {
            mk(root, 'rect', { x, y: 90, width: 130, height: 250, rx: 60, fill: '#2a1c14' });
            mk(root, 'rect', { x: x + 10, y: 100, width: 110, height: 240, rx: 52, fill: 'url(#ct-win)' });
            mk(root, 'path', { d: `M${x + 65} 100V340M${x + 10} 200H${x + 120}`, stroke: '#2a1c14', 'stroke-width': 4 });
        }

        // sudya kursisi va stoli
        mk(root, 'rect', { x: 575, y: 196, width: 130, height: 114, rx: 22, fill: '#2a2230' });
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) mk(root, 'circle', { cx: 607 + i * 33, cy: 226 + j * 26, r: 2.5, fill: '#4a3d55' });
        mk(root, 'rect', { x: 400, y: 296, width: 480, height: 22, rx: 3, fill: '#4f321f' });
        mk(root, 'rect', { x: 410, y: 318, width: 460, height: 160, fill: '#5b3a26' });
        for (let i = 0; i < 3; i++) mk(root, 'rect', { x: 428 + i * 150, y: 334, width: 130, height: 126, rx: 3, fill: '#4a2f1f', stroke: '#2f1d12', 'stroke-width': 2 });
        mk(root, 'rect', { x: 404, y: 476, width: 472, height: 12, fill: '#3b2616' });

        // gerb
        const seal = mk(root, 'g');
        mk(seal, 'circle', { cx: 640, cy: 132, r: 92, fill: 'url(#ct-lamp)' });
        mk(seal, 'circle', { cx: 640, cy: 132, r: 60, fill: '#c9a24b' });
        mk(seal, 'circle', { cx: 640, cy: 132, r: 52, fill: '#3b2a3f' });
        let star = '';
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI / 2;
            const rr = i % 2 ? 13 : 30;
            star += `${i ? 'L' : 'M'}${f2(640 + Math.cos(a) * rr)} ${f2(132 + Math.sin(a) * rr)} `;
        }
        mk(seal, 'path', { d: star + 'Z', fill: '#e8c86a' });
        const clk = clock(root, 780, 112, 34, '#f4ecd6', '#2a1c14', true);

        // tarozi
        mk(root, 'rect', { x: 438, y: 284, width: 24, height: 12, rx: 3, fill: '#c9a24b' });
        mk(root, 'rect', { x: 447, y: 246, width: 6, height: 40, fill: '#c9a24b' });
        const beam = mk(root, 'g');
        mk(beam, 'line', { x1: 406, y1: 246, x2: 494, y2: 246, stroke: '#c9a24b', 'stroke-width': 4, 'stroke-linecap': 'round' });
        const pans = [406, 494].map((x) => {
            const g = mk(beam, 'g');
            mk(g, 'path', { d: `M${x} 246 L${x - 14} 274 M${x} 246 L${x + 14} 274`, stroke: '#c9a24b', 'stroke-width': 1.5 });
            mk(g, 'path', { d: `M${x - 18} 274 H${x + 18} Q${x} 290 ${x - 18} 274 Z`, fill: '#c9a24b' });
            return { g, x };
        });
        mk(root, 'circle', { cx: 450, cy: 244, r: 5, fill: '#e8c86a' });

        // bayroqlar
        const warp = (ox: number, dir: number, w: number, h: number, u: number, v: number, t: number): [number, number] => [
            ox + dir * u * w * (1 - 0.04 * Math.sin(u * 5 - t * 3)),
            FLAG_TOP + v * h + Math.sin(u * 5 - t * 3.4 + v * 0.6) * 7 * u,
        ];
        for (const x of [286, 994]) {
            mk(root, 'rect', { x: x - 3, y: 96, width: 6, height: 464, fill: '#6a5a3a' });
            mk(root, 'circle', { cx: x, cy: 92, r: 7, fill: '#e8c86a' });
        }
        const usW = 170, usH = 104;
        const stripes = Array.from({ length: 13 }, (_, i) => mk(root, 'path', { fill: i % 2 ? '#f2f2f2' : '#b22234' }));
        const canton = mk(root, 'path', { fill: '#3c3b6e' });
        const starsF = Array.from({ length: 16 }, () => mk(root, 'circle', { r: 2.2, fill: '#fff' }));
        const stW = 150, stH = 100;
        const stateFlag = mk(root, 'path', { fill: '#1f4aa0' });
        const stateSeal = mk(root, 'circle', { r: 15, fill: '#e8c86a' });
        const stateSeal2 = mk(root, 'circle', { r: 9, fill: '#7a5a2a' });
        const poly = (ox: number, dir: number, w: number, h: number, u0: number, u1: number, v0: number, v1: number, t: number) => {
            let top = '', bot = '';
            for (let i = 0; i <= 9; i++) {
                const u = lerp(u0, u1, i / 9);
                const a = warp(ox, dir, w, h, u, v0, t);
                const b = warp(ox, dir, w, h, u, v1, t);
                top += `${i ? 'L' : 'M'}${f2(a[0])} ${f2(a[1])} `;
                bot = `L${f2(b[0])} ${f2(b[1])} ` + bot;
            }
            return top + bot + 'Z';
        };

        // shamdonlar
        const lamps = [420, 640, 860].map((x, i) => {
            const g = mk(root, 'g');
            mk(g, 'line', { x1: x, y1: 0, x2: x, y2: 40, stroke: '#2a1c14', 'stroke-width': 3 });
            const glow = mk(g, 'circle', { cx: x, cy: 78, r: 130, fill: 'url(#ct-lamp)' });
            mk(g, 'path', { d: `M${x - 36} 70 L${x - 14} 40 L${x + 14} 40 L${x + 36} 70 Z`, fill: '#2b2a30' });
            mk(g, 'circle', { cx: x, cy: 73, r: 8, fill: '#ffe6b0' });
            return { g, glow, x, i };
        });

        // yorug'lik nurlari va chang
        const shafts = [
            { top: [120, 220], bot: [290, 480] },
            { top: [1060, 1160], bot: [800, 990] },
        ];
        const shaftEls = shafts.map((s) => mk(root, 'path', { d: `M${s.top[0]} 120 L${s.top[1]} 120 L${s.bot[1]} 600 L${s.bot[0]} 600 Z`, fill: 'url(#ct-shaft)' }));
        const rm = rng(5);
        const motes = Array.from({ length: 34 }, (_, i) => ({ e: mk(root, 'circle', { r: f2(0.9 + rm() * 1.3), fill: '#fff3cf' }), s: shafts[i % 2], v: rm(), u: rm(), sp: 0.01 + rm() * 0.02, ph: rm() * 6.28 }));

        // to'siq (bar)
        for (const [x0, x1] of [[0, 560], [720, W]]) {
            mk(root, 'rect', { x: x0, y: 540, width: x1 - x0, height: 10, fill: '#3a281d' });
            for (let x = x0 + 8; x < x1 - 8; x += 26) mk(root, 'rect', { x, y: 550, width: 7, height: 56, fill: '#47311f' });
        }
        mk(root, 'rect', { x: 552, y: 520, width: 16, height: 90, fill: '#2a1c14' });
        mk(root, 'rect', { x: 712, y: 520, width: 16, height: 90, fill: '#2a1c14' });

        return {
            update(t) {
                clk(t);
                // bayroqlar
                stripes.forEach((e, i) => set(e, { d: poly(290, 1, usW, usH, 0, 1, i / 13, (i + 1) / 13, t) }));
                set(canton, { d: poly(290, 1, usW, usH, 0, 0.42, 0, 7 / 13, t) });
                starsF.forEach((e, k) => {
                    const c = k % 4, r = (k / 4) | 0;
                    const [x, y] = warp(290, 1, usW, usH, 0.06 + c * 0.1, 0.07 + r * 0.13, t);
                    set(e, { cx: f2(x), cy: f2(y) });
                });
                set(stateFlag, { d: poly(990, -1, stW, stH, 0, 1, 0, 1, t + 1.3) });
                const [sx, sy] = warp(990, -1, stW, stH, 0.5, 0.5, t + 1.3);
                set(stateSeal, { cx: f2(sx), cy: f2(sy) });
                set(stateSeal2, { cx: f2(sx), cy: f2(sy) });
                // shamdonlar
                for (const l of lamps) {
                    set(l.g, { transform: `rotate(${f2(Math.sin(t * 0.7 + l.i * 1.4) * 1.2)} ${l.x} 0)` });
                    set(l.glow, { opacity: f2(0.85 + 0.1 * Math.sin(t * 3 + l.i) + 0.05 * Math.sin(t * 17 + l.i * 3)) });
                }
                shaftEls.forEach((e, i) => set(e, { opacity: f2(0.8 + 0.2 * Math.sin(t * 0.6 + i * 2)) }));
                for (const m of motes) {
                    const v = (m.v + t * m.sp) % 1;
                    const u = 0.5 + 0.45 * Math.sin(m.u * 6.28 + t * 0.3 + m.ph);
                    const x = lerp(lerp(m.s.top[0], m.s.bot[0], v), lerp(m.s.top[1], m.s.bot[1], v), u);
                    set(m.e, { cx: f2(x), cy: f2(lerp(120, 600, v)), opacity: f2(0.45 * Math.sin(v * Math.PI) * (0.7 + 0.3 * Math.sin(t * 2 + m.ph))) });
                }
                // tarozi
                const a = Math.sin(t * 0.7) * 4;
                set(beam, { transform: `rotate(${f2(a)} 450 246)` });
                for (const p of pans) set(p.g, { transform: `rotate(${f2(-a)} ${p.x} 246)` });
                set(seal, { opacity: f2(0.95 + 0.05 * Math.sin(t * 1.5)) });
            },
        };
    },
};

// ======================================================================
// index.ts
// ======================================================================
// index.ts — 6 ta fon va ularni sahnaga ulash uchun yordamchi


/** Hikoya tartibida: 1-sahnadan 6-sahnagacha */
export const IDAHO_BACKGROUNDS: BgDef[] = [town, house, station, lab, home, court];

/**
 * Fonni istalgan <svg> yoki <g> ichiga qo'yadi (SVG.js bilan: mountBackground(def, draw.node)).
 * Qaytgan update(t, state) ni har kadrda chaqiring; remove() fonni olib tashlaydi.
 */
export function mountBackground(def: BgDef, parent: Element) {
    const group = mk(parent, 'g', { 'data-bg': def.id });
    const inst = def.build(group);
    inst.update(0);
    return { group, update: inst.update.bind(inst), remove: () => group.remove() };
}