import fs from 'fs';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

const rendered = [];
const missing = [];

for (let i = 0; i < ANTWERP_SCENES.length; i++) {
  const prefix = String(i + 1).padStart(2, '0');
  const filename = `${prefix}_${ANTWERP_SCENES[i].shotId}.mp4`;
  const p = `public/kadirlar_60fps/${filename}`;
  if (fs.existsSync(p) && fs.statSync(p).size > 100000) {
    rendered.push({ index: i + 1, name: filename, sizeMb: (fs.statSync(p).size / 1024 / 1024).toFixed(1) });
  } else {
    missing.push({ index: i + 1, name: filename, title: ANTWERP_SCENES[i].title });
  }
}

console.log(`Rendered: ${rendered.length}/26`);
console.log(`Missing: ${missing.length}/26`);
console.log('Missing shots:\n' + missing.map(m => `  - Kadr ${m.index}: ${m.title} (${m.name})`).join('\n'));
