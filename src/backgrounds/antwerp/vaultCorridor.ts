// ============================================================================
// UNDERGROUND VAULT CORRIDOR
// High-security underground hallway, fluorescent strip lights, sensor indicators
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getVaultCorridorSvg(t = 0): string {
  // Security sensor LED blinking every 1.4s
  const ledBlink = Math.sin(t * 4.5) > 0.3 ? 1.0 : 0.18;
  // Fluorescent tube subtle micro-hum
  const tubeFlicker = Math.sin(t * 16) > 0.97 ? 0.35 : (0.85 + 0.08 * Math.sin(t * 4));

  return `
    <g class="bg-vault-corridor">
      <defs>
        <style>
          @keyframes corridorTubeFlicker {
            0%, 100% { opacity: 0.95; }
            48% { opacity: 0.95; }
            49% { opacity: 0.35; }
            50% { opacity: 0.85; }
            52% { opacity: 0.25; }
            54% { opacity: 1.0; }
            82% { opacity: 0.95; }
            83% { opacity: 0.45; }
            85% { opacity: 1.0; }
          }
          @keyframes corridorLedBlink {
            0%, 75% { opacity: 0.2; transform: scale(0.9); }
            76%, 100% { opacity: 1.0; transform: scale(1.15); }
          }
          @keyframes corridorRadarPulse {
            0%, 100% { opacity: 0.25; }
            50% { opacity: 0.95; }
          }
          @keyframes corridorMistDrift {
            0% { transform: translateX(-40px); opacity: 0.08; }
            50% { transform: translateX(40px); opacity: 0.18; }
            100% { transform: translateX(-40px); opacity: 0.08; }
          }
          .anim-tube-flicker { animation: corridorTubeFlicker 4.2s ease-in-out infinite; }
          .anim-sensor-red { animation: corridorLedBlink 1.4s ease-in-out infinite; }
          .anim-sensor-blue { animation: corridorRadarPulse 2.2s ease-in-out infinite; }
          .anim-corridor-mist { animation: corridorMistDrift 8s ease-in-out infinite; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b1518" />
      <stop offset="55%" stop-color="#142429" />
      <stop offset="100%" stop-color="#0d181c" />
    </linearGradient>
    <linearGradient id="ceilGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#060b0d" />
      <stop offset="100%" stop-color="#0d171a" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0c1518" />
      <stop offset="35%" stop-color="#080e11" />
      <stop offset="100%" stop-color="#040709" />
    </linearGradient>
    <linearGradient id="doorGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#192a30" />
      <stop offset="50%" stop-color="#21353d" />
      <stop offset="100%" stop-color="#152329" />
    </linearGradient>
    <linearGradient id="beamCold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a8e6cf" stop-opacity="0.18" />
      <stop offset="70%" stop-color="#56ab91" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#56ab91" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="beamFlicker" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.12" />
      <stop offset="60%" stop-color="#f1d481" stop-opacity="0.02" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="tubeGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#c2f0e2" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#68b0ab" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#68b0ab" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="flickerGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.35" />
      <stop offset="45%" stop-color="#f1d481" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="redLed" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#ff4d4d" stop-opacity="0.6" />
      <stop offset="100%" stop-color="#ff4d4d" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#020507" stop-opacity="0.82" />
    </radialGradient>

    <pattern id="concrete" width="160" height="120" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="160" y2="0" stroke="#091114" stroke-width="1.5" />
      <line x1="0" y1="0" x2="0" y2="120" stroke="#091114" stroke-width="1.5" />
      <circle cx="24" cy="20" r="2.5" fill="#091114" />
      <circle cx="136" cy="20" r="2.5" fill="#091114" />
      <circle cx="24" cy="100" r="2.5" fill="#091114" />
      <circle cx="136" cy="100" r="2.5" fill="#091114" />
    </pattern>

    <pattern id="hazard" width="28" height="14" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)">
      <rect width="14" height="14" fill="#b89842" />
      <rect x="14" width="14" height="14" fill="#0b1114" />
    </pattern>

    <pattern id="floorGrid" width="120" height="45" patternUnits="userSpaceOnUse">
      <path d="M 120 0 L 0 0 0 45" fill="none" stroke="#0f1c21" stroke-width="1.5" />
    </pattern>

    <symbol id="pillar">
      <rect width="46" height="420" fill="#0e1a1f" stroke="#070d10" stroke-width="2" />
      <rect x="6" y="0" width="34" height="420" fill="#122026" />
      <rect x="-4" y="405" width="54" height="15" fill="#091114" />
    </symbol>

    <symbol id="steelDoor">
      <rect x="-8" y="-8" width="146" height="298" fill="#0c1519" stroke="#060b0d" stroke-width="2" />
      <rect width="130" height="290" fill="url(#doorGrad)" stroke="#091013" stroke-width="3" />
      <line x1="6" y1="0" x2="6" y2="290" stroke="#2c444e" stroke-width="1" />
      <rect x="18" y="22" width="94" height="105" fill="#15242b" stroke="#0c1518" stroke-width="2" />
      <rect x="28" y="34" width="74" height="32" fill="#0b1417" stroke="#253942" stroke-width="2" />
      <line x1="42" y1="34" x2="42" y2="66" stroke="#1b2c33" stroke-width="1.5" />
      <line x1="65" y1="34" x2="65" y2="66" stroke="#1b2c33" stroke-width="1.5" />
      <line x1="88" y1="34" x2="88" y2="66" stroke="#1b2c33" stroke-width="1.5" />
      <rect x="18" y="148" width="94" height="118" fill="#15242b" stroke="#0c1518" stroke-width="2" />
      <rect x="-4" y="36" width="8" height="22" rx="1" fill="#2c414a" />
      <rect x="-4" y="134" width="8" height="22" rx="1" fill="#2c414a" />
      <rect x="-4" y="232" width="8" height="22" rx="1" fill="#2c414a" />
      <rect x="104" y="130" width="12" height="32" rx="2" fill="#0c1417" stroke="#283c45" stroke-width="1.5" />
      <rect x="86" y="142" width="24" height="7" rx="2" fill="#46606b" />
    </symbol>

    <symbol id="keypad">
      <rect width="26" height="42" rx="2" fill="#0d161a" stroke="#263840" stroke-width="1.5" />
      <rect x="4" y="5" width="18" height="8" fill="#183633" />
      <circle cx="8" cy="18" r="1.5" fill="#5e7a85" />
      <circle cx="13" cy="18" r="1.5" fill="#5e7a85" />
      <circle cx="18" cy="18" r="1.5" fill="#5e7a85" />
      <circle cx="8" cy="23" r="1.5" fill="#5e7a85" />
      <circle cx="13" cy="23" r="1.5" fill="#5e7a85" />
      <circle cx="18" cy="23" r="1.5" fill="#5e7a85" />
      <circle cx="8" cy="28" r="1.5" fill="#5e7a85" />
      <circle cx="13" cy="28" r="1.5" fill="#5e7a85" />
      <circle cx="18" cy="28" r="1.5" fill="#5e7a85" />
      <circle cx="9" cy="36" r="2" fill="#d93838" />
      <circle cx="17" cy="36" r="2" fill="#2b524a" />
    </symbol>

    <symbol id="cctvR">
      <rect x="-6" y="0" width="12" height="6" fill="#0d161a" />
      <path d="M0 6 V22 L12 28" fill="none" stroke="#18282e" stroke-width="4" stroke-linecap="round" />
      <g transform="translate(12, 26) rotate(18)">
        <polygon points="-14,-7 18,-7 22,5 -14,5" fill="#243840" stroke="#0b1317" stroke-width="1.5" />
        <rect x="18" y="-4" width="6" height="7" fill="#091013" />
        <circle cx="-8" cy="-1" r="1.8" fill="#e63946" />
      </g>
    </symbol>

    <symbol id="cctvL">
      <rect x="-6" y="0" width="12" height="6" fill="#0d161a" />
      <path d="M0 6 V22 L-12 28" fill="none" stroke="#18282e" stroke-width="4" stroke-linecap="round" />
      <g transform="translate(-12, 26) rotate(-18)">
        <polygon points="14,-7 -18,-7 -22,5 14,5" fill="#243840" stroke="#0b1317" stroke-width="1.5" />
        <rect x="-24" y="-4" width="6" height="7" fill="#091013" />
        <circle cx="8" cy="-1" r="1.8" fill="#e63946" />
      </g>
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="720" fill="#060b0d" />
  </g>

  <g id="bg-far">
    <rect x="0" y="70" width="1280" height="420" fill="url(#wallGrad)" />
    <rect x="0" y="70" width="1280" height="420" fill="url(#concrete)" opacity="0.65" />

    <rect x="0" y="0" width="1280" height="72" fill="url(#ceilGrad)" />
    <line x1="0" y1="72" x2="1280" y2="72" stroke="#05090b" stroke-width="4" />

    <g fill="#091114" stroke="#050a0c" stroke-width="1.5">
      <rect x="60" y="18" width="1160" height="16" />
      <rect x="0" y="46" width="1280" height="10" />
    </g>

    <g stroke="#1b2e36" stroke-width="3" fill="none">
      <line x1="0" y1="112" x2="1280" y2="112" />
      <line x1="0" y1="122" x2="1280" y2="122" stroke-width="2" stroke="#132126" />
    </g>

    <rect x="0" y="340" width="1280" height="24" fill="#101c21" opacity="0.8" />
    <line x1="0" y1="340" x2="1280" y2="340" stroke="#1e3138" stroke-width="1.5" />
    <line x1="0" y1="364" x2="1280" y2="364" stroke="#080f12" stroke-width="2" />

    <rect x="0" y="458" width="1280" height="18" fill="#091013" />
    <rect x="0" y="476" width="1280" height="14" fill="url(#hazard)" opacity="0.85" />
    <rect x="0" y="476" width="1280" height="14" fill="#0a1417" opacity="0.25" />
    <line x1="0" y1="476" x2="1280" y2="476" stroke="#05090b" stroke-width="2" />
    <line x1="0" y1="490" x2="1280" y2="490" stroke="#05090b" stroke-width="3" />
  </g>

  <g id="bg-mid">
    <use href="#pillar" x="28" y="70" />
    <use href="#pillar" x="380" y="70" />
    <use href="#pillar" x="854" y="70" />
    <use href="#pillar" x="1206" y="70" />

    <g id="central-recess" opacity="0.7">
      <rect x="530" y="185" width="220" height="130" fill="#0c161a" stroke="#070d10" stroke-width="2" />
      <rect x="540" y="195" width="90" height="110" fill="#0f1b20" stroke="#182930" stroke-width="1" />
      <rect x="640" y="195" width="100" height="50" fill="#0f1b20" stroke="#182930" stroke-width="1" />
      <rect x="640" y="255" width="100" height="50" fill="#0f1b20" stroke="#182930" stroke-width="1" />
      <rect x="455" y="150" width="44" height="32" fill="#0b1317" stroke="#192a30" stroke-width="1.5" />
      <line x1="462" y1="158" x2="492" y2="158" stroke="#070c0e" stroke-width="2" />
      <line x1="462" y1="164" x2="492" y2="164" stroke="#070c0e" stroke-width="2" />
      <line x1="462" y1="170" x2="492" y2="170" stroke="#070c0e" stroke-width="2" />
      <line x1="462" y1="176" x2="492" y2="176" stroke="#070c0e" stroke-width="2" />
    </g>

    <use href="#steelDoor" x="120" y="200" />
    <use href="#keypad" x="266" y="318" />
    <path d="M279 318 V122" stroke="#0c1518" stroke-width="2.5" />

    <use href="#steelDoor" x="980" y="200" />
    <use href="#keypad" x="938" y="318" />
    <path d="M951 318 V122" stroke="#0c1518" stroke-width="2.5" />

    <g id="door-far-right" opacity="0.85">
      <rect x="1152" y="200" width="54" height="290" fill="#132026" stroke="#080e11" stroke-width="2" />
      <rect x="1164" y="222" width="42" height="105" fill="#0f1a1f" stroke="#091013" stroke-width="1.5" />
      <rect x="1164" y="348" width="42" height="118" fill="#0f1a1f" stroke="#091013" stroke-width="1.5" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrid)" opacity="0.65" />

    <rect x="0" y="502" width="1280" height="8" fill="url(#hazard)" opacity="0.5" />
    <rect x="0" y="502" width="1280" height="8" fill="#050a0c" opacity="0.45" />

    <ellipse cx="210" cy="545" rx="135" ry="22" fill="#a8e6cf" opacity="0.06" />
    <ellipse cx="640" cy="545" rx="95" ry="16" fill="#f1d481" opacity="0.04" />
    <ellipse cx="1060" cy="545" rx="135" ry="22" fill="#a8e6cf" opacity="0.06" />
  </g>

  <g id="bg-props">
    <g id="light-left">
      <polygon points="130,68 290,68 282,78 138,78" fill="#162429" stroke="#091013" stroke-width="1.5" />
      <rect x="146" y="75" width="128" height="5" rx="2" fill="#d8fcf0" />
      <rect x="146" y="81" width="128" height="3" rx="1" fill="#89c9b8" opacity="0.8" />
    </g>

    <g id="light-center-flicker" opacity="${tubeFlicker.toFixed(2)}">
      <polygon points="560,68 720,68 712,78 568,78" fill="#162429" stroke="#091013" stroke-width="1.5" />
      <rect x="576" y="75" width="128" height="5" rx="2" fill="#253638" />
      <g transform="translate(578, 82) rotate(3.5)">
        <rect width="124" height="4" rx="2" fill="#f1d481" opacity="0.85" />
        <rect x="18" y="0" width="26" height="4" fill="#52482c" />
        <rect x="78" y="0" width="18" height="4" fill="#52482c" />
      </g>
      <line x1="698" y1="76" x2="698" y2="89" stroke="#0c1417" stroke-width="1.5" />
      <path d="M695 89 L702 95 M699 89 L692 94" stroke="#f1d481" stroke-width="1" opacity="0.7" />
    </g>

    <g id="light-right">
      <polygon points="980,68 1140,68 1132,78 988,78" fill="#162429" stroke="#091013" stroke-width="1.5" />
      <rect x="996" y="75" width="128" height="5" rx="2" fill="#d8fcf0" />
      <rect x="996" y="81" width="128" height="3" rx="1" fill="#89c9b8" opacity="0.8" />
    </g>

    <use href="#cctvR" x="88" y="68" />
    <use href="#cctvL" x="820" y="68" />
    <use href="#cctvL" x="1185" y="68" />

    <g id="junction-box-left">
      <rect x="330" y="215" width="32" height="48" rx="2" fill="#132126" stroke="#091114" stroke-width="2" />
      <line x1="346" y1="112" x2="346" y2="215" stroke="#18282e" stroke-width="3" />
      <polygon points="346,232 340,244 352,244" fill="#b89842" opacity="0.75" />
    </g>

    <g id="fire-panel-right">
      <rect x="865" y="235" width="24" height="34" rx="2" fill="#3b181c" stroke="#1a090b" stroke-width="1.5" />
      <rect x="870" y="242" width="14" height="12" fill="#121d21" />
      <circle cx="877" cy="261" r="2" fill="#ff4d4d" />
    </g>
  </g>

  <g id="bg-light">
    <polygon points="146,80 274,80 390,490 30,490" fill="url(#beamCold)" />
    <circle cx="210" cy="95" r="140" fill="url(#tubeGlow)" />

    <!-- Flickering center fluorescent tube -->
    <g class="anim-tube-flicker" opacity="${tubeFlicker.toFixed(2)}">
      <polygon points="578,84 700,88 765,490 515,490" fill="url(#beamFlicker)" />
      <circle cx="640" cy="95" r="110" fill="url(#flickerGlow)" />
    </g>

    <polygon points="996,80 1124,80 1240,490 880,490" fill="url(#beamCold)" />
    <circle cx="1060" cy="95" r="140" fill="url(#tubeGlow)" />

    <!-- Wall security indicator LEDs -->
    <g class="anim-sensor-red" opacity="${ledBlink.toFixed(2)}">
      <circle cx="275" cy="354" r="16" fill="url(#redLed)" />
      <circle cx="947" cy="354" r="16" fill="url(#redLed)" />
      <circle cx="92" cy="92" r="12" fill="url(#redLed)" />
      <circle cx="816" cy="92" r="12" fill="url(#redLed)" />
      <circle cx="877" cy="261" r="14" fill="url(#redLed)" />
    </g>

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>
      <!-- Active Infrared Laser Tripwires Crisscrossing the Corridor -->
      <g pointer-events="none">
        <line x1="280" y1="${(450 + Math.sin(t * 2.5) * 45).toFixed(1)}" x2="1000" y2="${(465 + Math.sin(t * 2.5) * 45).toFixed(1)}" stroke="#ef4444" stroke-width="2.5" opacity="${(0.55 + 0.35 * Math.sin(t * 5)).toFixed(2)}"/>
        <line x1="260" y1="${(530 + Math.cos(t * 2.2) * 40).toFixed(1)}" x2="1020" y2="${(510 + Math.cos(t * 2.2) * 40).toFixed(1)}" stroke="#ef4444" stroke-width="2.0" opacity="${(0.5 + 0.35 * Math.cos(t * 4.5)).toFixed(2)}"/>
        <circle cx="280" cy="${(450 + Math.sin(t * 2.5) * 45).toFixed(1)}" r="4" fill="#ff4d4d"/>
        <circle cx="1000" cy="${(465 + Math.sin(t * 2.5) * 45).toFixed(1)}" r="4" fill="#ff4d4d"/>
      </g>

      <!-- Panning Security Camera with Blinking Recording LED -->
      <g transform="translate(640 45) rotate(${(Math.sin(t * 1.5) * 15).toFixed(1)})" pointer-events="none">
        <rect x="-16" y="0" width="32" height="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
        <path d="M-14 12 Q0 30 14 12 Z" fill="#1e293b"/>
        <circle cx="0" cy="18" r="5" fill="#020617"/>
        <circle cx="0" cy="18" r="2.5" fill="#ef4444" opacity="${(t % 1.0) < 0.5 ? '1' : '0.2'}"/>
        <circle cx="0" cy="18" r="7" fill="#ef4444" opacity="${(t % 1.0) < 0.5 ? '0.4' : '0'}"/>
      </g>

      <!-- Creeping floor ventilation mist -->
      <g class="anim-corridor-mist" transform="translate(${(Math.sin(t * 0.8) * 30).toFixed(1)}, 0)" pointer-events="none">
        <ellipse cx="640" cy="560" rx="420" ry="25" fill="#a8e6cf" opacity="0.08" />
        <ellipse cx="580" cy="620" rx="360" ry="22" fill="#56ab91" opacity="0.07" />
      </g>
      <!-- Security LED Pulse over Vault door -->
      <g class="anim-sensor-red" style="transform-origin: 640px 210px;">
        <circle cx="640" cy="210" r="5" fill="#ef4444" opacity="${ledBlink}"/>
        <circle cx="640" cy="210" r="14" fill="#ef4444" opacity="${ledBlink * 0.35}"/>
      </g>
    </g>
  `;
}

export const vaultCorridor: BackgroundDefinition = {
  id: 'vault_corridor',
  name: 'Underground Vault Corridor',
  render: (t = 0) => getVaultCorridorSvg(t),
};
