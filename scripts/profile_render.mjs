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

console.log("Profiling 10 frames breakdown...");

let tJSDOM = 0;
let tOuter = 0;
let tResvgInit = 0;
let tResvgRender = 0;

for (let i = 0; i < 10; i++) {
  const t = i / 24.0;
  
  let t0 = performance.now();
  window.renderFrame(t);
  let t1 = performance.now();
  
  let svgStr = stage.outerHTML;
  let t2 = performance.now();
  
  if (!svgStr.includes('xmlns=')) {
    svgStr = svgStr.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const resvg = new Resvg(svgStr, { 
    fitTo: { mode: 'width', value: 1280 },
    font: { loadSystemFonts: false }
  });
  let t3 = performance.now();
  
  const rendered = resvg.render();
  let t4 = performance.now();
  
  tJSDOM += (t1 - t0);
  tOuter += (t2 - t1);
  tResvgInit += (t3 - t2);
  tResvgRender += (t4 - t3);
}

console.log(`Average per frame:`);
console.log(`- JSDOM renderFrame: ${(tJSDOM / 10).toFixed(2)} ms`);
console.log(`- stage.outerHTML:   ${(tOuter / 10).toFixed(2)} ms`);
console.log(`- new Resvg():       ${(tResvgInit / 10).toFixed(2)} ms`);
console.log(`- resvg.render():    ${(tResvgRender / 10).toFixed(2)} ms`);
console.log(`Total per frame:     ${((tJSDOM + tOuter + tResvgInit + tResvgRender) / 10).toFixed(2)} ms`);
