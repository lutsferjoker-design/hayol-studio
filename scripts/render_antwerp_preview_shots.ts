import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie';

const artifactsDir = 'C:/Users/lutsf/.gemini/antigravity/brain/9d3ac2da-1e74-401a-b0a9-9811098e45d4';

function getSubtitleSvg(scene: any, sceneT: number) {
  const text = getActiveCueText(scene, sceneT);
  if (!text) return '';
  const pillWidth = Math.min(680, Math.max(220, text.length * 8.6 + 36));
  const pillX = 640 - pillWidth / 2;
  return `
    <g id="subtitles-overlay" pointer-events="none">
      <rect x="${pillX.toFixed(1)}" y="666" width="${pillWidth.toFixed(1)}" height="32" rx="16" fill="rgba(10, 15, 26, 0.82)" stroke="rgba(255, 255, 255, 0.16)" stroke-width="1"/>
      <text x="640" y="688" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="14.5" font-weight="700" fill="#f8fafc" text-anchor="middle">
        ${text.replace(/[<>&'"]/g, (c: string) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] || c))}
      </text>
    </g>
  `;
}

const keyShots = [
  { id: 0, t: 14.0, name: 'antwerp_preview_shot01_discovery.png' },
  { id: 1, t: 18.0, name: 'antwerp_preview_shot02_bob_intro.png' },
  { id: 4, t: 22.0, name: 'antwerp_preview_shot05_gang_planning.png' },
  { id: 7, t: 25.0, name: 'antwerp_preview_shot08_night_heist.png' },
  { id: 9, t: 20.0, name: 'antwerp_preview_shot10_forest_sandwich.png' },
  { id: 10, t: 22.0, name: 'antwerp_preview_shot11_lab_dna.png' },
  { id: 11, t: 16.0, name: 'antwerp_preview_shot12_courtroom.png' },
];

for (const k of keyShots) {
  const scene = ANTWERP_SCENES[k.id];
  const svg = scene.renderStaticSvg(k.t);
  const sub = getSubtitleSvg(scene, k.t);
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${svg}${sub}</svg>`;
  
  const resvg = new Resvg(fullSvg, { fitTo: { mode: 'width', value: 1280 } });
  const png = resvg.render().asPng();
  
  const outPath = path.join(artifactsDir, k.name);
  fs.writeFileSync(outPath, png);
  console.log(`Saved preview: ${k.name} (${png.length} bytes)`);
}

console.log('All key previews generated successfully!');

