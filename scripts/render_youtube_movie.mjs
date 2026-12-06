import fs from 'fs';
import { spawn } from 'child_process';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';

const html = fs.readFileSync('examples/idaho_investigation_movie.html', 'utf8');
const bundleJs = fs.readFileSync('examples/idaho_movie_bundle.js', 'utf8');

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

const SCENES_CONFIG = [
  {
    idx: 0,
    duration: 32.6,
    subtitles: [
      { start: 0.0, end: 7.0, text: "Moscow, Idaho. A small, quiet college town built around the University of Idaho." },
      { start: 7.0, end: 14.5, text: "In the evenings the streetlights glow, and almost everyone knows everyone else." },
      { start: 14.5, end: 23.5, text: "Madison Mogen, Kaylee Goncalves, Xana Kernodle and Ethan Chapin were four young students." },
      { start: 23.5, end: 32.6, text: "They spent time with friends, laughed, and made plans. They had their whole lives ahead of them." }
    ]
  },
  {
    idx: 1,
    duration: 25.0,
    subtitles: [
      { start: 0.0, end: 4.5, text: "In the early hours of November 13th, the town was asleep." },
      { start: 4.5, end: 11.5, text: "Then a masked man entered a rented house near campus. Within minutes, four lives were taken." },
      { start: 11.5, end: 13.5, text: "" }, // 2s dramatic silent blackout
      { start: 13.5, end: 20.0, text: "Two other roommates were home that night. They survived, but will never forget it." },
      { start: 20.0, end: 25.0, text: "Police weren't called until late that morning." }
    ]
  },
  {
    idx: 2,
    duration: 28.0,
    subtitles: [
      { start: 0.0, end: 8.5, text: "The investigation hit a wall. No witnesses, no weapon, and no connection to the victims." },
      { start: 8.5, end: 14.0, text: "Weeks passed, and the town lived in fear." },
      { start: 14.0, end: 20.5, text: "Investigators examined surveillance footage from cameras and phone records." },
      { start: 20.5, end: 28.0, text: "One detail stood out: a white Hyundai Elantra driving near the house again and again. Whose car was it?" }
    ]
  },
  {
    idx: 3,
    duration: 38.0,
    subtitles: [
      { start: 0.0, end: 8.5, text: "The breakthrough came from inside the house: a knife sheath with touch DNA." },
      { start: 8.5, end: 15.5, text: "That DNA matched no one in police databases." },
      { start: 15.5, end: 26.5, text: "Investigators turned to forensic genetic genealogy at Othram Lab, building a family tree." },
      { start: 26.5, end: 38.0, text: "The tree narrowed to one family in Pennsylvania, backed up by phone data and surveillance footage." }
    ]
  },
  {
    idx: 4,
    duration: 32.5,
    subtitles: [
      { start: 0.0, end: 8.5, text: "The suspect was Bryan Kohberger, studying criminology next door at Washington State University." },
      { start: 8.5, end: 17.5, text: "Amazon purchase history showed a military knife and sheath. The knife itself was never found." },
      { start: 17.5, end: 25.0, text: "Investigators collected a cotton swab from his parents' trash. The DNA matched 99.99%." },
      { start: 25.0, end: 32.5, text: "Six weeks after the murders, he was arrested in Pennsylvania." }
    ]
  },
  {
    idx: 5,
    duration: 31.5,
    subtitles: [
      { start: 0.0, end: 8.5, text: "In July 2025, he pleaded guilty to avoid the death penalty." },
      { start: 8.5, end: 18.0, text: "The sentence: four consecutive life terms in prison without parole." },
      { start: 18.0, end: 31.5, text: "Four names remain: Madison, Kaylee, Xana, Ethan. We remember them not for how they died, but for how they lived." }
    ]
  }
];

const FPS = 24;
const TOTAL_DURATION = SCENES_CONFIG.reduce((acc, s) => acc + s.duration, 0);
const TOTAL_FRAMES = Math.round(TOTAL_DURATION * FPS);

console.log(`[YOUTUBE EXPORTER] Starting render of ${TOTAL_FRAMES} frames @ ${FPS}fps (~${TOTAL_DURATION.toFixed(1)}s)...`);
console.log(`[YOUTUBE EXPORTER] Master audio: story-video/audio/master_soundtrack_natural.mp3`);

const outMovieFile = 'idaho_investigation_full_movie.mp4';

const ffmpeg = spawn('ffmpeg', [
  '-y',
  '-f', 'image2pipe',
  '-c:v', 'png',
  '-framerate', String(FPS),
  '-i', 'pipe:0',
  '-i', 'story-video/audio/master_soundtrack_natural.mp3',
  '-c:v', 'libx264',
  '-pix_fmt', 'yuv420p',
  '-preset', 'fast',
  '-crf', '18',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-shortest',
  outMovieFile
]);

ffmpeg.stderr.on('data', data => {});

let frameCounter = 0;
const startTime = Date.now();

async function renderAll() {
  for (const sc of SCENES_CONFIG) {
    console.log(`[YOUTUBE EXPORTER] Rendering Scene ${sc.idx + 1} (${sc.duration}s = ${Math.round(sc.duration * FPS)} frames)...`);
    window.loadScene(sc.idx, false);
    
    const scFrames = Math.round(sc.duration * FPS);
    for (let f = 0; f < scFrames; f++) {
      const t = f / FPS;
      window.renderFrame(t);

      // Find current subtitle
      let currentSub = '';
      for (const s of sc.subtitles) {
        if (t >= s.start && t < s.end) {
          currentSub = s.text;
          break;
        }
      }

      // Overlays: Scene 2 Blackout & Fade to black between scenes
      let overlays = '';
      
      // Scene 2 Blackout (11.5s - 13.5s)
      if (sc.idx === 1 && t >= 11.5 && t <= 13.5) {
        overlays += `<rect width="1280" height="720" fill="#000000"/>`;
      } else if (t >= sc.duration - 0.4) {
        const fadeAlpha = Math.min(1, (t - (sc.duration - 0.4)) / 0.4);
        overlays += `<rect width="1280" height="720" fill="#000000" opacity="${fadeAlpha.toFixed(2)}"/>`;
      }

      // Subtitle Bar
      if (currentSub && !(sc.idx === 1 && t >= 11.5 && t <= 13.5)) {
        overlays += `
          <g class="yt-subtitle">
            <rect x="80" y="642" width="1120" height="52" rx="12" fill="rgba(10,15,30,0.88)" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>
            <text x="640" y="674" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="600" fill="#f8fafc">${escapeXml(currentSub)}</text>
          </g>
        `;
      }

      let svgStr = stage.outerHTML;
      if (overlays) {
        svgStr = svgStr.replace('</svg>', `${overlays}</svg>`);
      }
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

      const canWrite = ffmpeg.stdin.write(pngBuf);
      if (!canWrite) {
        await new Promise(r => ffmpeg.stdin.once('drain', r));
      }

      frameCounter++;
      if (frameCounter % 240 === 0) {
        const elapsed = (Date.now() - startTime) / 1000;
        const percent = ((frameCounter / TOTAL_FRAMES) * 100).toFixed(1);
        const fpsRate = (frameCounter / elapsed).toFixed(1);
        const eta = (((TOTAL_FRAMES - frameCounter) / (frameCounter / elapsed))).toFixed(0);
        console.log(`[PROGRESS] Frame ${frameCounter}/${TOTAL_FRAMES} (${percent}%) | Speed: ${fpsRate} fps | ETA: ${eta}s`);
      }
    }
  }

  ffmpeg.stdin.end();
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

ffmpeg.on('close', code => {
  const totalSec = ((Date.now() - startTime) / 1000).toFixed(1);
  if (code === 0 && fs.existsSync(outMovieFile)) {
    const stats = fs.statSync(outMovieFile);
    const mb = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`\n======================================================`);
    console.log(`🎉 SUCCESS! Re-exported in ${totalSec}s:`);
    console.log(`📹 File: ${outMovieFile}`);
    console.log(`📦 Size: ${mb} MB`);
    console.log(`⏱ Duration: ~3m 08s (1280x720 @ 24fps) — Fast & Natural Pacing!`);
    console.log(`======================================================\n`);
  } else {
    console.error(`Export failed with code ${code}`);
  }
  process.exit(code);
});

renderAll().catch(err => {
  console.error('[FATAL ERROR]', err);
  ffmpeg.kill();
  process.exit(1);
});
