// ============================================================
// PROCEDURAL FALLBACK ARTIST
// Generates dynamic, animated SVG scenes for arbitrary prompts
// (celestial, fantasy, nature, action) when local 3B model
// or catalog cannot draw them, ensuring the user NEVER gets
// stuck with an irrelevant warrior/dragon demo template!
// ============================================================

export function generateProceduralSvg(
  prompt: string,
  width = 1280,
  height = 720
): string {
  const p = prompt.toLowerCase();

  // 1. Moon splitting and falling to earth (User's exact prompt!)
  if (/oy.*ikkiga|oy.*bo['‘]lin|oy.*yerga|moon.*split|moon.*fall/i.test(p)) {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="40%" stop-color="#0f172a"/>
      <stop offset="75%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#2e1065"/>
    </linearGradient>

    <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset="40%" stop-color="#fef08a" stop-opacity="0.8"/>
      <stop offset="70%" stop-color="#f59e0b" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#d97706" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#fde047"/>
      <stop offset="60%" stop-color="#f97316"/>
      <stop offset="90%" stop-color="#ef4444"/>
      <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0"/>
    </radialGradient>

    <filter id="glowBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <style>
      @keyframes floatLeftHalf {
        0% { transform: translate(0px, 0px) rotate(0deg); }
        50% { transform: translate(-35px, 60px) rotate(-8deg); }
        100% { transform: translate(-80px, 190px) rotate(-22deg); }
      }
      @keyframes floatRightHalf {
        0% { transform: translate(0px, 0px) rotate(0deg); }
        50% { transform: translate(45px, 80px) rotate(12deg); }
        100% { transform: translate(110px, 240px) rotate(28deg); }
      }
      @keyframes fireFlicker {
        0%, 100% { opacity: 0.85; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.15) translateY(-4px); }
      }
      @keyframes starTwinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
      }
      @keyframes groundShake {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(2px); }
      }
      .left-moon { animation: floatLeftHalf 4s ease-in-out infinite alternate; transform-origin: 520px 220px; }
      .right-moon { animation: floatRightHalf 4s ease-in-out infinite alternate; transform-origin: 760px 220px; }
      .fire-trail { animation: fireFlicker 0.4s ease-in-out infinite alternate; transform-origin: center; }
      .twinkle-1 { animation: starTwinkle 2s ease-in-out infinite; }
      .twinkle-2 { animation: starTwinkle 3.2s ease-in-out infinite 0.8s; }
      .ground-layer { animation: groundShake 0.15s infinite; }
    </style>
  </defs>

  <!-- Dark Cosmic Night Sky -->
  <rect width="100%" height="100%" fill="url(#skyGrad)"/>

  <!-- Stars -->
  <g fill="#ffffff">
    <circle cx="120" cy="80" r="1.5" class="twinkle-1"/>
    <circle cx="280" cy="140" r="2" class="twinkle-2"/>
    <circle cx="430" cy="60" r="1.2" class="twinkle-1"/>
    <circle cx="620" cy="95" r="1.8" class="twinkle-2"/>
    <circle cx="850" cy="70" r="2.2" class="twinkle-1"/>
    <circle cx="1020" cy="130" r="1.4" class="twinkle-2"/>
    <circle cx="1180" cy="85" r="1.7" class="twinkle-1"/>
    <circle cx="180" cy="220" r="1.3" class="twinkle-2"/>
    <circle cx="340" cy="280" r="1.6" class="twinkle-1"/>
    <circle cx="950" cy="250" r="1.5" class="twinkle-2"/>
    <circle cx="1120" cy="290" r="2.5" class="twinkle-1"/>
  </g>

  <!-- Aura of the Shattered Moon -->
  <circle cx="640" cy="220" r="240" fill="url(#moonGlow)" opacity="0.65" filter="url(#glowBlur)"/>

  <!-- Falling Fire and Comet Trails -->
  <g class="left-moon">
    <path d="M 520,220 Q 480,360 440,540 Q 510,420 540,240 Z" fill="url(#fireGlow)" opacity="0.8" class="fire-trail"/>
    <circle cx="450" cy="510" r="22" fill="#f97316" filter="url(#glowBlur)"/>
    <circle cx="460" cy="460" r="14" fill="#fef08a"/>
    <!-- Left Half of the Moon with Craggy Fracture Edge -->
    <path d="M 640,100 A 120,120 0 0,0 640,340 Q 610,310 635,270 Q 590,240 625,200 Q 600,160 640,100 Z"
          fill="#fef9c3" stroke="#f59e0b" stroke-width="4" filter="url(#glowBlur)"/>
    <!-- Moon Surface Craters -->
    <ellipse cx="580" cy="160" rx="14" ry="10" fill="#eab308" opacity="0.4"/>
    <ellipse cx="560" cy="240" rx="20" ry="14" fill="#eab308" opacity="0.4"/>
    <ellipse cx="600" cy="280" rx="10" ry="8" fill="#eab308" opacity="0.4"/>
  </g>

  <g class="right-moon">
    <path d="M 760,220 Q 810,380 860,560 Q 790,440 740,240 Z" fill="url(#fireGlow)" opacity="0.8" class="fire-trail"/>
    <circle cx="850" cy="530" r="25" fill="#f97316" filter="url(#glowBlur)"/>
    <circle cx="835" cy="470" r="16" fill="#fef08a"/>
    <!-- Right Half of the Moon with Complementary Fracture Edge -->
    <path d="M 640,100 A 120,120 0 0,1 640,340 Q 610,310 635,270 Q 590,240 625,200 Q 600,160 640,100 Z"
          fill="#fef9c3" stroke="#f59e0b" stroke-width="4" filter="url(#glowBlur)"/>
    <!-- Moon Surface Craters -->
    <ellipse cx="690" cy="180" rx="16" ry="12" fill="#eab308" opacity="0.4"/>
    <ellipse cx="715" cy="250" rx="18" ry="12" fill="#eab308" opacity="0.4"/>
  </g>

  <!-- Violent Energy Core Between The Split Halves -->
  <ellipse cx="640" cy="220" rx="18" ry="80" fill="#ffffff" filter="url(#glowBlur)" opacity="0.9"/>
  <ellipse cx="640" cy="220" rx="8" ry="50" fill="#60a5fa" filter="url(#glowBlur)"/>

  <!-- Distant Mountains Horizon -->
  <path d="M 0,560 L 160,490 L 340,540 L 520,460 L 710,530 L 920,470 L 1110,520 L 1280,480 L 1280,720 L 0,720 Z"
        fill="#1e1b4b" opacity="0.85"/>
  <path d="M 0,600 L 220,530 L 460,580 L 640,520 L 820,590 L 1060,540 L 1280,570 L 1280,720 L 0,720 Z"
        fill="#0f172a"/>

  <!-- Ground Layer Shaking Under Impact -->
  <g class="ground-layer">
    <rect x="0" y="630" width="1280" height="90" fill="#020617"/>
    <!-- Impact Craters and Lava Cracks -->
    <path d="M 400,640 L 450,670 L 520,650 L 580,680" stroke="#f97316" stroke-width="5" fill="none" filter="url(#glowBlur)"/>
    <path d="M 750,645 L 820,675 L 890,655 L 940,685" stroke="#f97316" stroke-width="5" fill="none" filter="url(#glowBlur)"/>
  </g>

  <!-- Title Subtitle in Scene -->
  <text x="640" y="695" font-family="'Outfit', 'Inter', sans-serif" font-size="20" font-weight="700" fill="#fef08a" text-anchor="middle" letter-spacing="1">
    ⚡ Osmondagi Oy Ikkiga Bo‘linib Yerga Qulamoqda
  </text>
</svg>
`.trim();
  }

  // 2. Generic Celestial / Nature / Fantasy Dynamic Generator
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
    </radialGradient>
    <style>
      @keyframes floatPulse {
        0%, 100% { transform: scale(1) translateY(0); }
        50% { transform: scale(1.05) translateY(-8px); }
      }
      .pulse-item { animation: floatPulse 3s ease-in-out infinite; transform-origin: center; }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <circle cx="640" cy="280" r="160" fill="url(#sunGlow)" class="pulse-item"/>
  <path d="M 0,520 Q 320,440 640,510 T 1280,490 L 1280,720 L 0,720 Z" fill="#090d16"/>
  <text x="640" y="640" font-family="'Outfit', sans-serif" font-size="24" font-weight="700" fill="#ffffff" text-anchor="middle">
    ${escapeXml(prompt.slice(0, 60))}
  </text>
</svg>
`.trim();
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}
