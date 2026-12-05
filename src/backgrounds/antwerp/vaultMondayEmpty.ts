// ============================================================================
// VAULT MONDAY MORNING (CRIME SCENE)
// Ransacked safe boxes, scattered documents, yellow police line barrier tape
// Procedural cinematic lighting, dynamic flashlight sweep, drifting floor mist
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getVaultMondayEmptySvg(t = 0): string {
  // Completely steady, solid bank vault background — safe boxes do not move, shake or jitter
  const paperY = (Math.sin(t * 1.5) * 1.2).toFixed(1);
  const paperRot = (Math.sin(t * 1.2) * 1.0).toFixed(2);

  // Steady architectural light beam angles (fixed majestic shafts of light from ceiling)
  const b1Angle = '0.00';
  const b2Angle = '0.00';
  const b3Angle = '0.00';

  // Blinking alarm and broken sensor indicators on safe rows
  const ledRed = (Math.sin(t * 3.4) > 0.15);
  const ledAmber = (Math.sin(t * 2.6 + 1.2) > -0.1);
  const tubeFlicker = (0.92 + 0.05 * Math.sin(t * 2.5)).toFixed(2);

  // Rolling floor mist positions
  const mist1X = (((t * 22) % 1500) - 120).toFixed(1);
  const mist2X = (1450 - ((t * 16) % 1600)).toFixed(1);

  // Generate 16 floating atmospheric dust particles across the volumetric beams
  const dustParticles = Array.from({ length: 16 }).map((_, i) => {
    const speed = 14 + (i % 4) * 3.5;
    const baseX = ((i * 82) + 40) % 1200;
    const dx = Math.sin(t * (0.8 + (i % 3) * 0.3) + i) * 24;
    const dy = 550 - (((t * speed) + i * 32) % 360);
    const op = (0.2 + 0.45 * Math.sin(t * 1.8 + i)).toFixed(2);
    const r = (1.6 + (i % 3) * 0.5).toFixed(1);
    const col = i % 2 === 0 ? '#e0f2fe' : '#bae6fd';
    return `<circle cx="${(baseX + dx).toFixed(1)}" cy="${dy.toFixed(1)}" r="${r}" fill="${col}" opacity="${op}" />`;
  }).join('');

  return `
    <g class="bg-vault-monday-empty">
      <defs>
        <style>
          @keyframes crimeTapeWave {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-4px) rotate(0.6deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          @keyframes loosePaperRustle {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(2deg) translateY(-2px); }
          }
          @keyframes forensicFlash {
            0%, 94%, 98%, 100% { opacity: 0; }
            95% { opacity: 0.85; }
            96% { opacity: 0.1; }
            97% { opacity: 0.95; }
          }
          .anim-tape-wave { animation: crimeTapeWave 3.5s ease-in-out infinite; transform-origin: 0px 410px; }
          .anim-paper-rustle { animation: loosePaperRustle 2.6s ease-in-out infinite; }
          .anim-forensic-flash { animation: forensicFlash 6s infinite; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0c1824" />
      <stop offset="50%" stop-color="#142436" />
      <stop offset="100%" stop-color="#0a131e" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0e1722" />
      <stop offset="40%" stop-color="#080e15" />
      <stop offset="100%" stop-color="#04070a" />
    </linearGradient>
    <linearGradient id="boxGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#192a3d" />
      <stop offset="100%" stop-color="#0e1724" />
    </linearGradient>
    <linearGradient id="coolBeam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cbe6ff" stop-opacity="0.30" />
      <stop offset="55%" stop-color="#56cfe1" stop-opacity="0.10" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="ceilingLight" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#e8f6ff" stop-opacity="0.75" />
      <stop offset="45%" stop-color="#56cfe1" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="flashlightSpot" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.65" />
      <stop offset="40%" stop-color="#67e8f9" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#020407" stop-opacity="0.82" />
    </radialGradient>

    <pattern id="safePattern" width="52" height="26" patternUnits="userSpaceOnUse">
      <rect width="50" height="24" x="1" y="1" fill="url(#boxGrad)" stroke="#060b12" stroke-width="1.5" />
      <line x1="2" y1="2" x2="49" y2="2" stroke="#253a52" stroke-width="1" opacity="0.6" />
      <rect x="6" y="9" width="12" height="5" fill="#24384d" />
      <rect x="7" y="10" width="10" height="3" fill="#52708f" />
      <circle cx="38" cy="12" r="2" fill="#070c14" stroke="#324b66" stroke-width="1" />
      <circle cx="44" cy="12" r="2" fill="#070c14" stroke="#324b66" stroke-width="1" />
    </pattern>

    <symbol id="safeSection">
      <rect width="260" height="364" fill="url(#safePattern)" />
      <rect width="260" height="364" fill="none" stroke="#05090f" stroke-width="4" />
    </symbol>

    <symbol id="pillar">
      <rect width="28" height="430" fill="#0b1522" stroke="#050a10" stroke-width="2" />
      <rect x="4" y="0" width="20" height="430" fill="#112133" />
      <line x1="6" y1="0" x2="6" y2="430" stroke="#223a54" stroke-width="1" />
    </symbol>

    <symbol id="openDrawerLeft">
      <rect width="50" height="24" fill="#04080e" stroke="#081018" stroke-width="1.5" />
      <polygon points="50,24 64,19 64,6 50,1" fill="#1b2f44" stroke="#0d1722" stroke-width="1" />
      <polygon points="0,24 18,32 18,12 0,4" fill="#09121c" />
      <rect x="-26" y="15" width="52" height="18" fill="#223a54" stroke="#0d1722" stroke-width="1.5" />
      <rect x="-16" y="21" width="14" height="6" fill="#7890a8" />
    </symbol>

    <symbol id="openDrawerRight">
      <rect width="50" height="24" fill="#04080e" stroke="#081018" stroke-width="1.5" />
      <polygon points="0,24 -14,19 -14,6 0,1" fill="#1b2f44" stroke="#0d1722" stroke-width="1" />
      <polygon points="50,24 32,32 32,12 50,4" fill="#09121c" />
      <rect x="24" y="15" width="52" height="18" fill="#223a54" stroke="#0d1722" stroke-width="1.5" />
      <rect x="36" y="21" width="14" height="6" fill="#546e85" />
    </symbol>

    <symbol id="marker">
      <polygon points="0,0 12,0 6,-16" fill="#f1d481" stroke="#0a121c" stroke-width="1" />
      <circle cx="6" cy="-12" r="2.5" fill="#111c26" />
    </symbol>
  </defs>

  <!-- 1. DEEP BACKGROUND & ARCHITECTURAL VAULT -->
  <g id="bg-sky">
    <rect width="1280" height="720" fill="#050a10" />
  </g>

  <g id="bg-far">
    <rect x="0" y="0" width="1280" height="490" fill="url(#wallGrad)" />
    
    <rect x="0" y="0" width="1280" height="60" fill="#060c14" stroke="#03060a" stroke-width="2" />
    <line x1="0" y1="42" x2="1280" y2="42" stroke="#16293d" stroke-width="3" />
    
    <!-- Fluorescent fixtures with micro-hum -->
    <g fill="#0b1624" stroke="#050a10" stroke-width="1.5">
      <rect x="140" y="12" width="180" height="16" rx="2" />
      <rect x="550" y="12" width="180" height="16" rx="2" />
      <rect x="960" y="12" width="180" height="16" rx="2" />
    </g>
    <!-- Light tube strips with procedural flicker -->
    <rect x="145" y="15" width="170" height="10" rx="1" fill="#cbe6ff" opacity="${tubeFlicker}" />
    <rect x="555" y="15" width="170" height="10" rx="1" fill="#e8f6ff" opacity="${tubeFlicker}" />
    <rect x="965" y="15" width="170" height="10" rx="1" fill="#cbe6ff" opacity="${(0.85 + 0.1 * Math.sin(t * 2.2)).toFixed(2)}" />

    <rect x="0" y="454" width="1280" height="36" fill="#08101a" stroke="#04080e" stroke-width="2" />
    <line x1="0" y1="456" x2="1280" y2="456" stroke="#1d344d" stroke-width="1" />
  </g>

  <!-- 2. SAFE-DEPOSIT BOX WALLS WITH ALARM SENSOR LIGHTS -->
  <g id="bg-mid">
    <use href="#safeSection" x="62" y="90" />
    <use href="#safeSection" x="350" y="90" />
    <use href="#safeSection" x="670" y="90" />
    <use href="#safeSection" x="958" y="90" />

    <use href="#pillar" x="34" y="60" />
    <use href="#pillar" x="322" y="60" />
    <use href="#pillar" x="610" y="60" />
    <use href="#pillar" x="642" y="60" />
    <use href="#pillar" x="930" y="60" />
    <use href="#pillar" x="1218" y="60" />

    <rect x="622" y="60" width="36" height="430" fill="#09131e" stroke="#04080e" stroke-width="2" />

    <!-- Active Wall Security & Sensor LEDs -->
    <g id="vault-led-indicators">
      <circle cx="50" cy="80" r="3" fill="${ledRed ? '#ef4444' : '#450a0a'}" stroke="#1f2937" stroke-width="0.8" />
      <circle cx="338" cy="80" r="3" fill="${ledAmber ? '#f59e0b' : '#78350f'}" stroke="#1f2937" stroke-width="0.8" />
      <circle cx="626" cy="80" r="3.5" fill="${ledRed ? '#dc2626' : '#300a0a'}" stroke="#1f2937" stroke-width="0.8" />
      <circle cx="946" cy="80" r="3" fill="${ledAmber ? '#f59e0b' : '#78350f'}" stroke="#1f2937" stroke-width="0.8" />
      <circle cx="1234" cy="80" r="3" fill="${ledRed ? '#ef4444' : '#450a0a'}" stroke="#1f2937" stroke-width="0.8" />
    </g>

    <g id="scattered-open-drawers">
      <use href="#openDrawerLeft" x="115" y="145" />
      <use href="#openDrawerLeft" x="167" y="221" />
      <use href="#openDrawerLeft" x="219" y="119" />
      <use href="#openDrawerLeft" x="167" y="325" />
      <use href="#openDrawerLeft" x="271" y="273" />

      <use href="#openDrawerRight" x="402" y="170" />
      <use href="#openDrawerRight" x="506" y="248" />
      <use href="#openDrawerRight" x="454" y="300" />
      <use href="#openDrawerRight" x="506" y="119" />

      <use href="#openDrawerLeft" x="722" y="196" />
      <use href="#openDrawerLeft" x="826" y="145" />
      <use href="#openDrawerLeft" x="774" y="273" />
      <use href="#openDrawerLeft" x="826" y="351" />

      <use href="#openDrawerRight" x="1011" y="132" />
      <use href="#openDrawerRight" x="1115" y="221" />
      <use href="#openDrawerRight" x="1063" y="299" />
      <use href="#openDrawerRight" x="1115" y="377" />
    </g>
  </g>

  <!-- 3. FLOOR WITH REALISTIC SHADOWS AND TILES -->
  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    
    <g stroke="#0e1b2b" stroke-width="1.5" opacity="0.8">
      <line x1="0" y1="530" x2="1280" y2="530" />
      <line x1="0" y1="585" x2="1280" y2="585" />
      <line x1="0" y1="655" x2="1280" y2="655" />
      <line x1="220" y1="490" x2="60" y2="720" />
      <line x1="480" y1="490" x2="410" y2="720" />
      <line x1="800" y1="490" x2="870" y2="720" />
      <line x1="1060" y1="490" x2="1220" y2="720" />
    </g>

    <!-- Drifting volumetric ground fog/mist -->
    <ellipse cx="${mist1X}" cy="625" rx="350" ry="42" fill="#56cfe1" opacity="0.12" pointer-events="none" />
    <ellipse cx="${mist2X}" cy="645" rx="420" ry="50" fill="#38bdf8" opacity="0.10" pointer-events="none" />
  </g>

  <!-- 4. FOREGROUND PROPS (BOXES, FLUTTERING PAPERS, MOVING POLICE TAPE) -->
  <g id="bg-props">
    <!-- Police Line Tape (Steady, Securely Positioned Across Floor) -->
    <g id="police-tape-left">
      <polygon points="-10,410 245,615 270,595 15,390" fill="#f1d481" stroke="#0a121c" stroke-width="1.5" />
      <g fill="#0c1420" font-family="sans-serif" font-weight="bold" font-size="11" letter-spacing="3">
        <text x="35" y="432" transform="rotate(38 35 432)">POLICE LINE</text>
        <text x="125" y="502" transform="rotate(38 125 502)">DO NOT CROSS</text>
      </g>
      <line x1="210" y1="575" x2="235" y2="635" stroke="#162436" stroke-width="5" />
    </g>

    <g id="cardboard-boxes-papers">
      <g transform="translate(365, 545)">
        <polygon points="0,50 64,36 122,50 58,64" fill="#8c6d46" stroke="#3d2c18" stroke-width="1.5" />
        <polygon points="0,50 0,22 64,8 64,36" fill="#b59468" stroke="#3d2c18" stroke-width="1.5" />
        <polygon points="64,36 64,8 122,22 122,50" fill="#a38258" stroke="#3d2c18" stroke-width="1.5" />
        <line x1="32" y1="15" x2="32" y2="43" stroke="#5c452b" stroke-width="1.5" />
        <line x1="93" y1="15" x2="93" y2="36" stroke="#5c452b" stroke-width="1.5" />
      </g>

      <g transform="translate(860, 565)">
        <polygon points="0,42 52,30 98,42 46,54" fill="#a38258" stroke="#3d2c18" stroke-width="1.5" />
        <polygon points="0,42 0,16 52,4 52,30" fill="#c4a275" stroke="#3d2c18" stroke-width="1.5" />
        <polygon points="52,30 52,4 98,16 98,42" fill="#b59468" stroke="#3d2c18" stroke-width="1.5" />
      </g>

      <!-- Scattered papers on the floor -->
      <g fill="#e8edf2" stroke="#b0c4de" stroke-width="0.8">
        <polygon points="215,605 265,595 272,625 222,635" transform="rotate(-12 240 615)" />
        <polygon points="285,618 335,610 340,638 290,646" transform="rotate(8 310 630)" />
        <polygon points="610,580 670,572 675,602 615,610" transform="rotate(16 640 590)" />
        <polygon points="740,612 795,605 802,632 748,638" transform="rotate(-15 770 620)" />
        <polygon points="985,590 1035,582 1042,612 992,620" transform="rotate(22 1010 600)" />
      </g>
    </g>

    <g id="evidence-markers">
      <use href="#marker" x="250" y="625" />
      <use href="#marker" x="655" y="605" />
      <use href="#marker" x="805" y="635" />
      <use href="#marker" x="1035" y="615" />
    </g>
  </g>

  <!-- 5. CINEMATIC VAULT VOLUMETRIC LIGHT SHAFTS (ROCK-SOLID ARCHITECTURAL BEAMS) -->
  <g id="bg-light" pointer-events="none">
    <!-- Steady beam 1 from left ceiling fixture -->
    <polygon points="120,50 360,50 520,490 -10,490" fill="url(#coolBeam)" />

    <!-- Steady beam 2 from center ceiling fixture -->
    <polygon points="560,50 800,50 940,490 420,490" fill="url(#coolBeam)" />

    <!-- Steady beam 3 from right ceiling fixture -->
    <polygon points="940,50 1140,50 1260,490 820,490" fill="url(#coolBeam)" opacity="0.65" />

    <!-- Ceiling light blooms -->
    <ellipse cx="240" cy="65" rx="140" ry="45" fill="url(#ceilingLight)" opacity="0.9" />
    <ellipse cx="680" cy="65" rx="150" ry="45" fill="url(#ceilingLight)" opacity="0.95" />
    <ellipse cx="1040" cy="65" rx="140" ry="45" fill="url(#ceilingLight)" opacity="0.9" />

    <!-- Vignette frame shadow -->
    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>

  <!-- 6. AMBIENT FLOATING DUST PARTICLES (16 ACTIVE MOTES) -->
  <g pointer-events="none">
    ${dustParticles}
  </g>

  <!-- 7. POLICE BARRIER TAPE ACROSS FLOOR (STEADY & CRISP) -->
  <g pointer-events="none">
    <line x1="0" y1="465" x2="1280" y2="455" stroke="#facc15" stroke-width="3" opacity="0.75"/>
    <line x1="0" y1="467" x2="1280" y2="457" stroke="#000000" stroke-width="1" stroke-dasharray="25 15" opacity="0.8"/>
  </g>
    </g>
  `;
}

export const vaultMondayEmpty: BackgroundDefinition = {
  id: 'vault_monday_empty',
  name: 'Vault Monday Morning (Crime Scene)',
  render: (t = 0) => getVaultMondayEmptySvg(t),
};
