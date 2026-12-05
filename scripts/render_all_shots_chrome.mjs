import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

const FPS = 60;
const outDir = path.resolve('kadirlar_60fps');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const masterAudio = path.resolve('story-video/audio/antwerp_master_soundtrack.mp3');

async function renderShot(browser, sceneIndex, force = false) {
  const sc = ANTWERP_SCENES[sceneIndex];
  if (!sc) return;

  const prefix = String(sceneIndex + 1).padStart(2, '0');
  const finalVideo = path.join(outDir, `${prefix}_${sc.shotId}.mp4`);
  const tempVideo = path.join(outDir, `temp_${sc.shotId}.mp4`);

  if (!force && fs.existsSync(finalVideo) && fs.statSync(finalVideo).size > 100000) {
    console.log(`⏩ [SKIP] Shot ${prefix}: ${sc.shotId} already rendered (${(fs.statSync(finalVideo).size / 1024 / 1024).toFixed(1)} MB).`);
    return finalVideo;
  }

  const tStart = Date.now();
  console.log(`\n🎬 [RENDERING] Shot ${prefix} (${sceneIndex + 1}/26): ${sc.shotId} — "${sc.title}" (${sc.duration.toFixed(1)}s @ 60 FPS)...`);

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.goto('http://127.0.0.1:5173/render_shot_worker.html', { waitUntil: 'networkidle0' });

  // Render in Chrome and return Base64 MP4
  const base64Data = await page.evaluate(async (idx, fps) => {
    const sc = window.ANTWERP_SCENES[idx];
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const totalFrames = Math.round(sc.duration * fps);
    const frameInterval = 1000 / fps;

    const stream = canvas.captureStream(fps);
    const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1') ? 'video/mp4;codecs=avc1' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 10000000 });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };

    const donePromise = new Promise(resolve => {
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mime });
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      };
    });

    recorder.start();

    for (let f = 0; f < totalFrames; f++) {
      const frameStart = performance.now();
      const t = f / fps;
      const bgOffset = sc.bgTimeOffset || 0;
      const bgSvg = sc.bgDef.render(t + bgOffset);
      const actorsSvg = sc.renderActorsSvg ? sc.renderActorsSvg(t) : '';
      const cue = window.getActiveCueText(sc, t);
      let subSvg = '';
      if (cue) {
        const w = Math.min(680, Math.max(220, cue.length * 8.6 + 36));
        const x = 640 - w / 2;
        const clean = cue.replace(/[<>&'"]/g, '');
        subSvg = `<g pointer-events="none"><rect x="${x.toFixed(1)}" y="666" width="${w.toFixed(1)}" height="32" rx="16" fill="rgba(10,15,26,0.85)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/><text x="640" y="688" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="14.5" font-weight="700" fill="#f8fafc" text-anchor="middle">${clean}</text></g>`;
      }
      const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${bgSvg}${actorsSvg}${subSvg}</svg>`;

      const blob = new Blob([fullSvg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.src = url;
      await img.decode();
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      const elapsed = performance.now() - frameStart;
      const wait = Math.max(0, frameInterval - elapsed);
      if (wait > 0) await new Promise(r => setTimeout(r, wait));
    }

    await new Promise(r => setTimeout(r, frameInterval * 2));
    recorder.stop();
    return donePromise;
  }, sceneIndex, FPS);

  await page.close();
  fs.writeFileSync(tempVideo, Buffer.from(base64Data, 'base64'));

  // Merge audio with ffmpeg
  await new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-y',
      '-i', tempVideo,
      '-ss', String(sc.startTime),
      '-t', String(sc.duration),
      '-i', masterAudio,
      '-c:v', 'copy',
      '-c:a', 'aac',
      '-ar', '44100',
      '-ac', '2',
      '-b:a', '192k',
      '-movflags', '+faststart',
      '-shortest',
      finalVideo
    ], { stdio: ['ignore', 'ignore', 'pipe'] });
    ff.on('close', code => (code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}`))));
  });

  if (fs.existsSync(tempVideo)) fs.unlinkSync(tempVideo);
  const elapsedS = ((Date.now() - tStart) / 1000).toFixed(1);
  const sizeMb = (fs.statSync(finalVideo).size / 1024 / 1024).toFixed(1);
  console.log(`✅ [COMPLETE] Shot ${prefix}: ${sc.shotId} -> ${finalVideo} (${sizeMb} MB in ${elapsedS}s)`);
  return finalVideo;
}

async function main() {
  const targetArg = process.argv[2];
  let startIdx = 0;
  let endIdx = ANTWERP_SCENES.length;

  if (targetArg !== undefined && !isNaN(parseInt(targetArg))) {
    startIdx = parseInt(targetArg);
    endIdx = startIdx + 1;
  }

  console.log(`=================================================================`);
  console.log(`🎥 ANTWERP DIAMOND HEIST — 60 FPS INDIVIDUAL SHOT GENERATOR`);
  console.log(`Range: Shots ${startIdx + 1} to ${endIdx} of ${ANTWERP_SCENES.length}`);
  console.log(`Output Directory: ${outDir}`);
  console.log(`=================================================================`);

  const force = process.argv.includes('--force') || (targetArg !== undefined && !isNaN(parseInt(targetArg)));

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  for (let i = startIdx; i < endIdx; i++) {
    try {
      await renderShot(browser, i, force);
    } catch (err) {
      console.error(`❌ [ERROR] Shot ${i + 1} failed:`, err);
    }
  }

  await browser.close();
  console.log(`\n🎉 All requested shots completed in ${outDir}!`);
}

main().catch(console.error);
