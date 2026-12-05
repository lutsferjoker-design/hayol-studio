import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';
const sc = ANTWERP_SCENES[0];
console.log('sc.shotId:', sc.shotId);

for (let t = 0; t <= 1.0; t += 0.2) {
  const svg = sc.renderStaticSvg(t);
  const m = svg.match(/id="cinematic-camera-frame"[^>]*transform="([^"]+)"/);
  console.log(`t=${t.toFixed(1)} transform:`, m ? m[1] : 'none');
}

