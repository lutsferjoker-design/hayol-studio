import fs from 'fs';
import { Resvg } from '@resvg/resvg-js';

let svg = fs.readFileSync('t0.svg', 'utf8');
if (!svg.includes('xmlns=')) svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
svg = svg.replace(/<line[^>]*x1="-[0-9\.]+"[^>]*opacity="0"[^>]*><\/line>/g, '');

console.time('With feTurbulence');
try {
  new Resvg(svg, { fitTo: { mode: 'width', value: 1280 } }).render();
} catch (e) {
  console.log('err1', e);
}
console.timeEnd('With feTurbulence');

console.time('WITHOUT feTurbulence');
try {
  const cleanSvg = svg.replace(/<filter id="gr"[\s\S]*?<\/filter>/, '').replace(/filter="url\(#gr\)"/g, '');
  new Resvg(cleanSvg, { fitTo: { mode: 'width', value: 1280 } }).render();
} catch (e) {
  console.log('err2', e);
}
console.timeEnd('WITHOUT feTurbulence');

