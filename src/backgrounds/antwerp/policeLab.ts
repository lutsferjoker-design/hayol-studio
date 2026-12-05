// ============================================================================
// POLICE FORENSICS & DNA LAB
// High-tech forensic laboratory, DNA sequencing screens, chemical benches
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getPoliceLabSvg(t = 0): string {
  // Monitor screens data pulse
  const screenPulse = 0.7 + 0.18 * Math.sin(t * 4.2);
  const statusLed = Math.sin(t * 6) > 0 ? 1 : 0.2;

  return `
    <g class="bg-police-lab">
      <defs>
        <style>
          @keyframes dnaScanBar {
            0% { transform: translateY(0px); opacity: 0.3; }
            50% { transform: translateY(86px); opacity: 0.9; }
            100% { transform: translateY(0px); opacity: 0.3; }
          }
          @keyframes labLedBlink {
            0%, 100% { opacity: 0.9; }
            45% { opacity: 0.2; }
            50% { opacity: 1; }
            55% { opacity: 0.3; }
          }
          @keyframes labLightPulse {
            0%, 100% { opacity: 0.85; }
            50% { opacity: 1; }
          }
          @keyframes chemBubbleRise {
            0% { transform: translateY(0) scale(0.8); opacity: 0; }
            30% { opacity: 0.8; }
            100% { transform: translateY(-16px) scale(1.2); opacity: 0; }
          }
          .anim-dna-scan { animation: dnaScanBar 3.5s ease-in-out infinite; }
          .anim-lab-led { animation: labLedBlink 1.8s step-end infinite; }
          .anim-lab-light { animation: labLightPulse 4s ease-in-out infinite; }
          .anim-bubble-1 { animation: chemBubbleRise 2.2s ease-in infinite; }
          .anim-bubble-2 { animation: chemBubbleRise 2.8s ease-in infinite 1s; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#142834" />
      <stop offset="60%" stop-color="#1b3646" />
      <stop offset="100%" stop-color="#0f202a" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111d24" />
      <stop offset="40%" stop-color="#0b1318" />
      <stop offset="100%" stop-color="#05090c" />
    </linearGradient>
    <linearGradient id="benchGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2c4554" />
      <stop offset="50%" stop-color="#1f323c" />
      <stop offset="100%" stop-color="#15232b" />
    </linearGradient>
    <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a2b38" />
      <stop offset="100%" stop-color="#09131a" />
    </linearGradient>
    <linearGradient id="coolBeam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bce3ff" stop-opacity="0.24" />
      <stop offset="60%" stop-color="#56cfe1" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="ceilingLight" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#e0f7ff" stop-opacity="0.55" />
      <stop offset="45%" stop-color="#56cfe1" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="monitorGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#56cfe1" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#020407" stop-opacity="0.78" />
    </radialGradient>

    <pattern id="tileGrid" width="100" height="40" patternUnits="userSpaceOnUse">
      <rect width="100" height="40" fill="none" stroke="#12202a" stroke-width="1.5" />
      <line x1="0" y1="40" x2="100" y2="40" stroke="#080e13" stroke-width="2" />
    </pattern>
    <pattern id="wallPanels" width="120" height="120" patternUnits="userSpaceOnUse">
      <rect width="120" height="120" fill="none" stroke="#0d1b24" stroke-width="2" />
      <circle cx="60" cy="60" r="2" fill="#0d1b24" />
    </pattern>

    <symbol id="photoRect">
      <rect width="28" height="34" fill="#5f7182" opacity="0.7" />
      <rect x="3" y="3" width="22" height="22" fill="#202c38" />
      <circle cx="14" cy="4" r="1.5" fill="#d93838" />
    </symbol>

    <symbol id="testTube">
      <rect width="10" height="32" rx="3" fill="#a8e6cf" opacity="0.45" stroke="#dff8ee" stroke-width="1" />
      <ellipse cx="5" cy="2" rx="5" ry="1.5" fill="#ffffff" opacity="0.8" />
      <rect x="1" y="10" width="8" height="20" fill="#2ec4b6" opacity="0.65" />
    </symbol>

    <symbol id="evidenceBag">
      <rect width="40" height="52" rx="2" fill="#d0e1ed" opacity="0.35" stroke="#8cb2cc" stroke-width="1.5" />
      <rect x="4" y="4" width="32" height="10" fill="#ffffff" opacity="0.5" />
      <line x1="4" y1="14" x2="36" y2="14" stroke="#8cb2cc" stroke-width="1" />
      <rect x="10" y="22" width="20" height="16" fill="#1b2e38" opacity="0.6" />
      <circle cx="20" cy="30" r="4" fill="#f1d481" opacity="0.8" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="720" fill="#0b171f" />
  </g>

  <g id="bg-far">
    <rect x="0" y="0" width="1280" height="490" fill="url(#wallGrad)" />
    <rect x="0" y="0" width="1280" height="490" fill="url(#wallPanels)" opacity="0.55" />

    <rect x="0" y="0" width="1280" height="50" fill="#0a141a" stroke="#060c10" stroke-width="2" />
    <line x1="0" y1="50" x2="1280" y2="50" stroke="#233d4d" stroke-width="2" />
    <rect x="0" y="355" width="1280" height="22" fill="#0b161e" stroke="#162c38" stroke-width="1.5" />
    <rect x="0" y="472" width="1280" height="18" fill="#070c10" />
  </g>

  <g id="bg-mid">
    <g id="whiteboard">
      <rect x="360" y="85" width="310" height="195" rx="4" fill="#1f3847" stroke="#0e1b24" stroke-width="4" />
      <rect x="372" y="97" width="286" height="171" fill="#e8edf2" stroke="#b0c4de" stroke-width="1" />
      
      <g stroke="#3b5973" stroke-width="1.5" fill="none" opacity="0.65">
        <path d="M390 135 Q440 120 480 150 T560 130 T640 160" />
        <path d="M400 200 Q460 220 520 190 T630 210" />
      </g>

      <use href="#photoRect" x="395" y="112" />
      <use href="#photoRect" x="482" y="125" />
      <use href="#photoRect" x="575" y="115" />
      <use href="#photoRect" x="435" y="185" />
      <use href="#photoRect" x="530" y="178" />

      <g stroke="#d93838" stroke-width="1.5" fill="none" opacity="0.85">
        <polyline points="409,129 496,142 544,195" />
        <polyline points="496,142 589,132" />
      </g>
    </g>

    <g id="police-emblem">
      <g transform="translate(850, 180)">
        <polygon points="0,-65 60,-20 38,55 -38,55 -60,-20" fill="#1b3442" stroke="#56cfe1" stroke-width="3" />
        <polygon points="0,-52 48,-14 30,44 -30,44 -48,-14" fill="#122530" stroke="#326078" stroke-width="1.5" />
        <polygon points="0,-38 11,-12 38,-12 16,5 24,32 0,16 -24,32 -16,5 -38,-12 -11,-12" fill="#f1d481" opacity="0.9" />
        <circle cx="0" cy="0" r="14" fill="#56cfe1" opacity="0.3" />
      </g>
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#tileGrid)" opacity="0.45" />
    <polygon points="120,555 1160,555 1225,685 55,685" fill="#0d161d" stroke="#1c303d" stroke-width="2" opacity="0.75" />
    <polygon points="138,565 1142,565 1198,675 82,675" fill="none" stroke="#2a4859" stroke-width="1" opacity="0.5" />
  </g>

  <g id="bg-props">
    <ellipse cx="640" cy="625" rx="490" ry="36" fill="#020406" opacity="0.45" />

    <g id="lab-bench">
      <rect x="85" y="435" width="1110" height="190" fill="url(#benchGrad)" stroke="#091218" stroke-width="3" />
      <rect x="85" y="435" width="1110" height="16" fill="#365466" />
      <line x1="85" y1="451" x2="1195" y2="451" stroke="#56cfe1" stroke-width="1.5" opacity="0.6" />
      <rect x="135" y="451" width="180" height="174" fill="#182730" stroke="#0a1217" stroke-width="2" />
      <rect x="365" y="451" width="180" height="174" fill="#182730" stroke="#0a1217" stroke-width="2" />
      <rect x="735" y="451" width="180" height="174" fill="#182730" stroke="#0a1217" stroke-width="2" />
      <rect x="965" y="451" width="180" height="174" fill="#182730" stroke="#0a1217" stroke-width="2" />
      <rect x="214" y="525" width="22" height="6" rx="2" fill="#56cfe1" opacity="0.7" />
      <rect x="444" y="525" width="22" height="6" rx="2" fill="#56cfe1" opacity="0.7" />
      <rect x="814" y="525" width="22" height="6" rx="2" fill="#56cfe1" opacity="0.7" />
      <rect x="1044" y="525" width="22" height="6" rx="2" fill="#56cfe1" opacity="0.7" />
    </g>

    <g id="microscope">
      <rect x="205" y="380" width="46" height="14" rx="2" fill="#2d4352" />
      <path d="M 218 380 V 355 Q 218 340 235 340 H 250" fill="none" stroke="#3b596d" stroke-width="8" stroke-linecap="round" />
      <rect x="240" y="325" width="34" height="22" rx="4" fill="#182730" stroke="#56cfe1" stroke-width="1.5" transform="rotate(-15 240 325)" />
      <path d="M 228 355 L 214 430 H 256 Z" fill="#243744" />
      <circle cx="235" cy="405" r="7" fill="#152028" stroke="#56cfe1" stroke-width="1.5" />
      <rect x="212" y="426" width="32" height="10" fill="#10181e" />
    </g>

    <g id="test-tube-rack">
      <rect x="310" y="402" width="76" height="34" rx="3" fill="#1f323c" stroke="#3b596d" stroke-width="1.5" />
      <line x1="310" y1="412" x2="386" y2="412" stroke="#56cfe1" stroke-width="1.5" />
      <use href="#testTube" x="320" y="385" />
      <use href="#testTube" x="336" y="382" />
      <use href="#testTube" x="352" y="386" />
      <use href="#testTube" x="368" y="383" />
      <!-- Tiny effervescent reaction bubbles in vials -->
      <g pointer-events="none">
        <circle class="anim-bubble-1" cx="325" cy="410" r="1.2" fill="#56cfe1" />
        <circle class="anim-bubble-2" cx="357" cy="412" r="1.2" fill="#56cfe1" />
      </g>
    </g>

    <g id="computer-monitor">
      <rect x="562" y="278" width="168" height="112" rx="4" fill="#0d171e" stroke="#355061" stroke-width="3" />
      <rect x="570" y="286" width="152" height="96" fill="url(#screenGrad)" />
      
      <!-- DNA Scanline Sweep -->
      <g pointer-events="none">
        <line class="anim-dna-scan" x1="570" y1="${(288 + ((t * 40) % 86)).toFixed(1)}" x2="722" y2="${(288 + ((t * 40) % 86)).toFixed(1)}" stroke="#38bdf8" stroke-width="2" opacity="0.8" />
      </g>
      
      <g id="dna-gel-bands" transform="translate(605, 300)">
        <rect x="0" y="0" width="14" height="68" fill="#101b22" />
        <line x1="2" y1="12" x2="12" y2="12" stroke="#56cfe1" stroke-width="3" />
        <line x1="2" y1="24" x2="12" y2="24" stroke="#ff6b6b" stroke-width="3" />
        <line x1="2" y1="36" x2="12" y2="36" stroke="#4ea8de" stroke-width="3" />
        <line x1="2" y1="48" x2="12" y2="48" stroke="#f1d481" stroke-width="3" />

        <rect x="22" y="0" width="14" height="68" fill="#101b22" />
        <line x1="24" y1="12" x2="34" y2="12" stroke="#56cfe1" stroke-width="3" />
        <line x1="24" y1="24" x2="34" y2="24" stroke="#ff6b6b" stroke-width="3" />
        <line x1="24" y1="36" x2="34" y2="36" stroke="#4ea8de" stroke-width="3" />
        <line x1="24" y1="54" x2="34" y2="54" stroke="#2ec4b6" stroke-width="3" />

        <rect x="44" y="0" width="14" height="68" fill="#101b22" />
        <line x1="46" y1="12" x2="56" y2="12" stroke="#56cfe1" stroke-width="3" />
        <line x1="46" y1="24" x2="56" y2="24" stroke="#ff6b6b" stroke-width="3" />
        <line x1="46" y1="42" x2="56" y2="42" stroke="#f1d481" stroke-width="3" />
        <line x1="46" y1="54" x2="56" y2="54" stroke="#2ec4b6" stroke-width="3" />

        <polyline points="68,50 82,30 96,40 110,18" fill="none" stroke="#2ec4b6" stroke-width="2" />
      </g>

      <rect x="635" y="390" width="24" height="46" fill="#1b2d38" />
      <ellipse cx="647" cy="436" rx="34" ry="5" fill="#2d4352" />
    </g>

    <g id="evidence-bags-right">
      <use href="#evidenceBag" x="915" y="390" />
      <use href="#evidenceBag" x="965" y="384" transform="rotate(8 985 410)" />
      <use href="#evidenceBag" x="1025" y="392" />
    </g>
  </g>

  <g id="bg-light" class="anim-lab-light">
    <polygon points="120,50 360,50 510,435 0,435" fill="url(#coolBeam)" />
    <polygon points="560,50 800,50 920,435 440,435" fill="url(#coolBeam)" />
    
    <ellipse cx="240" cy="65" rx="140" ry="45" fill="url(#ceilingLight)" />
    <ellipse cx="680" cy="65" rx="150" ry="45" fill="url(#ceilingLight)" />
    <ellipse cx="1040" cy="65" rx="140" ry="45" fill="url(#ceilingLight)" />

    <circle cx="646" cy="334" r="95" fill="url(#monitorGlow)" />

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>
      <!-- Forensics Monitor Scan Pulse -->
      <rect x="960" y="220" width="160" height="90" fill="#38bdf8" opacity="${screenPulse * 0.15}" pointer-events="none"/>
      <circle class="anim-lab-led" cx="1090" cy="210" r="3.5" fill="#22c55e" opacity="${statusLed}"/>
    </g>
  `;
}

export const policeLab: BackgroundDefinition = {
  id: 'police_lab',
  name: 'Police Forensics & DNA Lab',
  render: (t = 0) => getPoliceLabSvg(t),
};
