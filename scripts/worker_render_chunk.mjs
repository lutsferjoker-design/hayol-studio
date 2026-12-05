import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie.ts';

const FPS = parseInt(process.env.FPS || '24', 10);
const WIDTH = 1280;
const HEIGHT = 720;

// Parse worker CLI args: workerId, startFrame, endFrame, outputFile
const workerId = parseInt(process.argv[2], 10);
const startFrame = parseInt(process.argv[3], 10);
const endFrame = parseInt(process.argv[4], 10);
const outputFile = process.argv[5];

if (isNaN(workerId) || isNaN(startFrame) || isNaN(endFrame) || !outputFile) {
  console.error('[Worker Error] Invalid arguments:', process.argv);
  process.exit(1);
}

const totalWorkerFrames = endFrame - startFrame;
console.log(`[Worker ${workerId}] Started: frames ${startFrame}..${endFrame} (${totalWorkerFrames} frames) -> ${outputFile}`);

function escapeXml(str) {
  return str.replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

function getSubtitleSvg(scene, sceneT) {
  const text = getActiveCueText(scene, sceneT);
  if (!text) return '';

  const pillWidth = Math.min(680, Math.max(220, text.length * 8.6 + 36));
  const pillX = 640 - pillWidth / 2;

  return `
    <g id="subtitles-overlay" pointer-events="none">
      <rect x="${pillX.toFixed(1)}" y="666" width="${pillWidth.toFixed(1)}" height="32" rx="16" fill="rgba(10, 15, 26, 0.82)" stroke="rgba(255, 255, 255, 0.16)" stroke-width="1"/>
      <text x="640" y="688" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="14.5" font-weight="700" fill="#f8fafc" text-anchor="middle">
        ${escapeXml(text)}
      </text>
    </g>
  `;
}

function getBrandingSvg(sceneIdx, sceneT) {
  if (sceneIdx === 1 && sceneT < 6.0) {
    const op = sceneT < 1.0 ? sceneT : sceneT > 5.0 ? (6.0 - sceneT) : 1.0;
    return `
      <g id="lower-third-branding" opacity="${op.toFixed(2)}" pointer-events="none">
        <rect x="50" y="50" width="340" height="64" rx="8" fill="rgba(15, 23, 42, 0.92)" stroke="#b91c1c" stroke-width="2"/>
        <text x="70" y="80" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#ef4444" letter-spacing="2">BOB'S CASE FILES</text>
        <text x="70" y="100" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#cbd5e1" letter-spacing="1">THE ANTWERP DIAMOND HEIST</text>
      </g>
    `;
  }
  return '';
}

// Ensure parent dir exists
fs.mkdirSync(path.dirname(outputFile), { recursive: true });

// Spawn ffmpeg with raw RGBA video pipe
const ffmpegArgs = [
  '-y',
  '-f', 'rawvideo',
  '-pix_fmt', 'rgba',
  '-s', `${WIDTH}x${HEIGHT}`,
  '-r', String(FPS),
  '-i', '-',
  '-c:v', 'libx264',
  '-preset', 'veryfast',
  '-crf', '17',
  '-g', String(FPS),
  '-pix_fmt', 'yuv420p',
  outputFile
];

const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'ignore', 'inherit'] });

ffmpeg.on('error', err => {
  console.error(`[Worker ${workerId} FFmpeg Error]`, err);
  process.exit(1);
});

let currentSceneIdx = 0;
const workerStartTime = Date.now();

// Fast forward initial scene index
const initialT = startFrame / FPS;
while (currentSceneIdx < ANTWERP_SCENES.length - 1 && initialT >= ANTWERP_SCENES[currentSceneIdx].endTime) {
  currentSceneIdx++;
}

for (let frame = startFrame; frame < endFrame; frame++) {
  const t = frame / FPS;

  while (currentSceneIdx < ANTWERP_SCENES.length - 1 && t >= ANTWERP_SCENES[currentSceneIdx].endTime) {
    currentSceneIdx++;
  }

  const scene = ANTWERP_SCENES[currentSceneIdx];
  const sceneT = Math.max(0, t - scene.startTime);

  const frameSvgContent = scene.renderStaticSvg(sceneT);
  const subtitlesSvg = getSubtitleSvg(scene, sceneT);
  const brandingSvg = getBrandingSvg(currentSceneIdx, sceneT);

  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
    ${frameSvgContent}
    ${brandingSvg}
    ${subtitlesSvg}
  </svg>`;

  const resvg = new Resvg(fullSvg, { fitTo: { mode: 'width', value: WIDTH } });
  const pixels = resvg.render().pixels;

  const canWrite = ffmpeg.stdin.write(pixels);
  if (!canWrite) {
    await new Promise(resolve => ffmpeg.stdin.once('drain', resolve));
  }

  const doneFrames = frame - startFrame + 1;
  if (doneFrames % 150 === 0 || frame === endFrame - 1) {
    const elapsed = (Date.now() - workerStartTime) / 1000;
    const fpsRate = doneFrames / (elapsed || 0.001);
    const pct = ((doneFrames / totalWorkerFrames) * 100).toFixed(0);
    console.log(`[Worker ${workerId}] ${doneFrames}/${totalWorkerFrames} (${pct}%) @ ${fpsRate.toFixed(1)} fps (Scene ${currentSceneIdx + 1})`);
  }
}

ffmpeg.stdin.end();

await new Promise((resolve, reject) => {
  ffmpeg.on('close', code => {
    if (code === 0) {
      console.log(`[Worker ${workerId}] Completed successfully -> ${outputFile}`);
      resolve(true);
    } else {
      reject(new Error(`Worker ${workerId} exited with code ${code}`));
    }
  });
});

