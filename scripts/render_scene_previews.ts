import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';
import { detectiveOffice } from '../src/backgrounds/antwerp/detectiveOffice.ts';
import { vaultInsideNight } from '../src/backgrounds/antwerp/vaultInsideNight.ts';
import { policeLab } from '../src/backgrounds/antwerp/policeLab.ts';
import { gangHideout } from '../src/backgrounds/antwerp/gangHideout.ts';
import { forestRoad } from '../src/backgrounds/antwerp/forestRoad.ts';
import { nightRoad } from '../src/backgrounds/antwerp/nightRoad.ts';

const artifactDir = 'C:\\Users\\lutsf\\.gemini\\antigravity\\brain\\9d3ac2da-1e74-401a-b0a9-9811098e45d4';

function renderSvgToPng(svgStr, outPath) {
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${svgStr}</svg>`;
  const resvg = new Resvg(fullSvg, {
    fitTo: { mode: 'width', value: 1280 }
  });
  const pngData = resvg.render();
  fs.writeFileSync(outPath, pngData.asPng());
  console.log(`Rendered: ${outPath}`);
}

renderSvgToPng(detectiveOffice.render(1.5), path.join(artifactDir, 'preview_animated_office.png'));
renderSvgToPng(vaultInsideNight.render(2.0), path.join(artifactDir, 'preview_animated_vault.png'));
renderSvgToPng(policeLab.render(1.0), path.join(artifactDir, 'preview_animated_lab.png'));
renderSvgToPng(gangHideout.render(2.5), path.join(artifactDir, 'preview_animated_hideout.png'));
renderSvgToPng(forestRoad.render(1.2), path.join(artifactDir, 'preview_rainy_forest_road.png'));
renderSvgToPng(nightRoad.render(1.5), path.join(artifactDir, 'preview_rainy_night_road.png'));
console.log('All 6 test previews rendered successfully!');

