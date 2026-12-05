import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie.ts';

async function renderShotWithChrome(sceneIndex = 0) {
  const sc = ANTWERP_SCENES[sceneIndex];
  console.log(`[CHROME RENDER] Starting Shot ${sceneIndex + 1}: ${sc.shotId} (${sc.title}), duration: ${sc.duration.toFixed(2)}s`);
  const tStart = Date.now();

  const FPS = 60;
  const totalFrames = Math.round(sc.duration * FPS);
  const outDir = path.resolve('kadirlar_60fps');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const tempVideo = path.join(outDir, `temp_${sc.shotId}.mp4`);
  const finalVideo = path.join(outDir, `${String(sceneIndex + 1).padStart(2, '0')}_${sc.shotId}.mp4`);
  const masterAudio = path.resolve('story-video/audio/antwerp_master_soundtrack.mp3');

  // Launch Chrome
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.setContent(`<!DOCTYPE html><html><body style="margin:0;background:#000;"><canvas id="c" width="1280" height="720"></canvas></body></html>`);

  // Generate SVG strings in Node (very fast, ~5000 fps)
  console.log(`Generating ${totalFrames} SVG frames in memory...`);
  const svgFrames = [];
  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    const bgOffset = sc.bgTimeOffset || 0;
    const bgSvg = sc.bgDef.render(t + bgOffset);
    const actorsSvg = sc.renderActorsSvg ? sc.renderActorsSvg(t) : '';
    const cue = getActiveCueText(sc, t);
    let subSvg = '';
    if (cue) {
      const w = Math.min(680, Math.max(220, cue.length * 8.6 + 36));
      const x = 640 - w / 2;
      const clean = cue.replace(/[<>&'"]/g, '');
      subSvg = `<g pointer-events="none"><rect x="${x.toFixed(1)}" y="666" width="${w.toFixed(1)}" height="32" rx="16" fill="rgba(10,15,26,0.85)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/><text x="640" y="688" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="14.5" font-weight="700" fill="#f8fafc" text-anchor="middle">${clean}</text></g>`;
    }
    svgFrames.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${bgSvg}${actorsSvg}${subSvg}</svg>`);
  }
  console.log(`SVGs generated in ${Date.now() - tStart}ms. Now recording in Chrome at 60 FPS...`);

  // Record in Chrome via MediaRecorder
  const base64Data = await page.evaluate(async (frames, fps) => {
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const stream = canvas.captureStream(fps);
    const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1') ? 'video/mp4;codecs=avc1' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 10000000 });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };

    const done = new Promise(resolve => {
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mime });
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      };
    });

    recorder.start();

    // Draw each frame with precise timing
    const frameInterval = 1000 / fps;
    for (let i = 0; i < frames.length; i++) {
      const frameStart = performance.now();
      const blob = new Blob([frames[i]], { type: 'image/svg+xml' });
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

    // Wait 2 frames to flush recorder
    await new Promise(r => setTimeout(r, frameInterval * 2));
    recorder.stop();
    return done;
  }, svgFrames, FPS);

  await browser.close();
  fs.writeFileSync(tempVideo, Buffer.from(base64Data, 'base64'));
  console.log(`Chrome video recorded. Size: ${(fs.statSync(tempVideo).size / 1024 / 1024).toFixed(2)} MB`);

  // Merge audio with ffmpeg
  console.log(`Merging audio from master soundtrack (${sc.startTime}s to ${sc.endTime}s)...`);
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
    ], { stdio: 'inherit' });
    ff.on('close', code => (code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}`))));
  });

  if (fs.existsSync(tempVideo)) fs.unlinkSync(tempVideo);
  const totalMs = Date.now() - tStart;
  console.log(`✅ [DONE] Shot ${sceneIndex + 1} saved to ${finalVideo} in ${(totalMs / 1000).toFixed(1)}s!`);
}

renderShotWithChrome(0);

