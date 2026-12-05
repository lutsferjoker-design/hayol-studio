// ============================================================================
// HIGHWAY NIGHT ROAD (GETAWAY)
// E19 Motorway toward Italy, amber highway lamps, guardrails, moonlit sky,
// passing highway traffic (headlights & taillights), and animated roadside rats
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

function generateHighwayRain(t: number): string {
  const drops: string[] = [];
  const count = 90;
  for (let i = 0; i < count; i++) {
    const baseX = (i * 41 + (i * 19) % 29) % 1360 - 40;
    const baseY = (i * 43 + (i * 23) % 41) % 760 - 20;
    const speed = 880 + (i % 6) * 45;
    const y = t > 0 ? (baseY + t * speed) % 760 - 20 : baseY;
    const x = t > 0 ? baseX - ((t * speed * 0.25) % 1360) : baseX;
    const len = 25 + (i % 4) * 6;
    const op = (0.24 + (i % 4) * 0.08).toFixed(2);
    const strokeW = i % 3 === 0 ? '1.4' : '1.0';
    drops.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - len * 0.25).toFixed(1)}" y2="${(y + len).toFixed(1)}" stroke="#cbd5e1" stroke-width="${strokeW}" opacity="${op}" />`);
  }
  return drops.join('');
}

// ----------------------------------------------------------------------------
// ROADSIDE RATS (Cinematic film noir rodent micro-animations)
// ----------------------------------------------------------------------------
function renderRoadsideRat(
  x: number,
  y: number,
  scale = 1.0,
  flipX = false,
  t = 0,
  variant = 0
): string {
  const flip = flipX ? -1 : 1;
  const tailSway = Math.sin(t * 5.0 + variant * 1.5) * 1.5;
  const tailTip = Math.cos(t * 6.0 + variant * 1.2) * 2.0;
  const headBob = Math.sin(t * 8.0 + variant * 2.0) * 1.5;
  const whiskerTwitch = Math.sin(t * 18.0 + variant) * 1.2;
  const sniffY = Math.sin(t * 14.0 + variant) * 0.9;

  let poseTransform = '';
  if (variant === 0) {
    // Scurrying along curb
    const dx = Math.sin(t * 1.6) * 18;
    const dy = -Math.abs(Math.sin(t * 6.4)) * 1.5;
    poseTransform = `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`;
  } else if (variant === 2) {
    // Alert upright sniff stance (hind legs stay planted on ground)
    poseTransform = `rotate(-14 0 7) translate(0 -1.5)`;
  }

  return `
    <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(scale * flip).toFixed(2)} ${scale.toFixed(2)}) ${poseTransform}" pointer-events="none">
      <!-- Ground Shadow -->
      <ellipse cx="-2" cy="7" rx="16" ry="2.8" fill="#000000" opacity="0.6" />
      
      <!-- S-Curving Rat Tail trailing along ground -->
      <path d="M -12 4 Q -20 ${(5 + tailSway).toFixed(1)} -28 ${(4 + tailTip).toFixed(1)} Q -34 ${(3 + tailSway).toFixed(1)} -42 ${(5 + tailTip).toFixed(1)}" 
            fill="none" stroke="#6b5b56" stroke-width="2.2" stroke-linecap="round" />
      <path d="M -12 4 Q -20 ${(5 + tailSway).toFixed(1)} -28 ${(4 + tailTip).toFixed(1)}" 
            fill="none" stroke="#997d75" stroke-width="1.1" stroke-linecap="round" opacity="0.6" />

      <!-- Rear Foot -->
      <ellipse cx="-8" cy="6.2" rx="4.5" ry="2" fill="#26201c" />
      <ellipse cx="-7" cy="6.2" rx="2.2" ry="1.2" fill="#6e5751" />

      <!-- Body / Torso (hunched rodent back) -->
      <path d="M -13 3 Q -16 -6 -5 -8 Q 6 -9 11 -1 Q 12 4 7 6 Q -4 7.5 -13 3 Z" fill="#2d241f" stroke="#140f0c" stroke-width="1.2" />
      <path d="M -10 1 Q -13 -4 -4 -6 Q 4 -7 9 -1 Q 10 3 5 5 Z" fill="#3d322b" opacity="0.75" />

      <!-- Front Paws -->
      <ellipse cx="7" cy="5.8" rx="3" ry="1.6" fill="#6e5751" stroke="#3b2d28" stroke-width="0.5" />
      <ellipse cx="4" cy="6.2" rx="2.8" ry="1.4" fill="#59453f" opacity="0.9" />

      <!-- Head & Snout (Bobbing & Sniffing) -->
      <g transform="translate(9 -1.5) rotate(${headBob.toFixed(1)} 0 0)">
        <path d="M 0 -4.5 L 13 ${sniffY.toFixed(1)} L 0 4.5 Z" fill="#352b25" stroke="#140f0c" stroke-width="1" />
        <circle cx="13.2" cy="${sniffY.toFixed(1)}" r="1.3" fill="#8c6b64" />
        <circle cx="4.5" cy="-2.2" r="1.6" fill="#050505" />
        <circle cx="4.8" cy="-2.4" r="0.9" fill="#dc2626" opacity="0.8" />
        <circle cx="5.2" cy="-2.8" r="0.5" fill="#ffffff" opacity="0.9" />
        <ellipse cx="1" cy="-6" rx="3" ry="4.2" fill="#6e5751" stroke="#26201c" stroke-width="0.8" transform="rotate(-15 1 -6)" />
        <ellipse cx="1" cy="-6" rx="1.8" ry="2.8" fill="#8c6b64" opacity="0.65" transform="rotate(-15 1 -6)" />
        <line x1="11" y1="${(sniffY - 0.4).toFixed(1)}" x2="19" y2="${(sniffY - 2.8 + whiskerTwitch).toFixed(1)}" stroke="#cbd5e1" stroke-width="0.6" opacity="0.65" />
        <line x1="11" y1="${(sniffY + 0.4).toFixed(1)}" x2="19" y2="${(sniffY + 2.8 - whiskerTwitch).toFixed(1)}" stroke="#cbd5e1" stroke-width="0.6" opacity="0.65" />
      </g>
    </g>
  `;
}

// ----------------------------------------------------------------------------
// HIGHWAY MOTORWAY TRAFFIC (Passing 2000s European Sedans)
// ----------------------------------------------------------------------------
function renderHighwayCar(
  x: number,
  y: number,
  scale = 1.0,
  headingLeft = false,
  t = 0,
  color = '#1e293b',
  trimColor = '#38bdf8'
): string {
  const dir = headingLeft ? -1 : 1;
  const bounce = Math.sin(t * 26 + (headingLeft ? 2 : 0)) * (scale * 0.7);
  const wheelRot = (dir * t * 1100) % 360;

  return `
    <g transform="translate(${x.toFixed(1)} ${(y + bounce).toFixed(1)}) scale(${(scale * dir).toFixed(2)} ${scale.toFixed(2)})" pointer-events="none">
      <!-- Ground Shadow -->
      <ellipse cx="120" cy="56" rx="135" ry="11" fill="#000000" opacity="0.88" />
      
      <!-- Forward Headlight Cone illuminating asphalt -->
      <polygon points="215,32 680,-40 680,140 215,50" fill="url(#carHeadlightBeam)" opacity="0.6" />
      <ellipse cx="450" cy="52" rx="210" ry="26" fill="#fef08a" opacity="0.22" />

      <!-- Main Chassis / Lower Body -->
      <rect x="18" y="28" width="202" height="24" rx="4" fill="${color}" stroke="#0b111a" stroke-width="1.8" />
      <!-- Aerodynamic Wedge Silhouette -->
      <path d="M 0 40 L 16 28 L 216 28 L 236 40 L 230 52 L 4 52 Z" fill="${color}" stroke="#0b111a" stroke-width="1.8" />
      
      <!-- Sleek Cabin Roof -->
      <path d="M 44 28 L 74 8 L 168 8 L 196 28 Z" fill="#0f172a" stroke="#0b111a" stroke-width="1.8" />

      <!-- Tinted Windows with Highway Reflection -->
      <polygon points="76,10 110,10 110,26 54,26" fill="#070c14" stroke="#1e293b" stroke-width="1" />
      <polygon points="114,10 164,10 188,26 114,26" fill="#070c14" stroke="#1e293b" stroke-width="1" />
      <line x1="84" y1="12" x2="155" y2="23" stroke="${trimColor}" stroke-width="1.2" opacity="0.45" />

      <!-- Door seams and handles -->
      <line x1="112" y1="10" x2="112" y2="48" stroke="#0b111a" stroke-width="1.4" />
      <rect x="96" y="31" width="10" height="2.5" rx="1" fill="#64748b" />
      <rect x="146" y="31" width="10" height="2.5" rx="1" fill="#64748b" />
      <line x1="20" y1="38" x2="218" y2="38" stroke="#334155" stroke-width="1.4" />

      <!-- Front Dual Headlights (High-intensity Xenon + Fog) -->
      <polygon points="214,30 230,33 228,44 212,42" fill="#fffbeb" stroke="#fef08a" stroke-width="0.8" />
      <circle cx="224" cy="37" r="5.5" fill="#ffffff" />
      <circle cx="224" cy="37" r="16" fill="#fef08a" opacity="0.6" />
      <rect x="222" y="45" width="6" height="3.5" rx="1" fill="#f59e0b" />

      <!-- Rear Taillights (Glossy Ruby Red Bar) -->
      <rect x="0" y="31" width="10" height="13" rx="2.5" fill="#dc2626" stroke="#991b1b" stroke-width="1" />
      <circle cx="3" cy="37" r="15" fill="#ef4444" opacity="0.45" />
      <!-- European Rear License Plate -->
      <rect x="2" y="44" width="7" height="4" rx="0.8" fill="#fbbf24" stroke="#000000" stroke-width="0.5" />

      <!-- Rear Wheel Assembly -->
      <g transform="translate(60 52)">
        <circle r="17" fill="#090d16" stroke="#1e293b" stroke-width="3" />
        <circle r="10.5" fill="#334155" stroke="#94a3b8" stroke-width="1.5" />
        <circle r="4" fill="#cbd5e1" />
        <g transform="rotate(${wheelRot.toFixed(1)})">
          <line x1="-9" y1="0" x2="9" y2="0" stroke="#94a3b8" stroke-width="2" />
          <line x1="0" y1="-9" x2="0" y2="9" stroke="#94a3b8" stroke-width="2" />
          <line x1="-6.5" y1="-6.5" x2="6.5" y2="6.5" stroke="#94a3b8" stroke-width="1.5" />
          <line x1="-6.5" y1="6.5" x2="6.5" y2="-6.5" stroke="#94a3b8" stroke-width="1.5" />
        </g>
      </g>

      <!-- Front Wheel Assembly -->
      <g transform="translate(178 52)">
        <circle r="17" fill="#090d16" stroke="#1e293b" stroke-width="3" />
        <circle r="10.5" fill="#334155" stroke="#94a3b8" stroke-width="1.5" />
        <circle r="4" fill="#cbd5e1" />
        <g transform="rotate(${wheelRot.toFixed(1)})">
          <line x1="-9" y1="0" x2="9" y2="0" stroke="#94a3b8" stroke-width="2" />
          <line x1="0" y1="-9" x2="0" y2="9" stroke="#94a3b8" stroke-width="2" />
          <line x1="-6.5" y1="-6.5" x2="6.5" y2="6.5" stroke="#94a3b8" stroke-width="1.5" />
          <line x1="-6.5" y1="6.5" x2="6.5" y2="-6.5" stroke="#94a3b8" stroke-width="1.5" />
        </g>
      </g>
    </g>
  `;
}

export function getNightRoadSvg(t = 0): string {
  // Streetlamp amber cones breathing
  const lampBreathe = 0.8 + 0.12 * Math.sin(t * 2.3);
  // Distant city glow on horizon
  const cityGlow = 0.65 + 0.2 * Math.sin(t * 1.4);

  // Far lane oncoming cars (heading left towards coast/distance)
  const carFar1X = 1800 - (((t * 260) + 700) % 2500);
  const carFar2X = 1800 - (((t * 285) + 1950) % 2500);

  // Near lane cars (heading right along getaway highway)
  const carNear1X = (((t * 340) + 900) % 2700) - 500;
  const carNear2X = (((t * 370) + 2250) % 2700) - 500;

  return `
    <g class="bg-night-road">
      <defs>
        <style>
          @keyframes sodiumLampPulse {
            0%, 100% { opacity: 0.85; }
            50% { opacity: 1; }
          }
          @keyframes distantCarMoveL {
            0% { transform: translateX(300px); opacity: 0; }
            10% { opacity: 0.9; }
            90% { opacity: 0.9; }
            100% { transform: translateX(-350px); opacity: 0; }
          }
          @keyframes distantCarMoveR {
            0% { transform: translateX(-200px); opacity: 0; }
            10% { opacity: 0.95; }
            90% { opacity: 0.95; }
            100% { transform: translateX(450px); opacity: 0; }
          }
          @keyframes roadHazeDrift {
            0% { transform: translateX(-40px); opacity: 0.12; }
            50% { transform: translateX(40px); opacity: 0.22; }
            100% { transform: translateX(-40px); opacity: 0.12; }
          }
          @keyframes highwayRainFall {
            0% { transform: translate(0, 0); }
            100% { transform: translate(-90px, 420px); }
          }
          @keyframes ratTailWiggle {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(4deg); }
          }
          .anim-sodium-lamp { animation: sodiumLampPulse 4s ease-in-out infinite; }
          .anim-distant-car-red { animation: distantCarMoveL 9s linear infinite; }
          .anim-distant-car-white { animation: distantCarMoveR 7.5s linear infinite 2s; }
          .anim-road-haze { animation: roadHazeDrift 10s ease-in-out infinite; }
          .anim-highway-rain { animation: highwayRainFall 0.4s linear infinite; }
          .anim-rat-live { animation: ratTailWiggle 2.5s ease-in-out infinite; }
        </style>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050810" />
      <stop offset="60%" stop-color="#0e1726" />
      <stop offset="100%" stop-color="#192b45" />
    </linearGradient>
    <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#141a24" />
      <stop offset="40%" stop-color="#0d121b" />
      <stop offset="100%" stop-color="#06090f" />
    </linearGradient>
    <linearGradient id="lightCone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.32" />
      <stop offset="65%" stop-color="#f1d481" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="carHeadlightBeam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.65" />
      <stop offset="40%" stop-color="#fef08a" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#fef08a" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.55" />
      <stop offset="45%" stop-color="#f1d481" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="cityGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#4ea8de" stop-opacity="0.35" />
      <stop offset="50%" stop-color="#f1d481" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#020408" stop-opacity="0.82" />
    </radialGradient>

    <pattern id="dashLine" width="120" height="20" patternUnits="userSpaceOnUse">
      <rect x="0" y="8" width="60" height="4" fill="#d9e2ec" opacity="0.85" />
    </pattern>

    <symbol id="streetlight">
      <path d="M 0 490 L 0 70 L 28 45" fill="none" stroke="#121a26" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M -4 47 L 28 45 L 20 57 Z" fill="#1b283d" />
      <circle cx="24" cy="52" r="6" fill="#f1d481" />
    </symbol>

    <symbol id="guardrail">
      <rect width="180" height="8" rx="2" fill="#2b3b52" stroke="#111822" stroke-width="1.5" />
      <rect width="180" height="2" fill="#607696" opacity="0.7" />
      <rect x="30" y="8" width="8" height="24" fill="#121a26" />
      <rect x="140" y="8" width="8" height="24" fill="#121a26" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <rect width="1280" height="490" fill="url(#skyGrad)" />
    
    <g transform="translate(1050, 95)">
      <circle cx="0" cy="0" r="24" fill="#e2e8f0" opacity="0.85" />
      <circle cx="8" cy="-5" r="22" fill="#0e1726" />
    </g>

    <path d="M0 240 Q180 215 380 230 T780 220 T1280 245 L1280 490 L0 490 Z" fill="#09101a" opacity="0.45" />
    <path d="M0 290 Q220 270 520 285 T1020 275 T1280 295 L1280 490 L0 490 Z" fill="#060b12" opacity="0.6" />

    <ellipse cx="220" cy="460" rx="280" ry="45" fill="url(#cityGlow)" />
    <ellipse cx="140" cy="470" rx="90" ry="25" fill="#f1d481" opacity="0.25" />
  </g>

  <g id="bg-far">
    <rect x="0" y="475" width="1280" height="15" fill="#090e16" />
    
    <g id="overhead-sign">
      <path d="M 600 475 L 600 135 L 880 135 L 880 475" fill="none" stroke="#121a26" stroke-width="12" />
      <rect x="520" y="150" width="360" height="95" rx="4" fill="#0d1622" stroke="#22334d" stroke-width="2" />
      <rect x="532" y="162" width="336" height="71" fill="none" stroke="#526b8a" stroke-width="1" stroke-dasharray="6 4" />
    </g>
  </g>

  <g id="bg-mid">
    <use href="#streetlight" x="220" y="0" />
    <use href="#streetlight" x="640" y="0" />
    <use href="#streetlight" x="1060" y="0" />

    <g id="distant-cars" pointer-events="none">
      <!-- Distant highway traffic with headlights & taillights -->
      <g class="anim-distant-car-red">
        <rect x="520" y="468" width="8" height="3" rx="1" fill="#ff4d4d" />
        <rect x="532" y="468" width="8" height="3" rx="1" fill="#ff4d4d" />
        <circle cx="526" cy="470" r="12" fill="#ff4d4d" opacity="0.35" />
      </g>
      <g class="anim-distant-car-white">
        <rect x="740" y="466" width="7" height="2.5" rx="0.5" fill="#f8fafc" />
        <rect x="750" y="466" width="7" height="2.5" rx="0.5" fill="#f8fafc" />
        <circle cx="745" cy="467" r="10" fill="#f8fafc" opacity="0.4" />
      </g>
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#roadGrad)" />
    
    <rect x="0" y="485" width="1280" height="10" fill="#0a0e14" />
    <line x1="0" y1="485" x2="1280" y2="485" stroke="#25354d" stroke-width="2" />

    <rect x="0" y="585" width="1280" height="12" fill="url(#dashLine)" />
    
    <line x1="0" y1="490" x2="1280" y2="490" stroke="#334766" stroke-width="1.5" opacity="0.8" />
    <line x1="0" y1="718" x2="1280" y2="718" stroke="#05080c" stroke-width="4" />
  </g>

  <g id="bg-props">
    <use href="#guardrail" x="20" y="475" />
    <use href="#guardrail" x="200" y="475" />
    <use href="#guardrail" x="380" y="475" />
    <use href="#guardrail" x="560" y="475" />
    <use href="#guardrail" x="740" y="475" />
    <use href="#guardrail" x="920" y="475" />
    <use href="#guardrail" x="1100" y="475" />
  </g>

  <!-- Far lane highway traffic (Oncoming sedans heading left, scale 0.68) -->
  <g id="bg-traffic-far">
    ${renderHighwayCar(carFar1X, 502, 0.68, true, t, '#261b22', '#f472b6')}
    ${renderHighwayCar(carFar2X, 500, 0.65, true, t + 1.5, '#1e2638', '#60a5fa')}
  </g>

  <!-- Roadside rats (Foraging & scurrying along guardrails and shoulder) -->
  <g id="bg-roadside-rats" class="anim-rat-live">
    ${renderRoadsideRat(140, 502, 1.15, false, t, 1)}
    ${renderRoadsideRat(260, 504, 1.1, false, t, 0)}
    ${renderRoadsideRat(950, 508, 1.15, true, t, 2)}
    ${renderRoadsideRat(1160, 510, 1.2, true, t, 1)}
    ${renderRoadsideRat(1100, 686, 1.35, true, t, 0)}
  </g>

  <!-- Near lane highway traffic (Zooming past in lower lane, scale 0.95) -->
  <g id="bg-traffic-near">
    ${renderHighwayCar(carNear1X, 648, 0.95, false, t, '#152132', '#38bdf8')}
    ${renderHighwayCar(carNear2X, 650, 0.92, false, t + 2.0, '#2b1b17', '#fde047')}
  </g>

  <g id="bg-light" class="anim-sodium-lamp">
    <polygon points="220,52 244,52 380,490 60,490" fill="url(#lightCone)" />
    <polygon points="640,52 664,52 800,490 480,490" fill="url(#lightCone)" />
    <polygon points="1060,52 1084,52 1220,490 900,490" fill="url(#lightCone)" />

    <circle cx="244" cy="52" r="145" fill="url(#lampGlow)" />
    <circle cx="664" cy="52" r="145" fill="url(#lampGlow)" />
    <circle cx="1084" cy="52" r="145" fill="url(#lampGlow)" />

    <ellipse cx="244" cy="490" rx="160" ry="24" fill="#f1d481" opacity="0.18" />
    <ellipse cx="664" cy="490" rx="160" ry="24" fill="#f1d481" opacity="0.18" />
    <ellipse cx="1084" cy="490" rx="160" ry="24" fill="#f1d481" opacity="0.18" />

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>
      <!-- Drifting Road Mist / Asphalt Heat Haze -->
      <ellipse class="anim-road-haze" cx="640" cy="485" rx="420" ry="18" fill="#475569" pointer-events="none" />
      <!-- Amber Streetlamp Ambient Pulse -->
      <ellipse cx="640" cy="470" rx="380" ry="25" fill="#f59e0b" opacity="${0.08 + 0.03 * Math.sin(t * 2.5)}" pointer-events="none"/>
      <!-- Atmospheric Highway Rain Layer -->
      <g class="anim-highway-rain" pointer-events="none">
        ${generateHighwayRain(t)}
      </g>
    </g>
  `;
}

export const nightRoad: BackgroundDefinition = {
  id: 'night_road',
  name: 'Highway Night Road (Getaway)',
  render: (t = 0) => getNightRoadSvg(t),
};
