import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie.ts';

const FPS = 24;
const WIDTH = 1280;
const HEIGHT = 720;
const OUTPUT_FILE = 'antwerp_diamond_heist_documentary.mp4';
const AUDIO_FILE = 'story-video/audio/antwerp_master_soundtrack.mp3';

// Load audio manifest to get exact durations
const manifestPath = 'story-video/audio/antwerp_vo/audio_manifest.json';
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// Timeline of all 26 dynamic cinematic scenes
const timeline = ANTWERP_SCENES.map((scene) => ({
  ...scene,
  text: scene.subEn
}));

const TOTAL_DURATION = timeline[timeline.length - 1].endTime;
const TEST_LIMIT = process.env.FRAME_LIMIT ? parseInt(process.env.FRAME_LIMIT) : null;
const TOTAL_FRAMES = TEST_LIMIT || Math.round(TOTAL_DURATION * FPS);

console.log('='.repeat(65));
console.log(`🎬 BOB'S CASE FILES — ANTWERP DIAMOND HEIST (2003)`);
console.log(`Total Shots: ${ANTWERP_SCENES.length}`);
console.log(`Total Duration: ${TOTAL_DURATION.toFixed(2)}s (${(TOTAL_DURATION / 60).toFixed(2)} mins)`);
console.log(`Total Frames: ${TOTAL_FRAMES} @ ${FPS} fps (1280x720)`);
console.log(`Audio: ${AUDIO_FILE}`);
console.log(`Output: ${OUTPUT_FILE}`);
console.log('='.repeat(65));

// Subtitle generator helper — Sleek compact bottom pill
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

function escapeXml(str) {
  return str.replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

// Lower third branding for Shot 01 and 02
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

// Spawn ffmpeg
const ffmpegArgs = [
  '-y',
  '-f', 'image2pipe',
  '-vcodec', 'png',
  '-r', String(FPS),
  '-i', '-',
  '-i', AUDIO_FILE,
  '-c:v', 'libx264',
  '-preset', 'fast',
  '-crf', '19',
  '-pix_fmt', 'yuv420p',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-shortest',
  OUTPUT_FILE
];

const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'inherit', 'inherit'] });

ffmpeg.on('error', err => {
  console.error('[FFMPEG ERROR]', err);
  process.exit(1);
});

let currentSceneIdx = 0;
const startTime = Date.now();

for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
  const t = frame / FPS;

  // Find active scene
  while (currentSceneIdx < timeline.length - 1 && t >= timeline[currentSceneIdx].endTime) {
    currentSceneIdx++;
  }
  const scene = timeline[currentSceneIdx];
  const sceneT = t - scene.startTime;

  // Render static SVG frame
  const frameSvgContent = scene.renderStaticSvg(sceneT);
  const subtitlesSvg = getSubtitleSvg(scene, sceneT);
  const brandingSvg = getBrandingSvg(currentSceneIdx, sceneT);

  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
    ${frameSvgContent}
    ${brandingSvg}
    ${subtitlesSvg}
  </svg>`;

  const resvg = new Resvg(fullSvg, { fitTo: { mode: 'width', value: WIDTH } });
  const pngBuffer = resvg.render().asPng();

  const canWrite = ffmpeg.stdin.write(pngBuffer);
  if (!canWrite) {
    await new Promise(resolve => ffmpeg.stdin.once('drain', resolve));
  }

  if (frame % 240 === 0 || frame === TOTAL_FRAMES - 1) {
    const elapsed = (Date.now() - startTime) / 1000;
    const fpsRate = frame / (elapsed || 0.001);
    const percent = ((frame / TOTAL_FRAMES) * 100).toFixed(1);
    const etaSec = ((TOTAL_FRAMES - frame) / (fpsRate || 1)).toFixed(0);
    console.log(`[Frame ${frame}/${TOTAL_FRAMES}] ${percent}% | Scene ${currentSceneIdx + 1}/${timeline.length} | ${fpsRate.toFixed(1)} fps | ETA: ${etaSec}s`);
  }
}

ffmpeg.stdin.end();

await new Promise((resolve, reject) => {
  ffmpeg.on('close', code => {
    if (code === 0) resolve();
    else reject(new Error(`FFmpeg exited with code ${code}`));
  });
});

console.log('='.repeat(65));
console.log(`🎉 VIDEO RENDER COMPLETE! Output: ${OUTPUT_FILE}`);
console.log('='.repeat(65));
