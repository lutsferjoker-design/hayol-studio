import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie.ts';

const FPS = 60;
const WIDTH = 1280;
const HEIGHT = 720;
const masterAudio = path.resolve('story-video/audio/antwerp_master_soundtrack.mp3');

async function renderSingleShot(sceneIdx) {
  const sc = ANTWERP_SCENES[sceneIdx];
  const prefix = String(sceneIdx + 1).padStart(2, '0');
  const finalFilename = `${prefix}_${sc.shotId}.mp4`;
  const outPublic = path.resolve('public/kadirlar_60fps', finalFilename);
  const outDesktop = path.resolve('kadirlar_60fps', finalFilename);

  fs.mkdirSync(path.dirname(outPublic), { recursive: true });
  fs.mkdirSync(path.dirname(outDesktop), { recursive: true });

  const totalFrames = Math.round(sc.duration * FPS);
  console.log(`🎬 Rendering ${finalFilename} (${sc.duration}s = ${totalFrames} frames @ 60 FPS)...`);
  const t0 = Date.now();

  const ffArgs = [
    '-y',
    '-f', 'rawvideo',
    '-pix_fmt', 'rgba',
    '-s', `${WIDTH}x${HEIGHT}`,
    '-r', String(FPS),
    '-i', 'pipe:0',
    '-ss', String(sc.startTime),
    '-t', String(sc.duration),
    '-i', masterAudio,
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-ar', '44100',
    '-ac', '2',
    '-b:a', '192k',
    '-movflags', '+faststart',
    '-shortest',
    outPublic
  ];

  const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });

  ff.stderr.on('data', data => {
    // console.log(data.toString());
  });

  const donePromise = new Promise((resolve, reject) => {
    ff.on('close', code => {
      if (code === 0) resolve();
      else reject(new Error(`FFmpeg exited with code ${code}`));
    });
    ff.on('error', reject);
  });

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
    const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${bgSvg}${actorsSvg}${subSvg}</svg>`;

    const resvg = new Resvg(fullSvg, { fitTo: { mode: 'width', value: WIDTH } });
    const rendered = resvg.render();
    const pixels = rendered.pixels;

    if (!ff.stdin.write(pixels)) {
      await new Promise(r => ff.stdin.once('drain', r));
    }

    if (f % 120 === 0) {
      const pct = ((f / totalFrames) * 100).toFixed(0);
      process.stdout.write(`\r   Progress: ${pct}% (${f}/${totalFrames} frames)`);
    }
  }

  ff.stdin.end();
  await donePromise;

  fs.copyFileSync(outPublic, outDesktop);
  const sizeMb = (fs.statSync(outPublic).size / 1024 / 1024).toFixed(1);
  const durSec = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\n✅ Finished ${finalFilename}: ${sizeMb} MB in ${durSec}s!`);
}

renderSingleShot(8).catch(console.error);

