// ============================================================================
// BELGIAN APPEALS COURTROOM
// Oak wainscoting, judge's dais, cathedral arched windows with majestic sunbeams
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getCourtroomSvg(t = 0): string {
  // Sunbeams streaming with floating dust motes
  const motes = [
    { x: 135 + Math.sin(t * 0.9) * 15, y: 140 + ((t * 14) % 250) },
    { x: 1145 + Math.cos(t * 0.8) * 15, y: 120 + ((t * 16 + 50) % 250) },
    { x: 160 + Math.sin(t * 1.2) * 12, y: 180 + ((t * 12 + 120) % 250) },
    { x: 1120 + Math.cos(t * 1.1) * 14, y: 160 + ((t * 15 + 180) % 250) },
  ].map(m => `<circle cx="${m.x}" cy="${m.y}" r="1.5" fill="#fef08a" opacity="0.38"/>`).join('');

  return `
    <g class="bg-courtroom">
      <defs>
        <style>
          @keyframes cathedralSunbeams {
            0%, 100% { opacity: 0.7; }
            50% { opacity: 1; }
          }
          @keyframes scalesOfJusticeBalance {
            0% { transform: rotate(-2deg); }
            50% { transform: rotate(2deg); }
            100% { transform: rotate(-2deg); }
          }
          @keyframes goldenMoteFloat {
            0% { transform: translateY(0px) translateX(0px); opacity: 0.15; }
            50% { transform: translateY(-30px) translateX(8px); opacity: 0.55; }
            100% { transform: translateY(-60px) translateX(15px); opacity: 0; }
          }
          .anim-cathedral-rays { animation: cathedralSunbeams 5s ease-in-out infinite; }
          .anim-scales-tilt { animation: scalesOfJusticeBalance 6s ease-in-out infinite; transform-origin: 0px -18px; }
          .anim-court-mote1 { animation: goldenMoteFloat 7s ease-in-out infinite; }
          .anim-court-mote2 { animation: goldenMoteFloat 8.5s ease-in-out infinite 2.5s; }
          .anim-court-mote3 { animation: goldenMoteFloat 6.5s ease-in-out infinite 4s; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#121824" />
      <stop offset="60%" stop-color="#1b2638" />
      <stop offset="100%" stop-color="#0f1622" />
    </linearGradient>
    <linearGradient id="woodDark" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2a1418" />
      <stop offset="50%" stop-color="#1e0c10" />
      <stop offset="100%" stop-color="#14070a" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#160e12" />
      <stop offset="40%" stop-color="#0e080a" />
      <stop offset="100%" stop-color="#060305" />
    </linearGradient>
    <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4a3b2c" />
      <stop offset="50%" stop-color="#8c6239" />
      <stop offset="100%" stop-color="#c48a4d" />
    </linearGradient>
    <linearGradient id="warmRay" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.22" />
      <stop offset="60%" stop-color="#f1d481" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#f1d481" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#03050a" stop-opacity="0.82" />
    </radialGradient>

    <pattern id="parquet" width="120" height="30" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="120" y2="0" stroke="#080406" stroke-width="1.5" />
      <line x1="60" y1="0" x2="48" y2="30" stroke="#080406" stroke-width="1" />
    </pattern>
    <pattern id="wainscot" width="40" height="90" patternUnits="userSpaceOnUse">
      <rect width="40" height="90" fill="none" stroke="#12080a" stroke-width="2" />
      <rect x="4" y="6" width="32" height="78" fill="none" stroke="#1a0c0e" stroke-width="1.5" />
    </pattern>

    <clipPath id="winClipL">
      <rect x="65" y="85" width="140" height="310" />
    </clipPath>
    <clipPath id="winClipR">
      <rect x="1075" y="85" width="140" height="310" />
    </clipPath>

    <symbol id="emblemShield">
      <path d="M0,-24 C16,-24 24,-10 20,8 C14,24 0,36 0,36 C0,36 -14,24 -20,8 C-24,-10 -16,-24 0,-24 Z" fill="#2b1f14" stroke="#8c7343" stroke-width="2" />
      <path d="M0,-16 L12,4 L0,22 L-12,4 Z" fill="#d4b572" opacity="0.6" />
    </symbol>
    <symbol id="emblemScales">
      <circle cx="0" cy="-18" r="5" fill="#8c7343" />
      <line x1="-22" y1="-12" x2="22" y2="-12" stroke="#8c7343" stroke-width="2.5" />
      <line x1="0" y1="-18" x2="0" y2="14" stroke="#8c7343" stroke-width="2" />
      <path d="M-22,-12 L-28,4 L-16,4 Z" fill="#8c7343" />
      <path d="M22,-12 L16,4 L28,4 Z" fill="#8c7343" />
      <path d="M-6,14 H6" stroke="#8c7343" stroke-width="2" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <g clip-path="url(#winClipL)">
      <rect x="65" y="85" width="140" height="310" fill="url(#windowSky)" />
      <circle cx="135" cy="180" r="45" fill="#f1d481" opacity="0.4" />
    </g>
    <g clip-path="url(#winClipR)">
      <rect x="1075" y="85" width="140" height="310" fill="url(#windowSky)" />
      <circle cx="1145" cy="180" r="45" fill="#f1d481" opacity="0.4" />
    </g>
  </g>

  <g id="bg-far">
    <rect x="0" y="0" width="1280" height="490" fill="url(#wallGrad)" />
    
    <rect x="45" y="65" width="180" height="350" fill="none" stroke="#0a0d14" stroke-width="12" />
    <rect x="65" y="85" width="140" height="310" fill="none" stroke="#25354d" stroke-width="3" />
    <line x1="135" y1="85" x2="135" y2="395" stroke="#0a0d14" stroke-width="4" />
    <line x1="65" y1="240" x2="205" y2="240" stroke="#0a0d14" stroke-width="4" />

    <rect x="1055" y="65" width="180" height="350" fill="none" stroke="#0a0d14" stroke-width="12" />
    <rect x="1075" y="85" width="140" height="310" fill="none" stroke="#25354d" stroke-width="3" />
    <line x1="1145" y1="85" x2="1145" y2="395" stroke="#0a0d14" stroke-width="4" />
    <line x1="1075" y1="240" x2="1215" y2="240" stroke="#0a0d14" stroke-width="4" />

    <rect x="0" y="380" width="1280" height="110" fill="url(#woodDark)" />
    <rect x="0" y="380" width="1280" height="110" fill="url(#wainscot)" opacity="0.75" />
    <line x1="0" y1="380" x2="1280" y2="380" stroke="#080406" stroke-width="4" />
    <line x1="0" y1="486" x2="1280" y2="486" stroke="#080406" stroke-width="4" />

    <g id="judge-bench-back">
      <rect x="450" y="340" width="380" height="150" fill="url(#woodDark)" stroke="#090406" stroke-width="3" />
      <rect x="465" y="355" width="350" height="120" fill="#180b0e" stroke="#2b1418" stroke-width="1.5" />
      <rect x="525" y="375" width="75" height="85" fill="#100709" stroke="#210f12" stroke-width="1" />
      <rect x="680" y="375" width="75" height="85" fill="#100709" stroke="#210f12" stroke-width="1" />
      <rect x="435" y="330" width="410" height="14" fill="#241014" stroke="#090406" stroke-width="1.5" />
    </g>

    <g id="wall-emblems" transform="translate(640, 235)">
      <use href="#emblemShield" x="-75" y="0" />
      <g class="anim-scales-tilt">
        <use href="#emblemScales" x="0" y="-8" />
      </g>
      <use href="#emblemShield" x="75" y="0" />
    </g>
  </g>

  <g id="bg-mid">
    <g id="witness-stand">
      <rect x="945" y="405" width="235" height="85" fill="url(#woodDark)" stroke="#080305" stroke-width="2.5" />
      <rect x="960" y="420" width="205" height="58" fill="#150a0c" stroke="#241014" stroke-width="1.5" />
      <rect x="935" y="395" width="255" height="12" fill="#241014" stroke="#080305" stroke-width="1.5" />
      <rect x="965" y="360" width="195" height="38" fill="url(#woodDark)" stroke="#080305" stroke-width="2" />
    </g>

    <g id="judge-bench-front">
      <path d="M420 440 L860 440 L895 500 L385 500 Z" fill="url(#woodDark)" stroke="#090406" stroke-width="3" />
      <line x1="420" y1="440" x2="860" y2="440" stroke="#3b1920" stroke-width="2" />
      <rect x="445" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
      <rect x="582" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
      <rect x="720" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#parquet)" opacity="0.65" />
    <polygon points="310,545 970,545 1045,695 235,695" fill="#0d0709" stroke="#210f12" stroke-width="2" opacity="0.7" />
  </g>

  <g id="bg-props">
    <ellipse cx="640" cy="590" rx="460" ry="32" fill="#020102" opacity="0.45" />

    <g id="bench-left">
      <rect x="35" y="525" width="195" height="125" fill="url(#woodDark)" stroke="#080305" stroke-width="2" />
      <rect x="48" y="540" width="168" height="55" fill="#150a0c" stroke="#241014" stroke-width="1.5" />
      <rect x="25" y="515" width="215" height="14" fill="#241014" stroke="#080305" stroke-width="1.5" />
      <rect x="30" y="635" width="12" height="40" fill="#090406" />
      <rect x="208" y="635" width="12" height="40" fill="#090406" />
    </g>

    <g id="bench-right">
      <rect x="1050" y="525" width="195" height="125" fill="url(#woodDark)" stroke="#080305" stroke-width="2" />
      <rect x="1064" y="540" width="168" height="55" fill="#150a0c" stroke="#241014" stroke-width="1.5" />
      <rect x="1040" y="515" width="215" height="14" fill="#241014" stroke="#080305" stroke-width="1.5" />
      <rect x="1045" y="635" width="12" height="40" fill="#090406" />
      <rect x="1223" y="635" width="12" height="40" fill="#090406" />
    </g>

    <g id="gavel">
      <rect x="630" y="432" width="20" height="6" rx="1" fill="#c49a4d" />
      <rect x="625" y="425" width="30" height="8" rx="2" fill="#523219" stroke="#1f1107" stroke-width="1" />
    </g>
  </g>

  <g id="bg-light" class="anim-cathedral-rays" opacity="${(0.75 + 0.25 * Math.sin(t * 1.5)).toFixed(2)}">
    <polygon points="65,85 205,85 410,490 0,490" fill="url(#warmRay)" />
    <polygon points="1075,85 1215,85 1280,490 870,490" fill="url(#warmRay)" />

    <circle cx="135" cy="240" r="130" fill="url(#lampGlow)" opacity="0.6" />
    <circle cx="1145" cy="240" r="130" fill="url(#lampGlow)" opacity="0.6" />

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>
      <!-- Suspended Floating Golden Motes -->
      <g pointer-events="none">
        <circle class="anim-court-mote1" cx="150" cy="300" r="2.2" fill="#fef08a" />
        <circle class="anim-court-mote2" cx="240" cy="380" r="1.8" fill="#fef08a" />
        <circle class="anim-court-mote3" cx="1120" cy="280" r="2.4" fill="#fef08a" />
        <circle class="anim-court-mote1" cx="1030" cy="360" r="1.6" fill="#fef08a" />
      </g>
      <g class="ambient-court-motes" pointer-events="none">
        ${motes}
      </g>
    </g>
  `;
}

export const courtroom: BackgroundDefinition = {
  id: 'courtroom',
  name: 'Belgian Appeals Courtroom',
  render: (t = 0) => getCourtroomSvg(t),
};
