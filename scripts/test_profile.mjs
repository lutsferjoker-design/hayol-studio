import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

const sc = ANTWERP_SCENES[0];
const t0 = Date.now();
for (let i = 0; i < 50; i++) {
  sc.renderStaticSvg(i / 60);
}
console.log('50 renderStaticSvg took:', Date.now() - t0, 'ms');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${sc.renderStaticSvg(0)}</svg>`;
const t1 = Date.now();
for (let i = 0; i < 20; i++) {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: 1280 } });
  r.render();
}
console.log('20 Resvg renders took:', Date.now() - t1, 'ms');

