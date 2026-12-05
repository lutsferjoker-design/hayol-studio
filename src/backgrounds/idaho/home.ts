// 5-sahna: Pensilvaniya, ota-ona uyi, qishki tong. state.sirens (0..1) politsiya chiroqlarini yoqadi
import { BgDef, W, H, mk, set, f2, lin, rad, snow, tree, rng, clamp, smooth, lerp } from './core';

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
