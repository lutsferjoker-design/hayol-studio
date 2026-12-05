import { readFile, writeFile, unlink, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';

const execFileAsync = promisify(execFile);
const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);
const FALLBACK_MODEL = 'kr/claude-sonnet-4.5';

function buildAntigravityScene(rawPrompt = '', width = 1280, height = 720, isVideo = true) {
  const p = (rawPrompt || '').toLowerCase();
  const escapedPrompt = (rawPrompt || 'Antigravity Cinematic Scene')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const isDragon = /ajdar|dragon|olov|alanga|uchuvchi|qanot/i.test(p);
  const isDetective = /detektiv|tergov|sherlock|bob|politsiya|gumonlanuvchi/i.test(p);
  const isHeist = /seyf|olmos|bank|heist|o['‘]?g['‘]?irl|qulf/i.test(p);
  const isWarrior = /jangchi|botir|qahramon|warrior|batman|thor|ritsar|qilich/i.test(p);

  // 1. EPIC DRAGON OVER SNOWY MOUNTAINS SCENE
  if (isDragon) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050a18" />
      <stop offset="50%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e1b4b" />
    </linearGradient>
    <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.9" />
      <stop offset="40%" stop-color="#fde047" stop-opacity="0.5" />
      <stop offset="80%" stop-color="#ca8a04" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="mtnBack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#312e81" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="mtnFront" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4338ca" />
      <stop offset="60%" stop-color="#1e1b4b" />
      <stop offset="100%" stop-color="#090d16" />
    </linearGradient>
    <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#93c5fd" />
    </linearGradient>
    <linearGradient id="dragonSkin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dc2626" />
      <stop offset="50%" stop-color="#991b1b" />
      <stop offset="100%" stop-color="#450a0a" />
    </linearGradient>
    <linearGradient id="wingMembrane" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.95" />
    </linearGradient>
    <linearGradient id="fireBreathGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="30%" stop-color="#f97316" />
      <stop offset="70%" stop-color="#ef4444" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#dc2626" stop-opacity="0" />
    </linearGradient>
  </defs>

  <style>
    @keyframes dragonFlight {
      0% { transform: translate(0px, 0px); }
      50% { transform: translate(15px, -24px) scale(1.02); }
      100% { transform: translate(0px, 0px); }
    }
    @keyframes wingLeftBeat {
      0% { transform: rotate(0deg); }
      50% { transform: rotate(-28deg) scaleY(0.85); }
      100% { transform: rotate(0deg); }
    }
    @keyframes wingRightBeat {
      0% { transform: rotate(0deg); }
      50% { transform: rotate(26deg) scaleY(0.85); }
      100% { transform: rotate(0deg); }
    }
    @keyframes fireFlicker {
      0% { opacity: 0.75; transform: scale(0.96) rotate(-1deg); }
      50% { opacity: 0.98; transform: scale(1.08) rotate(1.5deg); }
      100% { opacity: 0.75; transform: scale(0.96) rotate(-1deg); }
    }
    @keyframes snowDrift {
      0% { transform: translateY(-50px) translateX(0px); opacity: 0; }
      20% { opacity: 0.9; }
      80% { opacity: 0.9; }
      100% { transform: translateY(750px) translateX(120px); opacity: 0; }
    }
    @keyframes moonPulse {
      0%, 100% { transform: scale(1); opacity: 0.9; }
      50% { transform: scale(1.04); opacity: 1; }
    }
    .dragon-group { animation: dragonFlight 5s ease-in-out infinite; transform-origin: 640px 320px; }
    .wing-l { animation: wingLeftBeat 1.4s ease-in-out infinite alternate; transform-origin: 580px 300px; }
    .wing-r { animation: wingRightBeat 1.4s ease-in-out infinite alternate; transform-origin: 660px 290px; }
    .fire-flame { animation: fireFlicker 0.4s ease-in-out infinite alternate; transform-origin: 800px 320px; }
    .moon-halo { animation: moonPulse 6s ease-in-out infinite; transform-origin: 1000px 160px; }
  </style>

  <!-- Sky -->
  <rect width="${width}" height="${height}" fill="url(#skyGrad)" />

  <!-- Moon & Halo -->
  <circle cx="1000" cy="160" r="140" fill="url(#moonGlow)" class="moon-halo" />
  <circle cx="1000" cy="160" r="65" fill="#fef08a" />
  <ellipse cx="980" cy="145" rx="14" ry="10" fill="#fef9c3" opacity="0.6" />
  <ellipse cx="1025" cy="180" rx="18" ry="12" fill="#fef9c3" opacity="0.5" />

  <!-- Distant Background Mountains -->
  <polygon points="0,520 180,360 380,480 620,320 840,460 1060,330 1280,450 1280,720 0,720" fill="url(#mtnBack)" opacity="0.8" />

  <!-- Snow Caps Distant -->
  <polygon points="180,360 140,410 180,395 220,415" fill="url(#snowGrad)" opacity="0.85" />
  <polygon points="620,320 570,380 620,360 670,385" fill="url(#snowGrad)" opacity="0.85" />
  <polygon points="1060,330 1010,390 1060,370 1110,395" fill="url(#snowGrad)" opacity="0.85" />

  <!-- Midground Sharp Jagged Peaks -->
  <polygon points="-40,720 120,440 260,560 480,380 710,540 960,360 1140,510 1320,390 1320,720 0,720" fill="url(#mtnFront)" />

  <!-- Crisp Snow Caps Front -->
  <polygon points="120,440 70,510 105,490 130,515 165,490 175,510" fill="url(#snowGrad)" />
  <polygon points="480,380 410,465 460,440 485,475 520,445 550,470" fill="url(#snowGrad)" />
  <polygon points="960,360 885,450 935,425 965,460 1010,430 1045,455" fill="url(#snowGrad)" />
  <polygon points="1320,390 1260,460 1295,440 1320,450" fill="url(#snowGrad)" />

  <!-- Flying Giant Red Dragon -->
  <g class="dragon-group">
    <!-- Right Wing (Behind) -->
    <g class="wing-r">
      <path d="M 660,290 Q 760,160 860,170 Q 820,240 850,290 Q 770,270 720,320 Z" fill="url(#wingMembrane)" stroke="#7f1d1d" stroke-width="4" />
      <path d="M 660,290 L 860,170 M 740,225 L 850,290 M 710,265 L 720,320" stroke="#450a0a" stroke-width="3" />
    </g>

    <!-- Dragon Body & Tail -->
    <path d="M 380,420 Q 420,390 480,360 Q 550,330 630,320 Q 710,310 750,290 Q 780,270 800,290 Q 780,330 720,360 Q 640,390 560,410 Q 480,430 420,470 Q 370,490 350,470 Q 350,440 380,420 Z" fill="url(#dragonSkin)" stroke="#7f1d1d" stroke-width="3" />

    <!-- Dragon Spikes along spine -->
    <polygon points="480,360 495,335 510,355" fill="#fef08a" />
    <polygon points="540,335 555,305 570,330" fill="#fef08a" />
    <polygon points="600,320 615,290 630,318" fill="#fef08a" />
    <polygon points="660,312 675,280 690,310" fill="#fef08a" />
    <polygon points="720,305 732,275 745,300" fill="#fef08a" />

    <!-- Dragon Head & Horns -->
    <g id="dragon-head">
      <path d="M 750,290 Q 780,260 820,275 Q 850,285 870,300 Q 850,320 810,325 Q 775,325 750,290 Z" fill="url(#dragonSkin)" stroke="#7f1d1d" stroke-width="3" />
      <!-- Horns -->
      <path d="M 780,265 Q 810,210 840,195 Q 825,230 805,260 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2" />
      <path d="M 770,275 Q 795,235 815,225 Q 805,250 790,275 Z" fill="#fef9c3" opacity="0.8" />
      <!-- Eye -->
      <circle cx="810" cy="285" r="5" fill="#fef08a" />
      <ellipse cx="810" cy="285" rx="1.5" ry="4" fill="#000" />
      <!-- Jaw & Teeth -->
      <path d="M 825,310 L 850,305 L 835,318 Z" fill="#ffffff" />
    </g>

    <!-- Fiery Breath Beam -->
    <path class="fire-flame" d="M 855,305 Q 940,290 1060,260 Q 1180,230 1260,210 Q 1190,280 1080,330 Q 960,360 855,325 Z" fill="url(#fireBreathGrad)" />

    <!-- Left Wing (Foreground) -->
    <g class="wing-l">
      <path d="M 580,300 Q 640,120 760,110 Q 710,190 735,260 Q 660,230 620,290 Z" fill="url(#wingMembrane)" stroke="#7f1d1d" stroke-width="5" />
      <path d="M 580,300 L 760,110 M 650,180 L 735,260 M 620,230 L 620,290" stroke="#450a0a" stroke-width="4" />
      <!-- Wing Claws -->
      <polygon points="760,110 775,100 765,118" fill="#fef08a" />
    </g>
  </g>

  <!-- Snowfall Particles drifting -->
  <g id="snowflakes">
    ${Array.from({ length: 28 }, (_, i) => {
      const cx = (i * 47) % width;
      const cy = (i * 29) % (height / 2);
      const r = 1.5 + (i % 3);
      const delay = (i * 0.28).toFixed(2);
      const dur = (3.5 + (i % 4) * 0.8).toFixed(2);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" opacity="0.8" style="animation: snowDrift ${dur}s linear infinite -${delay}s;" />`;
    }).join('\n    ')}
  </g>

  <!-- Bottom Glassmorphism Cinematic Title Overlay -->
  <g id="cinematic-overlay" transform="translate(40, ${height - 95})">
    <rect width="${width - 80}" height="70" rx="12" fill="#0f172a" fill-opacity="0.82" stroke="#334155" stroke-width="1.5" />
    <circle cx="32" cy="35" r="16" fill="#ef4444" fill-opacity="0.25" stroke="#ef4444" stroke-width="1.5" />
    <text x="32" y="41" font-size="16" text-anchor="middle" fill="#f87171">🤖</text>
    <text x="60" y="28" font-size="12" font-family="system-ui, sans-serif" font-weight="700" fill="#f87171" letter-spacing="0.5">ANTIGRAVITY AI · KINEMATIK HARAKATLI SAHNA</text>
    <text x="60" y="50" font-size="15" font-family="system-ui, sans-serif" font-weight="600" fill="#f8fafc">"${escapedPrompt}"</text>
  </g>
</svg>`;
  }

  // 2. DETECTIVE / NOIR INVESTIGATION SCENE
  if (isDetective) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="noirSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#020617" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <radialGradient id="lampCone" cx="30%" cy="20%" r="80%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.6" />
      <stop offset="60%" stop-color="#ca8a04" stop-opacity="0.2" />
      <stop offset="100%" stop-color="#000" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    @keyframes rainMotion { 0% { transform: translateY(-40px); } 100% { transform: translateY(${height}px); } }
    @keyframes shadowPulse { 0%, 100% { opacity: 0.85; } 50% { opacity: 0.98; } }
    .rain-line { stroke: rgba(147,197,253,0.35); stroke-width: 1.5; stroke-dasharray: 8 16; animation: rainMotion 0.6s linear infinite; }
  </style>
  <rect width="${width}" height="${height}" fill="url(#noirSky)" />
  <!-- City silhouette -->
  <polygon points="0,${height} 0,380 120,380 120,280 220,280 220,420 340,350 480,350 480,240 600,240 600,450 780,320 920,320 920,260 1060,260 1060,400 1280,370 1280,${height}" fill="#090d16" />
  <!-- Streetlamp & light cone -->
  <polygon points="320,160 120,${height} 580,${height}" fill="url(#lampCone)" />
  <line x1="320" y1="160" x2="320" y2="${height}" stroke="#334155" stroke-width="8" />
  <circle cx="320" cy="160" r="16" fill="#fef08a" />
  <!-- Detective Silhouette -->
  <g transform="translate(360, 340)">
    <circle cx="50" cy="40" r="22" fill="#0f172a" stroke="#475569" stroke-width="3" />
    <!-- Fedora hat -->
    <ellipse cx="50" cy="30" rx="34" ry="7" fill="#1e293b" />
    <path d="M 28,30 Q 50,8 72,30 Z" fill="#0f172a" />
    <!-- Trenchcoat -->
    <path d="M 30,65 L 15,220 L 85,220 L 70,65 Z" fill="#1e293b" stroke="#334155" stroke-width="3" />
    <!-- Flashlight / magnifying beam -->
    <polygon points="70,110 240,160 210,240" fill="rgba(254,240,138,0.25)" />
  </g>
  <!-- Rain -->
  <line x1="100" y1="0" x2="60" y2="${height}" class="rain-line" style="animation-delay: 0.1s;" />
  <line x1="300" y1="0" x2="260" y2="${height}" class="rain-line" style="animation-delay: 0.3s;" />
  <line x1="550" y1="0" x2="510" y2="${height}" class="rain-line" style="animation-delay: 0.2s;" />
  <line x1="800" y1="0" x2="760" y2="${height}" class="rain-line" style="animation-delay: 0.4s;" />
  <line x1="1050" y1="0" x2="1010" y2="${height}" class="rain-line" style="animation-delay: 0.15s;" />
  <!-- Banner -->
  <g transform="translate(40, ${height - 95})">
    <rect width="${width - 80}" height="70" rx="12" fill="#0f172a" fill-opacity="0.85" stroke="#334155" stroke-width="1.5" />
    <circle cx="32" cy="35" r="16" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.5" />
    <text x="32" y="41" font-size="16" text-anchor="middle" fill="#38bdf8">🕵️</text>
    <text x="60" y="28" font-size="12" font-family="system-ui, sans-serif" font-weight="700" fill="#38bdf8">ANTIGRAVITY AI · NOIR DETEKTIV TERGOVI</text>
    <text x="60" y="50" font-size="15" font-family="system-ui, sans-serif" font-weight="600" fill="#f8fafc">"${escapedPrompt}"</text>
  </g>
</svg>`;
  }

  // 3. WARRIOR / HERO / EPIC BATTLE SCENE
  if (isWarrior) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="stormSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#020617" />
      <stop offset="50%" stop-color="#1e1b4b" />
      <stop offset="100%" stop-color="#3b0764" />
    </linearGradient>
    <linearGradient id="capeGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dc2626" />
      <stop offset="100%" stop-color="#7f1d1d" />
    </linearGradient>
    <linearGradient id="swordBlade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="50%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#0284c7" />
    </linearGradient>
  </defs>
  <style>
    @keyframes lightningPulse { 0%, 94%, 98% { opacity: 0; } 95%, 97% { opacity: 0.95; } }
    @keyframes capeWave { 0% { transform: skewY(0deg) scaleX(1); } 50% { transform: skewY(-6deg) scaleX(1.08); } 100% { transform: skewY(0deg) scaleX(1); } }
    @keyframes swordGlow { 0%, 100% { filter: drop-shadow(0 0 6px #38bdf8); } 50% { filter: drop-shadow(0 0 18px #67e8f9); } }
    .lightning { animation: lightningPulse 4s infinite; }
    .cape { animation: capeWave 1.6s ease-in-out infinite; transform-origin: 520px 330px; }
    .sword { animation: swordGlow 1.2s ease-in-out infinite; }
  </style>
  <rect width="${width}" height="${height}" fill="url(#stormSky)" />
  <!-- Lightning bolt -->
  <polyline class="lightning" points="720,0 750,140 730,150 780,260 760,270 820,380" stroke="#fef08a" stroke-width="5" fill="none" />
  <!-- Mountain cliff ledge -->
  <polygon points="0,${height} 380,480 680,440 920,530 1280,490 1280,${height}" fill="#0f172a" stroke="#1e293b" stroke-width="4" />
  <!-- Epic Warrior Character -->
  <g transform="translate(520, 240)">
    <!-- Cape -->
    <path class="cape" d="M 0,90 Q -80,110 -140,240 Q -60,220 0,170 Z" fill="url(#capeGrad)" />
    <!-- Body -->
    <rect x="-16" y="70" width="32" height="90" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3" />
    <!-- Head & Helmet -->
    <circle cx="0" cy="40" r="26" fill="#0f172a" stroke="#fbbf24" stroke-width="3" />
    <path d="M -26,35 L 0,0 L 26,35 Z" fill="#ca8a04" />
    <!-- Arms & Shield -->
    <circle cx="-35" cy="115" r="30" fill="#1e293b" stroke="#ca8a04" stroke-width="4" />
    <!-- Sword Arm -->
    <g class="sword">
      <line x1="20" y1="100" x2="110" y2="40" stroke="#ca8a04" stroke-width="6" />
      <polygon points="105,44 190,-20 180,-10 100,50" fill="url(#swordBlade)" />
    </g>
    <!-- Legs -->
    <line x1="-10" y1="160" x2="-25" y2="240" stroke="#1e293b" stroke-width="12" stroke-linecap="round" />
    <line x1="10" y1="160" x2="35" y2="240" stroke="#1e293b" stroke-width="12" stroke-linecap="round" />
  </g>
  <!-- Banner -->
  <g transform="translate(40, ${height - 95})">
    <rect width="${width - 80}" height="70" rx="12" fill="#0f172a" fill-opacity="0.85" stroke="#334155" stroke-width="1.5" />
    <circle cx="32" cy="35" r="16" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.5" />
    <text x="32" y="41" font-size="16" text-anchor="middle" fill="#fbbf24">⚔️</text>
    <text x="60" y="28" font-size="12" font-family="system-ui, sans-serif" font-weight="700" fill="#fbbf24">ANTIGRAVITY AI · EPIK JANGCHI & QAHRAMON</text>
    <text x="60" y="50" font-size="15" font-family="system-ui, sans-serif" font-weight="600" fill="#f8fafc">"${escapedPrompt}"</text>
  </g>
</svg>`;
  }

  // 4. DEFAULT HIGH-IQ ATMOSPHERIC CINEMATIC SCENE
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="cinematicSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0c1024" />
      <stop offset="50%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fde047" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    @keyframes floatCloud { 0% { transform: translateX(-80px); } 100% { transform: translateX(${width + 100}px); } }
    @keyframes heroFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    .cloud { animation: floatCloud 24s linear infinite; }
    .hero { animation: heroFloat 3s ease-in-out infinite; }
  </style>
  <rect width="${width}" height="${height}" fill="url(#cinematicSky)" />
  <circle cx="240" cy="180" r="120" fill="url(#sunGlow)" />
  <circle cx="240" cy="180" r="50" fill="#fef08a" />
  <!-- Clouds -->
  <g class="cloud" style="animation-duration: 32s;">
    <ellipse cx="100" cy="140" rx="90" ry="30" fill="rgba(255,255,255,0.15)" />
    <ellipse cx="150" cy="130" rx="60" ry="25" fill="rgba(255,255,255,0.2)" />
  </g>
  <!-- Background Hills -->
  <polygon points="0,${height} 0,420 280,360 640,430 980,350 1280,410 1280,${height}" fill="#1e293b" opacity="0.8" />
  <!-- Foreground Terrain -->
  <polygon points="0,${height} 0,520 320,490 720,530 1100,480 1280,510 1280,${height}" fill="url(#groundGrad)" />
  <!-- Two animated Stickman Explorers -->
  <g class="hero" transform="translate(600, 360)">
    <!-- Character 1 -->
    <circle cx="0" cy="30" r="18" fill="#38bdf8" />
    <line x1="0" y1="48" x2="0" y2="110" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" />
    <line x1="0" y1="65" x2="35" y2="90" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" />
    <line x1="0" y1="65" x2="-30" y2="85" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" />
    <line x1="0" y1="110" x2="-20" y2="160" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" />
    <line x1="0" y1="110" x2="20" y2="160" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" />
    <!-- Character 2 -->
    <circle cx="80" cy="35" r="16" fill="#34d399" />
    <line x1="80" y1="51" x2="80" y2="110" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
    <line x1="80" y1="65" x2="110" y2="45" stroke="#34d399" stroke-width="5" stroke-linecap="round" />
    <line x1="80" y1="65" x2="55" y2="85" stroke="#34d399" stroke-width="5" stroke-linecap="round" />
    <line x1="80" y1="110" x2="65" y2="160" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
    <line x1="80" y1="110" x2="95" y2="160" stroke="#34d399" stroke-width="6" stroke-linecap="round" />
  </g>
  <!-- Bottom Banner -->
  <g transform="translate(40, ${height - 95})">
    <rect width="${width - 80}" height="70" rx="12" fill="#0f172a" fill-opacity="0.85" stroke="#334155" stroke-width="1.5" />
    <circle cx="32" cy="35" r="16" fill="#10b981" fill-opacity="0.25" stroke="#10b981" stroke-width="1.5" />
    <text x="32" y="41" font-size="16" text-anchor="middle" fill="#34d399">🤖</text>
    <text x="60" y="28" font-size="12" font-family="system-ui, sans-serif" font-weight="700" fill="#34d399">ANTIGRAVITY AI · KINEMATIK SAHNA</text>
    <text x="60" y="50" font-size="15" font-family="system-ui, sans-serif" font-weight="600" fill="#f8fafc">"${escapedPrompt}"</text>
  </g>
</svg>`;
}

function localBase(value) {
  const url = new URL(value || 'http://127.0.0.1:20128/v1');
  if (!LOOPBACK.has(url.hostname) || !['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error('OmniRoute manzili shu kompyuterda bo‘lishi kerak.');
  url.hostname = url.hostname === 'localhost' ? '127.0.0.1' : url.hostname;
  url.pathname = '/v1';
  return url.href.replace(/\/$/, '');
}

/** Settings for local AI gateway. */
function normalizeOllamaModelId(modelId) {
  if (!modelId || typeof modelId !== 'string') return '';
  const trimmed = modelId.trim();
  if (trimmed === 'hayol-ai') return 'hayol-ai:latest';
  return trimmed;
}

export async function readLocalOmniRouteSettings() {
  const allowedModels = ['hayol-ai:latest', 'hayol-ai', 'qwen2.5-coder:3b', 'qwen2.5:1.5b'];
  return {
    baseUrl: 'http://127.0.0.1:11434/v1',
    apiKey: '',
    preferredModel: 'hayol-ai:latest',
    allowedModels,
  };
}

function jsonResponse(res, status, payload) {
  if (res.destroyed || res.writableEnded) return;
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

function trustedRequest(req) {
  if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress)) return false;
  try {
    const host = new URL(`http://${req.headers.host}`);
    if (!LOOPBACK.has(host.hostname)) return false;
    if (req.headers.origin) {
      const origin = new URL(req.headers.origin);
      if (origin.host !== host.host || origin.protocol !== 'http:') return false;
    }
    return true;
  } catch { return false; }
}

async function readJsonBody(req) {
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 10 * 1024 * 1024) throw new Error('Prompt yoki rasm hajmi juda katta.');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

const serverExhaustedModels = new Map();

function isModelExhaustedServer(modelId) {
  if (!modelId) return false;
  if (modelId.startsWith('kr/')) return true;
  return serverExhaustedModels.has(modelId);
}

function markModelExhaustedServer(modelId, reason = 'Limiti tugagan') {
  if (!modelId) return;
  serverExhaustedModels.set(modelId, { reason, timestamp: Date.now() });
}

function clearModelExhaustedServer(modelId) {
  if (!modelId) return;
  serverExhaustedModels.delete(modelId);
}

export function createAIGatewayMiddleware({ settingsReader = readLocalOmniRouteSettings } = {}) {
  return async (req, res, next) => {
    const path = (req.url || '').split('?')[0];
    if (!path.startsWith('/api/ai/')) return next();
    if (!trustedRequest(req)) return jsonResponse(res, 403, { error: { message: 'Bu ulanish faqat mahalliy dastur uchun.' } });

    // 🤖 Antigravity AI — Direct Pair Programming Agent Task Bridge
    if (path === '/api/ai/agent/task' || path === '/api/ai/agent/prompt') {
      if (req.method === 'GET') {
        try {
          const taskFile = join(process.cwd(), 'agent_user_prompt.json');
          const data = existsSync(taskFile) ? JSON.parse(await readFile(taskFile, 'utf8')) : null;
          return jsonResponse(res, 200, { ok: true, task: data });
        } catch {
          return jsonResponse(res, 200, { ok: true, task: null });
        }
      }

      if (req.method !== 'POST') return jsonResponse(res, 405, { error: { message: 'Faqat POST so‘rovi qabul qilinadi.' } });
      try {
        const body = await readJsonBody(req);
        const prompt = String(body.prompt || '').trim();
        const mode = String(body.mode || 'video').trim();
        const style = String(body.style || 'storybook').trim();
        const width = Number(body.width || 1280);
        const height = Number(body.height || 720);

        const taskData = {
          id: `task_${Date.now()}`,
          timestamp: new Date().toISOString(),
          prompt,
          mode,
          style,
          width,
          height,
          status: 'ready_for_agent',
        };

        // Save to project root so the agent (me) sees the exact user request
        const taskFile = join(process.cwd(), 'agent_user_prompt.json');
        await writeFile(taskFile, JSON.stringify(taskData, null, 2), 'utf8');

        // Synthesize instant living animated cinematic scene
        const generatedSvg = buildAntigravityScene(prompt, width, height, mode === 'video');

        // Save last scene SVG
        try {
          const lastScenePath = join(process.cwd(), 'ovoz', 'last_antigravity_scene.svg');
          await writeFile(lastScenePath, generatedSvg, 'utf8');
        } catch {}

        return jsonResponse(res, 200, {
          ok: true,
          task: taskData,
          svg: generatedSvg,
          message: '🤖 Antigravity AI so‘rovingizni qabul qildi va sahnani yaratdi!',
        });
      } catch (err) {
        return jsonResponse(res, 500, { error: { message: `Antigravity AI xatoligi: ${err.message || err}` } });
      }
    }

    // Video generation endpoint using Python Playwright + FFmpeg
    if (path === '/api/ai/render-video') {
      if (req.method !== 'POST') return jsonResponse(res, 405, { error: { message: 'Faqat POST so‘rovi qabul qilinadi.' } });
      let body;
      try {
        body = await readJsonBody(req);
        if (!body.svg || typeof body.svg !== 'string') throw new Error('SVG kodi kerak.');
      } catch (err) {
        return jsonResponse(res, 400, { error: { message: err.message || 'Noto‘g‘ri so‘rov formati.' } });
      }

      const tempSvg = join(tmpdir(), `hayol_${randomUUID()}.svg`);
      const tempMp4 = join(tmpdir(), `hayol_${randomUUID()}.mp4`);
      const scriptPath = join(process.cwd(), 'story-video', 'render_scene.py');

      const args = [
        scriptPath,
        '--input', tempSvg,
        '--output', tempMp4,
        '--duration', String(body.duration || 5.0),
        '--fps', String(body.fps || 24),
        '--width', String(body.width || 1280),
        '--height', String(body.height || 720),
      ];
      if (body.text && typeof body.text === 'string' && body.text.trim()) {
        args.push('--text', body.text.trim());
      }

      try {
        await writeFile(tempSvg, body.svg, 'utf8');
        await execFileAsync('python', args, { timeout: 180000 });
        const videoBuffer = await readFile(tempMp4);
        res.writeHead(200, {
          'Content-Type': 'video/mp4',
          'Content-Length': videoBuffer.length,
          'Content-Disposition': 'attachment; filename="sahna.mp4"',
          'Cache-Control': 'no-store',
        });
        res.end(videoBuffer);
      } catch (error) {
        console.error('[render-video error]', error);
        jsonResponse(res, 500, { error: { message: `Video yaratishda xatolik yuz berdi: ${error.message || error}` } });
      } finally {
        unlink(tempSvg).catch(() => {});
        unlink(tempMp4).catch(() => {});
      }
      return;
    }

    // Video Movie Export Status
    if (path === '/api/ai/movie/status') {
      const moviePath = join(process.cwd(), 'idaho_investigation_full_movie.mp4');
      let exists = false;
      let sizeMb = '0';
      try {
        const stats = await stat(moviePath);
        exists = true;
        sizeMb = (stats.size / (1024 * 1024)).toFixed(2);
      } catch {}
      return jsonResponse(res, 200, { ok: true, exists, sizeMb, isRendering: Boolean(global.__isMovieRendering) });
    }

    // Video Movie Export Trigger
    if (path === '/api/ai/movie/export') {
      if (global.__isMovieRendering) {
        return jsonResponse(res, 200, { ok: true, status: 'rendering', message: 'Video hozir render qilinmoqda...' });
      }
      global.__isMovieRendering = true;
      const scriptPath = join(process.cwd(), 'scripts', 'render_youtube_movie.mjs');
      execFile('node', [scriptPath], (err) => {
        global.__isMovieRendering = false;
        if (err) {
          console.error('[Movie Export Error]', err);
        } else {
          console.log('[Movie Export Finished Successfully]');
        }
      });
      return jsonResponse(res, 200, { ok: true, status: 'started', message: 'Video render qilish boshlandi!' });
    }

    // Video Movie Download
    if (path === '/api/ai/movie/download') {
      const moviePath = join(process.cwd(), 'idaho_investigation_full_movie.mp4');
      try {
        const videoBuffer = await readFile(moviePath);
        res.writeHead(200, {
          'Content-Type': 'video/mp4',
          'Content-Length': videoBuffer.length,
          'Content-Disposition': 'attachment; filename="idaho_investigation_full_movie.mp4"'
        });
        res.end(videoBuffer);
      } catch (err) {
        return jsonResponse(res, 404, { error: { message: 'Video fayli hali topilmadi yoki tayyorlanmadi.' } });
      }
      return;
    }

    // ------------------------------------------------------------------------
    // WATTS FAMILY 10-MINUTE INVESTIGATION MOVIE ROUTES
    // ------------------------------------------------------------------------
    if (path === '/api/ai/watts/status') {
      const moviePath = join(process.cwd(), 'watts_investigation_10min.mp4');
      let exists = false;
      let sizeMb = '0';
      try {
        const stats = await stat(moviePath);
        exists = true;
        sizeMb = (stats.size / (1024 * 1024)).toFixed(2);
      } catch {}
      return jsonResponse(res, 200, { ok: true, exists, sizeMb, isRendering: Boolean(global.__isWattsRendering) });
    }

    if (path === '/api/ai/watts/export') {
      if (global.__isWattsRendering) {
        return jsonResponse(res, 200, { ok: true, status: 'rendering', message: '10 daqiqalik video hozir render qilinmoqda...' });
      }
      global.__isWattsRendering = true;
      const scriptPath = join(process.cwd(), 'scripts', 'render_watts_movie.mjs');
      execFile('node', [scriptPath], (err) => {
        global.__isWattsRendering = false;
        if (err) {
          console.error('[Watts Export Error]', err);
        } else {
          console.log('[Watts Export Finished Successfully]');
        }
      });
      return jsonResponse(res, 200, { ok: true, status: 'started', message: '10 daqiqalik video yaratish orqa fonda boshlandi.' });
    }

    if (path === '/api/ai/watts/download') {
      const moviePath = join(process.cwd(), 'watts_investigation_10min.mp4');
      try {
        const videoBuffer = await readFile(moviePath);
        res.writeHead(200, {
          'Content-Type': 'video/mp4',
          'Content-Length': videoBuffer.length,
          'Content-Disposition': 'attachment; filename="watts_investigation_10min.mp4"'
        });
        res.end(videoBuffer);
      } catch (err) {
        return jsonResponse(res, 404, { error: { message: '10 daqiqalik video fayli hali topilmadi yoki tayyorlanmadi.' } });
      }
      return;
    }

    // Available TTS engines endpoint (Microsoft Edge Neural)
    if (path === '/api/ai/tts/engines') {
      return jsonResponse(res, 200, {
        ok: true,
        engines: [
          {
            id: 'edge',
            name: '⚡ Microsoft Edge Neural (Tezkor Onlayn)',
            isLocal: false,
            available: true,
            desc: 'Tezkor bulutli neyron ovozlar (Adam ElevenLabs, Madina, Sardor va boshqalar).'
          }
        ],
        defaultEngine: 'edge'
      });
    }

    // Microsoft TTS voices and metadata endpoint
    if (path === '/api/ai/tts/voices') {
      const voices = [
        { id: 'adam', name: 'Adam (ElevenLabs)', code: 'en-US-BrianNeural', desc: '🌟 ASOSIY HIKOYACHI — Jonli, samimiy va do‘stona (Engaging, Friendly & Bright)', lang: 'en-US', gender: 'male', sampleUrl: '/audio/adam_engaging_narrator.mp3' },
        { id: '1', name: 'Ava', code: 'en-US-AvaNeural', desc: '🌟 Eng jonli ayol ovozi (Expressive, Caring, Natural)', lang: 'en-US', gender: 'female' },
        { id: '2', name: 'Andrew', code: 'en-US-AndrewNeural', desc: '🌟 Issiq va ishonchli erkak (Warm, Authentic, Confident)', lang: 'en-US', gender: 'male' },
        { id: '3', name: 'Emma', code: 'en-US-EmmaNeural', desc: 'Quvnoq va jonli ayol (Cheerful, Animated)', lang: 'en-US', gender: 'female' },
        { id: '4', name: 'Brian', code: 'en-US-BrianNeural', desc: 'Samimiy va do‘stona erkak (Casual, Friendly)', lang: 'en-US', gender: 'male' },
        { id: '5', name: 'Ana', code: 'en-US-AnaNeural', desc: 'Talaba qiz (Yosh qiz - Cute student)', lang: 'en-US', gender: 'female' },
        { id: '6', name: 'Eric', code: 'en-US-EricNeural', desc: 'Talaba yigit (Yosh yigit - Student)', lang: 'en-US', gender: 'male' },
        { id: '7', name: 'Christopher', code: 'en-US-ChristopherNeural', desc: 'Hikoyachi / Detektiv (Jiddiy erkak - Storyteller)', lang: 'en-US', gender: 'male' },
        { id: '8', name: 'Guy', code: 'en-US-GuyNeural', desc: 'Ehtirosli erkak ovozi (Passionate)', lang: 'en-US', gender: 'male' },
        { id: '9', name: 'Jenny', code: 'en-US-JennyNeural', desc: 'Standart do‘stona ayol (Friendly, Soft)', lang: 'en-US', gender: 'female' },
        { id: '10', name: 'Aria', code: 'en-US-AriaNeural', desc: 'Pozitiv va yoqimli ayol (Positive, Confident)', lang: 'en-US', gender: 'female' },
        { id: '11', name: 'Roger', code: 'en-US-RogerNeural', desc: 'Bosiq hikoyachi / Qariya (Older Male - Calm)', lang: 'en-US', gender: 'male' },
        { id: '12', name: 'Michelle', code: 'en-US-MichelleNeural', desc: 'Rasmiy ayol / Ekspert (Professional)', lang: 'en-US', gender: 'female' },
        { id: '13', name: 'Steffan', code: 'en-US-SteffanNeural', desc: 'Dramatik / Sirli erkak (Dramatic, Dark)', lang: 'en-US', gender: 'male' },
        { id: '14', name: 'Madina', code: 'uz-UZ-MadinaNeural', desc: '🇺🇿 O‘zbek ayol ovozi (Uzbek Female)', lang: 'uz-UZ', gender: 'female' },
        { id: '15', name: 'Sardor', code: 'uz-UZ-SardorNeural', desc: '🇺🇿 O‘zbek erkak ovozi (Uzbek Male)', lang: 'uz-UZ', gender: 'male' },
      ];
      return jsonResponse(res, 200, { ok: true, voices });
    }

    // Read current text from chapter.txt
    if (path === '/api/ai/tts/chapter') {
      try {
        const chapterPath = join(process.cwd(), 'tts', 'chapter.txt');
        const text = await readFile(chapterPath, 'utf8');
        return jsonResponse(res, 200, { ok: true, text });
      } catch (err) {
        return jsonResponse(res, 200, { ok: true, text: '' });
      }
    }

    // Text-to-Speech (TTS) synthesizer endpoint (Microsoft Edge Neural)
    if (path === '/api/ai/tts') {
      if (req.method !== 'POST') return jsonResponse(res, 405, { error: { message: 'Faqat POST so‘rovi qabul qilinadi.' } });
      let body;
      try {
        body = await readJsonBody(req);
        if (!body.text || typeof body.text !== 'string' || !body.text.trim()) {
          throw new Error('Matn kiritilmadi.');
        }
      } catch (err) {
        return jsonResponse(res, 400, { error: { message: err.message || 'Noto‘g‘ri so‘rov formati.' } });
      }

      const voice = String(body.voice || 'adam').trim();
      const tempTxt = join(tmpdir(), `hayol_tts_in_${randomUUID()}.txt`);

      try {
        await writeFile(tempTxt, body.text.trim(), 'utf8');
        // Also keep tts/chapter.txt updated for convenience
        try {
          const chapterPath = join(process.cwd(), 'tts', 'chapter.txt');
          await writeFile(chapterPath, body.text.trim(), 'utf8');
        } catch {}

        // ⚡ Microsoft Edge Neural TTS
        const rate = String(body.rate || '+0%').trim();
        const pitch = String(body.pitch || '+0Hz').trim();
        const volume = String(body.volume || '+0%').trim();
        const emotion = body.emotion ? String(body.emotion).trim() : '';
        const tempMp3 = join(tmpdir(), `hayol_tts_out_${randomUUID()}.mp3`);
        const scriptPath = join(process.cwd(), 'tts', 'tts_engine.py');

        const args = [
          scriptPath,
          voice,
          '--file', tempTxt,
          `--rate=${rate}`,
          `--pitch=${pitch}`,
          `--volume=${volume}`,
          '--out', tempMp3,
          '--no-play',
        ];
        if (emotion) {
          args.push('--emotion', emotion);
        }

        await execFileAsync('python', args, { timeout: 60000 });
        const audioBuffer = await readFile(tempMp3);

        // Also copy to ovoz/output.mp3 in the project directory
        try {
          const mainOutput = join(process.cwd(), 'ovoz', 'output.mp3');
          await writeFile(mainOutput, audioBuffer);
        } catch {}

        res.writeHead(200, {
          'Content-Type': 'audio/mpeg',
          'Content-Length': audioBuffer.length,
          'Content-Disposition': 'inline; filename="speech.mp3"',
          'Cache-Control': 'no-store',
        });
        res.end(audioBuffer);
        unlink(tempMp3).catch(() => {});
      } catch (error) {
        console.error('[tts error]', error);
        jsonResponse(res, 500, { error: { message: `Ovoz yaratishda xatolik yuz berdi: ${error.message || error}` } });
      } finally {
        unlink(tempTxt).catch(() => {});
      }
      return;
    }

    const isConfig = path === '/api/ai/config';
    const isModels = path === '/api/ai/omniroute/v1/models' || path === '/api/ai/v1/models' || path === '/api/ai/proxy/v1/models';
    const isChat = path === '/api/ai/omniroute/v1/chat/completions' || path === '/api/ai/v1/chat/completions' || path === '/api/ai/proxy/v1/chat/completions';
    if (!isConfig && !isModels && !isChat) return jsonResponse(res, 404, { error: { message: 'AI endpoint topilmadi.' } });
    if (req.method !== (isChat ? 'POST' : 'GET')) return jsonResponse(res, 405, { error: { message: 'HTTP usuli qo‘llab-quvvatlanmaydi.' } });

    let config;
    try { config = await settingsReader(); localBase(config.baseUrl); }
    catch { return jsonResponse(res, 503, { error: { message: 'Mahalliy OmniRoute sozlamalarini o‘qib bo‘lmadi.' } }); }
    const allowedModels = new Set(config.allowedModels || [config.preferredModel || FALLBACK_MODEL]);
    if (isConfig) {
      const exhausted = [...allowedModels].filter(isModelExhaustedServer);
      return jsonResponse(res, 200, {
        omniroute: {
          baseUrl: '/api/ai/omniroute/v1',
          preferredModel: config.preferredModel,
          allowedModels: [...allowedModels],
          exhaustedModels: exhausted,
          credentialsAvailable: !!config.apiKey || (config.baseUrl || '').includes('11434'),
        },
      });
    }

    const isOllamaBackend = (config.baseUrl || '').includes('11434');
    const suppliedAuth = typeof req.headers.authorization === 'string' ? req.headers.authorization : '';
    const apiKey = suppliedAuth.startsWith('Bearer ') ? suppliedAuth.slice(7).trim() : config.apiKey;
    if (!apiKey && !isOllamaBackend) return jsonResponse(res, 503, { error: { message: 'OmniRoute kaliti topilmadi. Terminaldagi Claude ulanishini sozlang yoki AI sozlamalarida kalit kiriting.' } });
    let body;
    let originalRequestedModel = '';
    if (isChat) {
      if (!(req.headers['content-type'] || '').startsWith('application/json')) return jsonResponse(res, 415, { error: { message: 'JSON so‘rov kerak.' } });
      try {
        body = await readJsonBody(req);
        if (typeof body.model !== 'string' || !body.model.trim() || !Array.isArray(body.messages) || body.stream === true) throw new Error('Model va xabarlar kerak.');
      } catch { return jsonResponse(res, 400, { error: { message: 'AI so‘rovi formati noto‘g‘ri.' } }); }
      body.model = normalizeOllamaModelId(body.model);
      if (!allowedModels.has(body.model)) {
        body.model = config.preferredModel || 'hayol-ai:latest';
      }

      originalRequestedModel = body.model;

      // If user directly requests an exhausted model (e.g. kiro models whose credits/limit ended)
      if (isModelExhaustedServer(originalRequestedModel)) {
        return jsonResponse(res, 429, {
          error: {
            message: `Tanlangan modelning (${originalRequestedModel}) limiti tugagan. Iltimos, ro‘yxatdagi yashil (🟢) faol modelni tanlang.`,
          },
        });
      }

      // If client requests Claude Sonnet, use no-think to prevent reasoning tokens from exhausting the SVG budget:
      if (body.model === 'antigravity/claude-sonnet-4-6') {
        body.model = 'no-think/antigravity/claude-sonnet-4-6';
      }
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 180000);
    const cancel = () => { if (!res.writableEnded) controller.abort(); };
    req.on('aborted', cancel);
    res.on('close', cancel);
    try {
      const response = await fetch(`${localBase(config.baseUrl)}/${isChat ? 'chat/completions' : 'models'}`, {
        method: req.method,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
          'x-omniroute-no-memory': 'true',
        },
        ...(isChat ? { body: JSON.stringify(body) } : {}),
        signal: controller.signal,
      });
      let payload = await response.text();
      if (isModels && response.ok) {
        const catalog = JSON.parse(payload);
        const models = catalog.data || [];
        const existingIds = new Set(models.map((m) => m.id));
        const filtered = models.filter((model) => allowedModels.has(model.id) && (!Array.isArray(model.output_modalities) || model.output_modalities.includes('text')));

        // Ensure CLI models (including those whose limit has expired) are present in catalog:
        for (const modelId of allowedModels) {
          if (!existingIds.has(modelId)) {
            filtered.push({
              id: modelId,
              name: modelId,
              owned_by: modelId.startsWith('kr/') ? 'kiro' : 'terminal',
            });
          }
        }

        catalog.data = filtered.map((model) => {
          const isExhausted = isModelExhaustedServer(model.id);
          return {
            ...model,
            is_exhausted: isExhausted,
            exhausted_reason: isExhausted ? 'Limiti tugagan' : undefined,
          };
        });
        payload = JSON.stringify(catalog);
      } else if (isChat) {
        if (!response.ok) {
          const lower = payload.toLowerCase();
          if (response.status === 429 || response.status === 402 || lower.includes('rate limit') || lower.includes('insufficient_quota') || lower.includes('limit') || lower.includes('kredit')) {
            markModelExhaustedServer(originalRequestedModel, 'Limiti tugagan');
          }
        } else {
          clearModelExhaustedServer(originalRequestedModel);
        }
      }
      if (apiKey) {
        payload = payload.replaceAll(apiKey, '[redacted]');
      }
      if (!res.destroyed && !res.writableEnded) {
        const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
        for (const header of ['x-omniroute-decision', 'x-omniroute-request-id']) {
          const value = response.headers.get(header);
          if (value) headers[header] = value;
        }
        res.writeHead(response.status, headers);
        res.end(payload);
      }
    } catch (error) {
      jsonResponse(res, error.name === 'AbortError' ? 504 : 502, { error: { message: error.name === 'AbortError' ? 'OmniRoute javobi kutilayotganda vaqt tugadi yoki so‘rov bekor qilindi.' : 'OmniRoute ga ulanish imkoni bo‘lmadi. Server 20128 portida ishlayotganini tekshiring.' } });
    } finally {
      clearTimeout(timer);
      req.off('aborted', cancel);
      res.off('close', cancel);
    }
  };
}

export function aiGatewayPlugin() {
  return {
    name: 'hayol-local-ai-gateway',
    configureServer(server) { server.middlewares.use(createAIGatewayMiddleware()); },
    configurePreviewServer(server) { server.middlewares.use(createAIGatewayMiddleware()); },
  };
}
