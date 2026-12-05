import fs from 'fs';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const executablePath = chromePath;

const FPS = 24;
const DURATION = 14.0;
const TOTAL_FRAMES = Math.round(FPS * DURATION);
const WIDTH = 1280;
const HEIGHT = 720;
const OUTPUT_FILE = 'namuna/7_yulduz_tilagi_anim.mp4';
const AUDIO_FILE = 'story-video/audio/yulduz_ambient.mp3';

console.log(`[YULDUZ RENDERER] Starting render of ${TOTAL_FRAMES} frames @ ${FPS}fps (${DURATION}s)...`);
console.log(`📹 Output: ${OUTPUT_FILE}`);
console.log(`🎵 Audio: ${AUDIO_FILE}`);

const svgContent = fs.readFileSync('namuna/7_yulduz_tilagi_anim.svg', 'utf8');

// Centered cinema 2.40:1 layout within 1280x720 HD frame
const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #050b1f;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 1280px;
      height: 720px;
      overflow: hidden;
    }
    svg {
      width: 1280px;
      height: 533.33px;
      display: block;
      box-shadow: 0 0 50px rgba(0,0,0,0.9);
    }
  </style>
</head>
<body>
  ${svgContent}
</body>
</html>
`;

async function render() {
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      `--window-size=${WIDTH},${HEIGHT}`
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT });
  await page.setContent(html);

  // Pause all CSS animations so we can advance them deterministically frame by frame
  const animCount = await page.evaluate(() => {
    window.anims = document.getAnimations();
    for (let i = 0; i < window.anims.length; i++) {
      window.anims[i].pause();
    }
    return window.anims.length;
  });
  console.log(`[YULDUZ RENDERER] Controlling ${animCount} CSS animations deterministically.`);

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

  ffmpeg.on('error', err => {
    console.error('[FFmpeg Process Error]', err);
  });

  const startTime = Date.now();

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;

    // Seek all animations to exact time t
    await page.evaluate((currT) => {
      const ms = currT * 1000;
      for (let i = 0; i < window.anims.length; i++) {
        window.anims[i].currentTime = ms;
      }
    }, t);

    const framePng = await page.screenshot({ type: 'png' });

    const ok = ffmpeg.stdin.write(framePng);
    if (!ok) {
      await new Promise(r => ffmpeg.stdin.once('drain', r));
    }

    if (f % 24 === 0 || f === TOTAL_FRAMES - 1) {
      const pct = (((f + 1) / TOTAL_FRAMES) * 100).toFixed(1);
      const elapsed = (Date.now() - startTime) / 1000;
      const speed = ((f + 1) / elapsed).toFixed(1);
      const remaining = ((TOTAL_FRAMES - (f + 1)) / (speed || 1)).toFixed(0);
      console.log(`[YULDUZ PROGRESS] Frame ${f + 1}/${TOTAL_FRAMES} (${pct}%) | Speed: ${speed} fps | Remaining: ~${remaining}s`);
    }
  }

  ffmpeg.stdin.end();

  await new Promise(resolve => {
    ffmpeg.on('close', code => {
      const totalElapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`\n======================================================`);
      console.log(`🎉 7_YULDUZ_TILAGI_ANIM EXPORTED TO MP4!`);
      console.log(`📹 File: ${OUTPUT_FILE}`);
      console.log(`⏱ Total render time: ${totalElapsed}s`);
      console.log(`======================================================`);
      resolve(code);
    });
  });

  await browser.close();
}

render().catch(err => {
  console.error('[Fatal Render Error]', err);
  process.exit(1);
});

