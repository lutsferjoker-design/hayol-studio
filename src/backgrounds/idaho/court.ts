// 6-sahna: sud zali (hilpirovchi bayroqlar, shamdon nuri, changli yorug'lik, tarozi)
import { BgDef, W, mk, set, f2, lin, rad, clock, rng, lerp } from './core';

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
      for (let i = 0; i <= 4; i++) {
        const u = lerp(u0, u1, i / 4);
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
