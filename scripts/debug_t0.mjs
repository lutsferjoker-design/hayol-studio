import fs from 'fs';
import { Resvg } from '@resvg/resvg-js';

let s = fs.readFileSync('t0.svg', 'utf8');
if (!s.includes('xmlns=')) s = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');

// Fix SH with clamped/zero coordinates when opacity=0
s = s.replace(/<line[^>]*x1="-[0-9\.]+"[^>]*opacity="0"[^>]*><\/line>/g, '<line x1="0" y1="0" x2="0" y2="0" opacity="0"></line>');

try {
  const r = new Resvg(s, { fitTo: { mode: 'width', value: 1280 } });
  const b = r.render().asPng();
  console.log('Fixed SH -> SUCCESS! PNG size:', b.length);
  fs.writeFileSync('t0_fixed.png', b);
} catch (e) {
  console.error('Failed:', e);
}
