import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie';

const testDir = 'story-video/test_frames';
os_mkdir(testDir);

function os_mkdir(p: string) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

console.log(`Testing all ${ANTWERP_SCENES.length} Antwerp scene renders...`);

for (const scene of ANTWERP_SCENES) {
  const svgContent = scene.renderStaticSvg(1.5);
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${svgContent}</svg>`;
  
  const resvg = new Resvg(fullSvg, { fitTo: { mode: 'width', value: 1280 } });
  const pngData = resvg.render();
  const outPath = path.join(testDir, `${scene.shotId}.png`);
  fs.writeFileSync(outPath, pngData.asPng());
  console.log(`✓ [Shot ${scene.id + 1}/13] ${scene.shotId}: Rendered OK (${pngData.asPng().length} bytes)`);
}

console.log('ALL 13 SHOTS RENDERED TO PNG WITH ZERO ERRORS!');

