import fs from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { JSDOM } from 'jsdom';
import * as esbuild from 'esbuild';

const bundleCode = `
import { getInvestigationMarkup, applyInvestigationPose, INVESTIGATION_PRESET_POSES } from './src/characters/investigation/render.ts';

globalThis.testPoses = function() {
  const poses = ['stand', 'walk', 'investigate', 'point', 'sit', 'talk'];
  let svgContent = '';

  poses.forEach((poseName, idx) => {
    const x = 160 + idx * 260;
    const y = 460;
    const p = \`det_pose_\${idx}_\`;
    const markup = getInvestigationMarkup(p, 'detective');

    // Create a DOM container
    const parser = new DOMParser();
    const doc = parser.parseFromString(\`<svg xmlns="http://www.w3.org/2000/svg">\${markup}</svg>\`, 'image/svg+xml');
    const rootEl = doc.documentElement.firstElementChild;

    // Apply the preset pose!
    const poseState = INVESTIGATION_PRESET_POSES[poseName] || INVESTIGATION_PRESET_POSES.stand;
    applyInvestigationPose(rootEl, poseState, p);

    svgContent += \`<g transform="translate(\${x}, \${y}) scale(1.95)">
      <text x="0" y="-135" fill="#f8fafc" font-family="Arial" font-size="9" text-anchor="middle">POZA: \${poseName.toUpperCase()}</text>
      \${rootEl.outerHTML}
    </g>\`;
  });

  return \`<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="850" viewBox="0 0 1800 850">
    <rect width="1800" height="850" fill="#0f172a"/>
    <line x1="20" y1="650" x2="1780" y2="650" stroke="#334155" stroke-width="2" stroke-dasharray="8 4"/>
    <text x="50" y="50" fill="#38bdf8" font-family="Arial" font-size="24" font-weight="bold">DETEKTIV: TURLI POZALARDA HARAKATLANISH TESTI (FK RIG)</text>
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

new Function(jsCode)();

const svg = globalThis.testPoses();
fs.writeFileSync('test_poses_preview.svg', svg);

const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1800 } });
const pngData = resvg.render();
const pngBuffer = pngData.asPng();
fs.writeFileSync('test_poses_preview.png', pngBuffer);
fs.writeFileSync('C:/Users/lutsf/.gemini/antigravity/brain/9d3ac2da-1e74-401a-b0a9-9811098e45d4/test_poses_preview.png', pngBuffer);

console.log('Successfully generated test_poses_preview.png');

