import fs from 'fs';
import { spawn } from 'child_process';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';

const html = fs.readFileSync('namuna/Detektiv kanal – Opening (2D noir).html', 'utf8');
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  beforeParse(window) {
    window.requestAnimationFrame = () => {};
  }
});
const win = dom.window;

const FPS = 24;
const DURATION = 10.0;
const TOTAL_FRAMES = Math.round(FPS * DURATION);
const WIDTH = 1280;
const HEIGHT = 720;
const OUTPUT_FILE = 'namuna/detektiv_opening.mp4';
const AUDIO_FILE = 'story-video/audio/noir_opening.mp3';

console.log(`[DETECTIVE RENDERER] Rendering ${TOTAL_FRAMES} frames @ ${FPS}fps (${DURATION}s) WITHOUT subtitles...`);

// Initialize titles and text
const titleText = 'DETEKTIV';
const tagText = 'HAR BIR JINOYAT IZ QOLDIRADI';

win.document.querySelectorAll('.ttext').forEach(e => {
  e.textContent = titleText;
  e.setAttribute('font-size', '110');
  e.setAttribute('font-weight', '900');
  e.setAttribute('letter-spacing', '6');
  e.setAttribute('text-anchor', 'middle');
  e.setAttribute('font-family', 'Segoe UI, Arial, sans-serif');
});

const tag = win.document.getElementById('tag');
if (tag) {
  tag.textContent = tagText;
  tag.setAttribute('font-family', 'Segoe UI, Arial, sans-serif');
}

const rain = win.document.getElementById('rain');
const rainLines = Array.from(rain.querySelectorAll('line')).map(l => ({
  el: l,
  baseX: parseFloat(l.getAttribute('x1')),
  baseY: parseFloat(l.getAttribute('y1')),
  speed: 600 + Math.random() * 400
}));

const gl1 = win.document.querySelector('.gl1');
const gl2 = win.document.querySelector('.gl2');

function updateDetectiveScene(t) {
  // 1. Rain
  rainLines.forEach(r => {
    const y = (r.baseY + t * r.speed) % 760 - 20;
    r.el.setAttribute('y1', y);
    r.el.setAttribute('y2', y + 22);
  });

  // 2. Black fade
  const blk = win.document.querySelector('.blk');
  if (blk) {
    let o = 1;
    if (t > 0.1 && t <= 1.1) o = 1 - (t - 0.1) / 1.0;
    else if (t > 1.1) o = 0;
    blk.setAttribute('opacity', o);
  }

  // 3. Lightning flash
  const flash = win.document.querySelector('.flash');
  if (flash) {
    let fo = 0;
    if (t >= 0.9 && t < 2.1) {
      const p = (t - 0.9) / 1.2;
      if (p < 0.08) fo = (p / 0.08) * 0.9;
      else if (p < 0.20) fo = 0.9 - ((p - 0.08) / 0.12) * 0.8;
      else if (p < 0.32) fo = 0.1 + ((p - 0.20) / 0.12) * 0.6;
      else fo = 0.7 * (1 - (p - 0.32) / 0.68);
    }
    flash.setAttribute('opacity', fo);
  }

  // 4. Detective silhouette
  const det = win.document.querySelector('.det');
  if (det) {
    let do_p = 0;
    let dx = -40;
    if (t < 1.4) {
      do_p = 0;
    } else if (t < 2.6) {
      const p = (t - 1.4) / 1.2;
      do_p = p;
      dx = -40 * (1 - p);
    } else {
      do_p = 1;
      dx = 0;
    }
    det.setAttribute('opacity', do_p);
    det.setAttribute('transform', `translate(${dx} 0)`);
  }

  // 5. Flashlight beam
  const beam = win.document.querySelector('.beam');
  if (beam) {
    let bo = 0;
    let rot = -14;
    if (t >= 2.6 && t < 5.0) {
      const p = (t - 2.6) / 2.4;
      const ease = 0.5 - 0.5 * Math.cos(p * Math.PI);
      rot = -14 + 48 * ease;
      bo = p < 0.2 ? (p / 0.2) * 0.9 : 0.9;
    } else if (t >= 5.0 && t < 6.4) {
      rot = 34;
      bo = 0.9;
    } else if (t >= 6.4 && t < 7.0) {
      rot = 34;
      bo = 0.9 * (1 - (t - 6.4) / 0.6);
    }
    beam.setAttribute('opacity', bo);
    beam.setAttribute('transform', `rotate(${rot})`);
  }

  // 6. Chalk outline
  const chalks = win.document.querySelectorAll('.chalk > *');
  let co = 1.0;
  if (t < 3.8) {
    co = 1.0;
  } else if (t < 5.4) {
    const p = (t - 3.8) / 1.6;
    const ease = Math.sin((p * Math.PI) / 2);
    co = Math.max(0, 1.0 - ease);
  } else {
    co = 0.0;
  }
  chalks.forEach(c => {
    c.setAttribute('stroke-dasharray', '1');
    c.setAttribute('stroke-dashoffset', co);
  });

  // 7. Evidence marker 1
  const mark = win.document.querySelector('.mark');
  if (mark) {
    let mo = 0;
    if (t >= 5.3) {
      mo = Math.min(1, (t - 5.3) / 0.3);
    }
    mark.setAttribute('opacity', mo);
  }

  // 8. Police tapes
  const t1 = win.document.querySelector('.t1');
  const t2 = win.document.querySelector('.t2');
  if (t1) {
    let tx1 = -1700, ty1 = 0, o1 = 0;
    if (t >= 5.0 && t < 5.7) {
      const p = (t - 5.0) / 0.7;
      const ease = 1 - Math.pow(1 - p, 3);
      tx1 = -1700 * (1 - ease);
      o1 = 1;
    } else if (t >= 5.7 && t < 6.6) {
      tx1 = 0;
      o1 = 1;
    } else if (t >= 6.6 && t < 7.1) {
      const p = (t - 6.6) / 0.5;
      ty1 = -260 * (p * p);
      o1 = 1 - p;
      tx1 = 0;
    }
    t1.setAttribute('opacity', o1);
    t1.setAttribute('transform', `translate(${tx1} ${ty1})`);
  }

  if (t2) {
    let tx2 = 1700, ty2 = 0, o2 = 0;
    if (t >= 5.25 && t < 5.95) {
      const p = (t - 5.25) / 0.7;
      const ease = 1 - Math.pow(1 - p, 3);
      tx2 = 1700 * (1 - ease);
      o2 = 1;
    } else if (t >= 5.95 && t < 6.6) {
      tx2 = 0;
      o2 = 1;
    } else if (t >= 6.6 && t < 7.1) {
      const p = (t - 6.6) / 0.5;
      ty2 = -260 * (p * p);
      o2 = 1 - p;
      tx2 = 0;
    }
    t2.setAttribute('opacity', o2);
    t2.setAttribute('transform', `translate(${tx2} ${ty2})`);
  }

  // 9. Main title slam
  const ttl = win.document.querySelector('.ttl');
  if (ttl) {
    let s = 1.0, to = 0;
    if (t >= 6.7 && t < 7.2) {
      const p = (t - 6.7) / 0.5;
      const overshoot = 1 + 2.6 * Math.pow(p - 1, 3) + 1.6 * Math.pow(p - 1, 2);
      s = 2.4 - (2.4 - 1.0) * overshoot;
      to = Math.min(1, p * 3);
    } else if (t >= 7.2) {
      s = 1.0;
      to = 1.0;
    }
    ttl.setAttribute('opacity', to);
    ttl.setAttribute('transform', `translate(640 360) scale(${s}) translate(-640 -360)`);

    // Glitch effect on gl1 and gl2
    if (t >= 7.4) {
      const cycle = (t - 7.4) % 2.4;
      if (cycle > 2.2 && cycle < 2.3) {
        gl1?.setAttribute('transform', 'translate(-6 2)');
        gl2?.setAttribute('transform', 'translate(6 -2)');
      } else if (cycle >= 2.3 && cycle < 2.36) {
        gl1?.setAttribute('transform', 'translate(5 -1)');
        gl2?.setAttribute('transform', 'translate(-4 1)');
      } else {
        gl1?.setAttribute('transform', 'translate(0 0)');
        gl2?.setAttribute('transform', 'translate(0 0)');
      }
    }
  }

  // 10. Underline
  const und = win.document.querySelector('.und');
  if (und) {
    let u_dash = 1.0;
    if (t < 7.3) u_dash = 1.0;
    else if (t < 7.9) {
      const p = (t - 7.3) / 0.6;
      u_dash = Math.max(0, 1 - Math.sin((p * Math.PI) / 2));
    } else {
      u_dash = 0.0;
    }
    und.setAttribute('stroke-dasharray', '1');
    und.setAttribute('stroke-dashoffset', u_dash);
    und.setAttribute('opacity', t >= 7.3 ? 1 : 0);
  }

  // 11. Tagline
  if (tag) {
    let tago = 0;
    if (t >= 7.9) {
      tago = Math.min(1, (t - 7.9) / 0.8);
    }
    tag.setAttribute('opacity', tago);
  }

  // 12. Magnifying glass sweep
  const mg = win.document.querySelector('.mg');
  if (mg) {
    let mx = -200, mo = 0;
    if (t >= 7.6 && t <= 9.8) {
      const p = (t - 7.6) / 2.2;
      const ease = 0.5 - 0.5 * Math.cos(p * Math.PI);
      mx = -200 + 1500 * ease;
      if (p < 0.15) mo = p / 0.15;
      else if (p > 0.85) mo = (1 - p) / 0.15;
      else mo = 1.0;
    }
    mg.setAttribute('opacity', mo);
    mg.setAttribute('transform', `translate(${mx} 0)`);
  }
}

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

const svgEl = win.document.querySelector('svg');
svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

const resvgOpts = {
  fitTo: { mode: 'width', value: WIDTH },
  font: {
    loadSystemFonts: false,
    fontFiles: [
      'C:/Windows/Fonts/segoeui.ttf',
      'C:/Windows/Fonts/segoeuib.ttf'
    ],
    defaultFontFamily: 'Segoe UI'
  }
};

const startTime = Date.now();

async function run() {
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;
    updateDetectiveScene(t);

    const svgStr = svgEl.outerHTML;
    const resvg = new Resvg(svgStr, resvgOpts);
    const pngBuffer = resvg.render().asPng();

    const ok = ffmpeg.stdin.write(pngBuffer);
    if (!ok) {
      await new Promise(r => ffmpeg.stdin.once('drain', r));
    }

    if (f % 24 === 0 || f === TOTAL_FRAMES - 1) {
      const pct = (((f + 1) / TOTAL_FRAMES) * 100).toFixed(1);
      const elapsed = (Date.now() - startTime) / 1000;
      const fps = ((f + 1) / elapsed).toFixed(1);
      console.log(`[DETECTIVE PROGRESS] Frame ${f + 1}/${TOTAL_FRAMES} (${pct}%) | Speed: ${fps} fps`);
    }
  }

  ffmpeg.stdin.end();

  await new Promise(resolve => {
    ffmpeg.on('close', code => {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`\n======================================================`);
      console.log(`🎉 3. DETECTIVE NOIR OPENING EXPORTED TO MP4! (NO SUBTITLES)`);
      console.log(`📹 File: ${OUTPUT_FILE}`);
      console.log(`⏱ Rendered in: ${elapsed}s`);
      console.log(`======================================================`);
      resolve(code);
    });
  });
}

run().catch(err => {
  console.error('[Detective Render Error]', err);
  process.exit(1);
});

