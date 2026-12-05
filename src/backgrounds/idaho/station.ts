// 3-sahna: politsiya bo'limi (tergov doskasi, xarita, kameralar monitori)
import { BgDef, W, H, mk, set, f2, lin, rad, clock, rng, lerp, smooth } from './core';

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
