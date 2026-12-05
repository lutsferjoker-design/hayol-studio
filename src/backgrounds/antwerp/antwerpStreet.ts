// ============================================================================
// ANTWERP DIAMOND DISTRICT STREET
// Tall glass Diamond Centre, historic brick buildings, glowing storefronts
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getAntwerpStreetSvg(t = 0): string {
  const shopGlow = 0.55 + 0.12 * Math.sin(t * 2.2);
  const skyGlow = 0.7 + 0.1 * Math.sin(t * 1.5);
  const neonOp = (Math.sin(t * 7.5) > 0.65 || Math.sin(t * 2.5) > -0.2) ? 0.95 : 0.35;

  // Rain streaks falling across the dark Antwerp street
  const rainLines = [];
  for (let i = 0; i < 26; i++) {
    const rx = ((i * 49) + (t * 22)) % 1280;
    const ry = ((i * 41 + t * 440) % 720);
    rainLines.push(`<line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx - 6).toFixed(1)}" y2="${(ry + 22).toFixed(1)}" stroke="#7dd3fc" stroke-width="1.1" opacity="0.35"/>`);
  }

  // European car cruising along Pelikaanstraat
  const carX = ((t * 90) % 1550) - 150;
  const carSvg = `
    <g transform="translate(${carX.toFixed(1)} 474)" pointer-events="none" opacity="0.92">
      <polygon points="12,18 28,6 64,6 80,18" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="0" y="18" width="94" height="14" rx="4" fill="#0f172a"/>
      <circle cx="20" cy="32" r="7" fill="#020617" stroke="#475569" stroke-width="2"/>
      <circle cx="74" cy="32" r="7" fill="#020617" stroke="#475569" stroke-width="2"/>
      <polygon points="92,21 210,12 210,36 92,27" fill="url(#warmRadial)" opacity="0.6"/>
      <circle cx="92" cy="23" r="3.5" fill="#fef08a"/>
      <circle cx="2" cy="21" r="3" fill="#ef4444"/>
    </g>
  `;

  return `
    <g class="bg-antwerp-street">
      <defs>
        <style>
          @keyframes streetlampHaloPulse {
            0%, 100% { opacity: 0.55; transform: scale(1); }
            50% { opacity: 0.85; transform: scale(1.05); }
          }
          @keyframes storefrontGlowPulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 0.85; }
          }
          @keyframes diamondStarPing {
            0%, 100% { opacity: 0.15; transform: scale(0.4) rotate(0deg); }
            50% { opacity: 1.0; transform: scale(1.3) rotate(45deg); }
          }
          @keyframes glassTowerSweep {
            0%, 100% { opacity: 0.35; }
            50% { opacity: 0.7; }
          }
          .anim-streetlamp { animation: streetlampHaloPulse 3.6s ease-in-out infinite; transform-origin: 220px 192px; }
          .anim-store-left { animation: storefrontGlowPulse 4.2s ease-in-out infinite; }
          .anim-store-right { animation: storefrontGlowPulse 4.8s ease-in-out infinite 0.9s; }
          .anim-tower-grid { animation: glassTowerSweep 5.5s ease-in-out infinite; }
          .anim-diamond-star1 { animation: diamondStarPing 2.4s ease-in-out infinite; transform-origin: 105px 425px; }
          .anim-diamond-star2 { animation: diamondStarPing 3.1s ease-in-out infinite 1.1s; transform-origin: 1145px 410px; }
          .anim-diamond-star3 { animation: diamondStarPing 2.7s ease-in-out infinite 0.5s; transform-origin: 955px 298px; }
        </style>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#070c17" />
      <stop offset="65%" stop-color="#111d33" />
      <stop offset="100%" stop-color="#1c2d4a" />
    </linearGradient>
    <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#14283b" />
      <stop offset="100%" stop-color="#0b1521" />
    </linearGradient>
    <linearGradient id="brickDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1c1116" />
      <stop offset="100%" stop-color="#120b0e" />
    </linearGradient>
    <linearGradient id="stoneBldg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#161f2e" />
      <stop offset="100%" stop-color="#0d131d" />
    </linearGradient>
    <linearGradient id="shopGlow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9e7a32" />
      <stop offset="100%" stop-color="#f1d481" />
    </linearGradient>
    <linearGradient id="streetGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0e131d" />
      <stop offset="30%" stop-color="#090c12" />
      <stop offset="100%" stop-color="#05060a" />
    </linearGradient>
    <radialGradient id="warmRadial" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.5" />
      <stop offset="45%" stop-color="#f1d481" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="softGold" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.7">
      <stop offset="60%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#030509" stop-opacity="0.75" />
    </radialGradient>

    <pattern id="towerGrid" width="28" height="22" patternUnits="userSpaceOnUse">
      <rect width="26" height="20" fill="none" stroke="#1e3a52" stroke-width="1" />
      <rect x="2" y="2" width="22" height="16" fill="#172e42" opacity="0.35" />
    </pattern>
    <pattern id="cobble" width="36" height="18" patternUnits="userSpaceOnUse">
      <rect width="36" height="18" fill="none" />
      <rect x="1" y="1" width="16" height="7" rx="2" fill="#141b29" opacity="0.65" />
      <rect x="19" y="1" width="16" height="7" rx="2" fill="#101722" opacity="0.65" />
      <rect x="10" y="10" width="16" height="7" rx="2" fill="#141b29" opacity="0.65" />
      <rect x="28" y="10" width="7" height="7" rx="2" fill="#0d121c" opacity="0.65" />
      <rect x="1" y="10" width="7" height="7" rx="2" fill="#0d121c" opacity="0.65" />
    </pattern>

    <symbol id="winDark">
      <rect width="38" height="58" fill="#090d14" stroke="#222b3b" stroke-width="2" />
      <line x1="0" y1="28" x2="38" y2="28" stroke="#222b3b" stroke-width="2" />
      <line x1="19" y1="0" x2="19" y2="58" stroke="#222b3b" stroke-width="1.5" />
      <rect x="-3" y="58" width="44" height="5" fill="#252f42" />
    </symbol>
    <symbol id="winWarm">
      <rect width="38" height="58" fill="#a8843e" stroke="#222b3b" stroke-width="2" />
      <rect x="3" y="3" width="32" height="52" fill="#f1d481" opacity="0.45" />
      <line x1="0" y1="28" x2="38" y2="28" stroke="#222b3b" stroke-width="2" />
      <line x1="19" y1="0" x2="19" y2="58" stroke="#222b3b" stroke-width="1.5" />
      <rect x="-3" y="58" width="44" height="5" fill="#252f42" />
    </symbol>
    <symbol id="diamond">
      <polygon points="0,-7 6,-2 0,8 -6,-2" fill="#ffffff" opacity="0.9" />
      <polygon points="0,-7 6,-2 0,-1 -6,-2" fill="#bde0fe" />
      <path d="M-9,-2 H9 M0,-11 V11" stroke="#f1d481" stroke-width="1" opacity="0.8" />
    </symbol>
    <symbol id="sparkle">
      <path d="M0,-6 L1.5,-1.5 L6,0 L1.5,1.5 L0,6 L-1.5,1.5 L-6,0 L-1.5,-1.5 Z" fill="#ffffff" opacity="0.9" />
    </symbol>
    <symbol id="bollard">
      <rect x="-5" y="0" width="10" height="28" rx="3" fill="#18202c" />
      <circle cx="0" cy="0" r="5" fill="#232d3f" />
      <rect x="-6" y="8" width="12" height="2" fill="#52607a" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="500" fill="url(#skyGrad)" />
    <path d="M0 190 Q240 165 480 185 T960 175 T1280 195 L1280 280 L0 280 Z" fill="#0d1729" opacity="0.5" />
    <g stroke="#060911" fill="none">
      <line x1="0" y1="38" x2="1280" y2="62" stroke-width="1.5" />
      <line x1="0" y1="74" x2="1280" y2="96" stroke-width="2.5" />
      <line x1="180" y1="41" x2="170" y2="77" stroke-width="1" />
      <line x1="520" y1="48" x2="520" y2="83" stroke-width="1" />
      <line x1="880" y1="54" x2="890" y2="89" stroke-width="1" />
      <line x1="1140" y1="59" x2="1135" y2="93" stroke-width="1" />
      <rect x="517" y="80" width="6" height="5" fill="#060911" />
      <rect x="887" y="86" width="6" height="5" fill="#060911" />
    </g>
  </g>

  <g id="bg-far">
    <rect x="270" y="160" width="95" height="330" fill="#0b121e" />
    <rect x="855" y="140" width="110" height="350" fill="#0b121e" />

    <g id="diamond-centre">
      <rect x="580" y="38" width="230" height="452" fill="url(#glassGrad)" stroke="#1d354d" stroke-width="2" />
      <rect x="586" y="80" width="218" height="405" fill="url(#towerGrid)" />
      <g fill="#f1d481" opacity="0.22">
        <rect x="614" y="124" width="24" height="18" />
        <rect x="698" y="146" width="24" height="18" />
        <rect x="726" y="146" width="24" height="18" />
        <rect x="642" y="190" width="24" height="18" />
        <rect x="754" y="212" width="24" height="18" />
      </g>
      <g fill="#4ea8de" opacity="0.16">
        <rect x="670" y="102" width="24" height="18" />
        <rect x="614" y="168" width="24" height="18" />
        <rect x="726" y="190" width="24" height="18" />
      </g>
      <line x1="636" y1="38" x2="636" y2="490" stroke="#0c1824" stroke-width="3" />
      <line x1="695" y1="38" x2="695" y2="490" stroke="#0c1824" stroke-width="3" />
      <line x1="754" y1="38" x2="754" y2="490" stroke="#0c1824" stroke-width="3" />
      <rect x="576" y="38" width="238" height="34" fill="#09131d" stroke="#24425e" stroke-width="1.5" />
      <text x="695" y="60" font-family="sans-serif" font-size="16" font-weight="bold" letter-spacing="3" fill="#f1d481" text-anchor="middle" opacity="0.9">DIAMOND CENTRE</text>
    </g>
  </g>

  <g id="bg-mid">
    <g id="bldg-left-1">
      <polygon points="0,120 40,120 40,95 85,95 85,70 125,70 125,95 170,95 170,120 210,120 210,490 0,490" fill="url(#brickDark)" />
      <line x1="0" y1="325" x2="210" y2="325" stroke="#2b1b22" stroke-width="6" />
      <use href="#winWarm" x="32" y="150" />
      <use href="#winDark" x="128" y="150" />
      <use href="#winDark" x="32" y="235" />
      <use href="#winWarm" x="128" y="235" />

      <rect x="16" y="335" width="178" height="155" fill="#0d080b" stroke="#2b1d23" stroke-width="3" />
      <rect x="26" y="362" width="115" height="92" fill="url(#shopGlow)" stroke="#3d2c1e" stroke-width="3" />
      <rect x="30" y="438" width="107" height="16" fill="#2b171e" />
      <polygon points="48,438 56,422 72,422 80,438" fill="#180d11" />
      <polygon points="88,438 96,425 110,425 118,438" fill="#180d11" />
      <use href="#diamond" x="64" y="408" />
      <use href="#diamond" x="103" y="411" transform="scale(0.85) translate(18, 72)" />
      <use href="#sparkle" x="45" y="388" />
      <use href="#sparkle" x="120" y="382" />
      <rect x="150" y="362" width="34" height="124" fill="#120b0e" stroke="#26181e" stroke-width="2" />
      <rect x="156" y="372" width="22" height="45" fill="#f1d481" opacity="0.35" />
    </g>

    <g id="bldg-left-2">
      <polygon points="210,145 280,95 350,145 350,490 210,490" fill="url(#stoneBldg)" />
      <polygon points="206,145 280,92 354,145" fill="none" stroke="#26334a" stroke-width="5" />
      <use href="#winDark" x="230" y="165" />
      <use href="#winDark" x="290" y="165" />
      <use href="#winWarm" x="230" y="245" />
      <use href="#winDark" x="290" y="245" />
      <rect x="225" y="355" width="110" height="135" fill="#090d14" stroke="#1f293a" stroke-width="2" />
      <rect x="235" y="370" width="90" height="72" fill="#152233" stroke="#2b3952" stroke-width="2" />
      <use href="#diamond" x="280" y="408" opacity="0.5" />
    </g>

    <g id="bldg-center-low">
      <rect x="350" y="205" width="235" height="285" fill="#0c121d" />
      <polygon points="350,205 375,170 565,170 585,205" fill="#080c14" />
      <rect x="380" y="225" width="28" height="42" fill="#121b2a" />
      <rect x="445" y="225" width="28" height="42" fill="#121b2a" />
      <rect x="510" y="225" width="28" height="42" fill="#121b2a" />
      <rect x="380" y="290" width="28" height="42" fill="#121b2a" />
      <rect x="445" y="290" width="28" height="42" fill="#473b26" />
      <rect x="510" y="290" width="28" height="42" fill="#121b2a" />
      <rect x="375" y="385" width="90" height="105" fill="#080b12" stroke="#161f2e" stroke-width="2" />
      <path d="M500 490 V415 A26 26 0 0 1 552 415 V490 Z" fill="#06090f" stroke="#161f2e" stroke-width="2" />
    </g>

    <g id="bldg-right-mid">
      <rect x="805" y="180" width="160" height="310" fill="#101826" />
      <polygon points="805,180 885,125 965,180" fill="#141e30" stroke="#223047" stroke-width="3" />
      <use href="#winDark" x="828" y="195" />
      <use href="#winDark" x="898" y="195" />
      <use href="#winDark" x="828" y="270" />
      <use href="#winWarm" x="898" y="270" />
      <rect x="822" y="365" width="125" height="125" fill="#0a0f18" stroke="#1c2638" stroke-width="2" />
      <rect x="832" y="380" width="105" height="68" fill="#382e1e" stroke="#29354a" stroke-width="2" />
      <use href="#sparkle" x="885" y="415" opacity="0.6" />
    </g>

    <g id="bldg-right-1">
      <polygon points="965,115 1015,115 1015,90 1070,90 1070,65 1135,65 1135,90 1190,90 1190,115 1280,115 1280,490 965,490" fill="url(#brickDark)" />
      <line x1="965" y1="320" x2="1280" y2="320" stroke="#2b1b22" stroke-width="6" />
      <use href="#winDark" x="995" y="140" />
      <use href="#winWarm" x="1085" y="140" />
      <use href="#winDark" x="1175" y="140" />
      <use href="#winWarm" x="995" y="228" />
      <use href="#winDark" x="1085" y="228" />
      <use href="#winWarm" x="1175" y="228" />

      <rect x="980" y="332" width="280" height="158" fill="#0d080b" stroke="#2b1d23" stroke-width="3" />
      <rect x="992" y="362" width="42" height="124" fill="#120b0e" stroke="#26181e" stroke-width="2" />
      <rect x="1000" y="372" width="26" height="48" fill="#f1d481" opacity="0.35" />

      <rect x="1046" y="358" width="196" height="98" fill="url(#shopGlow)" stroke="#3d2c1e" stroke-width="3" />
      <rect x="1050" y="440" width="188" height="16" fill="#2b171e" />
      <polygon points="1075,440 1085,420 1105,420 1115,440" fill="#180d11" />
      <polygon points="1128,440 1138,416 1160,416 1170,440" fill="#180d11" />
      <polygon points="1182,440 1190,422 1208,422 1216,440" fill="#180d11" />
      <path d="M1136 416 Q1149 398 1162 416" fill="none" stroke="#f1d481" stroke-width="2" />
      <use href="#diamond" x="1095" y="405" />
      <use href="#diamond" x="1149" y="396" />
      <use href="#diamond" x="1199" y="407" />
      <use href="#sparkle" x="1068" y="382" />
      <use href="#sparkle" x="1122" y="376" />
      <use href="#sparkle" x="1178" y="380" />
      <use href="#sparkle" x="1222" y="392" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#streetGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#cobble)" />
    
    <rect x="0" y="488" width="1280" height="24" fill="#151c28" />
    <line x1="0" y1="512" x2="1280" y2="512" stroke="#070a10" stroke-width="4" />
    <line x1="0" y1="510" x2="1280" y2="510" stroke="#263247" stroke-width="1" />

    <g stroke="#222c3c" stroke-width="2" opacity="0.6">
      <line x1="0" y1="585" x2="1280" y2="585" />
      <line x1="0" y1="620" x2="1280" y2="620" />
    </g>
    <g stroke="#4ea8de" stroke-width="1" opacity="0.18">
      <line x1="0" y1="584" x2="1280" y2="584" />
      <line x1="0" y1="619" x2="1280" y2="619" />
    </g>

    <ellipse cx="95" cy="545" rx="85" ry="18" fill="url(#softGold)" />
    <ellipse cx="1140" cy="550" rx="115" ry="22" fill="url(#softGold)" />
    <ellipse cx="220" cy="560" rx="70" ry="14" fill="url(#softGold)" />
  </g>

  <g id="bg-props">
    <use href="#bollard" x="255" y="492" />
    <use href="#bollard" x="340" y="492" />
    <use href="#bollard" x="940" y="492" />
    <use href="#bollard" x="1025" y="492" />

    <g id="vintage-lamp">
      <ellipse cx="220" cy="518" rx="18" ry="5" fill="#040609" opacity="0.8" />
      <path d="M210 515 L213 475 H227 L230 515 Z" fill="#0d131c" />
      <rect x="208" y="512" width="24" height="6" rx="2" fill="#161f2e" />
      <rect x="214" y="470" width="12" height="6" rx="2" fill="#1c2638" />
      <rect x="217" y="210" width="6" height="260" fill="#0f1622" />
      <rect x="214" y="210" width="12" height="5" rx="1" fill="#1c2638" />
      <path d="M202 212 Q220 224 238 212" fill="none" stroke="#161f2e" stroke-width="3" stroke-linecap="round" />
      <polygon points="212,208 205,176 235,176 228,208" fill="#f1d481" opacity="0.9" />
      <polygon points="212,208 205,176 235,176 228,208" fill="none" stroke="#0d131c" stroke-width="2.5" />
      <line x1="220" y1="208" x2="220" y2="176" stroke="#0d131c" stroke-width="1.5" />
      <polygon points="201,176 220,160 239,176" fill="#0d131c" />
      <circle cx="220" cy="157" r="3.5" fill="#1c2638" />
    </g>

    <g id="street-sign-right">
      <rect x="965" y="295" width="22" height="4" fill="#0c1017" />
      <polygon points="945,288 965,288 965,308 945,308" fill="#1b3b5c" stroke="#f1d481" stroke-width="1.5" />
      <use href="#diamond" x="955" y="298" transform="scale(0.6) translate(636, 198)" />
    </g>
  </g>

  <g id="bg-light">
    <g class="anim-streetlamp" opacity="${shopGlow.toFixed(2)}">
      <circle cx="220" cy="192" r="165" fill="url(#warmRadial)" />
      <polygon points="220,195 115,525 325,525" fill="url(#warmRadial)" opacity="0.35" />
    </g>
    <circle cx="85" cy="410" r="135" fill="url(#warmRadial)" opacity="${(0.5 + 0.25 * Math.sin(t * 2.1)).toFixed(2)}" class="anim-store-left" />
    <circle cx="1145" cy="410" r="165" fill="url(#warmRadial)" opacity="${(0.55 + 0.25 * Math.sin(t * 2.4)).toFixed(2)}" class="anim-store-right" />
    <ellipse cx="695" cy="55" rx="140" ry="35" fill="url(#softGold)" opacity="${(0.45 + 0.2 * Math.sin(t * 1.8)).toFixed(2)}" class="anim-tower-grid" />
    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>

      <!-- Moving Street Traffic (Cruising Car with Headlights) -->
      ${carSvg}

      <!-- Falling Night Rain Streaks -->
      <g class="ambient-rain" pointer-events="none">
        ${rainLines.join('')}
      </g>

      <!-- Flickering Neon Sign on Diamond Centre -->
      <g transform="translate(640 180)" pointer-events="none">
        <rect x="-85" y="-14" width="170" height="28" rx="5" fill="#090d16" stroke="#0284c7" stroke-width="1.5" opacity="0.85"/>
        <text x="0" y="5" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="900" font-size="12" fill="#38bdf8" text-anchor="middle" letter-spacing="2" opacity="${neonOp.toFixed(2)}">ANTWERP DIAMONDS</text>
      </g>

      <!-- Ambient Lively Motion: Storefront Glow & Diamond Sparkles -->
      <g class="ambient-street-lights" pointer-events="none">
        <circle cx="210" cy="460" r="110" fill="#fef08a" opacity="${0.12 + 0.04 * Math.sin(t * 2.5)}" class="anim-store-left" />
        <circle cx="1060" cy="460" r="110" fill="#fef08a" opacity="${0.12 + 0.04 * Math.cos(t * 2.3)}" class="anim-store-right" />
        <!-- Sparkling Diamond Glints in Showcases -->
        <g class="anim-diamond-star1" opacity="${(0.3 + 0.7 * Math.sin(t * 3.5)).toFixed(2)}">
          <path d="M105 419 L107 425 L113 427 L107 429 L105 435 L103 429 L97 427 L103 425 Z" fill="#ffffff" />
          <circle cx="105" cy="427" r="8" fill="#38bdf8" opacity="0.4" />
        </g>
        <g class="anim-diamond-star2" opacity="${(0.3 + 0.7 * Math.sin(t * 4.2 + 1.2)).toFixed(2)}">
          <path d="M1145 404 L1147 410 L1153 412 L1147 414 L1145 420 L1143 414 L1137 412 L1143 410 Z" fill="#ffffff" />
          <circle cx="1145" cy="412" r="9" fill="#fde047" opacity="0.45" />
        </g>
        <g class="anim-diamond-star3" opacity="${(0.3 + 0.7 * Math.sin(t * 3.8 + 2.5)).toFixed(2)}">
          <path d="M955 292 L956.5 296.5 L961 298 L956.5 299.5 L955 304 L953.5 299.5 L949 298 L953.5 296.5 Z" fill="#ffffff" />
          <circle cx="955" cy="298" r="6" fill="#38bdf8" opacity="0.5" />
        </g>
      </g>
    </g>
  `;
}

export const antwerpStreet: BackgroundDefinition = {
  id: 'antwerp_street',
  name: 'Antwerp Diamond District Street',
  render: (t = 0) => getAntwerpStreetSvg(t),
};
