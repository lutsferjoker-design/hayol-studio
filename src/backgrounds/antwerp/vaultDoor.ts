// ============================================================================
// MASSIVE VAULT DOOR
// Multi-ton hardened steel door with dial locks, locking bolts, and cold beam
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getVaultDoorSvg(t = 0): string {
  const coldBeamOpacity = 0.45 + 0.07 * Math.sin(t * 2.1);
  const floorReflection = 0.25 + 0.08 * Math.sin(t * 2.7);

  return `
    <g class="bg-vault-door">
      <defs>
        <style>
          @keyframes vaultSpotlightBreathe {
            0%, 100% { opacity: 0.55; }
            50% { opacity: 0.85; }
          }
          @keyframes vaultSteelSheen {
            0% { transform: translateX(-400px) rotate(35deg); opacity: 0; }
            30% { opacity: 0.35; }
            60% { transform: translateX(500px) rotate(35deg); opacity: 0; }
            100% { transform: translateX(500px) rotate(35deg); opacity: 0; }
          }
          @keyframes vaultKeypadPulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 1.0; }
          }
          .anim-vault-spotlight { animation: vaultSpotlightBreathe 4.5s ease-in-out infinite; }
          .anim-vault-keypad { animation: vaultKeypadPulse 1.8s ease-in-out infinite; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#080e18" />
      <stop offset="55%" stop-color="#111d30" />
      <stop offset="100%" stop-color="#0a121f" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b1320" />
      <stop offset="40%" stop-color="#070c14" />
      <stop offset="100%" stop-color="#03060a" />
    </linearGradient>
    <linearGradient id="steelPlate" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#162438" />
      <stop offset="50%" stop-color="#1d2f47" />
      <stop offset="100%" stop-color="#0e1826" />
    </linearGradient>
    <linearGradient id="doorFace" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2b3f5c" />
      <stop offset="45%" stop-color="#1b2a40" />
      <stop offset="100%" stop-color="#0f1826" />
    </linearGradient>
    <linearGradient id="doorRim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0d1522" />
      <stop offset="35%" stop-color="#354d6e" />
      <stop offset="70%" stop-color="#182538" />
      <stop offset="100%" stop-color="#0a101a" />
    </linearGradient>
    <linearGradient id="boltGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1b2838" />
      <stop offset="45%" stop-color="#5c7696" />
      <stop offset="65%" stop-color="#384c66" />
      <stop offset="100%" stop-color="#101824" />
    </linearGradient>
    <linearGradient id="coldBeam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#72b5e8" stop-opacity="0.22" />
      <stop offset="65%" stop-color="#3b78a8" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#3b78a8" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="topGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#94d2bd" stop-opacity="0.35" />
      <stop offset="50%" stop-color="#4ea8de" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#4ea8de" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="floorRefl" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#56cfe1" stop-opacity="0.14" />
      <stop offset="60%" stop-color="#2b5876" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#2b5876" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="warmSpill" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#020408" stop-opacity="0.85" />
    </radialGradient>

    <pattern id="rivetPlate" width="160" height="120" patternUnits="userSpaceOnUse">
      <rect width="160" height="120" fill="none" stroke="#09101a" stroke-width="2" />
      <line x1="2" y1="2" x2="158" y2="2" stroke="#253952" stroke-width="1" opacity="0.5" />
      <circle cx="12" cy="12" r="3" fill="#09101a" />
      <circle cx="11" cy="11" r="2" fill="#2c425e" />
      <circle cx="80" cy="12" r="3" fill="#09101a" />
      <circle cx="79" cy="11" r="2" fill="#2c425e" />
      <circle cx="148" cy="12" r="3" fill="#09101a" />
      <circle cx="147" cy="11" r="2" fill="#2c425e" />
      <circle cx="12" cy="108" r="3" fill="#09101a" />
      <circle cx="11" cy="107" r="2" fill="#2c425e" />
      <circle cx="80" cy="108" r="3" fill="#09101a" />
      <circle cx="79" cy="107" r="2" fill="#2c425e" />
      <circle cx="148" cy="108" r="3" fill="#09101a" />
      <circle cx="147" cy="107" r="2" fill="#2c425e" />
    </pattern>

    <pattern id="grille" width="18" height="40" patternUnits="userSpaceOnUse">
      <line x1="9" y1="0" x2="9" y2="40" stroke="#1c2d42" stroke-width="4" />
      <line x1="8" y1="0" x2="8" y2="40" stroke="#3b5370" stroke-width="1" />
    </pattern>

    <clipPath id="vaultOpenClip">
      <circle cx="620" cy="275" r="195" />
    </clipPath>

    <symbol id="bolt">
      <rect width="46" height="24" rx="2" fill="url(#boltGrad)" stroke="#090f17" stroke-width="1.5" />
      <line x1="4" y1="6" x2="42" y2="6" stroke="#8ab0d6" stroke-width="1" opacity="0.6" />
      <rect x="36" y="2" width="6" height="20" fill="#162230" />
    </symbol>

    <symbol id="hingeBlock">
      <rect width="58" height="44" rx="3" fill="#182536" stroke="#080d14" stroke-width="2" />
      <rect x="8" y="6" width="42" height="32" fill="#24374f" />
      <line x1="10" y1="10" x2="48" y2="10" stroke="#4d6a8c" stroke-width="1.5" />
      <circle cx="18" cy="22" r="4" fill="#0b121c" />
      <circle cx="40" cy="22" r="4" fill="#0b121c" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="720" fill="#050910" />
  </g>

  <g id="bg-far">
    <rect x="0" y="0" width="1280" height="490" fill="url(#wallGrad)" />
    <rect x="0" y="0" width="1280" height="490" fill="url(#rivetPlate)" opacity="0.85" />

    <rect x="0" y="0" width="1280" height="48" fill="#060a12" stroke="#04070c" stroke-width="2" />
    <polygon points="0,48 90,0 130,0 40,48" fill="#0b1320" />
    <polygon points="360,48 450,0 490,0 400,48" fill="#0b1320" />
    <polygon points="790,48 880,0 920,0 830,48" fill="#0b1320" />
    <polygon points="1150,48 1240,0 1280,0 1190,48" fill="#0b1320" />

    <rect x="35" y="48" width="55" height="442" fill="#0b1320" stroke="#060a11" stroke-width="2" />
    <rect x="1190" y="48" width="55" height="442" fill="#0b1320" stroke="#060a11" stroke-width="2" />

    <rect x="0" y="468" width="1280" height="22" fill="#070c14" stroke="#04070c" stroke-width="2" />
  </g>

  <g id="bg-mid">
    <circle cx="620" cy="275" r="235" fill="url(#steelPlate)" stroke="#070c14" stroke-width="4" />
    <circle cx="620" cy="275" r="222" fill="none" stroke="#2c425e" stroke-width="1.5" stroke-dasharray="4 14" />
    <circle cx="620" cy="275" r="208" fill="#0d1624" stroke="#050910" stroke-width="3" />

    <g clip-path="url(#vaultOpenClip)">
      <rect x="420" y="75" width="400" height="400" fill="#04080e" />
      <rect x="440" y="90" width="210" height="370" fill="#09121e" />
      <g fill="#162436" stroke="#0b1420" stroke-width="1">
        <rect x="455" y="110" width="38" height="24" />
        <rect x="498" y="110" width="38" height="24" />
        <rect x="455" y="140" width="38" height="24" />
        <rect x="498" y="140" width="38" height="24" />
        <rect x="455" y="170" width="38" height="24" />
        <rect x="498" y="170" width="38" height="24" />
        <rect x="455" y="200" width="38" height="24" />
        <rect x="498" y="200" width="38" height="24" />
        <rect x="455" y="230" width="38" height="24" />
        <rect x="498" y="230" width="38" height="24" />
        <rect x="455" y="260" width="38" height="24" />
        <rect x="498" y="260" width="38" height="24" />
        <rect x="455" y="290" width="38" height="24" />
        <rect x="498" y="290" width="38" height="24" />
      </g>
      <rect x="420" y="75" width="160" height="400" fill="url(#grille)" />
      <line x1="420" y1="220" x2="580" y2="220" stroke="#253952" stroke-width="5" />
      <line x1="420" y1="330" x2="580" y2="330" stroke="#253952" stroke-width="5" />
      <ellipse cx="500" cy="110" rx="80" ry="40" fill="url(#warmSpill)" />
      <polygon points="430,80 560,80 600,470 420,470" fill="#f1d481" opacity="0.05" />
    </g>

    <circle cx="620" cy="275" r="195" fill="none" stroke="#04070c" stroke-width="6" />
    <path d="M 485 135 A 195 195 0 0 0 485 415" fill="none" stroke="#3d5a80" stroke-width="3" opacity="0.6" />

    <g id="vault-door-leaf">
      <ellipse cx="675" cy="285" rx="175" ry="200" fill="#04070d" opacity="0.75" />

      <path d="M 655 83 L 710 83 A 168 192 0 0 1 710 467 L 655 467 A 168 192 0 0 0 655 83 Z" fill="url(#doorRim)" stroke="#070c14" stroke-width="2" />

      <use href="#bolt" x="502" y="155" />
      <use href="#bolt" x="482" y="210" />
      <use href="#bolt" x="476" y="265" />
      <use href="#bolt" x="482" y="320" />
      <use href="#bolt" x="502" y="375" />

      <ellipse cx="710" cy="275" rx="168" ry="192" fill="url(#doorFace)" stroke="#09101a" stroke-width="4" />
      <ellipse cx="710" cy="275" rx="158" ry="182" fill="none" stroke="#3d5a80" stroke-width="1.5" opacity="0.7" />
      <ellipse cx="710" cy="275" rx="138" ry="160" fill="#142030" stroke="#09101a" stroke-width="3" />
      <ellipse cx="710" cy="275" rx="122" ry="142" fill="none" stroke="#293d59" stroke-width="2" stroke-dasharray="8 6" />

      <g stroke="#293d59" stroke-width="5" fill="none">
        <line x1="572" y1="225" x2="660" y2="225" />
        <line x1="572" y1="325" x2="660" y2="325" />
        <line x1="655" y1="145" x2="655" y2="405" />
      </g>

      <g id="hinges-right">
        <rect x="858" y="115" width="22" height="320" rx="4" fill="#1c2c40" stroke="#080d14" stroke-width="2" />
        <line x1="864" y1="120" x2="864" y2="430" stroke="#4d6a8c" stroke-width="1.5" />
        <use href="#hingeBlock" x="822" y="145" />
        <use href="#hingeBlock" x="822" y="365" />
      </g>

      <g id="combination-dial">
        <ellipse cx="778" cy="275" rx="28" ry="32" fill="#0a101a" stroke="#3d5a80" stroke-width="2" />
        <ellipse cx="775" cy="275" rx="22" ry="26" fill="#1c2b3d" stroke="#8ab0d6" stroke-width="1" stroke-dasharray="2 3" />
        <ellipse cx="771" cy="275" rx="12" ry="14" fill="#2c425e" stroke="#09101a" stroke-width="2" />
        <line x1="771" y1="261" x2="771" y2="268" stroke="#f1d481" stroke-width="2" />
      </g>

      <g id="spoked-wheel">
        <ellipse cx="695" cy="282" rx="68" ry="78" fill="#060a10" opacity="0.6" />
        <g stroke="#3d5a80" stroke-width="6" stroke-linecap="round">
          <line x1="690" y1="196" x2="690" y2="354" />
          <line x1="622" y1="275" x2="758" y2="275" />
          <line x1="642" y1="220" x2="738" y2="330" />
          <line x1="642" y1="330" x2="738" y2="220" />
        </g>
        <g stroke="#7fa6cc" stroke-width="1.5" opacity="0.7">
          <line x1="689" y1="196" x2="689" y2="354" />
          <line x1="622" y1="274" x2="758" y2="274" />
        </g>
        <ellipse cx="690" cy="275" rx="66" ry="76" fill="none" stroke="#182638" stroke-width="9" />
        <ellipse cx="690" cy="275" rx="66" ry="76" fill="none" stroke="#5c7a9e" stroke-width="3" />
        <ellipse cx="690" cy="275" rx="22" ry="26" fill="#24374f" stroke="#09101a" stroke-width="3" />
        <ellipse cx="687" cy="275" rx="10" ry="12" fill="#5c7a9e" />
      </g>
    </g>

    <g id="vault-steps">
      <polygon points="435,490 805,490 830,518 410,518" fill="#152233" stroke="#070c14" stroke-width="2" />
      <line x1="435" y1="492" x2="805" y2="492" stroke="#3b5370" stroke-width="1.5" />
      <polygon points="410,518 830,518 820,528 420,528" fill="#0a101a" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    
    <g stroke="#0e1826" stroke-width="1.5">
      <line x1="0" y1="535" x2="1280" y2="535" />
      <line x1="0" y1="590" x2="1280" y2="590" />
      <line x1="0" y1="660" x2="1280" y2="660" />
      <line x1="280" y1="490" x2="140" y2="720" />
      <line x1="620" y1="490" x2="600" y2="720" />
      <line x1="960" y1="490" x2="1100" y2="720" />
    </g>

    <g id="floor-reflection" opacity="0.45">
      <ellipse cx="650" cy="585" rx="230" ry="52" fill="url(#floorRefl)" />
      <ellipse cx="700" cy="575" rx="145" ry="32" fill="none" stroke="#4ea8de" stroke-width="2" opacity="0.25" />
      <ellipse cx="525" cy="545" rx="65" ry="18" fill="url(#warmSpill)" />
    </g>
  </g>

  <g id="bg-props">
    <g id="keypad-console-left">
      <path d="M 338 250 V 140 L 380 95 V 48" fill="none" stroke="#182638" stroke-width="5" />
      <path d="M 346 250 V 144 L 388 99 V 48" fill="none" stroke="#0f1824" stroke-width="3" />
      <rect x="310" y="250" width="58" height="96" rx="4" fill="#131f30" stroke="#070c14" stroke-width="2.5" />
      <rect x="315" y="255" width="48" height="86" rx="2" fill="#1c2d42" stroke="#2c425e" stroke-width="1" />
      <rect x="322" y="263" width="34" height="18" rx="1" fill="#0a1c24" stroke="#2b4c5e" stroke-width="1" />
      <line x1="326" y1="272" x2="350" y2="272" stroke="#56cfe1" stroke-width="2" stroke-dasharray="4 2" />
      
      <g fill="#3b5370">
        <rect x="323" y="288" width="8" height="6" rx="1" />
        <rect x="335" y="288" width="8" height="6" rx="1" />
        <rect x="347" y="288" width="8" height="6" rx="1" />
        <rect x="323" y="298" width="8" height="6" rx="1" />
        <rect x="335" y="298" width="8" height="6" rx="1" />
        <rect x="347" y="298" width="8" height="6" rx="1" />
        <rect x="323" y="308" width="8" height="6" rx="1" />
        <rect x="335" y="308" width="8" height="6" rx="1" />
        <rect x="347" y="308" width="8" height="6" rx="1" />
      </g>
      <rect x="325" y="320" width="14" height="14" rx="2" fill="#0d1b2a" stroke="#4ea8de" stroke-width="1" />
      <circle cx="348" cy="324" r="3" fill="#2ec4b6" />
      <circle cx="348" cy="332" r="3" fill="#e63946" opacity="0.5" />
    </g>

    <g id="pipes-left">
      <rect x="115" y="48" width="18" height="442" fill="#142030" stroke="#080d14" stroke-width="2" />
      <rect x="142" y="48" width="12" height="442" fill="#0f1926" stroke="#080d14" stroke-width="1.5" />
      <rect x="112" y="160" width="46" height="8" fill="#1f3147" />
      <rect x="112" y="340" width="46" height="8" fill="#1f3147" />
      <rect x="175" y="210" width="68" height="90" rx="2" fill="#121e2e" stroke="#070c14" stroke-width="2" />
      <line x1="185" y1="225" x2="233" y2="225" stroke="#09101a" stroke-width="3" />
      <line x1="185" y1="235" x2="233" y2="235" stroke="#09101a" stroke-width="3" />
      <circle cx="192" cy="275" r="8" fill="#09101a" stroke="#2c425e" stroke-width="1.5" />
      <path d="M192 275 L196 270" stroke="#56cfe1" stroke-width="1.5" />
    </g>

    <g id="security-rack-right">
      <rect x="1025" y="175" width="95" height="315" fill="#0e1724" stroke="#060a10" stroke-width="3" />
      <rect x="1035" y="190" width="75" height="55" fill="#091018" stroke="#1c2d42" stroke-width="1.5" />
      <polyline points="1042,225 1055,210 1068,230 1082,205 1098,220" fill="none" stroke="#4ea8de" stroke-width="1.5" opacity="0.7" />
      <rect x="1035" y="255" width="75" height="35" fill="#121e2e" stroke="#070c14" stroke-width="1.5" />
      <circle cx="1048" cy="272" r="2.5" fill="#2ec4b6" />
      <circle cx="1060" cy="272" r="2.5" fill="#2ec4b6" />
      <circle cx="1072" cy="272" r="2.5" fill="#f1d481" />
      <rect x="1035" y="300" width="75" height="80" fill="#0b131f" stroke="#1c2d42" stroke-width="1.5" />
      <line x1="1045" y1="315" x2="1100" y2="315" stroke="#1c2d42" stroke-width="2" />
      <line x1="1045" y1="330" x2="1100" y2="330" stroke="#1c2d42" stroke-width="2" />
      <line x1="1045" y1="345" x2="1100" y2="345" stroke="#1c2d42" stroke-width="2" />
    </g>

    <g id="ceiling-lamp-unit">
      <polygon points="510,48 770,48 750,64 530,64" fill="#162436" stroke="#070c14" stroke-width="2" />
      <rect x="545" y="60" width="190" height="6" rx="2" fill="#d0f4ff" />
      <rect x="545" y="66" width="190" height="3" fill="#56cfe1" opacity="0.8" />
    </g>
  </g>

  <g id="bg-light">
    <g class="anim-vault-spotlight">
      <polygon points="545,66 735,66 960,520 320,520" fill="url(#coldBeam)" />
      <ellipse cx="640" cy="80" rx="220" ry="70" fill="url(#topGlow)" />
      <circle cx="660" cy="260" r="260" fill="url(#topGlow)" opacity="0.5" />
    </g>

    <!-- Keypad glowing dial indicators -->
    <g class="anim-vault-keypad">
      <circle cx="339" cy="272" r="28" fill="url(#topGlow)" />
      <circle cx="348" cy="324" r="14" fill="url(#topGlow)" />
      <circle cx="340" cy="272" r="4" fill="#22c55e" />
      <circle cx="348" cy="324" r="3" fill="#ef4444" />
    </g>

    <path d="M 565 140 A 168 192 0 0 1 785 102" fill="none" stroke="#a8d8ff" stroke-width="3" opacity="0.55" stroke-linecap="round" />
    <path d="M 638 212 A 66 76 0 0 1 735 215" fill="none" stroke="#a8d8ff" stroke-width="2.5" opacity="0.65" stroke-linecap="round" />

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>
      <!-- Subtle Ambient Beam Shimmer -->
      <polygon points="640,0 780,490 500,490" fill="#93c5fd" opacity="${coldBeamOpacity * 0.12}" pointer-events="none" class="anim-vault-spotlight" />
      <!-- Metallic gear sheen line -->
      <line x1="530" y1="210" x2="750" y2="210" stroke="#bae6fd" stroke-width="2" opacity="0.4" stroke-linecap="round" class="anim-vault-keypad" />
    </g>
  `;
}

export const vaultDoor: BackgroundDefinition = {
  id: 'vault_door',
  name: 'Massive Vault Door',
  render: (t = 0) => getVaultDoorSvg(t),
};
