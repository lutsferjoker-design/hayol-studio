import fs from 'fs';
import { Resvg } from '@resvg/resvg-js';
import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';
import { forestRoad } from '../src/backgrounds/antwerp/forestRoad.ts';

// Deterministic PRNG for consistent yet perfectly random rain distribution
function pseudoRand(seed) {
  const x = Math.sin(seed * 9999.123) * 10000;
  return x - Math.floor(x);
}

// ----------------------------------------------------------------------------
// RANDOM ORGANIC TURBULENT RAIN GENERATOR
// ----------------------------------------------------------------------------
function generateRandomForestRain(t = 0) {
  const drops = [];
  const TOTAL_DROPS = 165;
  
  // Gusting Belgian autumn wind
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

    let y = (startY + t * speed) % 800 - 40;
    let x = (startX - (t * speed * dropWind) % 1500);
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

// ----------------------------------------------------------------------------
// DYNAMIC FLUTTERING EVIDENCE DOCUMENTS (Paperwork, Receipts, Envelopes)
// ----------------------------------------------------------------------------
function renderScatteredDocuments(t = 0) {
  // Wind gust forces for document fluttering
  const wind1 = Math.sin(t * 3.2);
  const wind2 = Math.cos(t * 4.1);
  const wind3 = Math.sin(t * 5.6);

  // Document 1: Antwerp Diamond Center Manila Envelope (610, 582)
  const env1Rot = -6 + wind1 * 5.5;
  const env1LiftY = -Math.abs(wind1) * 3.2;
  const env1Flap = Math.sin(t * 7.2) * 2.0;

  // Document 2: Delhaize Belgian Grocery Receipt (655, 592) — long ribbon-like fluttering
  const recRot = 14 + wind2 * 8.0;
  const recBend = Math.sin(t * 6.5) * 4.0;

  // Document 3: Diamond Certificate / Inventory Manifest Sheet (705, 574)
  const doc1Rot = -12 + wind2 * 6.5;
  const doc1LiftY = -Math.abs(Math.sin(t * 2.5)) * 3.8;
  const cornerFlap = Math.sin(t * 8.5) * 3.5;

  // Document 4: Bank Wire Transfer Slip (555, 580)
  const doc2Rot = 8 + wind3 * 5.0;

  // Document 5: Small loose receipt scraps tumbling / blowing along ground (675, 602)
  const scrapX = 675 + Math.sin(t * 1.4) * 8;
  const scrapY = 602 - Math.abs(Math.sin(t * 4.2)) * 3;
  const scrapRot = Math.sin(t * 3.8) * 16;

  // Document 6: Second Diamond Center envelope peeking near trash bag (780, 578)
  const env2Rot = 24 + Math.sin(t * 2.8) * 4.2;

  // Document 7: Half-torn envelope with paper sticking out (590, 595)
  const env3Rot = -18 + Math.cos(t * 3.6) * 5.0;

  return `
    <g id="scattered-heist-evidence" pointer-events="none">
      <!-- Ground shadows for documents -->
      <ellipse cx="612" cy="585" rx="20" ry="4" fill="#000000" opacity="0.6" />
      <ellipse cx="660" cy="595" rx="16" ry="3.5" fill="#000000" opacity="0.55" />
      <ellipse cx="708" cy="578" rx="22" ry="4.5" fill="#000000" opacity="0.6" />
      <ellipse cx="558" cy="583" rx="14" ry="3" fill="#000000" opacity="0.5" />
      <ellipse cx="${scrapX.toFixed(1)}" cy="604" rx="8" ry="2" fill="#000000" opacity="0.45" />

      <!-- DOC 1: Antwerp Diamond Center Manila Envelope -->
      <g transform="translate(610 ${(582 + env1LiftY).toFixed(1)}) rotate(${env1Rot.toFixed(1)})">
        <rect x="-18" y="-12" width="36" height="24" rx="2" fill="#d97706" stroke="#92400e" stroke-width="1" />
        <rect x="-16" y="-10" width="32" height="20" fill="#fef3c7" />
        <!-- Airmail edge stripes -->
        <line x1="-16" y1="-10" x2="16" y2="-10" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 3" />
        <line x1="-16" y1="10" x2="16" y2="10" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="3 3" />
        <!-- Antwerp Diamond Center official blue round stamp -->
        <circle cx="6" cy="0" r="5" fill="none" stroke="#1d4ed8" stroke-width="0.9" opacity="0.85" />
        <text x="6" y="2.5" font-family="Arial, sans-serif" font-size="3.5" font-weight="900" fill="#1d4ed8" text-anchor="middle">ADC</text>
        <!-- Fluttering open flap corner -->
        <path d="M -16 -10 L 0 ${(-2 + env1Flap).toFixed(1)} L 16 -10 Z" fill="#fde68a" stroke="#b45309" stroke-width="0.8" />
      </g>

      <!-- DOC 2: Delhaize Salami Grocery Receipt (fluttering ribbon) -->
      <g transform="translate(655 592) rotate(${recRot.toFixed(1)})">
        <path d="M -5 -16 Q 0 ${-8 + recBend.toFixed(1)} 2 0 Q 4 ${8 - recBend.toFixed(1)} -2 16 L 3 16 Q 9 ${8 - recBend.toFixed(1)} 7 0 Q 5 ${-8 + recBend.toFixed(1)} 0 -16 Z" 
              fill="#f8fafc" stroke="#94a3b8" stroke-width="0.7" />
        <!-- Printed receipt barcode & item dots -->
        <line x1="-2" y1="-12" x2="1" y2="-12" stroke="#475569" stroke-width="0.7" />
        <line x1="-1" y1="-7" x2="3" y2="-7" stroke="#475569" stroke-width="0.7" />
        <line x1="1" y1="-2" x2="4" y2="-2" stroke="#475569" stroke-width="0.7" />
        <line x1="0" y1="5" x2="4" y2="5" stroke="#dc2626" stroke-width="0.8" />
        <line x1="-2" y1="10" x2="2" y2="10" stroke="#475569" stroke-width="0.7" />
      </g>

      <!-- DOC 3: Diamond Inventory Manifest Sheet (Printed Carat Sheet) -->
      <g transform="translate(705 ${(574 + doc1LiftY).toFixed(1)}) rotate(${doc1Rot.toFixed(1)})">
        <polygon points="-16,-20 16,-20 16,16 -16,16" fill="#f1f5f9" stroke="#64748b" stroke-width="0.8" />
        <!-- Printed document lines -->
        <line x1="-12" y1="-15" x2="8" y2="-15" stroke="#334155" stroke-width="1" />
        <line x1="-12" y1="-11" x2="12" y2="-11" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="-7" x2="12" y2="-7" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="-3" x2="12" y2="-3" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="1" x2="6" y2="1" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="5" x2="10" y2="5" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="9" x2="12" y2="9" stroke="#94a3b8" stroke-width="0.6" />
        <!-- Fluttering top-right dog-eared corner -->
        <polygon points="12,-20 16,-20 16,${(-16 + cornerFlap).toFixed(1)}" fill="#cbd5e1" stroke="#64748b" stroke-width="0.5" />
      </g>

      <!-- DOC 4: Bank Wire Transfer Slip -->
      <g transform="translate(555 580) rotate(${doc2Rot.toFixed(1)})">
        <rect x="-14" y="-8" width="28" height="16" rx="1" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8" />
        <line x1="-11" y1="-4" x2="4" y2="-4" stroke="#0284c7" stroke-width="0.8" />
        <line x1="-11" y1="0" x2="10" y2="0" stroke="#0369a1" stroke-width="0.6" />
        <line x1="-11" y1="4" x2="6" y2="4" stroke="#0369a1" stroke-width="0.6" />
      </g>

      <!-- DOC 5: Tumbling loose paper scrap drifting in the wind -->
      <g transform="translate(${scrapX.toFixed(1)} ${scrapY.toFixed(1)}) rotate(${scrapRot.toFixed(1)})">
        <polygon points="-5,-4 6,-5 4,5 -6,3" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-3" y1="-1" x2="3" y2="-1" stroke="#64748b" stroke-width="0.5" />
        <line x1="-2" y1="2" x2="2" y2="2" stroke="#64748b" stroke-width="0.5" />
      </g>

      <!-- DOC 6: Second ADC Envelope near trash bag -->
      <g transform="translate(780 578) rotate(${env2Rot.toFixed(1)})">
        <rect x="-16" y="-10" width="32" height="20" rx="1.5" fill="#fef3c7" stroke="#b45309" stroke-width="0.8" />
        <circle cx="4" cy="0" r="4.5" fill="none" stroke="#dc2626" stroke-width="0.8" opacity="0.8" />
        <line x1="-12" y1="-5" x2="1" y2="-5" stroke="#475569" stroke-width="0.6" />
        <line x1="-12" y1="0" x2="-2" y2="0" stroke="#475569" stroke-width="0.6" />
      </g>

      <!-- DOC 7: Torn envelope with white folded note sticking out -->
      <g transform="translate(590 595) rotate(${env3Rot.toFixed(1)})">
        <rect x="-15" y="-9" width="30" height="18" rx="1" fill="#f1f5f9" stroke="#94a3b8" stroke-width="0.8" />
        <!-- Folded letter peeking out -->
        <polygon points="-11,-15 5,-15 5,-9 -11,-9" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.7" />
        <line x1="-9" y1="-12" x2="2" y2="-12" stroke="#334155" stroke-width="0.6" />
      </g>
    </g>
  `;
}

// Build composite test
const t = 2.0;
const sc19 = ANTWERP_SCENES[18];

const testSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  ${forestRoad.render(t)}
  ${renderScatteredDocuments(t)}
  ${sc19.renderActorsSvg(t)}
  <g class="anim-forest-rain-v2" pointer-events="none">
    ${generateRandomForestRain(t)}
  </g>
</svg>`;

const resvg = new Resvg(testSvg);
fs.writeFileSync('scripts/test_shot_10a_v2.png', resvg.render().asPng());
console.log('Saved test_shot_10a_v2.png');
