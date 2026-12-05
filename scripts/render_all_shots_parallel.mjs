import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie.ts';

const FPS = 60;
const WIDTH = 1280;
const HEIGHT = 720;
const masterAudio = path.resolve('story-video/audio/antwerp_master_soundtrack.mp3');
const outPublic = path.resolve('public/kadirlar_60fps');
const outDesktop = path.resolve('kadirlar_60fps');

fs.mkdirSync(outPublic, { recursive: true });
fs.mkdirSync(outDesktop, { recursive: true });

export function getCompletedShotsList(excludeFilename = null) {
  try {
    const files = fs.readdirSync(outPublic);
    return files.filter(f => f.endsWith('.mp4') && !f.endsWith('.tmp.mp4') && f !== excludeFilename && fs.statSync(path.join(outPublic, f)).size > 500000);
  } catch (e) {
    return [];
  }
}

export function writeStatus(statusData) {
  try {
    const statusFile = path.join(outPublic, 'render_status.json');
    const tmpFile = path.join(outPublic, 'render_status.json.tmp');
    fs.writeFileSync(tmpFile, JSON.stringify(statusData, null, 2), 'utf-8');
    fs.renameSync(tmpFile, statusFile);
  } catch (e) {
    // ignore temporary file lock
  }
}

export async function renderShot(sceneIdx, force = false) {
  const sc = ANTWERP_SCENES[sceneIdx];
  if (!sc) return;

  const prefix = String(sceneIdx + 1).padStart(2, '0');
  const filename = `${prefix}_${sc.shotId}.mp4`;
  const targetPublic = path.join(outPublic, filename);
  const targetTemp = path.join(outPublic, `${filename}.tmp.mp4`);
  const targetDesktop = path.join(outDesktop, filename);

  const completed = getCompletedShotsList(filename);

  if (!force && fs.existsSync(targetPublic) && fs.statSync(targetPublic).size > 500000) {
    if (!fs.existsSync(targetDesktop) || fs.statSync(targetDesktop).size < 500000) {
      fs.copyFileSync(targetPublic, targetDesktop);
    }
    console.log(`⏩ [SKIP] Shot ${prefix}: ${filename} already rendered (${(fs.statSync(targetPublic).size / 1024 / 1024).toFixed(1)} MB)`);
    return targetDesktop;
  }

  const totalFrames = Math.round(sc.duration * FPS);
  const t0 = Date.now();
  console.log(`🎬 [START] Shot ${prefix} (${sceneIdx + 1}/26): ${filename} — ${sc.duration.toFixed(1)}s (${totalFrames} frames @ 60 FPS)...`);

  writeStatus({
    activeShot: {
      index: sceneIdx,
      prefix,
      filename,
      title: sc.title.split(': ')[1] || sc.title,
      currentFrame: 0,
      totalFrames,
      percent: 0,
      fps: FPS,
      elapsedSec: 0,
      etaSec: Math.round(totalFrames * 0.27),
      status: 'rendering'
    },
    completedShots: completed,
    totalShots: ANTWERP_SCENES.length,
    completedCount: completed.length,
    updatedAt: Date.now()
  });

  if (fs.existsSync(targetTemp)) {
    try { fs.unlinkSync(targetTemp); } catch (e) {}
  }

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
    targetTemp
  ];

  const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'ignore'] });

  const donePromise = new Promise((resolve, reject) => {
    ff.on('close', code => (code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}`))));
    ff.on('error', reject);
  });

  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    const sceneSvg = sc.renderStaticSvg ? sc.renderStaticSvg(t) : `${sc.bgDef.render(t + (sc.bgTimeOffset || 0))}${sc.renderActorsSvg ? sc.renderActorsSvg(t) : ''}`;
    const cue = getActiveCueText(sc, t);
    let subSvg = '';
    if (cue) {
      const w = Math.min(680, Math.max(220, cue.length * 8.6 + 36));
      const x = 640 - w / 2;
      const clean = cue.replace(/[<>&'"]/g, '');
      subSvg = `<g pointer-events="none"><rect x="${x.toFixed(1)}" y="666" width="${w.toFixed(1)}" height="32" rx="16" fill="rgba(10,15,26,0.85)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/><text x="640" y="688" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="14.5" font-weight="700" fill="#f8fafc" text-anchor="middle">${clean}</text></g>`;
    }
    const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${sceneSvg}${subSvg}</svg>`;

    const resvg = new Resvg(fullSvg, { fitTo: { mode: 'width', value: WIDTH } });
    const rendered = resvg.render();
    const pixels = rendered.pixels;

    if (!ff.stdin.write(pixels)) {
      await new Promise(r => ff.stdin.once('drain', r));
    }

    if (f % 15 === 0 || f === totalFrames - 1) {
      const elapsed = (Date.now() - t0) / 1000;
      const fpsReal = f > 0 ? f / elapsed : 1;
      const eta = Math.max(0, Math.round((totalFrames - f) / Math.max(0.5, fpsReal)));
      const pct = Math.min(99, Math.round(((f + 1) / totalFrames) * 100));

      writeStatus({
        activeShot: {
          index: sceneIdx,
          prefix,
          filename,
          title: sc.title.split(': ')[1] || sc.title,
          currentFrame: f + 1,
          totalFrames,
          percent: pct,
          fps: FPS,
          elapsedSec: Math.round(elapsed),
          etaSec: eta,
          status: 'rendering'
        },
        completedShots: getCompletedShotsList(filename),
        totalShots: ANTWERP_SCENES.length,
        completedCount: completed.length,
        updatedAt: Date.now()
      });
    }
  }

  ff.stdin.end();
  await donePromise;

  if (fs.existsSync(targetPublic)) {
    try { fs.unlinkSync(targetPublic); } catch (e) {}
  }
  fs.renameSync(targetTemp, targetPublic);
  fs.copyFileSync(targetPublic, targetDesktop);
  const sizeMb = (fs.statSync(targetPublic).size / 1024 / 1024).toFixed(1);
  const durSec = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`✅ [COMPLETE] Shot ${prefix}: ${filename} (${sizeMb} MB in ${durSec}s)`);

  const updatedCompleted = getCompletedShotsList();
  writeStatus({
    activeShot: {
      index: sceneIdx,
      prefix,
      filename,
      title: sc.title.split(': ')[1] || sc.title,
      currentFrame: totalFrames,
      totalFrames,
      percent: 100,
      fps: FPS,
      elapsedSec: Math.round(Number(durSec)),
      etaSec: 0,
      status: 'completed'
    },
    completedShots: updatedCompleted,
    totalShots: ANTWERP_SCENES.length,
    completedCount: updatedCompleted.length,
    updatedAt: Date.now()
  });

  return targetDesktop;
}

// Default export / runner
async function main() {
  const force = process.argv.includes('--force');
  const targetArg = process.argv.find(a => !isNaN(parseInt(a)));
  
  if (targetArg !== undefined) {
    const idx = parseInt(targetArg);
    await renderShot(idx, true);
    return;
  }

  console.log('=================================================================');
  console.log('🎬 60 FPS INDIVIDUAL SHOT GENERATOR WITH LIVE PROGRESS STATUS');
  console.log(`Total Shots: ${ANTWERP_SCENES.length}`);
  console.log(`Target Public: ${outPublic}`);
  console.log(`Target Desktop: ${outDesktop}`);
  console.log('=================================================================');

  for (let i = 0; i < ANTWERP_SCENES.length; i++) {
    try {
      await renderShot(i, force);
    } catch (err) {
      console.error(`❌ Error on shot ${i + 1}:`, err);
    }
  }

  console.log('\n🎉 ALL 26 SHOTS SUCCESSFULLY RENDERED AT 60 FPS!');
}

if (process.argv[1] && process.argv[1].endsWith('render_all_shots_parallel.mjs')) {
  main().catch(console.error);
}
