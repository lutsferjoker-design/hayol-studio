// scripts/bg-check.mjs — fonlarni avtomatik tekshiradi va ko'rish uchun PNG chiqaradi.
// Ishlatish:  node scripts/bg-check.mjs [kirish-fayl.ts]   (standart: src/backgrounds/idaho/index.ts)
// Kerak:      npm i -D esbuild jsdom @resvg/resvg-js
import { build } from 'esbuild';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const entry = process.argv[2] ?? 'src/backgrounds/idaho/index.ts';
const outDir = 'bg-check';
const tmp = path.join(os.tmpdir(), `bgcheck-${process.pid}.mjs`);
await build({ entryPoints: [entry], bundle: true, format: 'esm', outfile: tmp, logLevel: 'error' });
const mod = await import(pathToFileURL(tmp).href);
const list = Object.values(mod).find((v) => Array.isArray(v) && v.length && typeof v[0]?.build === 'function');
if (!list) {
  console.error("Fonlar ro'yxati topilmadi: build() funksiyali obyektlar massivini export qiling.");
  process.exit(2);
}
fs.mkdirSync(outDir, { recursive: true });

const NS = 'http://www.w3.org/2000/svg';
const px = (s) => new Resvg(s, { fitTo: { mode: 'width', value: 640 } }).render().pixels;
const rows = [];
let failed = 0;

for (const def of list) {
  const r = { id: def.id, motion: 0, filled: 0, ms: 0, errors: [] };
  try {
    const dom = new JSDOM(`<!doctype html><svg xmlns="${NS}" viewBox="0 0 1280 720" width="1280" height="720"></svg>`);
    const doc = dom.window.document;
    const svg = doc.querySelector('svg');
    const root = doc.createElementNS(NS, 'g');
    svg.appendChild(root);
    const inst = def.build(root);
    const shot = (t, s) => {
      const a = performance.now();
      inst.update(t, s);
      r.ms = Math.max(r.ms, performance.now() - a);
      return svg.outerHTML;
    };
    const A = shot(1), B = shot(2.3), A2 = shot(1);
    const far = shot(3600.7) + shot(86400.3, { dawn: 1, sirens: 1, vigil: 1, treeGrowth: 1 });
    if (/NaN|undefined|Infinity/.test(A + B + far)) r.errors.push('NaN/undefined qiymat chiqdi');
    const pa = px(A), pb = px(B), pa2 = px(A2);
    if (Buffer.compare(Buffer.from(pa), Buffer.from(pa2)) !== 0) r.errors.push('bir xil t turli kadr berdi (Math.random/Date.now ishlatilgan?)');
    let diff = 0, filled = 0;
    const n = pa.length / 4;
    for (let i = 0; i < pa.length; i += 4) {
      if (Math.abs(pa[i] - pb[i]) + Math.abs(pa[i + 1] - pb[i + 1]) + Math.abs(pa[i + 2] - pb[i + 2]) > 24) diff++;
      if (Math.abs(pa[i] - pa[0]) + Math.abs(pa[i + 1] - pa[1]) + Math.abs(pa[i + 2] - pa[2]) > 30) filled++;
    }
    r.motion = (100 * diff) / n;
    r.filled = (100 * filled) / n;
    if (r.motion < 0.2) r.errors.push("deyarli qimirlamayapti (kamida 0.2% piksel o'zgarishi kerak)");
    if (r.filled < 30) r.errors.push("fon bo'sh ko'rinadi (30% dan kam to'ldirilgan)");
    if (r.ms > 25) r.errors.push('update() sekin (>25 ms)');
    inst.update(3.2);
    fs.writeFileSync(path.join(outDir, `${def.id}.png`), new Resvg(svg.outerHTML, { fitTo: { mode: 'width', value: 960 } }).render().asPng());
  } catch (e) {
    r.errors.push('xato: ' + (e?.message ?? e));
  }
  if (r.errors.length) failed++;
  rows.push(r);
}

console.log('\nfon'.padEnd(22), 'harakat%'.padStart(9), 'toldirish%'.padStart(11), 'update ms'.padStart(10), '  natija');
for (const r of rows)
  console.log(r.id.padEnd(21), r.motion.toFixed(2).padStart(9), r.filled.toFixed(1).padStart(11), r.ms.toFixed(1).padStart(10), '  ' + (r.errors.length ? 'FAIL' : 'PASS'));
for (const r of rows) for (const e of r.errors) console.log(`  ✗ ${r.id}: ${e}`);
console.log(`\nPNG lar: ${outDir}/  — har birini oching va ko'zingiz bilan ko'rib chiqing.`);
process.exit(failed ? 1 : 0);
