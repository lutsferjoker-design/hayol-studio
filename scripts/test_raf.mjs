import fs from 'fs';
import puppeteer from 'puppeteer-core';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

async function testRequestFrame() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.setContent(`<!DOCTYPE html><html><body><canvas id="c" width="1280" height="720"></canvas></body></html>`);

  const sc = ANTWERP_SCENES[0];
  const frames = [];
  for (let f = 0; f < 120; f++) {
    frames.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${sc.renderStaticSvg(f / 60)}</svg>`);
  }

  const result = await page.evaluate(async (svgList) => {
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const stream = canvas.captureStream(60);
    const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1') ? 'video/mp4;codecs=avc1' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 12000000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

    const finished = new Promise((resolve) => {
      recorder.onstop = () => resolve(chunks.length);
    });

    recorder.start();

    // Use requestAnimationFrame loop
    let idx = 0;
    const t0 = performance.now();
    await new Promise((resolve) => {
      async function step() {
        if (idx >= svgList.length) {
          resolve();
          return;
        }
        const blob = new Blob([svgList[idx]], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.src = url;
        await img.decode();
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        idx++;
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });

    recorder.stop();
    await finished;
    return { frames: idx, elapsed: performance.now() - t0 };
  }, frames);

  console.log('Result with requestAnimationFrame:', result);
  await browser.close();
}
testRequestFrame();

