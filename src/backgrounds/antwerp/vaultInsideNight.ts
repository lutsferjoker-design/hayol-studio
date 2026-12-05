// ============================================================================
// INSIDE SAFE DEPOSIT VAULT (NIGHT)
// 189 private safety boxes, darkness, sweeping flashlight cone & gem glints
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getVaultInsideNightSvg(t = 0): string {
  // Flashlight beam sweeping organically
  const beamAngle = Math.sin(t * 0.85) * 3.5;
  const sparkle = (offset: number) => 0.5 + 0.5 * Math.sin(t * 5 + offset);

  return `
    <g class="bg-vault-inside-night">
      <defs>
        <style>
          @keyframes torchSearchSweep {
            0% { transform: rotate(-8deg); }
            30% { transform: rotate(4deg); }
            60% { transform: rotate(10deg); }
            85% { transform: rotate(-3deg); }
            100% { transform: rotate(-8deg); }
          }
          @keyframes diamondPingBurst1 {
            0%, 100% { opacity: 0.1; transform: scale(0.3) rotate(0deg); }
            50% { opacity: 1.0; transform: scale(1.4) rotate(45deg); }
          }
          @keyframes diamondPingBurst2 {
            0%, 100% { opacity: 0.15; transform: scale(0.3) rotate(0deg); }
            50% { opacity: 1.0; transform: scale(1.3) rotate(45deg); }
          }
          @keyframes vaultDustFloat {
            0% { transform: translate(0, 0); opacity: 0.1; }
            50% { transform: translate(16px, -28px); opacity: 0.6; }
            100% { transform: translate(-10px, -56px); opacity: 0.1; }
          }
          @keyframes sensorCeilBlink {
            0%, 70% { opacity: 0.2; }
            71%, 100% { opacity: 1.0; }
          }
          .anim-torch-cone { animation: torchSearchSweep 7s ease-in-out infinite; transform-origin: 350px 490px; }
          .anim-diamond-glint1 { animation: diamondPingBurst1 2.3s ease-in-out infinite; transform-origin: 580px 240px; }
          .anim-diamond-glint2 { animation: diamondPingBurst2 3.1s ease-in-out infinite 0.9s; transform-origin: 720px 310px; }
          .anim-diamond-glint3 { animation: diamondPingBurst1 2.7s ease-in-out infinite 1.4s; transform-origin: 890px 190px; }
          .anim-diamond-glint4 { animation: diamondPingBurst2 2.9s ease-in-out infinite 0.4s; transform-origin: 640px 380px; }
          .anim-vault-sensor { animation: sensorCeilBlink 1.6s ease-in-out infinite; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050a12" />
      <stop offset="50%" stop-color="#0a1422" />
      <stop offset="100%" stop-color="#060c16" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#070e17" />
      <stop offset="40%" stop-color="#04080e" />
      <stop offset="100%" stop-color="#020407" />
    </linearGradient>
    <linearGradient id="boxGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#132233" />
      <stop offset="100%" stop-color="#0a131f" />
    </linearGradient>
    <linearGradient id="flashlightCone" x1="0" y1="0.8" x2="0.9" y2="0.2">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.48" />
      <stop offset="35%" stop-color="#f1d481" stop-opacity="0.22" />
      <stop offset="75%" stop-color="#68b0ab" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#132a38" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="beamSpot" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.42" />
      <stop offset="45%" stop-color="#f1d481" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="floorBounce" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.16" />
      <stop offset="60%" stop-color="#4ea8de" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.7">
      <stop offset="50%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#010306" stop-opacity="0.9" />
    </radialGradient>

    <pattern id="safePattern" width="52" height="26" patternUnits="userSpaceOnUse">
      <rect width="50" height="24" x="1" y="1" fill="url(#boxGrad)" stroke="#050910" stroke-width="1.5" />
      <line x1="2" y1="2" x2="49" y2="2" stroke="#1f354d" stroke-width="1" opacity="0.6" />
      <rect x="6" y="9" width="12" height="5" fill="#1e3145" />
      <rect x="7" y="10" width="10" height="3" fill="#466078" />
      <circle cx="38" cy="12" r="2" fill="#060b12" stroke="#283e54" stroke-width="1" />
      <circle cx="44" cy="12" r="2" fill="#060b12" stroke="#283e54" stroke-width="1" />
      <rect x="3" y="4" width="3" height="6" fill="#080e17" />
      <rect x="3" y="16" width="3" height="6" fill="#080e17" />
    </pattern>

    <pattern id="safePatternTall" width="52" height="52" patternUnits="userSpaceOnUse">
      <rect width="50" height="50" x="1" y="1" fill="url(#boxGrad)" stroke="#050910" stroke-width="1.5" />
      <line x1="2" y1="2" x2="49" y2="2" stroke="#1f354d" stroke-width="1" opacity="0.6" />
      <rect x="6" y="22" width="14" height="6" fill="#1e3145" />
      <rect x="7" y="23" width="12" height="4" fill="#466078" />
      <circle cx="38" cy="25" r="2.5" fill="#060b12" stroke="#283e54" stroke-width="1" />
      <circle cx="45" cy="25" r="2.5" fill="#060b12" stroke="#283e54" stroke-width="1" />
    </pattern>

    <symbol id="safeSection">
      <rect width="260" height="260" fill="url(#safePattern)" />
      <rect width="260" height="104" y="260" fill="url(#safePatternTall)" />
      <rect width="260" height="364" fill="none" stroke="#04080e" stroke-width="4" />
      <line x1="0" y1="260" x2="260" y2="260" stroke="#04080e" stroke-width="3" />
    </symbol>

    <symbol id="pillar">
      <rect width="28" height="430" fill="#09131f" stroke="#04080e" stroke-width="2" />
      <rect x="4" y="0" width="20" height="430" fill="#0d1b2a" />
      <line x1="6" y1="0" x2="6" y2="430" stroke="#1c324a" stroke-width="1" />
    </symbol>

    <symbol id="openSlotL">
      <rect width="50" height="24" fill="#020408" stroke="#050910" stroke-width="1.5" />
      <polygon points="50,24 62,19 62,6 50,1" fill="#182a3d" stroke="#08101a" stroke-width="1" />
      <polygon points="0,24 18,32 18,12 0,4" fill="#070e17" />
      <polygon points="-24,16 26,16 42,6 -8,6" fill="#122130" stroke="#070e17" stroke-width="1" />
      <rect x="-24" y="16" width="50" height="16" fill="#1d3247" stroke="#08101a" stroke-width="1.5" />
      <rect x="-16" y="21" width="14" height="5" fill="#6b7f94" />
      <path d="M-12 16 Q-4 10 6 16" fill="#d9d2c5" opacity="0.7" />
    </symbol>

    <symbol id="openSlotR">
      <rect width="50" height="24" fill="#020408" stroke="#050910" stroke-width="1.5" />
      <polygon points="0,24 -12,19 -12,6 0,1" fill="#182a3d" stroke="#08101a" stroke-width="1" />
      <polygon points="50,24 32,32 32,12 50,4" fill="#070e17" />
      <polygon points="24,16 74,16 58,6 8,6" fill="#122130" stroke="#070e17" stroke-width="1" />
      <rect x="24" y="16" width="50" height="16" fill="#162638" stroke="#08101a" stroke-width="1.5" />
      <rect x="38" y="21" width="14" height="5" fill="#465a6e" />
    </symbol>

    <symbol id="trayOnFloor">
      <polygon points="0,12 58,12 68,4 10,4" fill="#0e1a29" stroke="#050910" stroke-width="1.5" />
      <rect x="0" y="12" width="58" height="16" fill="#17283b" stroke="#050910" stroke-width="1.5" />
      <polygon points="58,12 68,4 68,20 58,28" fill="#0b1420" stroke="#050910" stroke-width="1.5" />
      <rect x="22" y="17" width="14" height="4" fill="#52677d" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="720" fill="#03060b" />
  </g>

  <g id="bg-far">
    <rect x="0" y="0" width="1280" height="490" fill="url(#wallGrad)" />
    
    <rect x="0" y="0" width="1280" height="60" fill="#04080e" stroke="#020407" stroke-width="2" />
    <line x1="0" y1="42" x2="1280" y2="42" stroke="#0d1a29" stroke-width="3" />
    
    <g fill="#08111c" stroke="#04080e" stroke-width="1.5">
      <rect x="140" y="12" width="180" height="16" rx="2" />
      <rect x="550" y="12" width="180" height="16" rx="2" />
      <rect x="960" y="12" width="180" height="16" rx="2" />
    </g>

    <rect x="0" y="454" width="1280" height="36" fill="#060c14" stroke="#03060a" stroke-width="2" />
    <line x1="0" y1="456" x2="1280" y2="456" stroke="#16283b" stroke-width="1" />
  </g>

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

    <rect x="622" y="60" width="36" height="430" fill="#070e17" stroke="#03060b" stroke-width="2" />
    <rect x="632" y="95" width="16" height="340" fill="#0b1624" />

    <g id="pulled-drawers-left">
      <polygon points="166,194 275,218 275,244 166,218" fill="#020408" opacity="0.7" />
      <use href="#openSlotL" x="167" y="195" />

      <polygon points="218,246 335,274 335,300 218,270" fill="#020408" opacity="0.75" />
      <use href="#openSlotL" x="219" y="247" />

      <polygon points="114,298 220,322 220,348 114,322" fill="#020408" opacity="0.7" />
      <use href="#openSlotL" x="115" y="299" />

      <rect x="271" y="143" width="50" height="24" fill="#020407" stroke="#050910" stroke-width="1.5" />
      <line x1="271" y1="166" x2="321" y2="166" stroke="#385470" stroke-width="1" />
    </g>

    <g id="pulled-drawers-right">
      <polygon points="1010,220 1120,238 1120,262 1010,244" fill="#020408" opacity="0.7" />
      <use href="#openSlotR" x="1011" y="221" />

      <polygon points="1062,324 1175,345 1175,370 1062,348" fill="#020408" opacity="0.7" />
      <use href="#openSlotR" x="1063" y="325" />

      <rect x="959" y="273" width="50" height="24" fill="#020407" stroke="#050910" stroke-width="1.5" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    
    <g stroke="#0b1624" stroke-width="1.5" opacity="0.8">
      <line x1="0" y1="530" x2="1280" y2="530" />
      <line x1="0" y1="585" x2="1280" y2="585" />
      <line x1="0" y1="655" x2="1280" y2="655" />
      <line x1="220" y1="490" x2="60" y2="720" />
      <line x1="480" y1="490" x2="410" y2="720" />
      <line x1="800" y1="490" x2="870" y2="720" />
      <line x1="1060" y1="490" x2="1220" y2="720" />
    </g>

    <ellipse cx="225" cy="540" rx="190" ry="32" fill="url(#floorBounce)" />

    <polygon points="105,595 340,635 310,650 85,606" fill="#010204" opacity="0.75" />
    <polygon points="990,565 1230,595 1210,612 975,578" fill="#010204" opacity="0.75" />
  </g>

  <g id="bg-props">
    <g id="inspection-cart-left">
      <polygon points="85,600 225,600 250,625 60,625" fill="#020306" opacity="0.8" />
      <line x1="92" y1="445" x2="92" y2="605" stroke="#101d2b" stroke-width="6" />
      <line x1="208" y1="445" x2="208" y2="605" stroke="#101d2b" stroke-width="6" />
      <line x1="112" y1="430" x2="112" y2="585" stroke="#0a131d" stroke-width="5" />
      <line x1="224" y1="430" x2="224" y2="585" stroke="#0a131d" stroke-width="5" />
      
      <polygon points="84,525 212,525 230,508 104,508" fill="#0f1c2b" stroke="#060b12" stroke-width="2" />
      <polygon points="84,445 212,445 230,428 104,428" fill="#16283d" stroke="#060b12" stroke-width="2" />
      <rect x="84" y="445" width="128" height="10" fill="#0c1724" />

      <use href="#trayOnFloor" x="102" y="410" />
      <polygon points="168,438 196,435 190,426 162,429" fill="#d9d2c5" opacity="0.75" />
      <polygon points="175,441 204,440 198,431 170,432" fill="#b5a895" opacity="0.65" />
    </g>

    <g id="dropped-boxes-left">
      <ellipse cx="265" cy="602" rx="45" ry="10" fill="#010204" opacity="0.8" />
      <use href="#trayOnFloor" x="235" y="572" />
      <polygon points="248,582 272,578 266,570 242,574" fill="#c2b69d" opacity="0.6" />
      <circle cx="298" cy="605" r="3" fill="#f1d481" opacity="0.8" />
    </g>

    <g id="step-stool-right">
      <ellipse cx="1065" cy="580" rx="65" ry="12" fill="#010204" opacity="0.8" />
      <polygon points="1020,520 1105,520 1120,575 1005,575" fill="#0e1a28" stroke="#050910" stroke-width="2" />
      <polygon points="1030,485 1095,485 1105,520 1020,520" fill="#142436" stroke="#050910" stroke-width="2" />
      <rect x="1026" y="482" width="73" height="6" fill="#20364f" />
      <rect x="1016" y="518" width="93" height="6" fill="#20364f" />
      <use href="#trayOnFloor" x="1032" y="458" />
      <use href="#trayOnFloor" x="1115" y="555" />
    </g>
  </g>

  <g id="bg-light">
    <rect width="1280" height="720" fill="#02050a" opacity="0.48" />

    <ellipse cx="225" cy="245" rx="145" ry="110" fill="url(#beamSpot)" />
    <ellipse cx="215" cy="245" rx="75" ry="55" fill="url(#beamSpot)" />

    <g stroke="#f1d481" stroke-width="1.2" fill="none" opacity="0.55">
      <rect x="167" y="195" width="50" height="24" />
      <rect x="219" y="195" width="50" height="24" />
      <rect x="271" y="195" width="50" height="24" />
      <rect x="167" y="221" width="50" height="24" />
      <rect x="219" y="221" width="50" height="24" />
      <rect x="271" y="221" width="50" height="24" />
      <rect x="167" y="247" width="50" height="24" />
      <rect x="271" y="247" width="50" height="24" />
      <rect x="143" y="211" width="50" height="16" fill="#f1d481" fill-opacity="0.18" />
      <rect x="195" y="263" width="50" height="16" fill="#f1d481" fill-opacity="0.22" />
    </g>

    <!-- Dynamic Flashlight Searching Beam Sweeping across the Dark Vault -->
    <g transform="rotate(${(Math.sin(t * 1.4) * 16.0).toFixed(2)} 200 450)" pointer-events="none">
      <polygon points="190,455 190,445 780,140 860,380" fill="url(#flashlightCone)" opacity="0.85"/>
      <circle cx="820" cy="260" r="140" fill="url(#beamSpot)" opacity="0.45"/>
      <!-- Floating Vault Dust Motes in Light Beam -->
      <circle cx="${(420 + Math.sin(t * 2) * 20).toFixed(1)}" cy="${(380 - ((t * 25) % 120)).toFixed(1)}" r="2.2" fill="#fef08a" opacity="0.7" />
      <circle cx="${(560 + Math.cos(t * 1.8) * 24).toFixed(1)}" cy="${(340 - (((t * 30) + 40) % 120)).toFixed(1)}" r="2.5" fill="#ffffff" opacity="0.75" />
      <circle cx="${(680 + Math.sin(t * 2.2) * 22).toFixed(1)}" cy="${(300 - (((t * 22) + 80) % 120)).toFixed(1)}" r="2.0" fill="#bae6fd" opacity="0.65" />
    </g>

    <g fill="#f1d481" opacity="0.45">
      <circle cx="85" cy="345" r="1.2" />
      <circle cx="130" cy="310" r="1.5" />
      <circle cx="165" cy="280" r="1" />
      <circle cx="205" cy="235" r="1.6" />
      <circle cx="248" cy="255" r="1.2" />
      <circle cx="260" cy="210" r="1" />
      <circle cx="145" cy="335" r="1" />
    </g>

    <!-- Ceiling Security Sensor LED Blinking -->
    <g transform="translate(640 108)" pointer-events="none">
      <circle cx="0" cy="0" r="3" fill="#ef4444" opacity="${(t % 1.5) < 0.35 ? '1' : '0.15'}" />
      <circle cx="0" cy="0" r="14" fill="#ef4444" opacity="${(t % 1.5) < 0.35 ? '0.5' : '0'}" />
    </g>

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>
      <!-- Diamond / Metal Sparkle Glints (Twinkling on broken boxes) -->
      <g pointer-events="none">
        <g class="anim-diamond-glint1" opacity="${(0.25 + 0.75 * Math.sin(t * 4.5)).toFixed(2)}">
          <path d="M580 234 L582 239 L587 240 L582 241 L580 246 L578 241 L573 240 L578 239 Z" fill="#ffffff" />
          <circle cx="580" cy="240" r="6" fill="#e0f2fe" opacity="0.5" />
        </g>
        <g class="anim-diamond-glint2" opacity="${(0.25 + 0.75 * Math.sin(t * 5.2 + 1.2)).toFixed(2)}">
          <path d="M720 304 L722 309 L727 310 L722 311 L720 316 L718 311 L713 310 L718 309 Z" fill="#ffffff" />
          <circle cx="720" cy="310" r="5" fill="#fef08a" opacity="0.5" />
        </g>
        <g class="anim-diamond-glint3" opacity="${(0.25 + 0.75 * Math.sin(t * 4.8 + 2.4)).toFixed(2)}">
          <path d="M890 184 L892 189 L897 190 L892 191 L890 196 L888 191 L883 190 L888 189 Z" fill="#ffffff" />
          <circle cx="890" cy="190" r="6" fill="#bae6fd" opacity="0.5" />
        </g>
        <g class="anim-diamond-glint4" opacity="${(0.25 + 0.75 * Math.sin(t * 5.5 + 3.6)).toFixed(2)}">
          <path d="M640 374 L641.5 379 L646 380 L641.5 381 L640 386 L638.5 381 L634 380 L638.5 379 Z" fill="#ffffff" />
          <circle cx="640" cy="380" r="5" fill="#38bdf8" opacity="0.45" />
        </g>
      </g>
    </g>
  `;
}

export const vaultInsideNight: BackgroundDefinition = {
  id: 'vault_inside_night',
  name: 'Inside Safe Deposit Vault (Night)',
  render: (t = 0) => getVaultInsideNightSvg(t),
};
