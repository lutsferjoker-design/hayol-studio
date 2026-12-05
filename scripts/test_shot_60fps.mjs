import fs from 'fs';
import { spawn } from 'child_process';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES, getActiveCueText } from '../src/movie/antwerpMovie.ts';

async function testShot() {
  const sc = ANTWERP_SCENES[0];
  console.log('Testing 60 FPS render for:', sc.shotId, sc.title, 'duration:', sc.duration);
  const FPS = 60;
  const totalFrames = 180; // 3 seconds at 60 fps
  const outputFile = 'test_shot_01a_60fps.mp4';
  const audioFile = 'story-video/audio/antwerp_master_soundtrack.mp3';

  const ffmpegArgs = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'png',
    '-r', String(FPS),
    '-i', '-',
    '-ss', String(sc.startTime),
    '-t', '3',
    '-i', audioFile,
    '-c:v', 'libx264',
    '-preset', 'ultrafast',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-ar', '44100',
    '-b:a', '192k',
    '-movflags', '+faststart',
    '-shortest',
    outputFile
  ];

  const t0 = Date.now();
  const ff = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'ignore', 'pipe'] });

  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    const svgStr = sc.renderStaticSvg(t);
    const cue = getActiveCueText(sc, t);
    let subSvg = '';
    if (cue) {
      const w = Math.min(680, Math.max(220, cue.length * 8.6 + 36));
      const x = 640 - w / 2;
      const cleanCue = cue.replace(/[<>&'"]/g, '');
      subSvg = `<g pointer-events="none"><rect x="${x.toFixed(1)}" y="666" width="${w.toFixed(1)}" height="32" rx="16" fill="rgba(10,15,26,0.85)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/><text x="640" y="688" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="14" font-weight="bold" fill="#f8fafc" text-anchor="middle">${cleanCue}</text></g>`;
    }
    const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${svgStr}${subSvg}</svg>`;
    const resvg = new Resvg(full, { fitTo: { mode: 'width', value: 1280 } });
    const png = resvg.render().asPng();
    ff.stdin.write(png);
  }
  ff.stdin.end();
  await new Promise(resolve => ff.on('close', resolve));
  const ms = Date.now() - t0;
  console.log(`Rendered ${totalFrames} frames in ${ms}ms (${(totalFrames / (ms / 1000)).toFixed(1)} fps)`);
}
testShot();

