import fs from 'fs';
import puppeteer from 'puppeteer-core';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

async function testRecordCanvas() {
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
  for (let f = 0; f < 60; f++) {
    frames.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">${sc.renderStaticSvg(f / 30)}</svg>`);
  }

  const base64Data = await page.evaluate(async (svgList) => {
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const stream = canvas.captureStream(60);
    const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1') ? 'video/mp4;codecs=avc1' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8000000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    
    const finished = new Promise((resolve) => {
      recorder.onstop = async () => {
        const blob = new Blob(chunks, { type: mime });
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      };
    });

    recorder.start();

    for (let i = 0; i < svgList.length; i++) {
      const blob = new Blob([svgList[i]], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.src = url;
      await img.decode();
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      await new Promise(r => setTimeout(r, 1000 / 60));
    }

    recorder.stop();
    return finished;
  }, frames);

  fs.writeFileSync('test_chrome_record.mp4', Buffer.from(base64Data, 'base64'));
  console.log('Saved test_chrome_record.mp4, size:', fs.statSync('test_chrome_record.mp4').size);
  await browser.close();
}
testRecordCanvas();

