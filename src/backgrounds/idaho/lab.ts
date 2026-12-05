// 4-sahna: DNK laboratoriyasi. state.treeGrowth (0..1) oila daraxti o'sishini boshqaradi
import { BgDef, W, H, mk, set, f2, lin, rng, clamp, smooth } from './core';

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
