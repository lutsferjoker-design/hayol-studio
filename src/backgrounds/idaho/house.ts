// 2-sahna: ijara uy. state.dawn: 0 = tun, 1 = ertalab + politsiya lentasi
import { BgDef, W, H, mk, set, f2, lin, rad, stars, clouds, lamp, tree, rng, clamp, smooth, Tweens } from './core';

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
