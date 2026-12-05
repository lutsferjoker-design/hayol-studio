// 1-sahna: Moskva shaharchasi, tun. (6-sahna yakunida state.vigil bilan 4 ta sham chiqadi)
import { BgDef, W, H, mk, set, f2, lin, rad, stars, clouds, snow, clock, lamp, rng, clamp, smooth } from './core';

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
