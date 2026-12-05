import fs from 'fs';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

const sc19 = ANTWERP_SCENES[18];
console.log('Testing Scene 19 (Shot 10A):', sc19.title);

for (const t of [1.5, 6.0, 14.0]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
    ${sc19.renderStaticSvg(t)}
  </svg>`;
  const resvg = new Resvg(svg);
  const png = resvg.render().asPng();
  fs.writeFileSync(`scripts/test_shot_10a_frame_t${t}.png`, png);
  console.log(`Saved test_shot_10a_frame_t${t}.png, size:`, png.length);
}

