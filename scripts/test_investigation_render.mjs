import fs from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { JSDOM } from 'jsdom';

// Build minimal bundle or import compiled output
// Since we have esbuild, let's bundle a small script to evaluate getInvestigationMarkup
import * as esbuild from 'esbuild';

const bundleCode = `
import { getInvestigationMarkup, applyInvestigationPose, INVESTIGATION_PRESET_POSES } from './src/characters/investigation/render.ts';
import { INVESTIGATION_CAST } from './src/characters/investigation/catalog.ts';
import { getSherlockMarkup, applySherlockPose, SHERLOCK_PRESET_POSES } from './src/characters/sherlock.ts';

globalThis.testRender = function() {
  const types = Object.keys(INVESTIGATION_CAST);
  let svgContent = '';
  
  // Width 1920, Height 1080
  // Line up all 10 characters plus Sherlock for scale comparison!
  // Sherlock at x = 120, y = 500
  svgContent += \`<g transform="translate(100, 500)">
    <text x="0" y="-230" fill="#f8fafc" font-family="Arial" font-size="16" text-anchor="middle">Sherlock (Ref)</text>
    <g id="sh_ref_root">\${getSherlockMarkup('sh_ref_')}</g>
  </g>\`;

  // Scale factor 1.95 used in drawInvestigationCharacter
  types.forEach((type, idx) => {
    const x = 260 + idx * 160;
    const y = 500;
    const name = INVESTIGATION_CAST[type].name;
    const p = \`inv_\${idx}_\`;
    const markup = getInvestigationMarkup(p, type);
    svgContent += \`<g transform="translate(\${x}, \${y}) scale(1.95)">
      <text x="0" y="-125" fill="#f8fafc" font-family="Arial" font-size="8" text-anchor="middle">\${name}</text>
      \${markup}
    </g>\`;
  });

  return \`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="900" viewBox="0 0 1920 900">
    <rect width="1920" height="900" fill="#0f172a"/>
    <line x1="20" y1="695" x2="1900" y2="695" stroke="#334155" stroke-width="2" stroke-dasharray="8 4"/>
    <text x="50" y="50" fill="#94a3b8" font-family="Arial" font-size="24" font-weight="bold">100% ORIGINAL NAMUNA ARTWORK + STUDIO SCALE (1.95x) + FK RIG</text>
    \${svgContent}
  </svg>\`;
};
`;

const result = await esbuild.build({
  stdin: {
    contents: bundleCode,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  write: false,
});

const jsCode = result.outputFiles[0].text;
const dom = new JSDOM();
const win = dom.window;
globalThis.window = win;
globalThis.document = win.document;
globalThis.DOMParser = win.DOMParser;

// Evaluate
new Function(jsCode)();

const svg = globalThis.testRender();
fs.writeFileSync('test_cast_preview.svg', svg);

const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1920 } });
const pngData = resvg.render();
const pngBuffer = pngData.asPng();
fs.writeFileSync('test_cast_preview.png', pngBuffer);

console.log('Successfully generated test_cast_preview.svg and test_cast_preview.png');

