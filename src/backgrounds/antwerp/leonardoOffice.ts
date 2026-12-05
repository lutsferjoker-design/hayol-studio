// ============================================================================
// LEONARDO'S DIAMOND CENTRE OFFICE
// Prestigious merchant facade, mahogany interior, sunbeams through window
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getLeonardoOfficeSvg(t = 0): string {
  const sunPulse = 0.2 + 0.05 * Math.sin(t * 1.8);
  
  // Sunlight floating dust specks
  const dust = [
    { x: 130 + Math.sin(t * 0.9) * 14, y: 120 + ((t * 15) % 260) },
    { x: 175 + Math.cos(t * 1.2) * 16, y: 90 + ((t * 19 + 60) % 260) },
    { x: 210 + Math.sin(t * 0.7 + 1) * 12, y: 140 + ((t * 13 + 130) % 260) },
  ].map(d => `<circle cx="${d.x}" cy="${d.y}" r="1.4" fill="#fef08a" opacity="0.4"/>`).join('');

  return `
    <g class="bg-leonardo-office">
      <defs>
        <style>
          @keyframes leoSunbeamBreathe {
            0%, 100% { opacity: 0.75; }
            50% { opacity: 1.0; }
          }
          @keyframes leoDustFloat {
            0% { transform: translate(0, 0); opacity: 0.15; }
            50% { transform: translate(12px, -32px); opacity: 0.65; }
            100% { transform: translate(-8px, -64px); opacity: 0.1; }
          }
          @keyframes leoGemGlint {
            0%, 100% { opacity: 0.2; transform: scale(0.4) rotate(0deg); }
            50% { opacity: 1.0; transform: scale(1.3) rotate(45deg); }
          }
          @keyframes leoLampGlow {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 0.85; transform: scale(1.04); }
          }
          .anim-leo-sunbeam { animation: leoSunbeamBreathe 4.5s ease-in-out infinite; }
          .anim-leo-lamp { animation: leoLampGlow 3.6s ease-in-out infinite; transform-origin: 1115px 395px; }
          .anim-leo-gem { animation: leoGemGlint 2.8s ease-in-out infinite; transform-origin: 983px 422px; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#101a29" />
      <stop offset="100%" stop-color="#19283d" />
    </linearGradient>
    <linearGradient id="wainscotGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d1522" />
      <stop offset="100%" stop-color="#080d16" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1116" />
      <stop offset="100%" stop-color="#0c070a" />
    </linearGradient>
    <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38536e" />
      <stop offset="100%" stop-color="#6b8ba4" />
    </linearGradient>
    <linearGradient id="mahogany" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3b171d" />
      <stop offset="50%" stop-color="#290f13" />
      <stop offset="100%" stop-color="#1c090c" />
    </linearGradient>
    <linearGradient id="dayRay" x1="0" y1="0" x2="1" y2="0.8">
      <stop offset="0%" stop-color="#a8c9e3" stop-opacity="0.16" />
      <stop offset="55%" stop-color="#f1d481" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="ceilLight" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.28" />
      <stop offset="60%" stop-color="#f1d481" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="trayGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="60%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#04070c" stop-opacity="0.65" />
    </radialGradient>

    <pattern id="parquet" width="80" height="24" patternUnits="userSpaceOnUse">
      <path d="M0 12 L40 0 L80 12 M0 24 L40 12 L80 24" fill="none" stroke="#110a0e" stroke-width="1.2" />
      <line x1="40" y1="0" x2="40" y2="24" stroke="#110a0e" stroke-width="1" />
    </pattern>

    <clipPath id="winClip">
      <rect x="68" y="55" width="184" height="335" />
    </clipPath>

    <symbol id="certFrame">
      <rect width="58" height="74" rx="1" fill="#0d131d" stroke="#786238" stroke-width="2.5" />
      <rect x="6" y="6" width="46" height="62" fill="#1e2938" stroke="#36465e" stroke-width="1" />
      <rect x="13" y="14" width="32" height="46" fill="#283547" />
      <circle cx="29" cy="50" r="3.5" fill="#9c7e44" opacity="0.8" />
    </symbol>

    <symbol id="panelBox">
      <rect width="120" height="72" fill="none" stroke="#152133" stroke-width="2" />
      <rect x="4" y="4" width="112" height="64" fill="none" stroke="#080d14" stroke-width="1.5" />
    </symbol>

    <symbol id="extWin">
      <rect width="18" height="28" fill="#1c2c3d" stroke="#32485e" stroke-width="1" />
      <line x1="0" y1="14" x2="18" y2="14" stroke="#32485e" stroke-width="1" />
    </symbol>

    <symbol id="gem">
      <polygon points="0,-3.5 3.5,0 0,3.5 -3.5,0" fill="#e2f1ff" />
      <polygon points="0,-2 2,0 0,2 -2,0" fill="#ffffff" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <g clip-path="url(#winClip)">
      <rect x="68" y="55" width="184" height="335" fill="url(#daySky)" />
      
      <rect x="65" y="135" width="78" height="260" fill="#2a3d52" />
      <polygon points="65,135 104,105 143,135" fill="#1e2d3d" />
      <use href="#extWin" x="78" y="150" />
      <use href="#extWin" x="110" y="150" />
      <use href="#extWin" x="78" y="192" />
      <use href="#extWin" x="110" y="192" />
      <use href="#extWin" x="78" y="234" />
      <use href="#extWin" x="110" y="234" />
      <use href="#extWin" x="78" y="276" />
      <use href="#extWin" x="110" y="276" />
      <use href="#extWin" x="78" y="318" />
      <use href="#extWin" x="110" y="318" />

      <rect x="143" y="95" width="115" height="300" fill="#223346" />
      <rect x="143" y="95" width="115" height="8" fill="#172330" />
      <use href="#extWin" x="158" y="118" />
      <use href="#extWin" x="190" y="118" />
      <use href="#extWin" x="222" y="118" />
      <use href="#extWin" x="158" y="160" />
      <use href="#extWin" x="190" y="160" />
      <use href="#extWin" x="222" y="160" />
      <use href="#extWin" x="158" y="202" />
      <use href="#extWin" x="190" y="202" />
      <use href="#extWin" x="222" y="202" />
      <use href="#extWin" x="158" y="244" />
      <use href="#extWin" x="190" y="244" />
      <use href="#extWin" x="222" y="244" />
      <use href="#extWin" x="158" y="286" />
      <use href="#extWin" x="190" y="286" />
      <use href="#extWin" x="222" y="286" />
      <use href="#extWin" x="158" y="328" />
      <use href="#extWin" x="190" y="328" />
      <use href="#extWin" x="222" y="328" />

      <rect x="68" y="55" width="184" height="335" fill="#d4e7f7" opacity="0.12" />
    </g>
  </g>

  <g id="bg-far">
    <path d="M0 0 H1280 V490 H0 Z M68 55 V390 H252 V55 Z" fill="url(#wallGrad)" fill-rule="evenodd" />
    
    <rect x="0" y="0" width="1280" height="16" fill="#0a101a" />
    <rect x="0" y="16" width="1280" height="4" fill="#1d2c42" />

    <rect x="330" y="45" width="620" height="185" fill="none" stroke="#21324a" stroke-width="1.5" />
    <rect x="1020" y="45" width="210" height="295" fill="none" stroke="#21324a" stroke-width="1.5" />

    <rect x="0" y="366" width="1280" height="124" fill="url(#wainscotGrad)" />
    <rect x="0" y="362" width="1280" height="6" fill="#1e2d44" />
    <rect x="0" y="368" width="1280" height="3" fill="#070b12" />
    
    <use href="#panelBox" x="35" y="382" />
    <use href="#panelBox" x="180" y="382" />
    <use href="#panelBox" x="325" y="382" />
    <use href="#panelBox" x="470" y="382" />
    <use href="#panelBox" x="615" y="382" />
    <use href="#panelBox" x="760" y="382" />
    <use href="#panelBox" x="905" y="382" />
    <use href="#panelBox" x="1050" y="382" />

    <rect x="0" y="472" width="1280" height="18" fill="#060910" />

    <rect x="56" y="43" width="208" height="355" fill="none" stroke="#0c131f" stroke-width="12" />
    <rect x="68" y="55" width="184" height="335" fill="none" stroke="#2c3e57" stroke-width="3" />
    <line x1="160" y1="55" x2="160" y2="390" stroke="#0c131f" stroke-width="5" />
    <line x1="68" y1="165" x2="252" y2="165" stroke="#0c131f" stroke-width="5" />
    <line x1="68" y1="280" x2="252" y2="280" stroke="#0c131f" stroke-width="4" />
    <rect x="48" y="390" width="224" height="12" rx="1" fill="#182436" />

    <path d="M52 45 L82 45 L72 390 L52 390 Z" fill="#1b2a3d" />
    <path d="M268 45 L238 45 L248 390 L268 390 Z" fill="#14202e" />
    <rect x="46" y="38" width="228" height="10" rx="2" fill="#6e5831" />
  </g>

  <g id="bg-mid">
    <g id="certificates">
      <use href="#certFrame" x="530" y="88" />
      <use href="#certFrame" x="611" y="88" />
      <use href="#certFrame" x="692" y="88" />
      <use href="#certFrame" x="1096" y="105" />
      <use href="#certFrame" x="1096" y="198" />
    </g>

    <g id="wall-safe">
      <rect x="276" y="218" width="88" height="88" rx="3" fill="#0a0f17" stroke="#223045" stroke-width="3" />
      <rect x="283" y="225" width="74" height="74" rx="2" fill="#151f2e" stroke="#090d14" stroke-width="2" />
      <rect x="279" y="236" width="6" height="14" rx="1" fill="#2c3b52" />
      <rect x="279" y="274" width="6" height="14" rx="1" fill="#2c3b52" />
      <circle cx="315" cy="262" r="14" fill="#0c121b" stroke="#8c7343" stroke-width="2" />
      <circle cx="315" cy="262" r="9" fill="#253347" />
      <circle cx="315" cy="262" r="3" fill="#8c7343" />
      <path d="M338 262 H348 M343 252 V272" stroke="#8c7343" stroke-width="3" stroke-linecap="round" />
      <rect x="292" y="234" width="22" height="8" rx="1" fill="#0d1b22" />
      <circle cx="322" cy="238" r="2" fill="#2ec4b6" />
    </g>

    <g id="potted-plant">
      <ellipse cx="220" cy="524" rx="34" ry="8" fill="#05080d" opacity="0.65" />
      <polygon points="192,438 248,438 238,522 202,522" fill="#182232" stroke="#26354d" stroke-width="1.5" />
      <rect x="188" y="432" width="64" height="8" rx="2" fill="#223045" />
      <rect x="192" y="444" width="56" height="3" fill="#786238" />
      <path d="M220 432 V325" stroke="#182924" stroke-width="4" />
      <path d="M220 395 Q182 382 176 350 Q208 358 220 395 Z" fill="#153832" />
      <path d="M220 375 Q258 360 264 328 Q232 338 220 375 Z" fill="#1c4740" />
      <path d="M220 350 Q186 330 184 298 Q214 312 220 350 Z" fill="#1f4f47" />
      <path d="M220 332 Q252 312 254 282 Q226 296 220 332 Z" fill="#153832" />
      <path d="M220 330 Q206 290 220 262 Q234 290 220 330 Z" fill="#255c53" />
      <path d="M220 412 Q252 405 258 380 Q232 385 220 412 Z" fill="#122e29" />
    </g>

    <g id="ceiling-lamp">
      <line x1="640" y1="0" x2="640" y2="38" stroke="#786238" stroke-width="3" />
      <polygon points="605,38 675,38 690,52 590,52" fill="#8c7343" />
      <path d="M596 52 Q640 68 684 52 Z" fill="#f1d481" opacity="0.9" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#parquet)" opacity="0.65" />
    
    <polygon points="280,555 920,555 985,685 215,685" fill="#121d2b" stroke="#263852" stroke-width="2" opacity="0.75" />
    <polygon points="298,565 902,565 958,675 242,675" fill="none" stroke="#786238" stroke-width="1" opacity="0.55" />
  </g>

  <g id="bg-props">
    <ellipse cx="1075" cy="632" rx="185" ry="20" fill="#040204" opacity="0.75" />

    <g id="leather-chair">
      <path d="M1115 320 Q1145 312 1168 320 L1176 458 L1108 458 Z" fill="#1e0e13" stroke="#331820" stroke-width="2" />
      <line x1="1122" y1="350" x2="1162" y2="350" stroke="#12080b" stroke-width="2" />
      <line x1="1120" y1="382" x2="1164" y2="382" stroke="#12080b" stroke-width="2" />
      <line x1="1118" y1="414" x2="1166" y2="414" stroke="#12080b" stroke-width="2" />
      <circle cx="1122" cy="328" r="2" fill="#8c7343" />
      <circle cx="1162" cy="328" r="2" fill="#8c7343" />
      <path d="M1078 415 H1125 V428 H1078 Z" fill="#291218" stroke="#786238" stroke-width="1.5" />
      <rect x="1065" y="452" width="108" height="22" rx="6" fill="#1e0e13" />
      <line x1="1125" y1="474" x2="1125" y2="590" stroke="#5c4b2b" stroke-width="8" />
      <path d="M1080 608 L1125 588 L1170 608" fill="none" stroke="#5c4b2b" stroke-width="5" />
    </g>

    <g id="mahogany-desk">
      <rect x="915" y="435" width="315" height="190" fill="url(#mahogany)" />
      <rect x="932" y="452" width="136" height="156" fill="#210b0e" stroke="#4f3e24" stroke-width="1.5" />
      <rect x="942" y="462" width="116" height="136" fill="none" stroke="#140608" stroke-width="2" />
      
      <rect x="1084" y="452" width="130" height="46" fill="#260d11" stroke="#140608" stroke-width="2" />
      <rect x="1084" y="506" width="130" height="46" fill="#260d11" stroke="#140608" stroke-width="2" />
      <rect x="1084" y="560" width="130" height="48" fill="#260d11" stroke="#140608" stroke-width="2" />
      
      <rect x="1136" y="472" width="26" height="5" rx="2" fill="#9c804b" />
      <rect x="1136" y="526" width="26" height="5" rx="2" fill="#9c804b" />
      <rect x="1136" y="581" width="26" height="5" rx="2" fill="#9c804b" />

      <polygon points="895,435 1250,435 1232,416 913,416" fill="#4a1c24" />
      <polygon points="920,432 1225,432 1212,419 933,419" fill="#122b26" />
      <rect x="895" y="435" width="355" height="12" fill="#240b0e" />
      <line x1="895" y1="447" x2="1250" y2="447" stroke="#786238" stroke-width="1.5" />
      
      <rect x="915" y="615" width="24" height="12" fill="#786238" />
      <rect x="1206" y="615" width="24" height="12" fill="#786238" />
    </g>

    <g id="velvet-tray">
      <polygon points="942,429 1024,429 1016,415 950,415" fill="#0b0f17" stroke="#8c7343" stroke-width="1.5" />
      <polygon points="947,427 1019,427 1013,417 953,417" fill="#131c2b" />
      <use href="#gem" x="962" y="422" />
      <use href="#gem" x="974" y="420" />
      <use href="#gem" x="985" y="423" />
      <use href="#gem" x="996" y="420" />
      <use href="#gem" x="1007" y="422" />
      <use href="#gem" x="968" y="425" transform="scale(0.8) translate(242, 106)" />
      <use href="#gem" x="990" y="425" transform="scale(0.8) translate(248, 106)" />
    </g>

    <g id="loupe">
      <ellipse cx="1044" cy="425" rx="8" ry="5" fill="#1b2430" stroke="#b89758" stroke-width="2" />
      <ellipse cx="1044" cy="423" rx="6" ry="3.5" fill="#a8d0e6" opacity="0.7" />
      <path d="M1052 425 L1065 429" stroke="#8c7343" stroke-width="3" stroke-linecap="round" />
    </g>

    <g id="jeweler-scale">
      <rect x="1082" y="410" width="66" height="16" rx="2" fill="#1f1216" stroke="#786238" stroke-width="1.5" />
      <rect x="1086" y="412" width="58" height="12" fill="#a8c9e3" opacity="0.12" />
      <rect x="1095" y="422" width="40" height="4" fill="#8c7343" />
      <line x1="1115" y1="422" x2="1115" y2="376" stroke="#b89758" stroke-width="2.5" />
      <line x1="1093" y1="380" x2="1137" y2="380" stroke="#b89758" stroke-width="2" />
      <polygon points="1112,380 1118,380 1115,373" fill="#f1d481" />
      <path d="M1093 380 L1087 404 M1093 380 L1099 404" stroke="#8c7343" stroke-width="1" />
      <path d="M1085 404 Q1093 409 1101 404 Z" fill="#d4b572" />
      <path d="M1137 380 L1131 404 M1137 380 L1143 404" stroke="#8c7343" stroke-width="1" />
      <path d="M1129 404 Q1137 409 1145 404 Z" fill="#d4b572" />
      <use href="#gem" x="1093" y="402" />
    </g>

    <g id="desk-lamp">
      <ellipse cx="1195" cy="424" rx="18" ry="5" fill="#8c7343" />
      <path d="M1195 424 L1205 360 L1172 352" fill="none" stroke="#a68950" stroke-width="3.5" stroke-linejoin="round" />
      <polygon points="1152,362 1188,362 1178,344 1162,344" fill="#183630" stroke="#8c7343" stroke-width="1.5" />
      <ellipse cx="1170" cy="362" rx="16" ry="3" fill="#f1d481" opacity="0.9" />
    </g>
  </g>

  <g id="bg-light">
    <g class="anim-leo-sunbeam">
      <polygon points="68,55 252,55 610,490 68,490" fill="url(#dayRay)" />
      <polygon points="68,490 610,490 770,720 68,720" fill="url(#dayRay)" opacity="0.65" />
      <polygon points="95,555 245,555 320,665 140,665" fill="#a8c9e3" opacity="0.07" />
    </g>

    <ellipse cx="640" cy="120" rx="280" ry="95" fill="url(#ceilLight)" />
    <g class="anim-leo-lamp">
      <circle cx="1115" cy="395" r="145" fill="url(#trayGlow)" />
    </g>
    <ellipse cx="983" cy="422" rx="48" ry="18" fill="url(#trayGlow)" />
    <!-- Specular Gem Glint on Leonardo's Velvet Tray -->
    <g class="anim-leo-gem" pointer-events="none">
      <path d="M983 416 L984.5 421 L989 422 L984.5 423 L983 428 L981.5 423 L977 422 L981.5 421 Z" fill="#ffffff" />
      <circle cx="983" cy="422" r="6" fill="#fde047" opacity="0.5" />
    </g>
    
    <rect x="0" y="0" width="1280" height="720" fill="url(#vignette)" />
  </g>
      <g class="ambient-office-dust" pointer-events="none">
        <circle cx="130" cy="160" r="1.8" fill="#fef08a" style="animation: leoDustFloat 4.8s ease-in-out infinite; animation-delay: 0s;" />
        <circle cx="175" cy="130" r="1.5" fill="#fef08a" style="animation: leoDustFloat 5.6s ease-in-out infinite; animation-delay: 1.3s;" />
        <circle cx="210" cy="190" r="2.0" fill="#bae6fd" style="animation: leoDustFloat 5.1s ease-in-out infinite; animation-delay: 2.2s;" />
        <circle cx="150" cy="240" r="1.6" fill="#fef08a" style="animation: leoDustFloat 6.2s ease-in-out infinite; animation-delay: 0.7s;" />
        ${dust}
      </g>
    </g>
  `;
}

export const leonardoOffice: BackgroundDefinition = {
  id: 'leonardo_office',
  name: "Leonardo's Diamond Centre Office",
  render: (t = 0) => getLeonardoOfficeSvg(t),
};
