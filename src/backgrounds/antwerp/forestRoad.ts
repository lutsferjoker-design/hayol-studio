// ============================================================================
// E19 MOTORWAY WOODS & FOREST ROAD
// Flemish woodland, autumn pines, morning mist, discarded debris dump site
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

// Deterministic PRNG for consistent yet naturally diverse random rain
function pseudoRand(seed: number): number {
  const x = Math.sin(seed * 9999.123) * 10000;
  return x - Math.floor(x);
}

// ----------------------------------------------------------------------------
// RANDOM ORGANIC TURBULENT FOREST RAIN & GROUND SPLASHES
// ----------------------------------------------------------------------------
function generateForestRain(t = 0): string {
  const drops: string[] = [];
  const TOTAL_DROPS = 165;

  // Gusting Belgian autumn wind variation
  const windBase = 0.23 + 0.07 * Math.sin(t * 1.8) + 0.03 * Math.cos(t * 3.7);

  for (let i = 0; i < TOTAL_DROPS; i++) {
    const r1 = pseudoRand(i * 1.37 + 11);
    const r2 = pseudoRand(i * 2.81 + 23);
    const r3 = pseudoRand(i * 4.19 + 47);
    const r4 = pseudoRand(i * 5.93 + 61);

    // 3 depth layers: 0=distant (fast/thin), 1=mid (normal), 2=foreground (heavy streak)
    const layer = i % 5 === 0 ? 2 : (i % 2 === 0 ? 1 : 0);

    let speed = 900 + r1 * 400;
    let len = 16 + r2 * 14;
    let strokeW = '1.0';
    let baseOp = 0.25 + r3 * 0.15;

    if (layer === 2) {
      speed = 1350 + r1 * 450;
      len = 38 + r2 * 22;
      strokeW = (1.5 + r4 * 0.5).toFixed(1);
      baseOp = 0.55 + r3 * 0.25;
    } else if (layer === 1) {
      speed = 1050 + r1 * 350;
      len = 24 + r2 * 16;
      strokeW = '1.2';
      baseOp = 0.35 + r3 * 0.18;
    }

    const dropWind = windBase + (r4 - 0.5) * 0.06;
    const startX = r2 * 1500 - 110;
    const startY = r3 * 800 - 40;

    let y = t > 0 ? (startY + t * speed) % 800 - 40 : startY;
    let x = t > 0 ? (startX - (t * speed * dropWind) % 1500) : startX;
    if (x < -110) x += 1500;

    const x2 = x - len * dropWind;
    const y2 = y + len;

    drops.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#cbd5e1" stroke-width="${strokeW}" opacity="${baseOp.toFixed(2)}" />`);
  }

  // Dynamic random ground splash bursts where raindrops hit puddles & wet asphalt
  const splashCount = 14;
  for (let s = 0; s < splashCount; s++) {
    const sr1 = pseudoRand(s * 7.1 + 101);
    const sr2 = pseudoRand(s * 11.3 + 203);
    const splashX = 80 + sr1 * 1120;
    const splashY = 515 + sr2 * 175;

    // Pulse/burst timing
    const phase = (t * 9.5 + s * 1.7) % (Math.PI * 2);
    const splashOp = Math.max(0, Math.sin(phase) * 0.75);
    const radius = 2.5 + Math.sin(phase) * 5.0;

    if (splashOp > 0.1) {
      drops.push(`
        <g transform="translate(${splashX.toFixed(1)} ${splashY.toFixed(1)})" opacity="${splashOp.toFixed(2)}">
          <ellipse cx="0" cy="0" rx="${(radius * 1.8).toFixed(1)}" ry="${(radius * 0.6).toFixed(1)}" fill="none" stroke="#93c5fd" stroke-width="0.8" />
          <line x1="-2" y1="0" x2="-4" y2="-4" stroke="#e2e8f0" stroke-width="0.7" />
          <line x1="2" y1="0" x2="4" y2="-4" stroke="#e2e8f0" stroke-width="0.7" />
          <line x1="0" y1="0" x2="0" y2="-5" stroke="#ffffff" stroke-width="0.8" />
        </g>
      `);
    }
  }

  return drops.join('');
}

export function getForestRoadSvg(t = 0): string {
  // Morning mist rolling horizontally
  const mistShift = Math.sin(t * 0.35) * 25;
  const sunPulse = 0.75 + 0.15 * Math.sin(t * 1.6);

  return `
    <g class="bg-forest-road">
      <defs>
        <style>
          @keyframes forestMistRoll {
            0% { transform: translateX(-35px); opacity: 0.18; }
            50% { transform: translateX(35px); opacity: 0.28; }
            100% { transform: translateX(-35px); opacity: 0.18; }
          }
          @keyframes godRaysBreathe {
            0%, 100% { opacity: 0.55; }
            50% { opacity: 0.85; }
          }
          @keyframes autumnLeafFlutter1 {
            0% { transform: translate(0px, 0px) rotate(0deg); opacity: 0; }
            15% { opacity: 0.85; }
            50% { transform: translate(35px, 140px) rotate(140deg); opacity: 0.9; }
            85% { opacity: 0.85; }
            100% { transform: translate(65px, 290px) rotate(290deg); opacity: 0; }
          }
          @keyframes autumnLeafFlutter2 {
            0% { transform: translate(0px, 0px) rotate(0deg); opacity: 0; }
            20% { opacity: 0.9; }
            50% { transform: translate(-45px, 160px) rotate(-160deg); opacity: 0.85; }
            80% { opacity: 0.9; }
            100% { transform: translate(-85px, 320px) rotate(-320deg); opacity: 0; }
          }
          @keyframes rainFallContinuous {
            0% { transform: translate(0, 0); }
            100% { transform: translate(-80px, 400px); }
          }
          @keyframes puddleRipple {
            0% { transform: scale(0.2); opacity: 0.85; }
            50% { opacity: 0.5; }
            100% { transform: scale(1.9); opacity: 0; }
          }
          .anim-forest-mist { animation: forestMistRoll 12s ease-in-out infinite; }
          .anim-god-rays { animation: godRaysBreathe 4.5s ease-in-out infinite; }
          .anim-leaf-1 { animation: autumnLeafFlutter1 7s ease-in-out infinite; }
          .anim-leaf-2 { animation: autumnLeafFlutter2 8.5s ease-in-out infinite 2.5s; }
          .anim-leaf-3 { animation: autumnLeafFlutter1 6.5s ease-in-out infinite 4.2s; }
          .anim-leaf-4 { animation: autumnLeafFlutter2 9s ease-in-out infinite 1.2s; }
          .anim-rain-layer { animation: rainFallContinuous 0.42s linear infinite; }
          .anim-puddle-1 { animation: puddleRipple 1.1s ease-out infinite; transform-origin: 320px 565px; }
          .anim-puddle-2 { animation: puddleRipple 1.3s ease-out infinite 0.4s; transform-origin: 680px 580px; }
          .anim-puddle-3 { animation: puddleRipple 0.95s ease-out infinite 0.7s; transform-origin: 1010px 555px; }
        </style>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#121e2b" />
      <stop offset="55%" stop-color="#243847" />
      <stop offset="100%" stop-color="#3c5259" />
    </linearGradient>
    <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#526a70" stop-opacity="0" />
      <stop offset="50%" stop-color="#6b8282" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#2a363b" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#171d24" />
      <stop offset="30%" stop-color="#12171d" />
      <stop offset="100%" stop-color="#090c10" />
    </linearGradient>
    <linearGradient id="vergeGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#241c18" />
      <stop offset="100%" stop-color="#141112" />
    </linearGradient>
    <linearGradient id="sunRay" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.18" />
      <stop offset="65%" stop-color="#f1d481" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.32" />
      <stop offset="55%" stop-color="#d49b54" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#d49b54" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#05080e" stop-opacity="0.72" />
    </radialGradient>

    <pattern id="gravel" width="120" height="50" patternUnits="userSpaceOnUse">
      <circle cx="18" cy="14" r="1.5" fill="#252e38" opacity="0.6" />
      <circle cx="65" cy="8" r="2" fill="#0b0e12" opacity="0.7" />
      <circle cx="102" cy="22" r="1.5" fill="#252e38" opacity="0.5" />
      <circle cx="38" cy="36" r="2.2" fill="#0b0e12" opacity="0.6" />
      <circle cx="84" cy="42" r="1.2" fill="#2e3842" opacity="0.5" />
      <ellipse cx="52" cy="24" rx="8" ry="2" fill="#4a281c" opacity="0.45" />
      <ellipse cx="95" cy="12" rx="6" ry="1.5" fill="#784721" opacity="0.4" />
      <ellipse cx="14" cy="40" rx="7" ry="1.8" fill="#59311e" opacity="0.4" />
    </pattern>

    <symbol id="farPine">
      <polygon points="0,-160 -28,-30 28,-30" fill="#182732" />
      <polygon points="0,-120 -36,0 36,0" fill="#15222c" />
    </symbol>

    <symbol id="treeOrange">
      <path d="M-8,0 L-5,-260 L5,-260 L8,0 Z" fill="#1a1417" />
      <path d="M-4,-150 L-38,-195 M3,-175 L34,-215" stroke="#1a1417" stroke-width="5" stroke-linecap="round" />
      <ellipse cx="0" cy="-240" rx="68" ry="48" fill="#54231c" />
      <ellipse cx="-32" cy="-205" rx="52" ry="38" fill="#7c3621" />
      <ellipse cx="36" cy="-215" rx="56" ry="42" fill="#662b1f" />
      <ellipse cx="4" cy="-265" rx="54" ry="36" fill="#9e4d24" />
      <ellipse cx="-18" cy="-245" rx="38" ry="26" fill="#ba682c" opacity="0.75" />
    </symbol>

    <symbol id="treeGreen">
      <path d="M-7,0 L-4,-280 L4,-280 L7,0 Z" fill="#14181d" />
      <polygon points="0,-340 -48,-230 48,-230" fill="#132a2e" />
      <polygon points="0,-275 -58,-155 58,-155" fill="#0f2226" />
      <polygon points="0,-205 -66,-85 66,-85" fill="#0c1b1f" />
      <polygon points="0,-340 -18,-230 32,-230" fill="#1d3c40" opacity="0.6" />
    </symbol>

    <symbol id="treeBrown">
      <path d="M-11,0 L-7,-320 L7,-320 L11,0 Z" fill="#120e12" />
      <path d="M-6,-180 L-52,-235 M5,-210 L48,-260" stroke="#120e12" stroke-width="6" stroke-linecap="round" />
      <ellipse cx="-28" cy="-265" rx="64" ry="44" fill="#361c1c" />
      <ellipse cx="32" cy="-280" rx="70" ry="48" fill="#47241e" />
      <ellipse cx="0" cy="-320" rx="78" ry="52" fill="#592e20" />
      <ellipse cx="-15" cy="-300" rx="48" ry="32" fill="#7d4425" opacity="0.65" />
    </symbol>

    <symbol id="fenceSec">
      <rect x="0" y="-58" width="9" height="62" rx="1" fill="#211819" stroke="#120c0d" stroke-width="1" />
      <line x1="2" y1="-57" x2="2" y2="3" stroke="#382927" stroke-width="1.5" />
      <polygon points="0,-44 95,-41 95,-33 0,-36" fill="#2b1f1e" stroke="#140e0f" stroke-width="1" />
      <polygon points="0,-22 95,-24 95,-16 0,-14" fill="#241a1a" stroke="#140e0f" stroke-width="1" />
    </symbol>

    <symbol id="bush">
      <ellipse cx="0" cy="0" rx="46" ry="24" fill="#122124" />
      <ellipse cx="-26" cy="6" rx="34" ry="18" fill="#42201b" />
      <ellipse cx="28" cy="4" rx="38" ry="20" fill="#1b3033" />
      <ellipse cx="6" cy="-6" rx="32" ry="16" fill="#6b3520" opacity="0.75" />
    </symbol>

    <symbol id="leafCluster">
      <ellipse cx="0" cy="0" rx="9" ry="2.5" fill="#8c3f23" />
      <ellipse cx="14" cy="3" rx="7" ry="2" fill="#ba682c" />
      <ellipse cx="-11" cy="4" rx="8" ry="2.2" fill="#54221a" />
      <ellipse cx="5" cy="6" rx="6" ry="1.8" fill="#c98a38" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="500" fill="url(#skyGrad)" />
    <ellipse cx="280" cy="110" rx="340" ry="180" fill="url(#sunGlow)" />
  </g>

  <g id="bg-far">
    <path d="M0 340 Q220 295 480 325 T980 305 T1280 330 L1280 490 L0 490 Z" fill="#182631" />

    <g opacity="0.75">
      <use href="#farPine" x="70" y="360" />
      <use href="#farPine" x="135" y="345" />
      <use href="#farPine" x="260" y="355" />
      <use href="#farPine" x="395" y="365" />
      <use href="#farPine" x="455" y="350" />
      <use href="#farPine" x="530" y="368" />
      <use href="#farPine" x="615" y="358" />
      <use href="#farPine" x="705" y="362" />
      <use href="#farPine" x="890" y="350" />
      <use href="#farPine" x="960" y="340" />
      <use href="#farPine" x="1110" y="355" />
    </g>

    <g id="distant-roof">
      <rect x="814" y="268" width="9" height="28" fill="#2b191b" />
      <polygon points="755,310 800,272 845,310" fill="#1c1417" stroke="#0e0a0c" stroke-width="1.5" />
      <polygon points="800,272 845,310 832,310 792,277" fill="#332224" />
      <rect x="768" y="310" width="64" height="28" fill="#121820" />
      <rect x="794" y="316" width="8" height="11" fill="#f1d481" opacity="0.55" />
      <polygon points="738,318 768,296 798,318" fill="#26191c" />
    </g>

    <g fill="#1c2a36" opacity="0.65">
      <rect x="330" y="120" width="10" height="360" />
      <rect x="425" y="100" width="12" height="380" />
      <rect x="515" y="135" width="9" height="345" />
      <rect x="645" y="125" width="11" height="355" />
      <rect x="735" y="140" width="9" height="340" />
      <rect x="860" y="115" width="12" height="365" />
      <rect x="940" y="130" width="10" height="350" />
    </g>

    <ellipse cx="380" cy="105" rx="95" ry="45" fill="#3d221e" opacity="0.8" />
    <ellipse cx="520" cy="90" rx="110" ry="50" fill="#2b1c1d" opacity="0.75" />
    <ellipse cx="670" cy="100" rx="90" ry="42" fill="#16292d" opacity="0.8" />
    <ellipse cx="810" cy="95" rx="105" ry="48" fill="#47281f" opacity="0.75" />

    <rect x="0" y="280" width="1280" height="190" fill="url(#mistGrad)" />
  </g>

  <g id="bg-mid">
    <path d="M0 445 Q340 432 680 442 T1280 436 L1280 495 L0 495 Z" fill="#1b1819" />

    <use href="#treeGreen" x="220" y="465" />
    <use href="#treeOrange" x="305" y="458" />
    <use href="#treeOrange" x="155" y="472" />
    <use href="#treeBrown" x="55" y="485" />

    <use href="#treeGreen" x="985" y="460" />
    <use href="#treeOrange" x="1065" y="468" />
    <use href="#treeGreen" x="1145" y="475" />
    <use href="#treeBrown" x="1225" y="488" />

    <rect x="0" y="385" width="1280" height="95" fill="url(#mistGrad)" opacity="0.75" />

    <g id="wooden-fence">
      <use href="#fenceSec" x="18" y="478" />
      <use href="#fenceSec" x="112" y="478" />
      <use href="#fenceSec" x="206" y="478" />
      <use href="#fenceSec" x="300" y="478" />
      <rect x="394" y="422" width="9" height="60" rx="1" fill="#211819" stroke="#120c0d" stroke-width="1" />
      <polygon points="394,442 465,456 465,463 394,449" fill="#241a1a" />

      <use href="#fenceSec" x="885" y="478" />
      <use href="#fenceSec" x="979" y="478" />
      <use href="#fenceSec" x="1073" y="478" />
      <use href="#fenceSec" x="1167" y="478" />
      <rect x="1261" y="420" width="9" height="62" rx="1" fill="#211819" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="475" width="1280" height="32" fill="url(#vergeGrad)" />
    <path d="M0 495 Q260 486 540 493 T1040 489 T1280 495 L1280 720 L0 720 Z" fill="url(#roadGrad)" />
    <rect x="0" y="495" width="1280" height="225" fill="url(#gravel)" />

    <path d="M0 520 Q320 510 640 518 T1280 512" fill="none" stroke="#241c19" stroke-width="6" opacity="0.65" />
    <path d="M0 565 Q420 555 840 562 T1280 558" fill="none" stroke="#182029" stroke-width="18" opacity="0.5" />
    <path d="M0 635 Q420 625 840 632 T1280 628" fill="none" stroke="#182029" stroke-width="24" opacity="0.45" />

    <ellipse cx="140" cy="502" rx="120" ry="12" fill="#3d1e16" opacity="0.65" />
    <ellipse cx="1120" cy="504" rx="140" ry="14" fill="#3d1e16" opacity="0.65" />
  </g>

  <g id="bg-props">
    <use href="#bush" x="45" y="485" />
    <use href="#bush" x="165" y="488" />
    <use href="#bush" x="265" y="482" />
    <use href="#bush" x="1025" y="484" />
    <use href="#bush" x="1135" y="490" />
    <use href="#bush" x="1235" y="485" />

    <g id="fg-tree-left">
      <path d="M-10,0 L28,0 L22,515 L42,535 L-10,535 Z" fill="#0d0a0e" />
      <path d="M22,120 L95,65 L85,55 L20,100 Z" fill="#0d0a0e" />
      <ellipse cx="65" cy="35" rx="95" ry="52" fill="#381816" />
      <ellipse cx="115" cy="55" rx="68" ry="36" fill="#6b2d1e" />
      <ellipse cx="45" cy="70" rx="60" ry="32" fill="#8f4322" opacity="0.8" />
    </g>

    <g id="fg-tree-right">
      <path d="M1290,0 L1252,0 L1258,520 L1238,540 L1290,540 Z" fill="#0d0a0e" />
      <ellipse cx="1215" cy="40" rx="95" ry="50" fill="#112226" />
      <ellipse cx="1175" cy="65" rx="65" ry="34" fill="#4f231b" />
    </g>

    <g id="roadside-milestone">
      <ellipse cx="235" cy="522" rx="18" ry="5" fill="#07090c" opacity="0.8" />
      <path d="M223,520 L225,478 A10,10 0 0,1 245,478 L247,520 Z" fill="#2c3540" stroke="#12171c" stroke-width="1.5" />
      <path d="M225,478 A10,10 0 0,1 245,478 L245,492 L225,492 Z" fill="#6e2b2b" opacity="0.7" />
    </g>

    <g id="fallen-log-right">
      <ellipse cx="1145" cy="536" rx="68" ry="9" fill="#06080b" opacity="0.75" />
      <path d="M1085,526 L1195,516 L1202,532 L1090,540 Z" fill="#1f1516" stroke="#0d090a" stroke-width="1.5" />
      <ellipse cx="1087" cy="533" rx="4" ry="7" fill="#473025" />
      <path d="M1115,523 Q1140,518 1165,522" stroke="#23382e" stroke-width="3" fill="none" opacity="0.65" />
    </g>

    <use href="#leafCluster" x="75" y="518" />
    <use href="#leafCluster" x="145" y="535" />
    <use href="#leafCluster" x="210" y="512" />
    <use href="#leafCluster" x="285" y="525" />
    <use href="#leafCluster" x="95" y="585" />
    <use href="#leafCluster" x="195" y="625" />
    <use href="#leafCluster" x="985" y="515" />
    <use href="#leafCluster" x="1055" y="528" />
    <use href="#leafCluster" x="1185" y="555" />
    <use href="#leafCluster" x="1095" y="610" />
    <use href="#leafCluster" x="1215" y="645" />
    <use href="#leafCluster" x="420" y="502" />
    <use href="#leafCluster" x="845" y="504" />
  </g>

  <g id="bg-light" class="anim-god-rays" opacity="${sunPulse.toFixed(2)}">
    <polygon points="110,0 230,0 520,495 310,495" fill="url(#sunRay)" />
    <polygon points="270,0 365,0 675,495 535,495" fill="url(#sunRay)" opacity="0.75" />
    <polygon points="430,0 495,0 810,495 710,495" fill="url(#sunRay)" opacity="0.5" />

    <ellipse cx="265" cy="515" rx="185" ry="22" fill="url(#sunGlow)" opacity="0.55" />
    <ellipse cx="580" cy="498" rx="140" ry="14" fill="url(#sunGlow)" opacity="0.35" />

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>

  <!-- Animated Falling Autumn Leaves -->
  <g id="falling-leaves" pointer-events="none">
    <g transform="translate(180, 120)">
      <ellipse class="anim-leaf-1" cx="0" cy="0" rx="6" ry="3.5" fill="#c2410c" />
    </g>
    <g transform="translate(320, 80)">
      <ellipse class="anim-leaf-2" cx="0" cy="0" rx="5" ry="3" fill="#d97706" />
    </g>
    <g transform="translate(1080, 110)">
      <ellipse class="anim-leaf-3" cx="0" cy="0" rx="7" ry="4" fill="#b45309" />
    </g>
    <g transform="translate(920, 70)">
      <ellipse class="anim-leaf-4" cx="0" cy="0" rx="5.5" ry="3" fill="#ea580c" />
    </g>
  </g>

  <!-- Rolling Morning Mist Layer -->
  <g class="anim-forest-mist" transform="translate(${mistShift} 0)" pointer-events="none">
    <ellipse cx="640" cy="460" rx="420" ry="40" fill="#e2e8f0" opacity="0.18"/>
    <ellipse cx="280" cy="475" rx="300" ry="30" fill="#cbd5e1" opacity="0.14"/>
    <ellipse cx="980" cy="470" rx="350" ry="35" fill="#cbd5e1" opacity="0.15"/>
  </g>

  <!-- Wet Rain Puddles with Ripples on E19 Forest Road -->
  <g id="rain-puddles" pointer-events="none">
    <!-- Puddle 1 -->
    <ellipse cx="320" cy="565" rx="48" ry="9" fill="#0f172a" opacity="0.75" stroke="#38bdf8" stroke-width="0.8" />
    <ellipse class="anim-puddle-1" cx="320" cy="565" rx="28" ry="6" fill="none" stroke="#93c5fd" stroke-width="1.2" />

    <!-- Puddle 2 -->
    <ellipse cx="680" cy="580" rx="58" ry="11" fill="#0f172a" opacity="0.75" stroke="#38bdf8" stroke-width="0.8" />
    <ellipse class="anim-puddle-2" cx="680" cy="580" rx="36" ry="7" fill="none" stroke="#93c5fd" stroke-width="1.2" />

    <!-- Puddle 3 -->
    <ellipse cx="1010" cy="555" rx="42" ry="8" fill="#0f172a" opacity="0.75" stroke="#38bdf8" stroke-width="0.8" />
    <ellipse class="anim-puddle-3" cx="1010" cy="555" rx="25" ry="5" fill="none" stroke="#93c5fd" stroke-width="1.2" />
  </g>

  <!-- Atmospheric E19 Slanted Rain Streaks Layer -->
  <g class="anim-rain-layer" pointer-events="none">
    ${generateForestRain(t)}
  </g>
    </g>
  `;
}

export const forestRoad: BackgroundDefinition = {
  id: 'forest_road',
  name: 'E19 Motorway Woods / Forest Road',
  render: (t = 0) => getForestRoadSvg(t),
};
