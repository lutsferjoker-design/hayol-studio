import fs from 'fs';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';

const html = fs.readFileSync('idaho_investigation_movie.html', 'utf8');
const bundleJs = fs.readFileSync('idaho_movie_bundle.js', 'utf8');

const dom = new JSDOM(html, { runScripts: "outside-only", url: "http://localhost/" });
const window = dom.window;
global.window = window;
global.document = window.document;
window.requestAnimationFrame = () => 1;
window.cancelAnimationFrame = () => {};
global.requestAnimationFrame = window.requestAnimationFrame;
global.cancelAnimationFrame = window.cancelAnimationFrame;

window.eval(bundleJs);

const stage = window.document.getElementById('stage-svg');
window.loadScene(0, false);
window.renderFrame(25);

const subText = "Madison Mogen, Kaylee Goncalves, Xana Kernodle and Ethan Chapin were four young students.";
const subCard = `
  <g class="yt-subtitle">
    <rect x="100" y="642" width="1080" height="52" rx="12" fill="rgba(10,15,30,0.88)" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>
    <text x="640" y="674" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="600" fill="#f8fafc">${subText}</text>
  </g>
`;

let svgStr = stage.outerHTML;
// Insert subCard before </svg>
svgStr = svgStr.replace('</svg>', `${subCard}</svg>`);

if (!svgStr.includes('xmlns=')) {
  svgStr = svgStr.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
}

const resvg = new Resvg(svgStr, { 
  fitTo: { mode: 'width', value: 1280 },
  font: { 
    loadSystemFonts: false,
    fontFiles: ['C:/Windows/Fonts/segoeui.ttf', 'C:/Windows/Fonts/segoeuib.ttf'],
    defaultFontFamily: 'Segoe UI'
  }
});

const pngBuf = resvg.render().asPng();
fs.writeFileSync('C:/Users/lutsf/.gemini/antigravity/brain/9d3ac2da-1e74-401a-b0a9-9811098e45d4/subtitle_preview.png', pngBuf);
console.log('Saved subtitle_preview.png');
process.exit(0);

