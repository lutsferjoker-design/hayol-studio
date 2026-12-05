// ============================================================================
// BOB'S DETECTIVE OFFICE — NOIR INVESTIGATION INTERIOR
// Atmospheric Venetian blinds, city skyline, mahogany desk, and ambient dust motes
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getDetectiveOfficeSvg(t = 0): string {
  const lampPulse = 0.55 + 0.15 * Math.sin(t * 2.8);
  const cityTwinkle = 0.5 + 0.25 * Math.sin(t * 1.9);
  
  // Rain streaks trickling on the noir window glass
  const officeWindowRain = [];
  for (let i = 0; i < 12; i++) {
    const rx = 80 + (i * 14);
    const ry = 80 + ((i * 28 + t * 90) % 230);
    officeWindowRain.push(`<line x1="${rx}" y1="${ry.toFixed(1)}" x2="${rx - 1}" y2="${(ry + 15).toFixed(1)}" stroke="#7dd3fc" stroke-width="1.3" opacity="0.4"/>`);
  }

  // Floating dust motes in window ray
  const motes = [
    { x: 120 + Math.sin(t * 0.8) * 20, y: 350 - ((t * 18) % 250) },
    { x: 160 + Math.cos(t * 1.1) * 22, y: 320 - (((t * 22) + 60) % 250) },
    { x: 200 + Math.sin(t * 0.9 + 1) * 18, y: 380 - (((t * 16) + 120) % 250) },
    { x: 140 + Math.cos(t * 0.7 + 2) * 24, y: 300 - (((t * 20) + 180) % 250) },
    { x: 180 + Math.sin(t * 1.2 + 3) * 16, y: 340 - (((t * 19) + 210) % 250) },
  ].map(m => `<circle cx="${m.x.toFixed(1)}" cy="${m.y.toFixed(1)}" r="2" fill="#bae6fd" opacity="0.5"/>`).join('');

  const officeSteam = `
    <g pointer-events="none" opacity="0.65">
      <path d="M${(980 + Math.sin(t * 2.5) * 5).toFixed(1)} ${(415 - ((t * 18) % 40)).toFixed(1)} Q${(985 + Math.cos(t * 2.2) * 7).toFixed(1)} ${(400 - ((t * 18) % 40)).toFixed(1)} ${(980 + Math.sin(t * 2.8) * 8).toFixed(1)} ${(385 - ((t * 18) % 40)).toFixed(1)}" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round" opacity="${Math.max(0, 1 - (((t * 18) % 40) / 40)).toFixed(2)}"/>
    </g>
  `;

  return `
    <g class="bg-detective-office">
      <defs>
        <style>
          @keyframes detMoteFloat {
            0% { transform: translate(0, 0); opacity: 0.15; }
            50% { transform: translate(14px, -35px); opacity: 0.65; }
            100% { transform: translate(-8px, -70px); opacity: 0.1; }
          }
          @keyframes detLampPulse {
            0%, 100% { opacity: 0.55; transform: scale(1); }
            50% { opacity: 0.85; transform: scale(1.03); }
          }
          @keyframes detCityTwinkle1 {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.9; }
          }
          @keyframes detCityTwinkle2 {
            0%, 100% { opacity: 0.85; }
            50% { opacity: 0.35; }
          }
          @keyframes detSteamCurl {
            0% { transform: translateY(0) scaleX(1); opacity: 0.1; }
            50% { transform: translateY(-14px) scaleX(1.3); opacity: 0.5; }
            100% { transform: translateY(-28px) scaleX(1.6); opacity: 0; }
          }
          @keyframes detRainFall {
            0% { transform: translateY(-18px); }
            100% { transform: translateY(18px); }
          }
          .det-city-light1 { animation: detCityTwinkle1 2.8s ease-in-out infinite; }
          .det-city-light2 { animation: detCityTwinkle2 3.4s ease-in-out infinite; }
          .det-city-light3 { animation: detCityTwinkle1 2.1s ease-in-out infinite 0.7s; }
          .det-lamp-glow { animation: detLampPulse 3.8s ease-in-out infinite; }
          .det-coffee-steam { animation: detSteamCurl 2.6s ease-in-out infinite; transform-origin: 1070px 395px; }
          .det-rain-layer { animation: detRainFall 0.75s linear infinite; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b111e" />
      <stop offset="100%" stop-color="#152036" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#130e14" />
      <stop offset="100%" stop-color="#08060a" />
    </linearGradient>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#060c18" />
      <stop offset="100%" stop-color="#16324f" />
    </linearGradient>
    <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2c1619" />
      <stop offset="100%" stop-color="#1b0c0e" />
    </linearGradient>
    <linearGradient id="winRay" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4ea8de" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#4ea8de" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.45" />
      <stop offset="45%" stop-color="#f1d481" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="cityLightW" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.5" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="cityLightC" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#56cfe1" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.7">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#04070d" stop-opacity="0.75" />
    </radialGradient>

    <pattern id="blinds" width="20" height="16" patternUnits="userSpaceOnUse">
      <rect width="20" height="8" fill="#070b14" />
    </pattern>
    <pattern id="wallSlats" width="40" height="24" patternUnits="userSpaceOnUse" patternTransform="skewY(14)">
      <rect width="40" height="11" fill="#050811" opacity="0.32" />
    </pattern>
    <pattern id="rain" width="50" height="90" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
      <line x1="12" y1="10" x2="12" y2="38" stroke="#8ecae6" stroke-width="1" opacity="0.28" />
      <line x1="35" y1="45" x2="35" y2="70" stroke="#8ecae6" stroke-width="1" opacity="0.2" />
    </pattern>
    <pattern id="plank" width="160" height="28" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="160" y2="0" stroke="#080508" stroke-width="1.5" />
      <line x1="80" y1="0" x2="65" y2="28" stroke="#080508" stroke-width="1" />
    </pattern>

    <clipPath id="winClip">
      <rect x="65" y="75" width="190" height="330" />
    </clipPath>

    <symbol id="photo">
      <rect width="28" height="34" fill="#70798c" opacity="0.6" />
      <rect x="3" y="3" width="22" height="21" fill="#252b38" />
      <circle cx="14" cy="4" r="2" fill="#8d2323" />
    </symbol>
    <symbol id="note">
      <rect width="16" height="16" fill="#9e8547" opacity="0.65" />
      <circle cx="8" cy="3" r="1.5" fill="#8d2323" />
    </symbol>
    <symbol id="fileStack">
      <rect x="0" y="6" width="56" height="8" rx="1" fill="#6b5b45" />
      <rect x="3" y="4" width="50" height="3" fill="#b5a895" />
      <rect x="2" y="0" width="52" height="5" rx="1" fill="#524433" />
    </symbol>
    <symbol id="drawer">
      <rect width="105" height="62" rx="2" fill="#182232" stroke="#0d131f" stroke-width="2" />
      <rect x="38" y="14" width="29" height="12" rx="1" fill="#2c384e" />
      <rect x="42" y="17" width="21" height="6" fill="#5c677d" />
      <rect x="44" y="36" width="17" height="5" rx="2" fill="#6e6556" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <g clip-path="url(#winClip)">
      <rect x="65" y="75" width="190" height="330" fill="url(#skyGrad)" />
      <rect x="70" y="170" width="55" height="235" fill="#091322" />
      <rect x="115" y="130" width="65" height="275" fill="#0d1b2e" />
      <rect x="170" y="195" width="50" height="210" fill="#08111e" />
      <rect x="210" y="150" width="50" height="255" fill="#0b1728" />
      <circle cx="95" cy="220" r="18" fill="url(#cityLightW)" class="det-city-light1" opacity="${(0.4 + 0.3 * Math.sin(t * 2.8)).toFixed(2)}" />
      <circle cx="145" cy="180" r="24" fill="url(#cityLightC)" class="det-city-light2" opacity="${(0.5 + 0.35 * Math.sin(t * 3.4)).toFixed(2)}" />
      <circle cx="190" cy="260" r="20" fill="url(#cityLightW)" class="det-city-light3" opacity="${(0.45 + 0.3 * Math.sin(t * 2.1)).toFixed(2)}" />
      <circle cx="135" cy="310" r="26" fill="url(#cityLightW)" class="det-city-light1" opacity="${(0.5 + 0.3 * Math.sin(t * 2.6)).toFixed(2)}" />
      <circle cx="225" cy="210" r="16" fill="url(#cityLightC)" class="det-city-light2" opacity="${(0.4 + 0.3 * Math.sin(t * 3.1)).toFixed(2)}" />
      <circle cx="100" cy="345" r="14" fill="url(#cityLightC)" class="det-city-light3" opacity="${(0.45 + 0.35 * Math.sin(t * 2.4)).toFixed(2)}" />
      <g class="det-rain-layer" transform="translate(0, ${((t * 50) % 36 - 18).toFixed(1)})">
        <rect x="65" y="75" width="190" height="330" fill="url(#rain)" />
      </g>
    </g>
  </g>

  <g id="bg-far">
    <path d="M0 0 H1280 V490 H0 Z M65 75 V405 H255 V75 Z" fill="url(#wallGrad)" fill-rule="evenodd" />
    <rect x="0" y="365" width="1280" height="6" fill="#0b111c" />
    <rect x="0" y="371" width="1280" height="119" fill="#0e1624" />
    <rect x="0" y="472" width="1280" height="18" fill="#080c14" />

    <rect x="53" y="63" width="214" height="354" fill="none" stroke="#090e17" stroke-width="14" />
    <rect x="65" y="75" width="190" height="330" fill="none" stroke="#1d2b42" stroke-width="3" />
    <line x1="65" y1="240" x2="255" y2="240" stroke="#090e17" stroke-width="6" />
    <line x1="160" y1="75" x2="160" y2="405" stroke="#090e17" stroke-width="4" />
    <rect x="45" y="405" width="230" height="14" rx="2" fill="#0d1421" />
    <rect x="65" y="75" width="190" height="270" fill="url(#blinds)" opacity="0.82" />
    <rect x="62" y="72" width="196" height="12" fill="#070a12" />
    <line x1="246" y1="84" x2="246" y2="365" stroke="#1f2d44" stroke-width="1.5" />
  </g>

  <g id="bg-mid">
    <rect x="510" y="78" width="260" height="158" rx="3" fill="#1b1113" stroke="#090608" stroke-width="6" />
    <rect x="516" y="84" width="248" height="146" fill="#2b1d1e" />
    
    <use href="#photo" x="532" y="96" />
    <use href="#photo" x="595" y="104" />
    <use href="#photo" x="665" y="94" />
    <use href="#photo" x="720" y="110" />
    <use href="#photo" x="550" y="162" />
    <use href="#photo" x="630" y="170" />
    <use href="#photo" x="702" y="166" />

    <use href="#note" x="572" y="140" />
    <use href="#note" x="636" y="138" />
    <use href="#note" x="688" y="148" />
    <use href="#note" x="526" y="142" />

    <g stroke="#7c1d24" stroke-width="1.5" fill="none" opacity="0.85">
      <polyline points="546,100 609,108 644,174 716,170" />
      <polyline points="609,108 564,166 580,143" />
      <polyline points="679,98 644,141 734,114" />
    </g>

    <rect x="890" y="190" width="115" height="300" fill="#131b29" stroke="#090d15" stroke-width="2" />
    <use href="#drawer" x="895" y="200" />
    <use href="#drawer" x="895" y="272" />
    <use href="#drawer" x="895" y="344" />
    <use href="#drawer" x="895" y="416" />
    <use href="#fileStack" x="910" y="178" />

    <g id="coat-rack">
      <path d="M275 495 L305 465 L335 495" fill="none" stroke="#1c1113" stroke-width="6" stroke-linecap="round" />
      <line x1="305" y1="175" x2="305" y2="495" stroke="#241518" stroke-width="7" />
      <path d="M285 190 Q305 205 325 190" fill="none" stroke="#241518" stroke-width="4" stroke-linecap="round" />
      <path d="M282 168 Q305 155 328 168" fill="none" stroke="#241518" stroke-width="4" stroke-linecap="round" />
      <path d="M292 195 L276 325 L298 335 L318 320 L312 195 Z" fill="#141d2b" />
      <path d="M298 195 L286 245 L305 250 Z" fill="#0d131d" />
      <ellipse cx="305" cy="166" rx="24" ry="6" fill="#182232" transform="rotate(-12 305 166)" />
      <path d="M291 165 Q305 144 319 165 Z" fill="#182232" transform="rotate(-12 305 166)" />
      <line x1="292" y1="163" x2="318" y2="158" stroke="#3b1d22" stroke-width="3" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#plank)" opacity="0.55" />
    <polygon points="190,560 990,560 1070,695 110,695" fill="#231217" stroke="#381d24" stroke-width="2" opacity="0.65" />
    <polygon points="210,572 970,572 1040,683 140,683" fill="none" stroke="#47272e" stroke-width="1" opacity="0.5" />
  </g>

  <g id="bg-props">
    <ellipse cx="640" cy="610" rx="540" ry="40" fill="#000" opacity="0.2" />
    <ellipse cx="1075" cy="635" rx="165" ry="18" fill="#040305" opacity="0.7" />

    <g id="chair">
      <rect x="1145" y="340" width="22" height="125" rx="6" fill="#1b1114" />
      <rect x="1080" y="455" width="85" height="20" rx="5" fill="#1b1114" />
      <line x1="1125" y1="475" x2="1125" y2="590" stroke="#12161f" stroke-width="8" />
      <path d="M1085 605 L1125 585 L1165 605" fill="none" stroke="#12161f" stroke-width="6" />
    </g>

    <g id="desk">
      <rect x="935" y="435" width="290" height="190" fill="url(#deskGrad)" />
      <rect x="950" y="450" width="125" height="160" fill="#160a0c" />
      <rect x="1090" y="450" width="120" height="46" fill="#211013" stroke="#12080a" stroke-width="2" />
      <rect x="1090" y="504" width="120" height="46" fill="#211013" stroke="#12080a" stroke-width="2" />
      <rect x="1090" y="558" width="120" height="52" fill="#211013" stroke="#12080a" stroke-width="2" />
      <circle cx="1150" cy="473" r="4" fill="#8a7248" />
      <circle cx="1150" cy="527" r="4" fill="#8a7248" />
      <circle cx="1150" cy="584" r="4" fill="#8a7248" />
      <polygon points="915,435 1245,435 1230,420 930,420" fill="#3a1d21" />
      <rect x="915" y="435" width="330" height="12" fill="#1f0e10" />
    </g>

    <use href="#fileStack" x="935" y="416" />
    <use href="#fileStack" x="942" y="404" transform="scale(0.95, 1) translate(48, 0)" />
    <rect x="1002" y="422" width="46" height="6" fill="#8c7a5b" />

    <g id="mug">
      <rect x="1062" y="405" width="18" height="22" rx="2" fill="#c2b69d" />
      <path d="M1080 409 H1085 V422 H1080" fill="none" stroke="#c2b69d" stroke-width="2.5" />
      <g class="det-coffee-steam" transform="translate(0, ${-((t * 18) % 24).toFixed(1)})" opacity="${(0.4 + 0.3 * Math.sin(t * 2.4)).toFixed(2)}">
        <path d="M1067 400 Q1069 392 1066 385" fill="none" stroke="#d9d2c5" stroke-width="1.5" opacity="0.4" />
        <path d="M1074 398 Q1076 390 1073 383" fill="none" stroke="#d9d2c5" stroke-width="1.5" opacity="0.35" />
      </g>
    </g>

    <g id="phone">
      <path d="M1165 426 L1175 406 H1208 L1218 426 Z" fill="#0d1118" />
      <circle cx="1191" cy="416" r="7" fill="#2b3340" />
      <circle cx="1191" cy="416" r="4" fill="#0d1118" />
      <path d="M1170 404 V398 H1212 V404" fill="none" stroke="#0d1118" stroke-width="3" />
      <path d="M1160 400 Q1191 390 1222 400" fill="none" stroke="#161c26" stroke-width="6" stroke-linecap="round" />
      <ellipse cx="1162" cy="401" rx="6" ry="4" fill="#0d1118" />
      <ellipse cx="1220" cy="401" rx="6" ry="4" fill="#0d1118" />
    </g>

    <g id="banker-lamp">
      <rect x="1112" y="418" width="36" height="8" rx="2" fill="#8c6d32" />
      <rect x="1120" y="413" width="20" height="5" fill="#6e5322" />
      <path d="M1130 413 V360 Q1130 345 1112 345" fill="none" stroke="#a6843d" stroke-width="4" />
      <ellipse cx="1105" cy="356" rx="22" ry="6" fill="#f1d481" />
      <path d="M1080 356 C1082 332 1128 332 1130 356 Z" fill="#1b5e43" />
      <path d="M1085 356 H1125" stroke="#a6843d" stroke-width="2" />
    </g>
  </g>

  <g id="bg-light">
    <polygon points="65,75 255,75 560,490 65,490" fill="url(#winRay)" />
    <polygon points="65,110 255,110 490,460 65,430" fill="url(#wallSlats)" />
    <polygon points="65,490 560,490 690,720 65,720" fill="url(#winRay)" opacity="0.6" />
    
    <g class="det-lamp-glow" style="transform-origin: 1105px 395px;" opacity="${lampPulse.toFixed(2)}">
      <polygon points="1105,352 910,435 1255,435" fill="url(#lampGlow)" opacity="0.65" />
      <circle cx="1105" cy="395" r="240" fill="url(#lampGlow)" />
      <ellipse cx="1095" cy="427" rx="95" ry="14" fill="#f1d481" opacity="0.22" />
    </g>
    
    <rect x="0" y="0" width="1280" height="720" fill="url(#vignette)" />
  </g>

      <!-- Raindrops Trickling on Detective Office Window -->
      <g class="ambient-window-rain" pointer-events="none">
        ${officeWindowRain.join('')}
      </g>

      <!-- Steaming Fresh Coffee Mug on Desk -->
      ${officeSteam}

      <!-- Ambient Lively Motion: Dust Motes in Light Beam -->
      <g class="ambient-dust-motes" pointer-events="none">
        ${motes}
      </g>
    </g>
  `;
}

export const detectiveOffice: BackgroundDefinition = {
  id: 'detective_office',
  name: "Bob's Detective Office",
  render: (t = 0) => getDetectiveOfficeSvg(t),
};
