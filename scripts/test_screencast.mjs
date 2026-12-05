import puppeteer from 'puppeteer-core';

async function testScreencast() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--window-size=1280,720']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.goto('http://localhost:5173/antwerp_heist_movie.html');

  const client = await page.target().createCDPSession();
  let frameCount = 0;
  const t0 = Date.now();

  client.on('Page.screencastFrame', async ({ data, sessionId }) => {
    frameCount++;
    await client.send('Page.screencastFrameAck', { sessionId });
  });

  await client.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 90,
    maxWidth: 1280,
    maxHeight: 720,
    everyNthFrame: 1
  });

  // Play movie in page
  await page.evaluate(() => {
    const btn = document.getElementById('play-pause-btn');
    btn.click();
  });

  await new Promise(r => setTimeout(r, 2000));
  await client.send('Page.stopScreencast');
  const elapsed = Date.now() - t0;
  console.log(`Captured ${frameCount} frames in ${elapsed}ms (${(frameCount / (elapsed / 1000)).toFixed(1)} fps)`);
  await browser.close();
}
testScreencast();

