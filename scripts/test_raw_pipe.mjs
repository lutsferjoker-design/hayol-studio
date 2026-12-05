import fs from 'fs';
import { spawn } from 'child_process';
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

console.log("Testing raw RGBA stream to ffmpeg...");

const ffmpeg = spawn('ffmpeg', [
  '-y',
  '-f', 'rawvideo',
  '-pix_fmt', 'rgba',
  '-s', '1280x720',
  '-framerate', '24',
  '-i', 'pipe:0',
  '-c:v', 'libx264',
  '-pix_fmt', 'yuv420p',
  '-preset', 'ultrafast',
  'test_raw.mp4'
]);

ffmpeg.stderr.on('data', () => {});
ffmpeg.on('close', code => {
  console.log("FFmpeg closed with code:", code);
  if (fs.existsSync('test_raw.mp4')) {
    console.log("test_raw.mp4 created! Size:", fs.statSync('test_raw.mp4').size);
    fs.unlinkSync('test_raw.mp4');
  }
});

const stage = window.document.getElementById('stage-svg');
window.loadScene(0, false);

const startT = Date.now();
for (let f = 0; f < 60; f++) {
  const t = f / 24.0;
  window.renderFrame(t);
  let svgStr = stage.outerHTML;
  if (!svgStr.includes('xmlns=')) {
    svgStr = svgStr.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const resvg = new Resvg(svgStr, { fitTo: { mode: 'width', value: 1280 } });
  const rendered = resvg.render();
  ffmpeg.stdin.write(rendered.pixels);
}
ffmpeg.stdin.end();

const duration = Date.now() - startT;
console.log(`60 raw frames rendered and piped in ${duration}ms (${(duration/60).toFixed(1)}ms per frame)`);

