// ============================================================================
// 1-MINUTE (60s) MULTI-SCENE EPIC STORY MOVIE GENERATOR
// Combines: President Trump, Police Officer, Noir Detective, Taxi Driver,
// Daydi, Scientist, Chef, Warrior, and Dragon into an incredible 5-act animated movie!
// ============================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { getTaxiDriverMarkup } from '../src/characters/taxiDriver';
import { getDaydiMarkup } from '../src/characters/daydi';
import { getPoliceOfficerMarkup } from '../src/characters/policeOfficer';
import { getNoirDetectiveMarkup } from '../src/characters/noirDetective';
import { getTrumpMarkup } from '../src/characters/trump';
import { getChefMarkup } from '../src/characters/chef';
import { getRiggedWarriorMarkup, getRiggedDragonMarkup } from '../src/characters/riggedCharacters';
import { SCIENTIST_DEFAULT_CONFIG } from '../src/characters/scientist';
import { getUniversalCharacterMarkup } from '../src/characters/universalCharacter';

const OUTPUT_DIR = path.resolve(__dirname, 'scenes');
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function getScientistSvg(prefix = 'sci_'): string {
  return getUniversalCharacterMarkup({
    ...SCIENTIST_DEFAULT_CONFIG,
    idPrefix: prefix,
  });
}

// ----------------------------------------------------------------------------
// COMMON STYLES & WRAPPER
// ----------------------------------------------------------------------------
function wrapSceneHtml(title: string, svgContent: string, subtitleText: string, duration = 12.0): string {
  return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #000;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: 'Outfit', 'Inter', system-ui, sans-serif;
    }
    .stage {
      width: 1280px;
      height: 720px;
      position: relative;
      overflow: hidden;
      background: #000;
    }
    .stage > svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .subtitle-bar {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      width: 90%;
      max-width: 1100px;
      background: rgba(10, 15, 30, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      padding: 12px 24px;
      text-align: center;
      color: #ffffff;
      font-size: 20px;
      font-weight: 600;
      line-height: 1.4;
      box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(251, 191, 36, 0.2);
      backdrop-filter: blur(8px);
      z-index: 100;
      letter-spacing: 0.3px;
    }
    .scene-badge {
      position: absolute;
      top: 20px;
      left: 24px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(251, 191, 36, 0.4);
      color: #fbbf24;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      z-index: 100;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .scene-timer {
      position: absolute;
      top: 20px;
      right: 24px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #f8fafc;
      padding: 6px 14px;
      border-radius: 8px;
      font-size: 14px;
      font-family: monospace;
      font-weight: 700;
      z-index: 100;
    }
  </style>
</head>
<body>
  <div class="stage">
    <div class="scene-badge">🎬 ${title}</div>
    <div class="scene-timer">${duration.toFixed(1)}s</div>
    ${svgContent}
    <div class="subtitle-bar">${subtitleText}</div>
  </div>
</body>
</html>`;
}

// ============================================================================
// SCENE 1: TUNGI MEGAPOLIS VA SIRLI XARITA (00:00 - 00:12)
// Taxi Driver holding coffee & spinning keys + Daydi finding glowing map scroll!
// ============================================================================
function buildScene1(): string {
  const taxiDriverSvg = getTaxiDriverMarkup('s1_taxi_');
  const daydiSvg = getDaydiMarkup('s1_daydi_');

  const svg = `<svg viewBox="0 0 1280 720" width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Night City Sky -->
      <linearGradient id="s1_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#050814"/>
        <stop offset="60%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#1e1b4b"/>
      </linearGradient>

      <!-- Street Light Glow -->
      <radialGradient id="s1_lampGlow" cx="0.5" cy="0" r="0.8">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.85"/>
        <stop offset="40%" stop-color="#fde047" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>

      <!-- Taxi Headlight Beam -->
      <linearGradient id="s1_headlight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
      </linearGradient>

      <!-- Golden Map Scroll Glow -->
      <radialGradient id="s1_mapGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
        <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#d97706" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <style>
      @keyframes s1_star_twinkle { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
      @keyframes s1_window_flicker { 0%, 100% { opacity: 0.85; } 45% { opacity: 0.4; } 55% { opacity: 0.95; } }
      @keyframes s1_coffee_steam { 0% { transform: translateY(0) scaleX(1); opacity: 0.7; } 100% { transform: translateY(-30px) scaleX(1.8); opacity: 0; } }
      @keyframes s1_taxi_key_spin { 0% { transform: rotate(0deg); } 50% { transform: rotate(180deg); } 100% { transform: rotate(360deg); } }
      @keyframes s1_map_pulse { 0%, 100% { transform: scale(1); filter: drop-shadow(0 0 10px #fbbf24); } 50% { transform: scale(1.12); filter: drop-shadow(0 0 25px #f59e0b); } }
      @keyframes s1_daydi_sway { 0%, 100% { transform: translate(780px, 510px) rotate(-1deg); } 50% { transform: translate(780px, 506px) rotate(1.5deg); } }
      @keyframes s1_taxi_idle { 0%, 100% { transform: translate(370px, 500px) rotate(0deg); } 50% { transform: translate(370px, 497px) rotate(0.8deg); } }
      @keyframes s1_camera_drift { 0% { transform: scale(1) translate(0, 0); } 100% { transform: scale(1.04) translate(-15px, -5px); } }

      .s1-cam { animation: s1_camera_drift 12s ease-in-out infinite alternate; }
      .s1-star { animation: s1_star_twinkle 3s ease-in-out infinite alternate; }
      .s1-win { animation: s1_window_flicker 4s ease-in-out infinite; }
      .s1-steam { animation: s1_coffee_steam 2.2s ease-out infinite; }
      .s1-key { transform-origin: 0 0; animation: s1_taxi_key_spin 2.5s linear infinite; }
      .s1-map { transform-origin: center; animation: s1_map_pulse 2s ease-in-out infinite; }
      .s1-taxi-char { animation: s1_taxi_idle 3.5s ease-in-out infinite; }
      .s1-daydi-char { animation: s1_daydi_sway 4s ease-in-out infinite; }
    </style>

    <g class="s1-cam">
      <!-- 1. Sky & Celestial -->
      <rect width="1280" height="720" fill="url(#s1_sky)"/>
      <circle cx="1060" cy="110" r="50" fill="#f8fafc" opacity="0.95"/>
      <circle cx="1040" cy="100" r="45" fill="#0f172a" opacity="0.2"/>
      <g fill="#ffffff">
        <circle class="s1-star" cx="120" cy="70" r="2"/>
        <circle class="s1-star" cx="280" cy="120" r="1.5" style="animation-delay: -1s;"/>
        <circle class="s1-star" cx="450" cy="60" r="2.5" style="animation-delay: -2s;"/>
        <circle class="s1-star" cx="620" cy="140" r="1.8" style="animation-delay: -0.5s;"/>
        <circle class="s1-star" cx="800" cy="80" r="2" style="animation-delay: -1.7s;"/>
        <circle class="s1-star" cx="950" cy="150" r="1.5"/>
        <circle class="s1-star" cx="1180" cy="65" r="2.2" style="animation-delay: -1.2s;"/>
      </g>

      <!-- 2. Skyline Silhouette Buildings -->
      <g fill="#0b1120">
        <rect x="40" y="240" width="130" height="380"/>
        <rect x="190" y="160" width="160" height="460"/>
        <rect x="370" y="280" width="110" height="340"/>
        <rect x="500" y="190" width="180" height="430"/>
        <rect x="700" y="220" width="140" height="400"/>
        <rect x="860" y="150" width="170" height="470"/>
        <rect x="1050" y="250" width="190" height="370"/>
      </g>

      <!-- Windows Grids -->
      <g fill="#fde047" opacity="0.8" class="s1-win">
        <rect x="60" y="270" width="10" height="14" rx="1"/>
        <rect x="90" y="270" width="10" height="14" rx="1"/>
        <rect x="120" y="270" width="10" height="14" rx="1"/>
        <rect x="60" y="310" width="10" height="14" rx="1"/>
        <rect x="90" y="350" width="10" height="14" rx="1"/>
        <rect x="220" y="200" width="14" height="18" rx="2"/>
        <rect x="250" y="200" width="14" height="18" rx="2"/>
        <rect x="280" y="200" width="14" height="18" rx="2"/>
        <rect x="220" y="240" width="14" height="18" rx="2"/>
        <rect x="280" y="240" width="14" height="18" rx="2"/>
        <rect x="540" y="230" width="12" height="16" rx="1"/>
        <rect x="580" y="230" width="12" height="16" rx="1"/>
        <rect x="620" y="230" width="12" height="16" rx="1"/>
        <rect x="730" y="260" width="12" height="16" rx="1"/>
        <rect x="770" y="260" width="12" height="16" rx="1"/>
        <rect x="890" y="190" width="14" height="18" rx="2"/>
        <rect x="930" y="190" width="14" height="18" rx="2"/>
        <rect x="970" y="190" width="14" height="18" rx="2"/>
      </g>

      <!-- 3. Street Ground & Sidewalk -->
      <rect x="0" y="550" width="1280" height="170" fill="#0f172a"/>
      <rect x="0" y="540" width="1280" height="16" fill="#334155"/>
      <line x1="0" y1="640" x2="1280" y2="640" stroke="#facc15" stroke-width="4" stroke-dasharray="40,25"/>

      <!-- 4. Street Lamp Post -->
      <g transform="translate(680, 260)">
        <path d="M0,290 L0,30 Q0,0 35,0 L50,0" stroke="#1e293b" stroke-width="8" fill="none"/>
        <path d="M40,-5 L60,-5 L55,15 L45,15 Z" fill="#334155"/>
        <ellipse cx="50" cy="15" rx="8" ry="3" fill="#fef08a"/>
        <!-- Lamp light cone -->
        <polygon points="50,15 -120,300 220,300" fill="url(#s1_lampGlow)" opacity="0.6"/>
      </g>

      <!-- 5. Yellow New York Taxi Cab (Parked) -->
      <g transform="translate(60, 430)">
        <!-- Headlight Beam -->
        <polygon points="260,110 520,70 520,170" fill="url(#s1_headlight)"/>
        <!-- Car Body -->
        <path d="M20,110 L50,60 L180,60 L240,90 L270,110 L270,140 L10,140 L10,110 Z" fill="#eab308" stroke="#a16207" stroke-width="3"/>
        <!-- Windows -->
        <polygon points="60,68 115,68 115,95 55,95" fill="#38bdf8" opacity="0.75"/>
        <polygon points="125,68 175,68 215,95 125,95" fill="#38bdf8" opacity="0.75"/>
        <!-- Roof "TAXI" Sign -->
        <rect x="100" y="45" width="40" height="15" rx="3" fill="#ffffff" stroke="#eab308" stroke-width="2"/>
        <text x="120" y="56" font-size="9" font-family="sans-serif" font-weight="900" fill="#000000" text-anchor="middle">TAXI</text>
        <!-- Checkerboard Stripe -->
        <g fill="#000000">
          <rect x="20" y="105" width="10" height="5"/>
          <rect x="40" y="105" width="10" height="5"/>
          <rect x="60" y="105" width="10" height="5"/>
          <rect x="80" y="105" width="10" height="5"/>
          <rect x="100" y="105" width="10" height="5"/>
          <rect x="120" y="105" width="10" height="5"/>
          <rect x="140" y="105" width="10" height="5"/>
          <rect x="160" y="105" width="10" height="5"/>
          <rect x="180" y="105" width="10" height="5"/>
          <rect x="200" y="105" width="10" height="5"/>
          <rect x="220" y="105" width="10" height="5"/>
          <rect x="240" y="105" width="10" height="5"/>
        </g>
        <!-- Wheels -->
        <circle cx="65" cy="140" r="24" fill="#09090b" stroke="#27272a" stroke-width="3"/>
        <circle cx="65" cy="140" r="10" fill="#94a3b8"/>
        <circle cx="215" cy="140" r="24" fill="#09090b" stroke="#27272a" stroke-width="3"/>
        <circle cx="215" cy="140" r="10" fill="#94a3b8"/>
        <!-- Headlight Bulb -->
        <circle cx="265" cy="115" r="7" fill="#fef08a"/>
      </g>

      <!-- 6. CHARACTER 1: TAXI HAYDOVCHISI (Standing by cab) -->
      <g class="s1-taxi-char" transform="translate(370, 500) scale(0.95)">
        ${taxiDriverSvg}
        <!-- Steam from Coffee Cup -->
        <path class="s1-steam" d="M-22,-45 Q-26,-65 -22,-85" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.6"/>
        <path class="s1-steam" d="M-18,-45 Q-14,-65 -18,-85" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.5" style="animation-delay: -1s;"/>
      </g>

      <!-- 7. PROP: GLOWING ANCIENT MAP SCROLL ON PAVEMENT -->
      <g class="s1-map" transform="translate(720, 540)">
        <circle cx="0" cy="0" r="35" fill="url(#s1_mapGlow)"/>
        <!-- Scroll Body -->
        <rect x="-18" y="-7" width="36" height="14" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <path d="M-16,-3 Q0,-6 16,-3" stroke="#b45309" stroke-width="1.2" fill="none"/>
        <path d="M-16,3 Q0,6 16,3" stroke="#b45309" stroke-width="1.2" fill="none"/>
        <!-- Red Wax Seal with Dragon Crest -->
        <circle cx="0" cy="0" r="5" fill="#dc2626"/>
        <polygon points="0,-3 1.5,-1 3,1 0,3 -3,1 -1.5,-1" fill="#fbbf24"/>
      </g>

      <!-- 8. CHARACTER 2: DAYDI (Walking toward the scroll) -->
      <g class="s1-daydi-char" transform="translate(800, 510) scale(0.95)">
        ${daydiSvg}
      </g>
    </g>
  </svg>`;

  return wrapSceneHtml(
    '1-Qism: Tungi Megapolis va Sirli Xarita',
    svg,
    'Tungi megapolis shahrida taksi haydovchisi mijoz kutayotganda, ko‘chada yurgan donishmand daydi kutilmaganda yerda yotgan sirli xaritani topib oldi!',
    12.0
  );
}

// ============================================================================
// SCENE 2: SHAHAR CHORRAHASI — POLITSIYA VA DETEKTIV (00:12 - 00:24)
// Police Officer halting traffic & Noir Detective opening dossier & badge!
// ============================================================================
function buildScene2(): string {
  const policeSvg = getPoliceOfficerMarkup('s2_police_');
  const noirSvg = getNoirDetectiveMarkup('s2_noir_');

  const svg = `<svg viewBox="0 0 1280 720" width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Night City Crossroad -->
      <linearGradient id="s2_bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#020617"/>
        <stop offset="50%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>

      <!-- Red Police Strobe -->
      <radialGradient id="s2_redStrobe" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#ef4444" stop-opacity="0.95"/>
        <stop offset="40%" stop-color="#dc2626" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#991b1b" stop-opacity="0"/>
      </radialGradient>

      <!-- Blue Police Strobe -->
      <radialGradient id="s2_blueStrobe" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.95"/>
        <stop offset="40%" stop-color="#0284c7" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <style>
      @keyframes s2_red_flash { 0%, 100% { opacity: 0.1; } 50% { opacity: 0.9; } }
      @keyframes s2_blue_flash { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.1; } }
      @keyframes s2_police_command { 0%, 100% { transform: translate(450px, 490px) rotate(-1deg); } 50% { transform: translate(450px, 485px) rotate(1deg); } }
      @keyframes s2_noir_investigate { 0%, 100% { transform: translate(820px, 490px) rotate(1deg); } 50% { transform: translate(820px, 486px) rotate(-1deg); } }
      @keyframes s2_badge_glint { 0%, 100% { opacity: 0.2; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.3); } }
      @keyframes s2_camera_push { 0% { transform: scale(1); } 100% { transform: scale(1.06); } }

      .s2-cam { animation: s2_camera_push 12s ease-in-out infinite alternate; }
      .s2-strobe-r { animation: s2_red_flash 0.8s infinite; }
      .s2-strobe-b { animation: s2_blue_flash 0.8s infinite; }
      .s2-cop { animation: s2_police_command 3s ease-in-out infinite; }
      .s2-det { animation: s2_noir_investigate 3.2s ease-in-out infinite; }
      .s2-glint { transform-origin: center; animation: s2_badge_glint 2s ease-in-out infinite; }
    </style>

    <g class="s2-cam">
      <rect width="1280" height="720" fill="url(#s2_bg)"/>

      <!-- Police Beacon Strobes across background -->
      <circle class="s2-strobe-r" cx="250" cy="300" r="420" fill="url(#s2_redStrobe)"/>
      <circle class="s2-strobe-b" cx="1020" cy="300" r="420" fill="url(#s2_blueStrobe)"/>

      <!-- Precinct Walls & Crossroad Buildings -->
      <g fill="#0b1120">
        <rect x="0" y="100" width="300" height="480"/>
        <rect x="980" y="120" width="300" height="460"/>
        <rect x="300" y="220" width="680" height="360" fill="#0f172a"/>
      </g>
      <!-- Neon Police Sign -->
      <g transform="translate(640, 200)">
        <rect x="-140" y="-20" width="280" height="40" rx="8" fill="#090d16" stroke="#38bdf8" stroke-width="2"/>
        <text x="0" y="6" font-size="20" font-family="sans-serif" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">POLICE PRECINCT</text>
      </g>

      <!-- Road & Barrier Tape -->
      <rect x="0" y="550" width="1280" height="170" fill="#090d16"/>
      <line x1="0" y1="550" x2="1280" y2="550" stroke="#f8fafc" stroke-width="6"/>

      <!-- Police Barricades (Striped yellow/black) -->
      <g transform="translate(180, 500)">
        <rect x="0" y="0" width="160" height="50" rx="4" fill="#fbbf24" stroke="#18181b" stroke-width="3"/>
        <path d="M20,0 L0,50 M60,0 L40,50 M100,0 L80,50 M140,0 L120,50" stroke="#18181b" stroke-width="12"/>
        <rect x="25" y="50" width="10" height="40" fill="#334155"/>
        <rect x="125" y="50" width="10" height="40" fill="#334155"/>
        <!-- Flashing Beacon light on barrier -->
        <circle cx="80" cy="-10" r="14" fill="#ef4444" class="s2-strobe-r"/>
      </g>
      <g transform="translate(940, 500)">
        <rect x="0" y="0" width="160" height="50" rx="4" fill="#fbbf24" stroke="#18181b" stroke-width="3"/>
        <path d="M20,0 L0,50 M60,0 L40,50 M100,0 L80,50 M140,0 L120,50" stroke="#18181b" stroke-width="12"/>
        <rect x="25" y="50" width="10" height="40" fill="#334155"/>
        <rect x="125" y="50" width="10" height="40" fill="#334155"/>
        <circle cx="80" cy="-10" r="14" fill="#38bdf8" class="s2-strobe-b"/>
      </g>

      <!-- CHARACTER 1: POLITSIYA XODIMI (Left, commanding pose) -->
      <g class="s2-cop" transform="translate(450, 490) scale(0.98)">
        ${policeSvg}
        <!-- Badge Sparkle -->
        <path class="s2-glint" d="M-15,-96 L-10,-91 L-15,-86 L-20,-91 Z" fill="#ffffff"/>
      </g>

      <!-- CHARACTER 2: MAXFIY DETEKTIV (Right, examining dossier) -->
      <g class="s2-det" transform="translate(820, 490) scale(0.98)">
        ${noirSvg}
        <path class="s2-glint" d="M0,15 L5,20 L0,25 L-5,20 Z" fill="#fef08a" style="animation-delay: -1s;"/>
      </g>
    </g>
  </svg>`;

  return wrapSceneHtml(
    '2-Qism: Politsiya Patruli va Maxfiy Detektiv Tergovi',
    svg,
    'Patrul politsiyasi va Maxfiy Detektiv darhol yetib keldi. "Bu oddiy qog‘oz emas, bu shahar ostidagi afsonaviy xazina xaritasi!" — dedi detektiv.',
    12.0
  );
}

// ============================================================================
// SCENE 3: ILMIY LABORATORIYA VA OSHPAZNING ZIYoFATI (00:24 - 00:36)
// Scientist with bubbling chemical flask + Chef cooking gourmet banquet!
// ============================================================================
function buildScene3(): string {
  const scientistSvg = getScientistSvg('s3_sci_');
  const chefSvg = getChefMarkup('s3_chef_');

  const svg = `<svg viewBox="0 0 1280 720" width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Lab Background -->
      <linearGradient id="s3_labBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#020617"/>
        <stop offset="50%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#042f2e"/>
      </linearGradient>

      <!-- Flask Glowing Liquid -->
      <radialGradient id="s3_elixir" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.95"/>
        <stop offset="50%" stop-color="#10b981" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#047857" stop-opacity="0.3"/>
      </radialGradient>

      <!-- Stove Fire -->
      <linearGradient id="s3_stoveFire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#ef4444"/>
        <stop offset="60%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#fef08a"/>
      </linearGradient>
    </defs>

    <style>
      @keyframes s3_bubble_rise { 0% { transform: translateY(0); opacity: 0; } 50% { opacity: 0.9; } 100% { transform: translateY(-45px); opacity: 0; } }
      @keyframes s3_steam_rise { 0% { transform: translateY(0) scaleX(1); opacity: 0.6; } 100% { transform: translateY(-35px) scaleX(2); opacity: 0; } }
      @keyframes s3_sci_eureka { 0%, 100% { transform: translate(440px, 490px) rotate(-1deg); } 50% { transform: translate(440px, 482px) rotate(1.5deg); } }
      @keyframes s3_chef_toss { 0%, 100% { transform: translate(840px, 490px) rotate(1deg); } 50% { transform: translate(840px, 485px) rotate(-1deg); } }
      @keyframes s3_holo_pulse { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.04); } }

      .s3-sci { animation: s3_sci_eureka 3s ease-in-out infinite; }
      .s3-chef { animation: s3_chef_toss 3.2s ease-in-out infinite; }
      .s3-b1 { animation: s3_bubble_rise 2s ease-in infinite; }
      .s3-b2 { animation: s3_bubble_rise 2s ease-in infinite -0.8s; }
      .s3-b3 { animation: s3_bubble_rise 2s ease-in infinite -1.4s; }
      .s3-steam { animation: s3_steam_rise 2.5s ease-out infinite; }
      .s3-holo { transform-origin: center; animation: s3_holo_pulse 4s ease-in-out infinite; }
    </style>

    <rect width="1280" height="720" fill="url(#s3_labBg)"/>

    <!-- High-tech Lab Equipment & Computer Screens in Background -->
    <g transform="translate(200, 140)" class="s3-holo">
      <rect x="0" y="0" width="220" height="130" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="2" opacity="0.8"/>
      <!-- DNA & Molecular graph -->
      <path d="M20,65 Q60,20 100,65 T180,65" stroke="#34d399" stroke-width="3" fill="none"/>
      <path d="M20,65 Q60,110 100,65 T180,65" stroke="#06b6d4" stroke-width="3" fill="none"/>
      <line x1="60" y1="20" x2="60" y2="110" stroke="#a7f3d0" stroke-width="1.5"/>
      <line x1="140" y1="20" x2="140" y2="110" stroke="#a7f3d0" stroke-width="1.5"/>
      <text x="110" y="115" font-size="11" font-family="monospace" fill="#10b981" text-anchor="middle">ENERGY FORMULA: 100%</text>
    </g>

    <!-- Lab Pipes & Conduit Tubes -->
    <g stroke="#0f766e" stroke-width="6" fill="none">
      <path d="M0,80 L500,80 L500,240"/>
      <path d="M1280,100 L800,100 L800,240"/>
    </g>

    <!-- Lab Workbench (Left) -->
    <rect x="0" y="550" width="1280" height="170" fill="#090d16"/>
    <rect x="0" y="535" width="1280" height="18" fill="#1e293b"/>

    <!-- Chemistry Flasks Stand on Table -->
    <g transform="translate(240, 420)">
      <rect x="0" y="110" width="140" height="10" rx="3" fill="#334155"/>
      <!-- Large Beaker with bubbling liquid -->
      <path d="M40,110 L50,40 L70,40 L80,110 Z" fill="#047857" stroke="#34d399" stroke-width="2"/>
      <ellipse cx="60" cy="80" rx="16" ry="6" fill="#6ee7b7" opacity="0.6"/>
      <!-- Bubbles -->
      <circle class="s3-b1" cx="55" cy="80" r="3" fill="#a7f3d0"/>
      <circle class="s3-b2" cx="65" cy="85" r="4" fill="#a7f3d0"/>
      <circle class="s3-b3" cx="58" cy="70" r="2.5" fill="#a7f3d0"/>
    </g>

    <!-- Chef Cooking Station (Right) -->
    <g transform="translate(1000, 430)">
      <!-- Stove & Flame -->
      <rect x="0" y="80" width="130" height="40" rx="4" fill="#18181b" stroke="#334155" stroke-width="2"/>
      <path d="M40,80 Q55,50 70,80 Q85,50 100,80 Z" fill="url(#s3_stoveFire)"/>
      <!-- Pan with roast meat & vegetables -->
      <ellipse cx="70" cy="70" rx="45" ry="12" fill="#3b1a0e" stroke="#18181b" stroke-width="3"/>
      <circle cx="60" cy="68" r="8" fill="#f59e0b"/>
      <circle cx="78" cy="68" r="9" fill="#dc2626"/>
      <!-- Steam from Pan -->
      <path class="s3-steam" d="M60,60 Q55,30 65,10" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.6"/>
      <path class="s3-steam" d="M80,60 Q85,30 75,10" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.5" style="animation-delay: -1.2s;"/>
    </g>

    <!-- CHARACTER 1: OLIM (SCIENTIST) -->
    <g class="s3-sci" transform="translate(440, 490) scale(0.98)">
      ${scientistSvg}
    </g>

    <!-- CHARACTER 2: OSHPAZ (CHEF) -->
    <g class="s3-chef" transform="translate(840, 490) scale(0.98)">
      ${chefSvg}
    </g>
  </svg>`;

  return wrapSceneHtml(
    '3-Qism: Maxfiy Laboratoriya va Oshpazning Ziyofati',
    svg,
    'Xarita olimning laboratoriyasiga keltirildi. Olim kimyoviy sirni yechib yangi energiya kashf qildi, mohir oshpaz esa qahramonlarni shohona taom bilan quvvatlantirdi!',
    12.0
  );
}

// ============================================================================
// SCENE 4: OQ UY VA PREZIDENT DONALD TRUMP NUTQI (00:36 - 00:48)
// President Donald Trump delivering historic address, signing Executive Order!
// ============================================================================
function buildScene4(): string {
  const trumpSvg = getTrumpMarkup('s4_trump_');

  const svg = `<svg viewBox="0 0 1280 720" width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Oval Office Velvet & Gold -->
      <linearGradient id="s4_ovalBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="50%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>

      <!-- Presidential Gold Seal -->
      <linearGradient id="s4_goldSeal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="30%" stop-color="#f59e0b"/>
        <stop offset="70%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#78350f"/>
      </linearGradient>

      <!-- Camera Flash Light Burst -->
      <radialGradient id="s4_camFlash" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="40%" stop-color="#ffffff" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <style>
      @keyframes s4_flash1 { 0%, 92%, 100% { opacity: 0; } 95% { opacity: 0.95; } }
      @keyframes s4_flash2 { 0%, 88%, 100% { opacity: 0; } 91% { opacity: 0.9; } }
      @keyframes s4_flag_wave { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.96) skewY(1deg); } }
      @keyframes s4_trump_speech { 0%, 100% { transform: translate(640, 480) rotate(0deg); } 40% { transform: translate(640, 474px) rotate(-1deg); } 70% { transform: translate(640, 476px) rotate(1deg); } }
      @keyframes s4_gold_shimmer { 0%, 100% { filter: drop-shadow(0 0 6px #f59e0b); } 50% { filter: drop-shadow(0 0 18px #fef08a); } }

      .s4-flash-1 { animation: s4_flash1 2.2s infinite; }
      .s4-flash-2 { animation: s4_flash2 1.8s infinite -0.9s; }
      .s4-flag { transform-origin: top left; animation: s4_flag_wave 4s ease-in-out infinite; }
      .s4-trump { animation: s4_trump_speech 3.5s ease-in-out infinite; }
      .s4-seal { animation: s4_gold_shimmer 3s ease-in-out infinite; }
    </style>

    <rect width="1280" height="720" fill="url(#s4_ovalBg)"/>

    <!-- Royal Drapes & Arch Pillars -->
    <path d="M0,0 L240,0 L180,560 L0,560 Z" fill="#1e1b4b" opacity="0.9"/>
    <path d="M1280,0 L1040,0 L1100,560 L1280,560 Z" fill="#1e1b4b" opacity="0.9"/>
    <!-- Gold Tassels -->
    <line x1="200" y1="0" x2="160" y2="400" stroke="#f59e0b" stroke-width="4"/>
    <circle cx="160" cy="400" r="10" fill="#f59e0b"/>
    <line x1="1080" y1="0" x2="1120" y2="400" stroke="#f59e0b" stroke-width="4"/>
    <circle cx="1120" cy="400" r="10" fill="#f59e0b"/>

    <!-- Giant US Flags flanking podium -->
    <!-- Left US Flag -->
    <g class="s4-flag" transform="translate(180, 160)">
      <rect x="0" y="0" width="16" height="420" fill="#94a3b8"/>
      <polygon points="8,-8 16,0 8,8 0,0" fill="#f59e0b"/>
      <!-- Flag cloth -->
      <g transform="translate(16, 20)">
        <rect x="0" y="0" width="160" height="110" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <rect x="0" y="0" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="20" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="40" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="60" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="80" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="100" width="160" height="10" fill="#dc2626"/>
        <!-- Blue Canton -->
        <rect x="0" y="0" width="70" height="60" fill="#1e3a8a"/>
        <text x="35" y="36" font-size="28" fill="#ffffff" text-anchor="middle">★</text>
      </g>
    </g>

    <!-- Right US Flag -->
    <g class="s4-flag" transform="translate(940, 160)">
      <rect x="0" y="0" width="16" height="420" fill="#94a3b8"/>
      <polygon points="8,-8 16,0 8,8 0,0" fill="#f59e0b"/>
      <g transform="translate(16, 20)">
        <rect x="0" y="0" width="160" height="110" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <rect x="0" y="0" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="20" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="40" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="60" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="80" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="100" width="160" height="10" fill="#dc2626"/>
        <rect x="0" y="0" width="70" height="60" fill="#1e3a8a"/>
        <text x="35" y="36" font-size="28" fill="#ffffff" text-anchor="middle">★</text>
      </g>
    </g>

    <!-- Wall Crest (Great Seal of the US) -->
    <g class="s4-seal" transform="translate(640, 180)">
      <circle cx="0" cy="0" r="55" fill="none" stroke="url(#s4_goldSeal)" stroke-width="5"/>
      <circle cx="0" cy="0" r="45" fill="none" stroke="#fef08a" stroke-width="1.5"/>
      <!-- Eagle & Stars -->
      <polygon points="0,-35 4,-20 18,-20 6,-10 10,6 0,-2 -10,6 -6,-10 -18,-20 -4,-20" fill="url(#s4_goldSeal)"/>
      <text x="0" y="32" font-size="10" font-family="sans-serif" font-weight="900" fill="#fef08a" text-anchor="middle" letter-spacing="2">UNITED STATES</text>
    </g>

    <!-- Press Flash Bursts -->
    <circle class="s4-flash-1" cx="340" cy="520" r="280" fill="url(#s4_camFlash)"/>
    <circle class="s4-flash-2" cx="900" cy="510" r="260" fill="url(#s4_camFlash)"/>

    <!-- CHARACTER: PREZIDENT DONALD TRUMP (Center behind podium) -->
    <g class="s4-trump" transform="translate(640, 480) scale(1.05)">
      ${trumpSvg}
    </g>

    <!-- Presidential Walnut Podium (Front overlay) -->
    <g transform="translate(640, 520)">
      <!-- Main Podium Column -->
      <path d="M-110,30 L110,30 L90,200 L-90,200 Z" fill="#3b1907" stroke="#1c0b02" stroke-width="4"/>
      <!-- Podium Top Slanted Desk -->
      <polygon points="-130,10 130,10 120,40 -120,40" fill="#582910" stroke="#1c0b02" stroke-width="3"/>
      <!-- Gold Eagle Emblem on Podium -->
      <circle cx="0" cy="95" r="28" fill="url(#s4_goldSeal)" stroke="#3b1907" stroke-width="2"/>
      <polygon points="0,78 3,88 12,88 5,94 8,104 0,98 -8,104 -5,94 -12,88 -3,88" fill="#1c0b02"/>
      <!-- Microphones attached to podium -->
      <line x1="-30" y1="10" x2="-20" y2="-20" stroke="#000000" stroke-width="3"/>
      <circle cx="-20" cy="-20" r="4.5" fill="#475569"/>
      <line x1="30" y1="10" x2="20" y2="-20" stroke="#000000" stroke-width="3"/>
      <circle cx="20" cy="-20" r="4.5" fill="#475569"/>
    </g>
  </svg>`;

  return wrapSceneHtml(
    '4-Qism: Oq Uy va Prezident Donald Trump Nutqi',
    svg,
    'Prezident Donald Trump minbarga chiqib qat‘iy nutq so‘zladi: "Bu buyuk qahramonlar ittifoqi! Biz shaharni va butun dunyoni yana buyuk qilamiz, believe me!"',
    12.0
  );
}

// ============================================================================
// SCENE 5: AFSONAVIY YAKUN — QAHRAMONLAR VA AJDAHO PARVOZI (00:48 - 01:00)
// Warrior raising sword, Golden Dragon flying, Fireworks, All characters united!
// ============================================================================
function buildScene5(): string {
  const warriorSvg = getRiggedWarriorMarkup('s5_w_');
  const dragonSvg = getRiggedDragonMarkup('s5_d_');

  const svg = `<svg viewBox="0 0 1280 720" width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Epic Night Sky with Blood/Gold Moon -->
      <linearGradient id="s5_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a0518"/>
        <stop offset="50%" stop-color="#1e1035"/>
        <stop offset="85%" stop-color="#4a1835"/>
        <stop offset="100%" stop-color="#831843"/>
      </linearGradient>

      <!-- Giant Golden/Blood Moon -->
      <radialGradient id="s5_moon" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#dc2626"/>
      </radialGradient>

      <!-- Fireworks Burst 1 -->
      <radialGradient id="s5_fw1" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>

      <!-- Fireworks Burst 2 -->
      <radialGradient id="s5_fw2" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <style>
      @keyframes s5_dragon_fly {
        0% { transform: translate(750px, 140px) scale(0.72) rotate(-3deg); }
        50% { transform: translate(770px, 110px) scale(0.75) rotate(2deg); }
        100% { transform: translate(750px, 140px) scale(0.72) rotate(-3deg); }
      }
      @keyframes s5_warrior_cheer {
        0%, 100% { transform: translate(640px, 500px) scale(0.95); }
        50% { transform: translate(640px, 492px) scale(0.96) rotate(1deg); }
      }
      @keyframes s5_firework_boom1 {
        0% { transform: scale(0.1); opacity: 0; }
        40% { opacity: 1; }
        100% { transform: scale(1.6); opacity: 0; }
      }
      @keyframes s5_firework_boom2 {
        0% { transform: scale(0.1); opacity: 0; }
        40% { opacity: 1; }
        100% { transform: scale(1.8); opacity: 0; }
      }
      @keyframes s5_sparkle {
        0%, 100% { opacity: 0.2; transform: scale(0.7); }
        50% { opacity: 1; transform: scale(1.4); }
      }

      .s5-dragon { animation: s5_dragon_fly 6s ease-in-out infinite; }
      .s5-warrior { animation: s5_warrior_cheer 3s ease-in-out infinite; }
      .s5-fw1 { transform-origin: 320px 180px; animation: s5_firework_boom1 2.8s ease-out infinite; }
      .s5-fw2 { transform-origin: 980px 200px; animation: s5_firework_boom2 3.2s ease-out infinite -1.4s; }
      .s5-spk { animation: s5_sparkle 2s ease-in-out infinite; }
    </style>

    <rect width="1280" height="720" fill="url(#s5_sky)"/>

    <!-- Giant Moon -->
    <circle cx="640" cy="220" r="130" fill="url(#s5_moon)" opacity="0.95"/>
    <circle cx="640" cy="220" r="145" fill="none" stroke="#fef08a" stroke-width="2" opacity="0.4"/>

    <!-- Fireworks Displays in the Night Sky -->
    <g class="s5-fw1">
      <circle cx="320" cy="180" r="90" fill="url(#s5_fw1)"/>
      <line x1="320" y1="180" x2="320" y2="70" stroke="#fef08a" stroke-width="2"/>
      <line x1="320" y1="180" x2="420" y2="130" stroke="#f59e0b" stroke-width="2"/>
      <line x1="320" y1="180" x2="420" y2="230" stroke="#ef4444" stroke-width="2"/>
      <line x1="320" y1="180" x2="320" y2="290" stroke="#fbbf24" stroke-width="2"/>
      <line x1="320" y1="180" x2="220" y2="230" stroke="#f59e0b" stroke-width="2"/>
      <line x1="320" y1="180" x2="220" y2="130" stroke="#fef08a" stroke-width="2"/>
    </g>

    <g class="s5-fw2">
      <circle cx="980" cy="200" r="100" fill="url(#s5_fw2)"/>
      <line x1="980" y1="200" x2="980" y2="80" stroke="#f472b6" stroke-width="2"/>
      <line x1="980" y1="200" x2="1080" y2="140" stroke="#c084fc" stroke-width="2"/>
      <line x1="980" y1="200" x2="1080" y2="260" stroke="#a855f7" stroke-width="2"/>
      <line x1="980" y1="200" x2="980" y2="320" stroke="#e879f9" stroke-width="2"/>
      <line x1="980" y1="200" x2="880" y2="260" stroke="#c084fc" stroke-width="2"/>
      <line x1="980" y1="200" x2="880" y2="140" stroke="#f472b6" stroke-width="2"/>
    </g>

    <!-- Mountain Peaks -->
    <path d="M0,520 L260,340 L520,490 L820,280 L1100,480 L1280,380 L1280,720 L0,720 Z" fill="#130825"/>
    <path d="M0,580 L320,440 L640,540 L960,420 L1280,520 L1280,720 L0,720 Z" fill="#200d33"/>

    <!-- DRAGON SOARING IN THE SKY -->
    <g class="s5-dragon">
      ${dragonSvg}
    </g>

    <!-- Ground & Hill Platform -->
    <path d="M-40,580 Q640,530 1320,580 L1320,720 L-40,720 Z" fill="#090412"/>

    <!-- HEROIC ALLIANCE SILHOUETTES / AVATARS CHEERING -->
    <!-- Donald Trump Avatar (Left) -->
    <g transform="translate(180, 520) scale(0.65)">
      <circle cx="0" cy="-60" r="28" fill="#fed7aa"/>
      <path d="M-28,-75 Q0,-105 28,-75 Q0,-80 -28,-75 Z" fill="#facc15"/>
      <path d="M-35,0 L35,0 L25,120 L-25,120 Z" fill="#0f172a"/>
      <polygon points="-6,-30 6,-30 8,60 0,75 -8,60" fill="#dc2626"/>
      <line x1="30" y1="10" x2="60" y2="-20" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>
      <circle cx="60" cy="-20" r="7" fill="#fed7aa"/>
    </g>

    <!-- Police Officer Avatar -->
    <g transform="translate(320, 525) scale(0.65)">
      <circle cx="0" cy="-60" r="26" fill="#fed7aa"/>
      <path d="M-25,-75 L25,-75 L20,-60 L-20,-60 Z" fill="#1e3a8a"/>
      <circle cx="0" cy="-70" r="5" fill="#f59e0b"/>
      <path d="M-30,0 L30,0 L22,120 L-22,120 Z" fill="#1e3a8a"/>
      <line x1="-25" y1="10" x2="-55" y2="-20" stroke="#1e3a8a" stroke-width="12" stroke-linecap="round"/>
    </g>

    <!-- Detective & Daydi Avatar -->
    <g transform="translate(460, 530) scale(0.65)">
      <circle cx="0" cy="-60" r="26" fill="#fed7aa"/>
      <path d="M-30,-75 L30,-75 L20,-90 L-20,-90 Z" fill="#18181b"/>
      <path d="M-30,0 L30,0 L25,120 L-25,120 Z" fill="#1e293b"/>
      <line x1="25" y1="10" x2="55" y2="-20" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
    </g>

    <!-- WARRIOR CHAMPION (Center, raising sword high) -->
    <g class="s5-warrior" transform="translate(640, 500) scale(0.95)">
      ${warriorSvg}
    </g>

    <!-- Scientist & Chef Avatar (Right) -->
    <g transform="translate(820, 530) scale(0.65)">
      <circle cx="0" cy="-60" r="26" fill="#fed7aa"/>
      <path d="M-30,0 L30,0 L25,120 L-25,120 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="25" y1="10" x2="55" y2="-25" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
      <circle cx="55" cy="-25" r="8" fill="#10b981"/>
    </g>

    <g transform="translate(960, 525) scale(0.65)">
      <circle cx="0" cy="-60" r="26" fill="#fed7aa"/>
      <path d="M-20,-75 L20,-75 L25,-105 L-25,-105 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M-30,0 L30,0 L25,120 L-25,120 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="25" y1="10" x2="55" y2="-20" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
    </g>

    <!-- Taxi Driver Avatar -->
    <g transform="translate(1100, 520) scale(0.65)">
      <circle cx="0" cy="-60" r="26" fill="#fed7aa"/>
      <path d="M-25,-75 L25,-75 L20,-60 L-20,-60 Z" fill="#334155"/>
      <path d="M-30,0 L30,0 L25,120 L-25,120 Z" fill="#475569"/>
      <line x1="25" y1="10" x2="55" y2="-20" stroke="#475569" stroke-width="12" stroke-linecap="round"/>
    </g>
  </svg>`;

  return wrapSceneHtml(
    '5-Qism: Afsonaviy Yakun — Qahramonlar va Ajdaho Birlashuvi',
    svg,
    'Va nihoyat barcha qahramonlar birlashdi! Qudratli ajdaho do‘stga aylandi, shahar uzra bayramona mushaklar chaqnadi. Buyuk ertak davom etadi!',
    12.0
  );
}

// ----------------------------------------------------------------------------
// RUNNER: WRITE ALL 5 SCENES & JSON SPEC
// ----------------------------------------------------------------------------
function main() {
  console.log('[build_movie_scenes] Generating 5 cinematic scenes (60 seconds total)...');

  const s1 = buildScene1();
  const s2 = buildScene2();
  const s3 = buildScene3();
  const s4 = buildScene4();
  const s5 = buildScene5();

  fs.writeFileSync(path.join(OUTPUT_DIR, 's01_city_night.html'), s1, 'utf-8');
  fs.writeFileSync(path.join(OUTPUT_DIR, 's02_police_noir.html'), s2, 'utf-8');
  fs.writeFileSync(path.join(OUTPUT_DIR, 's03_lab_chef.html'), s3, 'utf-8');
  fs.writeFileSync(path.join(OUTPUT_DIR, 's04_trump_whitehouse.html'), s4, 'utf-8');
  fs.writeFileSync(path.join(OUTPUT_DIR, 's05_grand_finale.html'), s5, 'utf-8');

  // Also write scenes_60s.json spec for build_story.py / video rendering
  const scenesJson = [
    {
      html: 'scenes/s01_city_night.html',
      text: 'Tungi megapolis shahrida taksi haydovchisi mijoz kutayotganda, ko‘chada yurgan donishmand daydi kutilmaganda yerda yotgan sirli xaritani topib oldi!',
      duration: 12.0,
      title: '1-Qism: Tungi Megapolis va Sirli Xarita',
    },
    {
      html: 'scenes/s02_police_noir.html',
      text: 'Patrul politsiyasi va Maxfiy Detektiv darhol yetib keldi. "Bu oddiy qog‘oz emas, bu shahar ostidagi afsonaviy xazina xaritasi!" — dedi detektiv.',
      duration: 12.0,
      title: '2-Qism: Politsiya Patruli va Maxfiy Detektiv Tergovi',
    },
    {
      html: 'scenes/s03_lab_chef.html',
      text: 'Xarita olimning laboratoriyasiga keltirildi. Olim kimyoviy sirni yechib yangi energiya kashf qildi, mohir oshpaz esa qahramonlarni shohona taom bilan quvvatlantirdi!',
      duration: 12.0,
      title: '3-Qism: Maxfiy Laboratoriya va Oshpazning Ziyofati',
    },
    {
      html: 'scenes/s04_trump_whitehouse.html',
      text: 'Prezident Donald Trump minbarga chiqib qat‘iy nutq so‘zladi: "Bu buyuk qahramonlar ittifoqi! Biz shaharni va butun dunyoni yana buyuk qilamiz, believe me!"',
      duration: 12.0,
      title: '4-Qism: Oq Uy va Prezident Donald Trump Nutqi',
    },
    {
      html: 'scenes/s05_grand_finale.html',
      text: 'Va nihoyat barcha qahramonlar birlashdi! Qudratli ajdaho do‘stga aylandi, shahar uzra bayramona mushaklar chaqnadi. Buyuk ertak davom etadi!',
      duration: 12.0,
      title: '5-Qism: Afsonaviy Yakun — Qahramonlar va Ajdaho Birlashuvi',
    },
  ];

  fs.writeFileSync(
    path.resolve(__dirname, 'scenes_60s.json'),
    JSON.stringify(scenesJson, null, 2),
    'utf-8'
  );

  console.log('[build_movie_scenes] Successfully generated 5 scenes and scenes_60s.json!');
}

main();
