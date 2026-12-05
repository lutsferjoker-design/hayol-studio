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

let svgStr = stage.outerHTML;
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
fs.writeFileSync('C:/Users/lutsf/.gemini/antigravity/brain/9d3ac2da-1e74-401a-b0a9-9811098e45d4/fast_render_test.png', pngBuf);
console.log('Saved fast_render_test.png, size:', pngBuf.length);
process.exit(0);
