import fs from 'fs';
import { spawn } from 'child_process';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';

const html = fs.readFileSync('examples/watts_investigation_movie.html', 'utf8');
const bundleJs = fs.readFileSync('examples/watts_movie_bundle.js', 'utf8');

const dom = new JSDOM(html, { runScripts: "outside-only", url: "http://localhost/" });
const window = dom.window;
global.window = window;
global.document = window.document;
window.requestAnimationFrame = () => 1;
window.cancelAnimationFrame = () => {};
global.requestAnimationFrame = window.requestAnimationFrame;
global.cancelAnimationFrame = window.cancelAnimationFrame;

window.eval(bundleJs);

const stage = window.document.getElementById('stage-svg');

const SCENES_CONFIG = [
  {
    idx: 0,
    duration: 75.0,
    subtitles: [
      { start: 0.0, end: 12.0, text: "August 13, 2018. Frederick, Colorado. Saratoga Trail is a quiet, sunny suburban street." },
      { start: 12.0, end: 26.0, text: "Shanann Watts, thirty-four years old and fifteen weeks pregnant, missed a scheduled morning ultrasound." },
      { start: 26.0, end: 40.0, text: "Her close friend Nickole drove to the house, saw Shanann's car parked inside, and found doors locked." },
      { start: 40.0, end: 58.0, text: "All doors were deadbolted from the inside. Phone calls and text messages went completely unanswered." },
      { start: 58.0, end: 75.0, text: "At 1:40 in the afternoon, Nickole called Frederick Police to request an urgent welfare check." }
    ]
  },
  {
    idx: 1,
    duration: 75.0,
    subtitles: [
      { start: 0.0, end: 14.0, text: "Officer Scott Coonrod arrived at the scene. Moments later, a white work truck pulled into the driveway." },
      { start: 14.0, end: 28.0, text: "Chris Watts stepped out, casually chatting while unlocking the front entrance for police." },
      { start: 28.0, end: 42.0, text: "Inside, investigators found Shanann's purse on the kitchen counter with her license and credit cards." },
      { start: 42.0, end: 58.0, text: "Her cell phone was tucked into sofa cushions, and her diamond wedding ring lay on the nightstand upstairs." },
      { start: 58.0, end: 75.0, text: "None of this made sense. If a pregnant mother left voluntarily, why leave her car, medication, and ring behind?" }
    ]
  },
  {
    idx: 2,
    duration: 75.0,
    subtitles: [
      { start: 0.0, end: 14.0, text: "Officer Coonrod looked across the street. Neighbor Nathaniel Trinastich had surveillance cameras on his garage." },
      { start: 14.0, end: 30.0, text: "They walked inside Nate's living room. At 5:18 AM, Chris had backed his pickup truck into the garage." },
      { start: 30.0, end: 46.0, text: "For twenty minutes, Chris loaded unknown items into the truck bed before driving away in the dark." },
      { start: 46.0, end: 60.0, text: "As the video played, Chris rocked back and forth, nervously clutching the back of his head with both hands." },
      { start: 60.0, end: 75.0, text: "When Chris stepped outside, Nate whispered to police: 'He's not acting right. He's fidgety. That's not him.'" }
    ]
  },
  {
    idx: 3,
    duration: 75.0,
    subtitles: [
      { start: 0.0, end: 14.0, text: "By morning, national news reporters had descended upon the quiet Frederick street." },
      { start: 14.0, end: 30.0, text: "Chris Watts stood on his front porch in a North Carolina t-shirt, giving a chilling live television interview." },
      { start: 30.0, end: 46.0, text: "Crossing his arms and smiling awkwardly, he pleaded: 'If you're out there, just come back. This house feels empty.'" },
      { start: 46.0, end: 60.0, text: "Viewers nationwide recoiled at the complete lack of tears, distress, or genuine fatherly grief." },
      { start: 60.0, end: 75.0, text: "Behind the scenes, the FBI and CBI arrived. The case rapidly transformed into a murder investigation." }
    ]
  },
  {
    idx: 4,
    duration: 75.0,
    subtitles: [
      { start: 0.0, end: 14.0, text: "On August 15th, Chris agreed to a polygraph exam administered by CBI Special Agent Tammy Lee." },
      { start: 14.0, end: 30.0, text: "Agent Lee remained calm and penetrating: 'If you had anything to do with this, the polygraph will know.'" },
      { start: 30.0, end: 46.0, text: "Sensors tracked his respiration, heart rate, and skin conductance for hours." },
      { start: 46.0, end: 60.0, text: "The score was unequivocal. Threshold for truth was +4. Chris Watts scored a catastrophic -18." },
      { start: 60.0, end: 75.0, text: "Agent Lee leaned in: 'There is not a single doubt in my mind that you are not telling me the truth.'" }
    ]
  },
  {
    idx: 5,
    duration: 80.0,
    subtitles: [
      { start: 0.0, end: 15.0, text: "Confronted with the -18 score, Chris's calculated composure completely collapsed." },
      { start: 15.0, end: 32.0, text: "Investigators offered a face-saving scenario. Cornered, Chris asked to speak privately with his father Ronnie." },
      { start: 32.0, end: 48.0, text: "With his head down on the table, Chris whispered the first confession: his family was never coming back." },
      { start: 48.0, end: 64.0, text: "He disclosed the GPS location: Cervi 319, an isolated crude oil battery site sixty miles out in Roggen, Colorado." },
      { start: 64.0, end: 80.0, text: "Operated by his employer Anadarko Petroleum, it was a remote place where he believed no one would ever look." }
    ]
  },
  {
    idx: 6,
    duration: 75.0,
    subtitles: [
      { start: 0.0, end: 14.0, text: "Forensic investigators raced across the barren plains of Weld County to Cervi 319." },
      { start: 14.0, end: 30.0, text: "Shanann was found buried in a shallow grave near the tanks. Her unborn son Nico did not survive." },
      { start: 30.0, end: 46.0, text: "Submerged inside two twenty-foot steel crude oil tanks through eight-inch hatches were Bella and Celeste." },
      { start: 46.0, end: 60.0, text: "Digital forensics uncovered the motive: crushing debt, and an intense secret romance with Nichol Kessinger." },
      { start: 60.0, end: 75.0, text: "Chris Watts had murdered his own family in cold blood to erase his life and start anew." }
    ]
  },
  {
    idx: 7,
    duration: 70.0,
    subtitles: [
      { start: 0.0, end: 14.0, text: "In Weld County District Court, Judge Marcelo Kopcow handed down the final sentencing." },
      { start: 14.0, end: 28.0, text: "Five consecutive life sentences without the possibility of parole, plus eighty-four years." },
      { start: 28.0, end: 44.0, text: "Shanann's father Frank spoke through tears: 'They had whole lives ahead of them. You took our world.'" },
      { start: 44.0, end: 58.0, text: "This case stands as a terrifying portrait of how easily a facade of normal suburban life can mask darkness." },
      { start: 58.0, end: 70.0, text: "We remember Shanann, Bella, Celeste, and Nico — for their beauty, their laughter, and the light they brought." }
    ]
  }
];

const FPS = 24;
const WIDTH = 1280;
const HEIGHT = 720;
const OUTPUT_FILE = 'watts_investigation_10min.mp4';
const MASTER_AUDIO = 'story-video/audio/watts/watts_master_10min.mp3';

console.log(`[WATTS EXPORTER] Starting 10-minute HD movie render (8 scenes, 600s @ ${FPS}fps = 14,400 frames)...`);
console.log(`[WATTS EXPORTER] Master audio: ${MASTER_AUDIO}`);

const ffmpegArgs = [
  '-y',
  '-f', 'image2pipe',
  '-vcodec', 'png',
  '-r', String(FPS),
  '-i', '-',
  '-i', MASTER_AUDIO,
  '-c:v', 'libx264',
  '-preset', 'ultrafast',
  '-crf', '22',
  '-pix_fmt', 'yuv420p',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-shortest',
  OUTPUT_FILE
];

const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'inherit', 'inherit'] });

function getActiveSubtitle(subtitles, time) {
  for (const s of subtitles) {
    if (time >= s.start && time < s.end) {
      return s.text;
    }
  }
  return "";
}

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, c => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
    }
  });
}

function wrapSubtitle(text, maxChars = 80) {
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) {
      cur = (cur + ' ' + w).trim();
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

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

let totalFramesWritten = 0;
const totalExpectedFrames = Math.round(600.0 * FPS);
const startTime = Date.now();

async function runExport() {
  for (let sIdx = 0; sIdx < SCENES_CONFIG.length; sIdx++) {
    const sc = SCENES_CONFIG[sIdx];
    const sceneFrames = Math.round(sc.duration * FPS);
    console.log(`\n[SCENE ${sIdx + 1}/8] Rendering ${sc.duration}s (${sceneFrames} frames)...`);

    for (let f = 0; f < sceneFrames; f++) {
      const sceneTime = f / FPS;

      window.WATTS_SCENES[sc.idx].setup(stage, sceneTime);
      const bgDef = window.WATTS_SCENES[sc.idx].bgDef;
      const bgContent = bgDef ? bgDef.render(sceneTime) : '';

      const subText = getActiveSubtitle(sc.subtitles, sceneTime);
      let subSvg = '';
      if (subText) {
        const lines = wrapSubtitle(subText, 75);
        const boxH = 40 + lines.length * 24;
        const boxY = HEIGHT - 40 - boxH;
        const textSvg = lines.map((l, i) =>
          `<text x="640" y="${boxY + 34 + i * 26}" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="700" fill="#ffffff">${escapeXml(l)}</text>`
        ).join('');

        subSvg = `
          <g class="subtitles-rendered">
            <rect x="80" y="${boxY}" width="1120" height="${boxH}" rx="14" fill="rgba(15,23,42,0.92)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
            ${textSvg}
          </g>
        `;
      }

      const fullSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
          ${bgContent}
          ${stage.innerHTML}
          ${subSvg}
        </svg>
      `;

      stage.innerHTML = '';

      const resvg = new Resvg(fullSvg, resvgOpts);
      const pngBuffer = resvg.render().asPng();

      const ok = ffmpeg.stdin.write(pngBuffer);
      if (!ok) {
        await new Promise(r => ffmpeg.stdin.once('drain', r));
      }

      totalFramesWritten++;

      if (totalFramesWritten % 240 === 0 || totalFramesWritten === totalExpectedFrames) {
        const pct = ((totalFramesWritten / totalExpectedFrames) * 100).toFixed(1);
        const elapsed = (Date.now() - startTime) / 1000;
        const fpsSpeed = (totalFramesWritten / elapsed).toFixed(1);
        const eta = Math.round((totalExpectedFrames - totalFramesWritten) / (fpsSpeed || 1));
        console.log(`[PROGRESS] Frame ${totalFramesWritten}/${totalExpectedFrames} (${pct}%) | Speed: ${fpsSpeed} fps | ETA: ${eta}s`);
      }
    }
  }

  ffmpeg.stdin.end();

  await new Promise(resolve => {
    ffmpeg.on('close', code => {
      const totalElapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`\n======================================================`);
      console.log(`🎉 10-MINUTE TRUE CRIME DOCUMENTARY EXPORTED!`);
      console.log(`📹 Output: ${OUTPUT_FILE}`);
      console.log(`⏱ Total Duration: 10:00 (14,400 frames @ 24fps)`);
      console.log(`⚡ Rendered in: ${totalElapsed}s`);
      console.log(`======================================================`);
      resolve(code);
    });
  });
}

runExport().catch(err => {
  console.error('[Render Fatal Error]', err);
  process.exit(1);
});

