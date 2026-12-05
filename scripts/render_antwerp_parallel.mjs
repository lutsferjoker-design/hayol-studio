import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

const FPS = parseInt(process.env.FPS || '24', 10);
const TOTAL_DURATION = ANTWERP_SCENES[ANTWERP_SCENES.length - 1].endTime;
const TOTAL_FRAMES = Math.round(TOTAL_DURATION * FPS);
const NUM_WORKERS = 4;
const TEMP_DIR = 'temp_renders';
const OUTPUT_FILE = 'antwerp_diamond_heist_documentary.mp4';
const PUBLIC_FILE = 'public/antwerp_diamond_heist_documentary.mp4';
const DOWNLOADS_FILE = 'C:\\Users\\lutsf\\Downloads\\antwerp_diamond_heist_documentary.mp4';
const DOWNLOADS_FULL_HD = 'C:\\Users\\lutsf\\Downloads\\antwerp_diamond_heist_documentary_FULL_HD.mp4';
const AUDIO_FILE = 'story-video/audio/antwerp_master_soundtrack.mp3';

console.log('='.repeat(70));
console.log('🚀 ANTWERP DIAMOND HEIST — MULTI-THREADED PARALLEL RENDER PIPELINE');
console.log(`🎬 Total Shots: ${ANTWERP_SCENES.length}`);
console.log(`⏱ Total Duration: ${TOTAL_DURATION.toFixed(2)}s (${(TOTAL_DURATION / 60).toFixed(2)} mins)`);
console.log(`🎞 Total Frames: ${TOTAL_FRAMES} @ ${FPS} fps (1280x720 HD)`);
console.log(`⚡ Parallel Workers: ${NUM_WORKERS} threads`);
console.log(`🎵 Audio: ${AUDIO_FILE}`);
console.log(`📦 Master Output: ${OUTPUT_FILE}`);
console.log('='.repeat(70));

fs.mkdirSync(TEMP_DIR, { recursive: true });

const framesPerWorker = Math.ceil(TOTAL_FRAMES / NUM_WORKERS);
const chunkFiles = [];
const workerPromises = [];
const overallStartTime = Date.now();

for (let w = 0; w < NUM_WORKERS; w++) {
  const startFrame = w * framesPerWorker;
  const endFrame = Math.min(TOTAL_FRAMES, (w + 1) * framesPerWorker);
  const chunkFile = path.join(TEMP_DIR, `chunk_${String(w).padStart(2, '0')}.mp4`);
  chunkFiles.push(chunkFile);

  if (startFrame >= endFrame) continue;

  const workerPromise = new Promise((resolve, reject) => {
    const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
    const worker = spawn(npxCmd, [
      'tsx',
      'scripts/worker_render_chunk.mjs',
      String(w + 1),
      String(startFrame),
      String(endFrame),
      chunkFile
    ], { stdio: 'inherit', shell: true, env: { ...process.env, FPS: String(FPS) } });

    worker.on('close', code => {
      if (code === 0) resolve(chunkFile);
      else reject(new Error(`Worker ${w + 1} exited with code ${code}`));
    });

    worker.on('error', reject);
  });

  workerPromises.push(workerPromise);
}

console.log(`\n⏳ All ${NUM_WORKERS} workers dispatched in parallel. Rendering frames...\n`);

await Promise.all(workerPromises);

const renderElapsed = ((Date.now() - overallStartTime) / 1000).toFixed(1);
console.log(`\n✅ ALL WORKERS COMPLETED in ${renderElapsed}s! Average speed: ${(TOTAL_FRAMES / renderElapsed).toFixed(1)} fps!\n`);

// Create FFmpeg concat list
const concatListPath = path.join(TEMP_DIR, 'concat_list.txt');
const concatContent = chunkFiles.map(f => `file '${path.resolve(f).replace(/\\/g, '/')}'`).join('\n');
fs.writeFileSync(concatListPath, concatContent);

console.log('🔗 Concatenating video chunks and muxing stereo soundtrack...');

const ffmpegConcatArgs = [
  '-y',
  '-f', 'concat',
  '-safe', '0',
  '-i', concatListPath,
  '-i', AUDIO_FILE,
  '-c:v', 'copy',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-shortest',
  OUTPUT_FILE
];

const concatProc = spawn('ffmpeg', ffmpegConcatArgs, { stdio: 'inherit' });

await new Promise((resolve, reject) => {
  concatProc.on('close', code => {
    if (code === 0) resolve();
    else reject(new Error(`FFmpeg concat exited with code ${code}`));
  });
  concatProc.on('error', reject);
});

// Copy to public folder and user downloads for instant playback
try {
  fs.copyFileSync(OUTPUT_FILE, PUBLIC_FILE);
  console.log(`📁 Copied to web public dir: ${PUBLIC_FILE}`);
} catch (e) {
  console.warn('Could not copy to public dir:', e);
}

try {
  fs.copyFileSync(OUTPUT_FILE, DOWNLOADS_FILE);
  fs.copyFileSync(OUTPUT_FILE, DOWNLOADS_FULL_HD);
  console.log(`📥 Copied to Downloads folder: ${DOWNLOADS_FILE}`);
} catch (e) {
  console.warn('Could not copy to Downloads:', e);
}

// Clean up temporary chunks
try {
  for (const f of chunkFiles) {
    if (fs.existsSync(f)) fs.unlinkSync(f);
  }
  if (fs.existsSync(concatListPath)) fs.unlinkSync(concatListPath);
  fs.rmdirSync(TEMP_DIR);
} catch (e) {
  console.warn('Could not clean temp dir:', e);
}

const stats = fs.statSync(OUTPUT_FILE);
const sizeMb = (stats.size / (1024 * 1024)).toFixed(2);
const totalTime = ((Date.now() - overallStartTime) / 1000).toFixed(1);

console.log('='.repeat(70));
console.log(`🎉 VIDEO RENDER FINISHED SUCCESSFULLY!`);
console.log(`📁 File: ${OUTPUT_FILE}`);
console.log(`💾 Size: ${sizeMb} MB`);
console.log(`⏱ Total Pipeline Time: ${totalTime}s`);
console.log('='.repeat(70));
