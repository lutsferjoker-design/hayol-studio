import { renderShot } from './render_all_shots_parallel.mjs';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';
import fs from 'fs';

console.log('Starting remaining shots render pipeline...');

for (let i = 0; i < ANTWERP_SCENES.length; i++) {
  const prefix = String(i + 1).padStart(2, '0');
  const filename = `${prefix}_${ANTWERP_SCENES[i].shotId}.mp4`;
  const p = `public/kadirlar_60fps/${filename}`;
  if (!fs.existsSync(p) || fs.statSync(p).size < 100000) {
    console.log(`Processing missing Shot ${prefix}: ${filename}...`);
    try {
      await renderShot(i, false);
    } catch (err) {
      console.error(`Error on shot ${prefix}:`, err.message);
    }
  }
}

console.log('All 26 shots rendering completed!');

