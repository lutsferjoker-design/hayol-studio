import puppeteer from 'puppeteer-core';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

async function testCanvasSpeed() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.setContent(`<!DOCTYPE html><html><body><canvas id="c" width="1280" height="720"></canvas></body></html>`);

  const sc = ANTWERP_SCENES[0];
  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${sc.renderStaticSvg(0)}</svg>`;

  const result = await page.evaluate(async (svg) => {
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const t0 = performance.now();
    for (let i = 0; i < 30; i++) {
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.src = url;
      await img.decode();
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
    }
    const total = performance.now() - t0;
    return { total, fps: 30 / (total / 1000) };
  }, svgStr);

  console.log('Chrome Canvas SVG draw speed:', result);
  await browser.close();
}
testCanvasSpeed();

