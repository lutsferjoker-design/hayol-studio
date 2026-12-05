import fs from 'fs';
import { spawn } from 'child_process';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';

const html = fs.readFileSync('namuna/indx.html', 'utf8');
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  beforeParse(window) {
    window.requestAnimationFrame = () => {};
  }
});
const win = dom.window;

const FPS = 24;
const DURATION = 10.0;
const TOTAL_FRAMES = Math.round(FPS * DURATION);
const WIDTH = 1280;
const HEIGHT = 720;
const OUTPUT_FILE = 'namuna/jangchi_va_ajdar.mp4';
const AUDIO_FILE = 'story-video/audio/dragon_battle.mp3';

console.log(`[DRAGON RENDERER] Rendering ${TOTAL_FRAMES} frames @ ${FPS}fps (${DURATION}s) WITHOUT subtitles...`);

const ffmpegArgs = [
  '-y',
  '-f', 'image2pipe',
  '-vcodec', 'png',
  '-r', String(FPS),
  '-i', '-',
  '-i', AUDIO_FILE,
  '-c:v', 'libx264',
  '-preset', 'fast',
  '-crf', '20',
  '-pix_fmt', 'yuv420p',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-shortest',
  OUTPUT_FILE
];

const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'inherit', 'inherit'] });

const svgEl = win.document.querySelector('svg#stage');
svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

const resvgOpts = {
  fitTo: { mode: 'width', value: WIDTH },
  font: {
    loadSystemFonts: false,
    fontFiles: [
      'C:/Windows/Fonts/segoeui.ttf',
      'C:/Windows/Fonts/segoeuib.ttf'
    ],
    defaultFontFamily: 'Segoe UI'
  }
};

const startTime = Date.now();

async function run() {
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;
    const cycleTime = t % 5.0;

    const state = win.sampleMovieState(cycleTime);
    win.renderState(state, t);

    const svgStr = svgEl.outerHTML;
    const resvg = new Resvg(svgStr, resvgOpts);
    const pngBuffer = resvg.render().asPng();

    const ok = ffmpeg.stdin.write(pngBuffer);
    if (!ok) {
      await new Promise(r => ffmpeg.stdin.once('drain', r));
    }

    if (f % 24 === 0 || f === TOTAL_FRAMES - 1) {
      const pct = (((f + 1) / TOTAL_FRAMES) * 100).toFixed(1);
      const elapsed = (Date.now() - startTime) / 1000;
      const fps = ((f + 1) / elapsed).toFixed(1);
      console.log(`[DRAGON PROGRESS] Frame ${f + 1}/${TOTAL_FRAMES} (${pct}%) | Speed: ${fps} fps`);
    }
  }

  ffmpeg.stdin.end();

  await new Promise(resolve => {
    ffmpeg.on('close', code => {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`\n======================================================`);
      console.log(`🎉 2. JANGCHI VA AJDAR EXPORTED TO MP4! (NO SUBTITLES)`);
      console.log(`📹 File: ${OUTPUT_FILE}`);
      console.log(`⏱ Rendered in: ${elapsed}s`);
      console.log(`======================================================`);
      resolve(code);
    });
  });
}

run().catch(err => {
  console.error('[Dragon Render Error]', err);
  process.exit(1);
});

