"use strict";
(() => {
  // src/props/idahoProps.ts
  function getClockSvg(x = 0, y = 0, scale = 1) {
    return `
    <g class="prop-clock" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <radialGradient id="clockFaceGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="85%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <filter id="clockGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.8"/>
          <feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#38bdf8" flood-opacity="0.25"/>
        </filter>
      </defs>
      <!-- Outer Rim -->
      <circle cx="0" cy="0" r="46" fill="#334155" filter="url(#clockGlow)" stroke="#475569" stroke-width="3"/>
      <circle cx="0" cy="0" r="42" fill="url(#clockFaceGrad)" stroke="#1e293b" stroke-width="2"/>
      
      <!-- Hour Ticks -->
      ${Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30;
      const rad2 = angle * Math.PI / 180;
      const x1 = Math.sin(rad2) * 34;
      const y1 = -Math.cos(rad2) * 34;
      const x2 = Math.sin(rad2) * 39;
      const y2 = -Math.cos(rad2) * 39;
      const isMain = i % 3 === 0;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMain ? "#f8fafc" : "#64748b"}" stroke-width="${isMain ? 2.5 : 1.2}" stroke-linecap="round"/>`;
    }).join("")}

      <!-- Hands pointing to 04:00 -->
      <!-- Minute hand at 12 -->
      <line x1="0" y1="4" x2="0" y2="-32" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Hour hand at 4 (120 deg) -->
      <line x1="0" y1="0" x2="20" y2="11.5" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Center Pin -->
      <circle cx="0" cy="0" r="3.5" fill="#f59e0b"/>
      <!-- Digital readout badge -->
      <rect x="-24" y="16" width="48" height="15" rx="3" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" stroke-width="0.8"/>
      <text x="0" y="27" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#38bdf8">04:00 AM</text>
    </g>
  `;
  }
  function getPoliceTapeSvg(x = 0, y = 0, width = 1280, angle = -3) {
    return `
    <g class="prop-police-tape" transform="translate(${x}, ${y}) rotate(${angle})">
      <defs>
        <pattern id="policeTapePattern" width="220" height="34" patternUnits="userSpaceOnUse">
          <rect width="220" height="34" fill="#fbbf24"/>
          <!-- Hazard Black Bars -->
          <polygon points="0,0 20,0 0,34" fill="#0f172a"/>
          <polygon points="40,0 60,0 26,34 6,34" fill="#0f172a"/>
          <polygon points="80,0 100,0 66,34 46,34" fill="#0f172a"/>
          <text x="110" y="22" font-family="'Outfit', sans-serif" font-weight="900" font-size="12" fill="#0f172a" letter-spacing="1.5">POLICE LINE DO NOT CROSS</text>
        </pattern>
        <filter id="tapeShadow" x="-10%" y="-30%" width="120%" height="200%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.7"/>
        </filter>
      </defs>
      <rect x="-100" y="0" width="${width + 200}" height="32" fill="url(#policeTapePattern)" filter="url(#tapeShadow)"/>
    </g>
  `;
  }
  function getCalendarSvg(x = 0, y = 0, scale = 1) {
    return `
    <g class="prop-calendar" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <filter id="calShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <!-- Base Paper -->
      <rect x="-60" y="-70" width="120" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" filter="url(#calShadow)"/>
      <!-- Header Banner -->
      <rect x="-60" y="-70" width="120" height="34" rx="8" fill="#dc2626"/>
      <rect x="-60" y="-45" width="120" height="9" fill="#dc2626"/>
      <text x="0" y="-50" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="14" font-weight="800" fill="#ffffff" letter-spacing="1">NOVEMBER 2022</text>
      <!-- Rings -->
      <circle cx="-35" cy="-70" r="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="0" cy="-70" r="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="35" cy="-70" r="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <!-- Big Date 13 -->
      <text x="0" y="8" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="44" font-weight="900" fill="#0f172a">13</text>
      <text x="0" y="28" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="700" fill="#64748b">SUNDAY \xB7 MOSCOW, ID</text>
      <!-- Red Circle Marker -->
      <circle cx="0" cy="-3" r="26" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 3"/>
      <!-- Subtext -->
      <line x1="-45" y1="42" x2="45" y2="42" stroke="#e2e8f0" stroke-width="1"/>
      <text x="0" y="56" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="9" font-weight="600" fill="#dc2626">CRITICAL TIMELINE</text>
    </g>
  `;
  }
  function getCctvMonitorSvg(x = 0, y = 0, scale = 1) {
    return `
    <g class="prop-cctv" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <radialGradient id="screenScanGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0f2b38"/>
          <stop offset="100%" stop-color="#04121a"/>
        </radialGradient>
        <filter id="cctvGlow">
          <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000" flood-opacity="0.8"/>
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#38bdf8" flood-opacity="0.4"/>
        </filter>
      </defs>
      <!-- Monitor Frame -->
      <rect x="-130" y="-85" width="260" height="170" rx="10" fill="#1e293b" stroke="#334155" stroke-width="4" filter="url(#cctvGlow)"/>
      <rect x="-120" y="-75" width="240" height="145" rx="6" fill="url(#screenScanGrad)" stroke="#0e7490" stroke-width="1.5"/>

      <!-- Scanlines overlay -->
      <line x1="-120" y1="-50" x2="120" y2="-50" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>
      <line x1="-120" y1="-20" x2="120" y2="-20" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>
      <line x1="-120" y1="10" x2="120" y2="10" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>
      <line x1="-120" y1="40" x2="120" y2="40" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>

      <!-- Camera Header Info -->
      <circle cx="-106" cy="-62" r="4" fill="#ef4444"/>
      <text x="-96" y="-59" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#f8fafc">REC \xB7 CAM 04 (KING RD)</text>
      <text x="110" y="-59" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#38bdf8">03:29\u201304:04 AM</text>

      <!-- White Hyundai Elantra Silhouette -->
      <g transform="translate(0, 5)">
        <!-- Car Body -->
        <path d="M-65,15 L-55,2 L-30,-8 L25,-8 L50,4 L68,15 L68,26 L-65,26 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
        <!-- Cabin Windows -->
        <path d="M-28,-6 L-10,-6 L-10,3 L-38,3 Z" fill="#164e63" stroke="#0891b2" stroke-width="1"/>
        <path d="M-6,-6 L22,-6 L38,3 L-6,3 Z" fill="#164e63" stroke="#0891b2" stroke-width="1"/>
        <!-- Headlights & Taillights -->
        <polygon points="62,14 68,16 68,20 62,18" fill="#fef08a"/>
        <polygon points="-65,15 -62,15 -62,20 -65,20" fill="#ef4444"/>
        <!-- Wheels -->
        <circle cx="-42" cy="26" r="10" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
        <circle cx="-42" cy="26" r="4" fill="#94a3b8"/>
        <circle cx="45" cy="26" r="10" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
        <circle cx="45" cy="26" r="4" fill="#94a3b8"/>
      </g>

      <!-- Pass Indicator: "Passes House x3" & Big Question Mark -->
      <rect x="-80" y="42" width="160" height="20" rx="4" fill="rgba(15,23,42,0.92)" stroke="#f59e0b" stroke-width="1"/>
      <text x="0" y="56" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#f59e0b" letter-spacing="0.5">WHITE HYUNDAI ELANTRA \xD73</text>
      <!-- Question mark hovering over car -->
      <circle cx="0" cy="-28" r="14" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
      <text x="0" y="-21" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="18" font-weight="900" fill="#ffffff">?</text>
    </g>
  `;
  }
  function getDnaHelixSvg(x = 0, y = 0, scale = 1, isMatch = false) {
    return `
    <g class="prop-dna" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <filter id="dnaGlow">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="${isMatch ? "#10b981" : "#38bdf8"}" flood-opacity="0.6"/>
        </filter>
      </defs>
      <!-- DNA strands -->
      <g filter="url(#dnaGlow)">
        ${Array.from({ length: 8 }).map((_, i) => {
      const dy = i * 20 - 70;
      const phase = i * 45 * Math.PI / 180;
      const x1 = Math.sin(phase) * 36;
      const x2 = -Math.sin(phase) * 36;
      const color1 = i % 2 === 0 ? "#38bdf8" : "#818cf8";
      const color2 = i % 2 === 0 ? "#f43f5e" : "#34d399";
      return `
            <!-- Base pair bridge -->
            <line x1="${x1.toFixed(1)}" y1="${dy}" x2="${x2.toFixed(1)}" y2="${dy}" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 2"/>
            <!-- Left strand node -->
            <circle cx="${x1.toFixed(1)}" cy="${dy}" r="5" fill="${color1}" stroke="#ffffff" stroke-width="1.5"/>
            <!-- Right strand node -->
            <circle cx="${x2.toFixed(1)}" cy="${dy}" r="5" fill="${color2}" stroke="#ffffff" stroke-width="1.5"/>
          `;
    }).join("")}
      </g>
      <!-- Status Badge -->
      <rect x="-70" y="80" width="140" height="24" rx="6" fill="${isMatch ? "rgba(6,78,59,0.92)" : "rgba(127,29,29,0.92)"}" stroke="${isMatch ? "#34d399" : "#f87171"}" stroke-width="1.5"/>
      <text x="0" y="96" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#ffffff" letter-spacing="0.5">
        ${isMatch ? "DNA PROFILE MATCH \u2713" : "NO CODIS DATABASE MATCH"}
      </text>
    </g>
  `;
  }
  function getFamilyTreeSvg(x = 0, y = 0, scale = 1) {
    return `
    <g class="prop-family-tree" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <filter id="treeGlow">
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <!-- Title -->
      <rect x="-110" y="-85" width="220" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
      <text x="0" y="-69" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#38bdf8" letter-spacing="0.5">FORENSIC GENETIC GENEALOGY (OTHRAM)</text>

      <!-- Connections -->
      <!-- Gen 1 (Great Grandparents) -->
      <rect x="-90" y="-45" width="80" height="22" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
      <text x="-50" y="-30" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="9" fill="#94a3b8">Branch Alpha</text>

      <rect x="10" y="-45" width="80" height="22" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
      <text x="50" y="-30" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="9" fill="#94a3b8">Branch Beta</text>

      <!-- Lines down -->
      <line x1="-50" y1="-23" x2="-50" y2="-5" stroke="#64748b" stroke-width="1.5"/>
      <line x1="50" y1="-23" x2="50" y2="-5" stroke="#64748b" stroke-width="1.5"/>
      <line x1="-50" y1="-5" x2="50" y2="-5" stroke="#64748b" stroke-width="1.5"/>
      <line x1="0" y1="-5" x2="0" y2="12" stroke="#10b981" stroke-width="2.5"/>

      <!-- Gen 2 (Narrowed Family) -->
      <rect x="-80" y="12" width="160" height="26" rx="5" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
      <text x="0" y="29" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#a7f3d0">PENNSYLVANIA FAMILY LINE \u2713</text>

      <!-- Line down to suspect -->
      <line x1="0" y1="38" x2="0" y2="52" stroke="#10b981" stroke-width="2.5"/>

      <!-- Target Node -->
      <rect x="-65" y="52" width="130" height="28" rx="6" fill="#1e1b4b" stroke="#a855f7" stroke-width="2" filter="url(#treeGlow)"/>
      <text x="0" y="70" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="900" fill="#fbcfe8">BRYAN KOHBERGER</text>
    </g>
  `;
  }
  function getEvidenceBagSvg(x = 0, y = 0, scale = 1) {
    return `
    <g class="prop-evidence-bag" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <linearGradient id="sheathLeather" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="50%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#270e02"/>
        </linearGradient>
        <filter id="bagGlow">
          <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000" flood-opacity="0.7"/>
        </filter>
      </defs>
      <!-- Transparent Poly Bag -->
      <rect x="-65" y="-95" width="130" height="190" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" stroke-width="2" filter="url(#bagGlow)"/>
      <!-- Zip Lock Strip -->
      <rect x="-65" y="-95" width="130" height="18" rx="4" fill="#eab308"/>
      <line x1="-65" y1="-86" x2="65" y2="-86" stroke="#ca8a04" stroke-width="2"/>
      <!-- Label Header -->
      <rect x="-55" y="-70" width="110" height="26" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <text x="0" y="-57" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="8" font-weight="900" fill="#dc2626">IDAHO STATE FORENSIC EVIDENCE</text>
      <text x="0" y="-48" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700" fill="#0f172a">#EVID-2022-1113-A</text>

      <!-- LEATHER KNIFE SHEATH (No blade!) -->
      <g transform="translate(0, 10)">
        <!-- Belt Loop -->
        <path d="M-14,-32 C-14,-42 14,-42 14,-32 L14,-22 L-14,-22 Z" fill="#451a03" stroke="#1c0a00" stroke-width="1.5"/>
        <!-- Sheath Main Body -->
        <path d="M-18,-22 L18,-22 C18,-10 16,35 0,65 C-16,35 -18,-10 -18,-22 Z" fill="url(#sheathLeather)" stroke="#1c0a00" stroke-width="2"/>
        <!-- Stitching Lines along borders -->
        <path d="M-14,-18 C-14,-8 -12,32 0,56 C12,32 14,-8 14,-18" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- Brass Snap Closure Button (Where touch DNA was recovered) -->
        <circle cx="0" cy="-6" r="7" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
        <circle cx="0" cy="-6" r="4" fill="#d97706"/>
        <!-- USMC Eagle Globe & Anchor / Military emblem stamp -->
        <circle cx="0" cy="18" r="8" fill="none" stroke="#d97706" stroke-width="1" stroke-dasharray="2 1"/>
        <!-- DNA Trace Highlight Indicator on Snap -->
        <circle cx="0" cy="-6" r="12" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="0" y="-18" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="7" font-weight="800" fill="#38bdf8">DNA TRACE</text>
      </g>

      <!-- BIG QUESTION MARK (Knife never found!) -->
      <g transform="translate(0, 68)">
        <rect x="-55" y="-5" width="110" height="20" rx="4" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="1"/>
        <text x="0" y="9" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="9" font-weight="800" fill="#fca5a5">KNIFE: NEVER FOUND \u2753</text>
      </g>
    </g>
  `;
  }
  function getTrashCanSvg(x = 0, y = 0, scale = 1) {
    return `
    <g class="prop-trash" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <linearGradient id="trashGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1e3a5f"/>
          <stop offset="50%" stop-color="#2d527c"/>
          <stop offset="100%" stop-color="#14263f"/>
        </linearGradient>
      </defs>
      <!-- Wheels -->
      <circle cx="-28" cy="42" r="8" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
      <circle cx="28" cy="42" r="8" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
      <!-- Body -->
      <polygon points="-30,-30 30,-30 24,42 -24,42" fill="url(#trashGrad)" stroke="#0f172a" stroke-width="2"/>
      <!-- Ridges -->
      <line x1="-20" y1="-20" x2="-16" y2="35" stroke="#1e293b" stroke-width="2"/>
      <line x1="0" y1="-20" x2="0" y2="35" stroke="#1e293b" stroke-width="2"/>
      <line x1="20" y1="-20" x2="16" y2="35" stroke="#1e293b" stroke-width="2"/>
      <!-- Lid with snow -->
      <rect x="-35" y="-38" width="70" height="10" rx="3" fill="#14263f" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M-35,-38 Q0,-42 35,-38 L33,-35 L-33,-35 Z" fill="#ffffff" opacity="0.9"/>
      <!-- Handle -->
      <rect x="-14" y="-45" width="28" height="7" rx="2" fill="#334155"/>
      <!-- Swab evidence badge -->
      <g transform="translate(38, 0)">
        <rect x="-30" y="-12" width="60" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="0" y="3" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="8" font-weight="700" fill="#38bdf8">DNA SWAB \u{1F50D}</text>
      </g>
    </g>
  `;
  }
  function getPoliceCarSvg(x = 0, y = 0, scale = 1, isNight = true) {
    return `
    <g class="prop-police-car" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <!-- Flashing light beams -->
        <radialGradient id="policeBlueLight" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="policeRedLight" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ef4444" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- Light Beams -->
      <circle cx="-12" cy="-28" r="35" fill="url(#policeRedLight)"/>
      <circle cx="12" cy="-28" r="35" fill="url(#policeBlueLight)"/>

      <!-- Car Body -->
      <path d="M-80,18 L-65,0 L-35,-12 L35,-12 L65,2 L88,18 L88,32 L-80,32 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
      <!-- White Door Wrap (State Police style) -->
      <rect x="-25" y="-5" width="50" height="25" fill="#f8fafc"/>
      <text x="0" y="11" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="900" font-size="10" fill="#0f172a">POLICE</text>

      <!-- Roof Lightbar -->
      <rect x="-18" y="-18" width="36" height="6" rx="2" fill="#334155"/>
      <rect x="-16" y="-22" width="14" height="5" rx="1.5" fill="#ef4444"/>
      <rect x="2" y="-22" width="14" height="5" rx="1.5" fill="#38bdf8"/>

      <!-- Windows -->
      <path d="M-32,-9 L-10,-9 L-10,0 L-42,0 Z" fill="#334155"/>
      <path d="M-6,-9 L28,-9 L45,0 L-6,0 Z" fill="#334155"/>

      <!-- Wheels -->
      <circle cx="-52" cy="32" r="12" fill="#020617" stroke="#475569" stroke-width="2"/>
      <circle cx="-52" cy="32" r="5" fill="#94a3b8"/>
      <circle cx="58" cy="32" r="12" fill="#020617" stroke="#475569" stroke-width="2"/>
      <circle cx="58" cy="32" r="5" fill="#94a3b8"/>
    </g>
  `;
  }
  function getGavelSvg(x = 0, y = 0, scale = 1, strikeAngle = -25) {
    return `
    <g class="prop-gavel" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <linearGradient id="gavelWood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="50%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
      </defs>
      <!-- Sounding Block (Base) -->
      <ellipse cx="0" cy="22" rx="42" ry="14" fill="#451a03" stroke="#1c0a00" stroke-width="2"/>
      <ellipse cx="0" cy="18" rx="38" ry="11" fill="url(#gavelWood)"/>
      <ellipse cx="0" cy="16" rx="26" ry="7" fill="#78350f"/>

      <!-- Gavel Head -->
      <g transform="translate(-8, -10) rotate(${strikeAngle})">
        <!-- Handle -->
        <path d="M0,0 L0,55 L-4,58 L-4,0 Z" fill="url(#gavelWood)" stroke="#1c0a00" stroke-width="1.5"/>
        <!-- Mallet Head -->
        <rect x="-24" y="-12" width="48" height="24" rx="4" fill="url(#gavelWood)" stroke="#1c0a00" stroke-width="2"/>
        <!-- Brass Rings -->
        <rect x="-14" y="-12" width="5" height="24" fill="#fbbf24"/>
        <rect x="9" y="-12" width="5" height="24" fill="#fbbf24"/>
      </g>
      <!-- Sentence Badge -->
      <rect x="-60" y="38" width="120" height="20" rx="4" fill="rgba(15,23,42,0.95)" stroke="#fbbf24" stroke-width="1"/>
      <text x="0" y="52" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="10" font-weight="900" fill="#fbbf24">VERDICT: 4 \xD7 LIFE</text>
    </g>
  `;
  }
  function getCandlesSvg(x = 0, y = 0, scale = 1) {
    const students = ["Madison", "Kaylee", "Xana", "Ethan"];
    return `
    <g class="prop-candles" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <radialGradient id="candleFlameGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffedd5" stop-opacity="1"/>
          <stop offset="25%" stop-color="#fbbf24" stop-opacity="0.8"/>
          <stop offset="60%" stop-color="#f97316" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
        </radialGradient>
      </defs>
      ${students.map((name, i) => {
      const cx = (i - 1.5) * 65;
      return `
          <g transform="translate(${cx}, 0)">
            <!-- Candle Body -->
            <rect x="-12" y="0" width="24" height="48" rx="3" fill="#fef3c7" stroke="#fde68a" stroke-width="1"/>
            <path d="M-12,0 Q0,4 12,0 L12,8 Q0,12 -12,8 Z" fill="#fde68a"/>
            <!-- Wick -->
            <line x1="0" y1="0" x2="0" y2="-6" stroke="#451a03" stroke-width="1.8"/>
            <!-- Flame Glow -->
            <circle cx="0" cy="-14" r="28" fill="url(#candleFlameGlow)"/>
            <!-- Flame Teardrop -->
            <path d="M0,-24 C-5,-16 -4,-8 0,-6 C4,-8 5,-16 0,-24 Z" fill="#f59e0b"/>
            <path d="M0,-20 C-2.5,-15 -2,-10 0,-8 C2,-10 2.5,-15 0,-20 Z" fill="#ffedd5"/>
            <!-- Student Name -->
            <text x="0" y="64" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="700" fill="#fef3c7" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.9))">${name}</text>
          </g>
        `;
    }).join("")}
    </g>
  `;
  }

  // src/backgrounds/idaho/core.ts
  var W = 1280;
  var H = 720;
  var NS = "http://www.w3.org/2000/svg";
  function mk(parent, tag, a = {}) {
    const e = parent.ownerDocument.createElementNS(NS, tag);
    for (const k in a) e.setAttribute(k, String(a[k]));
    parent.appendChild(e);
    return e;
  }
  function set(e, a) {
    for (const k in a) e.setAttribute(k, String(a[k]));
  }
  var clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  var lerp = (a, b, k) => a + (b - a) * k;
  var smooth = (a, b, x) => {
    const k = clamp((x - a) / (b - a));
    return k * k * (3 - 2 * k);
  };
  var f2 = (n) => n.toFixed(2);
  function rng(seed) {
    let s = seed | 0;
    return () => {
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function mixHex(a, b, k) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const x = p(a);
    const y = p(b);
    return "#" + x.map((v, i) => Math.round(lerp(v, y[i], k)).toString(16).padStart(2, "0")).join("");
  }
  function addStops(g, s) {
    for (const [o, c, op] of s) mk(g, "stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 });
  }
  function lin(d, id, s, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
    const g = mk(d, "linearGradient", { id, x1, y1, x2, y2 });
    addStops(g, s);
    return g;
  }
  function rad(d, id, s, cx = 0.5, cy = 0.5, r = 0.5) {
    const g = mk(d, "radialGradient", { id, cx, cy, r });
    addStops(g, s);
    return g;
  }
  var Tweens = class {
    l = [];
    add(e, attr, c0, c1) {
      this.l.push([e, attr, c0, c1]);
      e.setAttribute(attr, c0);
      return e;
    }
    apply(k) {
      for (const [e, a, c0, c1] of this.l) e.setAttribute(a, mixHex(c0, c1, k));
    }
  };
  function stars(p, n, seed, yMax, color = "#fff") {
    const r = rng(seed);
    const g = mk(p, "g");
    const it = Array.from({ length: n }, () => ({
      e: mk(g, "circle", { cx: f2(r() * W), cy: f2(r() * yMax), r: f2(0.6 + r() * 1.4), fill: color }),
      ph: r() * 6.28,
      sp: 0.8 + r() * 2.2,
      b: 0.4 + r() * 0.6
    }));
    return (t, vis = 1) => {
      for (const s of it) s.e.setAttribute("opacity", f2(s.b * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph)) * vis));
    };
  }
  function clouds(p, n, seed, y0, y1, fill, op, speed) {
    const r = rng(seed);
    const g = mk(p, "g", { fill, opacity: op });
    const it = Array.from({ length: n }, () => {
      const c = mk(g, "g");
      const w = 160 + r() * 200;
      for (let i = 0; i < 4; i++)
        mk(c, "ellipse", { cx: f2((i - 1.5) * w * 0.22), cy: i % 2 * -8, rx: f2(w * (0.18 + r() * 0.1)), ry: f2(22 + r() * 16) });
      return { c, x: r() * (W + 500), y: y0 + r() * (y1 - y0), s: speed * (0.6 + r() * 0.8) };
    });
    return {
      g,
      update(t) {
        for (const c of it) set(c.c, { transform: `translate(${f2((c.x + t * c.s) % (W + 500) - 250)} ${f2(c.y)})` });
      }
    };
  }
  function snow(p, n, seed, o) {
    const rd = rng(seed);
    const g = mk(p, "g", { fill: o.color ?? "#fff", opacity: o.op ?? 0.8 });
    const it = Array.from({ length: n }, () => ({
      e: mk(g, "circle", { r: f2(o.r[0] + rd() * (o.r[1] - o.r[0])) }),
      x: rd() * W,
      y: rd() * H,
      v: o.v[0] + rd() * (o.v[1] - o.v[0]),
      ph: rd() * 6.28
    }));
    const sw = o.sway ?? 14;
    const wd = o.wind ?? 6;
    const span = H + 30;
    return (t) => {
      for (const f of it)
        set(f.e, {
          cx: f2(((f.x + t * wd + Math.sin(t * 0.9 + f.ph) * sw) % W + W) % W),
          cy: f2(-10 + (f.y + t * f.v) % span)
        });
    };
  }
  function clock(p, cx, cy, r, face, ink2, secHand = false) {
    const g = mk(p, "g");
    mk(g, "circle", { cx, cy, r: r + 4, fill: ink2 });
    mk(g, "circle", { cx, cy, r, fill: face });
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      mk(g, "line", {
        x1: f2(cx + Math.sin(a) * r * 0.82),
        y1: f2(cy - Math.cos(a) * r * 0.82),
        x2: f2(cx + Math.sin(a) * r * 0.94),
        y2: f2(cy - Math.cos(a) * r * 0.94),
        stroke: ink2,
        "stroke-width": f2(r * 0.05)
      });
    }
    const hand = (len, w, col) => mk(g, "line", { x1: cx, y1: f2(cy + r * 0.08), x2: cx, y2: f2(cy - r * len), stroke: col, "stroke-width": f2(w), "stroke-linecap": "round" });
    const h = hand(0.5, r * 0.09, ink2);
    const m = hand(0.76, r * 0.06, ink2);
    const s = secHand ? hand(0.86, r * 0.025, "#c0392b") : null;
    mk(g, "circle", { cx, cy, r: f2(r * 0.07), fill: ink2 });
    const rot = (e, a) => e.setAttribute("transform", `rotate(${f2(a)} ${cx} ${cy})`);
    return (t) => {
      rot(h, 30 + t * 2.5);
      rot(m, 120 + t * 30);
      if (s) rot(s, Math.floor(t) * 6 + 6 * Math.min(1, t % 1 * 7));
    };
  }
  function tree(p, x, y, len, seed, col, depth = 4) {
    const r = rng(seed);
    const g = mk(p, "g", { stroke: col, fill: "none", "stroke-linecap": "round" });
    const br = (x0, y0, a, l, w, d) => {
      const x1 = x0 + Math.sin(a) * l;
      const y1 = y0 - Math.cos(a) * l;
      mk(g, "line", { x1: f2(x0), y1: f2(y0), x2: f2(x1), y2: f2(y1), "stroke-width": f2(w) });
      if (d > 0) {
        const n = d > 2 ? 2 : 3;
        for (let i = 0; i < n; i++)
          br(x1, y1, a + (r() - 0.5) * 1.3 + (i - (n - 1) / 2) * 0.55, l * (0.62 + r() * 0.15), Math.max(1, w * 0.62), d - 1);
      }
    };
    br(x, y, (r() - 0.5) * 0.15, len, 9, depth);
    return g;
  }
  function lamp(p, x, top, base, seed = 1) {
    const g = mk(p, "g");
    const d = mk(g, "defs");
    const id = `lamp${seed}`;
    rad(d, id, [[0, "#ffc058", 0.95], [0.3, "#ff9a2e", 0.38], [1, "#ff9a2e", 0]]);
    rad(d, id + "p", [[0, "#ffb347", 0.55], [1, "#ffb347", 0]]);
    const glow = mk(g, "circle", { cx: x, cy: top + 6, r: 190, fill: `url(#${id})` });
    const pool = mk(g, "ellipse", { cx: x, cy: base, rx: 190, ry: 30, fill: `url(#${id}p)` });
    mk(g, "rect", { x: x - 4, y: top + 22, width: 8, height: base - top - 22, fill: "#090d16" });
    mk(g, "rect", { x: x - 12, y: base - 10, width: 24, height: 10, fill: "#090d16" });
    mk(g, "path", { d: `M${x - 17} ${top + 22} L${x - 11} ${top - 14} L${x + 11} ${top - 14} L${x + 17} ${top + 22} Z`, fill: "#0a0e18", stroke: "#ffb347", "stroke-width": 2 });
    const bulb = mk(g, "ellipse", { cx: x, cy: top + 4, rx: 6, ry: 12, fill: "#fff4cc" });
    return (t, k = 1) => {
      const dip = t % 9 / 9 > 0.95 ? 0.45 : 1;
      const f = (0.86 + 0.08 * Math.sin(t * 3.1) + 0.05 * Math.sin(t * 17.3 + 1)) * dip * k;
      set(glow, { opacity: f2(f) });
      set(pool, { opacity: f2(f * 0.9) });
      set(bulb, { opacity: f2(Math.min(1, f + 0.1)) });
    };
  }

  // src/backgrounds/idaho/town.ts
  var town = {
    id: "moscow-night",
    name: "Moskva shaharchasi \xB7 tun",
    sceneNo: 1,
    build(root) {
      const d = mk(root, "defs");
      lin(d, "tw-sky", [[0, "#0b1120"], [0.55, "#1b2946"], [1, "#3b4e74"]]);
      lin(d, "tw-gnd", [[0, "#4a5c80"], [1, "#222c44"]]);
      rad(d, "tw-moon", [[0, "#dfe8ff", 0.5], [1, "#dfe8ff", 0]]);
      rad(d, "tw-can", [[0, "#ffb347", 0.65], [1, "#ffb347", 0]]);
      mk(root, "rect", { width: W, height: H, fill: "url(#tw-sky)" });
      const twinkle = stars(root, 80, 11, 320);
      mk(root, "circle", { cx: 1040, cy: 105, r: 130, fill: "url(#tw-moon)" });
      mk(root, "circle", { cx: 1040, cy: 105, r: 30, fill: "#e9eef9" });
      mk(root, "circle", { cx: 1031, cy: 98, r: 6, fill: "#cdd6e8" });
      mk(root, "circle", { cx: 1050, cy: 116, r: 4, fill: "#cdd6e8" });
      const cl = clouds(root, 4, 5, 70, 230, "#1c2842", 0.75, 7);
      const GY = 490;
      const r = rng(9);
      const far = mk(root, "g", { fill: "#101a2e" });
      for (let x = -20; x < W; x += 90 + r() * 40) {
        const w = 70 + r() * 50;
        const h = 50 + r() * 60;
        mk(far, "path", { d: `M${x} ${GY} V${GY - h} L${f2(x + w / 2)} ${f2(GY - h - 28)} L${f2(x + w)} ${GY - h} V${GY} Z` });
      }
      const wins = [];
      const nh = mk(root, "g", { fill: "#080c15" });
      for (const [x, w, h] of [[30, 150, 160], [200, 120, 125], [1e3, 130, 170], [1140, 150, 140]]) {
        mk(nh, "path", { d: `M${x} ${GY + 6} V${GY - h} L${x + w / 2} ${GY - h - 42} L${x + w} ${GY - h} V${GY + 6} Z` });
        for (let i = 0; i < 2; i++)
          wins.push({
            e: mk(nh, "rect", { x: f2(x + w * (0.2 + i * 0.42)), y: GY - h + 28, width: 24, height: 30, rx: 2, fill: "#e4c24a" }),
            ph: r() * 6.28,
            sp: 0.18 + r() * 0.25
          });
      }
      mk(root, "path", { d: `M772 ${GY + 6} V232 L804 120 L836 232 V${GY + 6} Z`, fill: "#080c15" });
      for (const y of [310, 370, 430]) mk(root, "rect", { x: 800, y, width: 8, height: 22, rx: 3, fill: "#e4c24a", opacity: 0.8 });
      mk(root, "circle", { cx: 804, cy: 266, r: 46, fill: "url(#tw-can)" });
      const clk = clock(root, 804, 266, 21, "#f4e3a1", "#0c1019");
      mk(root, "rect", { y: GY, width: W, height: H - GY, fill: "url(#tw-gnd)" });
      mk(root, "path", { d: `M0 ${GY + 30} Q320 ${GY - 6} 700 ${GY + 34} T1280 ${GY + 22} V${H} H0 Z`, fill: "#566a8e", opacity: 0.85 });
      mk(root, "path", { d: `M0 585 H${W} V645 H0 Z`, fill: "#1b2438", opacity: 0.6 });
      for (let x = 20; x < W; x += 120) mk(root, "rect", { x, y: 612, width: 60, height: 5, fill: "#8a99b5", opacity: 0.4 });
      mk(root, "path", { d: `M0 668 Q400 640 820 676 T1280 660 V${H} H0 Z`, fill: "#6a7ea3", opacity: 0.5 });
      const lp = lamp(root, 150, 230, 640, 1);
      const sn = snow(root, 110, 3, { r: [1, 2.8], v: [18, 46], sway: 14, wind: 8, op: 0.85 });
      const vig = mk(root, "g", { opacity: 0 });
      const cs = [470, 570, 670, 770].map((x, i) => {
        const g = mk(vig, "g");
        const glow = mk(g, "circle", { cx: x, cy: 640, r: 85, fill: "url(#tw-can)" });
        mk(g, "rect", { x: x - 8, y: 652, width: 16, height: 52, rx: 2, fill: "#efe5cf" });
        mk(g, "rect", { x: x - 1, y: 645, width: 2, height: 8, fill: "#222" });
        const f = mk(g, "g");
        mk(f, "ellipse", { cx: 0, cy: -10, rx: 6, ry: 12, fill: "#ffb53a" });
        mk(f, "ellipse", { cx: 0, cy: -7, rx: 3, ry: 7, fill: "#fff3b0" });
        return { f, glow, x, i };
      });
      return {
        update(t, s) {
          twinkle(t);
          cl.update(t);
          for (const w of wins) set(w.e, { opacity: f2(0.15 + 0.85 * smooth(-0.65, -0.35, Math.sin(t * w.sp + w.ph))) });
          lp(t);
          clk(t);
          sn(t);
          const v = clamp(s?.vigil ?? 0);
          set(vig, { opacity: f2(v) });
          if (v > 0)
            for (const c of cs) {
              set(c.f, { transform: `translate(${c.x} 646) scale(${f2(1 + 0.12 * Math.sin(t * 11 + c.i))} ${f2(1 + 0.2 * Math.sin(t * 7 + c.i * 2))})` });
              set(c.glow, { opacity: f2(0.7 + 0.25 * Math.sin(t * 9 + c.i)) });
            }
        }
      };
    }
  };

  // src/backgrounds/idaho/house.ts
  var house = {
    id: "rental-house",
    name: "Ijara uy \xB7 tun \u2192 tong",
    sceneNo: 2,
    build(root) {
      const tw = new Tweens();
      const d = mk(root, "defs");
      const sky = lin(d, "hs-sky", [[0, "#05080f"], [0.6, "#111a2e"], [1, "#26334f"]]);
      tw.add(sky.children[0], "stop-color", "#05080f", "#7d91b2");
      tw.add(sky.children[1], "stop-color", "#111a2e", "#b2c0d4");
      tw.add(sky.children[2], "stop-color", "#26334f", "#e6d4be");
      rad(d, "hs-moon", [[0, "#cfdcff", 0.45], [1, "#cfdcff", 0]]);
      rad(d, "hs-fog", [[0, "#c8d4ec", 0.2], [1, "#c8d4ec", 0]]);
      rad(d, "hs-porch", [[0, "#ffc86a", 0.9], [1, "#ffc86a", 0]]);
      rad(d, "hs-lit", [[0, "#ffd27a", 0.5], [1, "#ffd27a", 0]]);
      mk(root, "rect", { width: W, height: H, fill: "url(#hs-sky)" });
      const twinkle = stars(root, 70, 21, 300);
      const moon = mk(root, "g");
      mk(moon, "circle", { cx: 230, cy: 120, r: 120, fill: "url(#hs-moon)" });
      mk(moon, "circle", { cx: 230, cy: 120, r: 28, fill: "#e6edfb" });
      const cl = clouds(root, 5, 8, 60, 260, "#0f1829", 0.8, 9);
      tw.add(cl.g, "fill", "#0f1829", "#a3b1c8");
      const rr = rng(4);
      let tl = "M0 530 V470";
      for (let x = 0; x <= W; x += 28) tl += ` L${x} ${f2(470 - rr() * 55)}`;
      tw.add(mk(root, "path", { d: tl + " V530 Z" }), "fill", "#070b13", "#56647c");
      tw.add(mk(root, "rect", { y: 500, width: W, height: H - 500 }), "fill", "#0b111c", "#8a98ad");
      tw.add(mk(root, "path", { d: `M0 565 Q400 525 800 565 T1280 545 V${H} H0 Z` }), "fill", "#0e1523", "#9aa8bd");
      tw.add(mk(root, "rect", { y: 620, width: W, height: 70 }), "fill", "#05080e", "#4e596c");
      for (let x = 30; x < W; x += 130) tw.add(mk(root, "rect", { x, y: 652, width: 64, height: 5 }), "fill", "#2a3448", "#cfd6e2");
      const tMid = tree(root, 640, 520, 80, 7, "#05080f", 3);
      tw.add(tMid, "stroke", "#05080f", "#3a455a");
      tw.add(mk(root, "path", { d: "M740 520 V300 H1180 V520 Z" }), "fill", "#0b101b", "#5c6a83");
      tw.add(mk(root, "path", { d: "M715 305 L960 195 L1205 305 Z" }), "fill", "#070b13", "#3f4b61");
      tw.add(mk(root, "rect", { x: 1060, y: 215, width: 34, height: 70 }), "fill", "#070b13", "#3f4b61");
      const glass = (x, y, w, h) => {
        tw.add(mk(root, "rect", { x, y, width: w, height: h }), "fill", "#111a2b", "#8294ae");
        mk(root, "path", { d: `M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, stroke: "#05080f", "stroke-width": 3, opacity: 0.6 });
      };
      glass(775, 330, 60, 70);
      glass(1025, 330, 60, 70);
      glass(775, 430, 60, 60);
      glass(1035, 430, 60, 60);
      glass(900, 330, 60, 70);
      const litGlow = mk(root, "circle", { cx: 930, cy: 365, r: 90, fill: "url(#hs-lit)" });
      const lit = mk(root, "rect", { x: 902, y: 332, width: 56, height: 66, fill: "#e3b95c" });
      mk(root, "path", { d: "M930 332V398M902 365H958", stroke: "#2a1f12", "stroke-width": 3, opacity: 0.75 });
      tw.add(mk(root, "rect", { x: 925, y: 410, width: 70, height: 110 }), "fill", "#05080f", "#3b2f2a");
      tw.add(mk(root, "rect", { x: 915, y: 520, width: 90, height: 12 }), "fill", "#070b13", "#46526a");
      const porchGlow = mk(root, "circle", { cx: 905, cy: 440, r: 80, fill: "url(#hs-porch)" });
      const porch = mk(root, "circle", { cx: 905, cy: 440, r: 5, fill: "#fff2c0" });
      const lp = lamp(root, 170, 250, 650, 2);
      const tL = tree(root, 80, 640, 170, 3, "#05080f", 4);
      const tR = tree(root, 1220, 630, 150, 5, "#05080f", 4);
      tw.add(tL, "stroke", "#05080f", "#2f394d");
      tw.add(tR, "stroke", "#05080f", "#2f394d");
      const fog = mk(root, "g");
      const fogs = [{ y: 540, x: 100, s: 9, rx: 420 }, { y: 600, x: 700, s: -7, rx: 520 }, { y: 500, x: 1e3, s: 5, rx: 380 }].map((f) => ({
        e: mk(fog, "ellipse", { cy: f.y, rx: f.rx, ry: 62, fill: "url(#hs-fog)" }),
        ...f
      }));
      const tape = mk(root, "g", { opacity: 0 });
      mk(tape, "rect", { x: 733, y: 535, width: 8, height: 110, fill: "#1a1a1a" });
      mk(tape, "rect", { x: 1196, y: 535, width: 8, height: 110, fill: "#1a1a1a" });
      const strands = [mk(tape, "g"), mk(tape, "g")].map((g) => ({
        y: mk(g, "path", { fill: "none", stroke: "#f2c200", "stroke-width": 10 }),
        k: mk(g, "path", { fill: "none", stroke: "#141414", "stroke-width": 10, "stroke-dasharray": "9 13" })
      }));
      return {
        update(t, s) {
          const k = clamp(s?.dawn ?? 0);
          tw.apply(k);
          twinkle(t, 1 - k);
          set(moon, { opacity: f2(1 - k) });
          cl.update(t);
          lp(t, 1 - 0.95 * k);
          const night = 1 - k;
          const fl = 0.55 + 0.12 * Math.sin(t * 2.3) + 0.06 * Math.sin(t * 13.7);
          set(lit, { opacity: f2(fl * night) });
          set(litGlow, { opacity: f2(fl * night) });
          const pf = (0.85 + 0.1 * Math.sin(t * 5) + 0.05 * Math.sin(t * 21)) * night;
          set(porch, { opacity: f2(pf) });
          set(porchGlow, { opacity: f2(pf) });
          set(tL, { transform: `rotate(${f2(Math.sin(t * 0.9) * 1.6)} 80 640)` });
          set(tR, { transform: `rotate(${f2(Math.sin(t * 0.8 + 2) * 1.4)} 1220 630)` });
          set(tMid, { transform: `rotate(${f2(Math.sin(t * 1.1 + 1) * 1.2)} 640 520)` });
          set(fog, { opacity: f2(0.75 + 0.3 * k) });
          for (const f of fogs) set(f.e, { cx: f2(((f.x + t * f.s) % (W + 800) + W + 800) % (W + 800) - 400) });
          set(tape, { opacity: f2(smooth(0.55, 0.95, k)) });
          if (k > 0.5)
            strands.forEach((st, i) => {
              const y0 = 548 + i * 40;
              const dd = `M737 ${y0} Q970 ${f2(y0 + 28 + Math.sin(t * 2.2 + i) * 6)} 1200 ${f2(y0 + 4 + Math.sin(t * 1.7 + i) * 3)}`;
              set(st.y, { d: dd });
              set(st.k, { d: dd });
            });
        }
      };
    }
  };

  // src/backgrounds/idaho/station.ts
  function along(p, s) {
    const L = [];
    let tot = 0;
    for (let i = 1; i < p.length; i++) {
      const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      L.push(l);
      tot += l;
    }
    let d = s * tot;
    for (let i = 0; i < L.length; i++) {
      if (d <= L[i]) return [lerp(p[i][0], p[i + 1][0], d / L[i]), lerp(p[i][1], p[i + 1][1], d / L[i])];
      d -= L[i];
    }
    return p[p.length - 1];
  }
  var station = {
    id: "police-station",
    name: "Politsiya bo'limi",
    sceneNo: 3,
    build(root) {
      const d = mk(root, "defs");
      lin(d, "st-wall", [[0, "#2d3956"], [1, "#1d2740"]]);
      lin(d, "st-beam", [[0, "#e8f2ff", 0.2], [1, "#e8f2ff", 0]]);
      rad(d, "st-lamp", [[0, "#ffd9a0", 0.5], [1, "#ffd9a0", 0]]);
      mk(root, "rect", { width: W, height: H, fill: "url(#st-wall)" });
      mk(root, "rect", { y: 430, width: W, height: 140, fill: "#18202f" });
      mk(root, "rect", { y: 426, width: W, height: 8, fill: "#3a465f" });
      mk(root, "rect", { y: 560, width: W, height: H - 560, fill: "#1a1f2c" });
      for (let y = 585; y < H; y += 26) mk(root, "rect", { y, width: W, height: 2, fill: "#252b3b" });
      const beams = [330, 710].map((x) => {
        mk(root, "rect", { x, y: 0, width: 240, height: 12, fill: "#e8f2ff" });
        return mk(root, "path", { d: `M${x} 12 L${x + 240} 12 L${x + 330} 560 L${x - 90} 560 Z`, fill: "url(#st-beam)" });
      });
      mk(root, "rect", { x: 60, y: 100, width: 390, height: 300, rx: 8, fill: "#5b4333" });
      mk(root, "rect", { x: 72, y: 112, width: 366, height: 276, rx: 4, fill: "#a27a4f" });
      const rc = rng(2);
      for (let i = 0; i < 90; i++) mk(root, "circle", { cx: f2(76 + rc() * 358), cy: f2(116 + rc() * 268), r: f2(0.8 + rc() * 1.6), fill: "#6b4a2a", opacity: 0.35 });
      const cards = [
        { x: 90, y: 125, w: 86, h: 104, rot: -3, kind: 0 },
        { x: 200, y: 122, w: 86, h: 104, rot: 2, kind: 1 },
        { x: 310, y: 130, w: 100, h: 96, rot: -2, kind: 2 },
        { x: 96, y: 262, w: 92, h: 104, rot: 2.5, kind: 3 },
        { x: 214, y: 262, w: 80, h: 104, rot: -2, kind: 0 },
        { x: 318, y: 256, w: 104, h: 112, rot: 1.5, kind: 3 }
      ];
      const cardEls = cards.map((c) => {
        const g = mk(root, "g");
        mk(g, "rect", { x: c.x + 3, y: c.y + 4, width: c.w, height: c.h, fill: "#000", opacity: 0.25 });
        mk(g, "rect", { x: c.x, y: c.y, width: c.w, height: c.h, fill: "#efe9dc" });
        const px = c.x + 6, py = c.y + 12, pw = c.w - 12, ph = c.h - 38;
        mk(g, "rect", { x: px, y: py, width: pw, height: ph, fill: c.kind === 1 ? "#27324a" : "#7f8c9e" });
        if (c.kind === 0) {
          mk(g, "circle", { cx: px + pw / 2, cy: py + ph * 0.38, r: pw * 0.17, fill: "#3f4a5c" });
          mk(g, "path", { d: `M${px + pw * 0.2} ${py + ph} Q${px + pw / 2} ${py + ph * 0.42} ${px + pw * 0.8} ${py + ph} Z`, fill: "#3f4a5c" });
        } else if (c.kind === 1) {
          mk(g, "rect", { x: px + 8, y: py + ph * 0.5, width: pw - 16, height: ph * 0.22, rx: 5, fill: "#f1f4f8" });
          mk(g, "path", { d: `M${px + pw * 0.28} ${py + ph * 0.5} l8 -${ph * 0.2} h${pw * 0.32} l9 ${ph * 0.2} Z`, fill: "#f1f4f8" });
          mk(g, "circle", { cx: px + pw * 0.28, cy: py + ph * 0.74, r: 6, fill: "#0b0f18" });
          mk(g, "circle", { cx: px + pw * 0.72, cy: py + ph * 0.74, r: 6, fill: "#0b0f18" });
        } else if (c.kind === 2) {
          mk(g, "path", { d: `M${px + 6} ${py + ph} V${py + ph * 0.5} L${px + pw / 2} ${py + ph * 0.18} L${px + pw - 6} ${py + ph * 0.5} V${py + ph} Z`, fill: "#2d3850" });
          mk(g, "rect", { x: px + pw * 0.42, y: py + ph * 0.6, width: pw * 0.16, height: ph * 0.4, fill: "#e3b95c" });
        } else {
          for (let i = 1; i < 4; i++) mk(g, "path", { d: `M${px} ${py + ph * i / 4}H${px + pw}M${px + pw * i / 4} ${py}V${py + ph}`, stroke: "#aeb9c7", "stroke-width": 1 });
          mk(g, "path", { d: `M${px + 4} ${py + ph - 6} L${px + pw * 0.5} ${py + ph * 0.45} L${px + pw - 4} ${py + 8}`, stroke: "#c0392b", "stroke-width": 2.5, fill: "none" });
        }
        mk(g, "rect", { x: c.x + 8, y: c.y + c.h - 20, width: c.w * 0.6, height: 4, fill: "#9aa5b5" });
        mk(g, "rect", { x: c.x + 8, y: c.y + c.h - 11, width: c.w * 0.4, height: 4, fill: "#9aa5b5" });
        mk(g, "circle", { cx: c.x + c.w / 2, cy: c.y + 6, r: 4.5, fill: "#d33" });
        return g;
      });
      const pins = cards.map((c) => [c.x + c.w / 2, c.y + 6]);
      const order = [0, 1, 2, 5, 4, 3, 0, 1, 4];
      mk(root, "path", { d: order.map((i, n) => `${n ? "L" : "M"}${pins[i][0]} ${pins[i][1]}`).join(" "), stroke: "#c23b3b", "stroke-width": 2, fill: "none", opacity: 0.9 });
      mk(root, "rect", { x: 498, y: 78, width: 304, height: 214, rx: 6, fill: "#101722" });
      mk(root, "rect", { x: 504, y: 84, width: 292, height: 202, fill: "#1f2c42" });
      for (let i = 1; i < 10; i++) mk(root, "path", { d: `M${504 + i * 29} 84V286M504 ${84 + i * 20}H796`, stroke: "#2f4262", "stroke-width": 1 });
      mk(root, "path", { d: "M504 250 Q600 200 650 215 T796 150", stroke: "#46607f", "stroke-width": 5, fill: "none" });
      mk(root, "path", { d: "M560 84 Q580 180 640 286", stroke: "#3a7aa8", "stroke-width": 7, fill: "none", opacity: 0.6 });
      const route = [[520, 270], [585, 225], [650, 218], [705, 165], [780, 130]];
      mk(root, "path", { d: route.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" "), stroke: "#ffffff", "stroke-width": 2, "stroke-dasharray": "5 6", fill: "none", opacity: 0.35 });
      const dots = [[560, 140], [610, 250], [700, 120], [750, 230], [668, 176]].map((p, i) => ({ e: mk(root, "circle", { cx: p[0], cy: p[1], r: 5, fill: "#ff4d4d" }), i }));
      const carDot = mk(root, "circle", { r: 6, fill: "#ffffff" });
      const carRing = mk(root, "circle", { r: 10, fill: "none", stroke: "#ffffff", "stroke-width": 2 });
      const clk = clock(root, 1010, 130, 50, "#f1ead2", "#161b26", true);
      mk(root, "rect", { x: 860, y: 470, width: 400, height: 20, fill: "#2b2f3a" });
      mk(root, "rect", { x: 870, y: 490, width: 380, height: 130, fill: "#1e222c" });
      mk(root, "rect", { x: 900, y: 462, width: 120, height: 8, rx: 3, fill: "#11151d" });
      const mons = [880, 1010, 1140].map((x, i) => {
        mk(root, "rect", { x: x + 50, y: 414, width: 18, height: 50, fill: "#11151d" });
        mk(root, "rect", { x: x - 4, y: 326, width: 126, height: 92, rx: 5, fill: "#11151d" });
        const cid = `st-m${i}`;
        mk(mk(d, "clipPath", { id: cid }), "rect", { x, y: 330, width: 118, height: 84 });
        mk(root, "rect", { x, y: 330, width: 118, height: 84, fill: "#08130f" });
        const g = mk(root, "g", { "clip-path": `url(#${cid})` });
        mk(g, "rect", { x, y: 380, width: 118, height: 34, fill: "#0d2119" });
        mk(g, "rect", { x, y: 376, width: 118, height: 3, fill: "#2f5a47" });
        const car = mk(g, "g");
        mk(car, "rect", { x: 0, y: 0, width: 28, height: 8, rx: 3, fill: i === 1 ? "#f1f4f8" : "#7fa592" });
        mk(car, "rect", { x: 6, y: -6, width: 15, height: 7, rx: 2, fill: i === 1 ? "#f1f4f8" : "#7fa592" });
        mk(car, "circle", { cx: 26, cy: 4, r: 2, fill: "#ffe9a0" });
        const box = i === 1 ? mk(g, "rect", { width: 54, height: 30, fill: "none", stroke: "#ff4d4d", "stroke-width": 1.5, "stroke-dasharray": "4 3" }) : null;
        const scan = mk(g, "rect", { x, width: 118, height: 14, fill: "#7dffc0", opacity: 0.1 });
        mk(root, "rect", { x: x + 6, y: 336, width: 5, height: 5, rx: 2.5, fill: "#ff4d4d" });
        return { x, i, car, box, scan };
      });
      mk(root, "rect", { x: 60, y: 468, width: 390, height: 20, fill: "#2b2f3a" });
      mk(root, "rect", { x: 70, y: 488, width: 370, height: 70, fill: "#1e222c" });
      mk(root, "rect", { x: 372, y: 440, width: 24, height: 28, rx: 4, fill: "#e8e2d2" });
      mk(root, "path", { d: "M396 448 q12 0 12 10 q0 10 -12 10", stroke: "#e8e2d2", "stroke-width": 4, fill: "none" });
      const steam = [0, 1, 2].map((i) => mk(root, "path", { d: "M0 0 q6 -10 0 -20 q-6 -10 0 -20", stroke: "#dfe8f2", "stroke-width": 3, fill: "none", "stroke-linecap": "round" }));
      const rm = rng(6);
      const motes = Array.from({ length: 28 }, () => ({ e: mk(root, "circle", { r: f2(0.8 + rm() * 1.2), fill: "#fff" }), x: 340 + rm() * 560, y: 20 + rm() * 520, s: 4 + rm() * 8, ph: rm() * 6.28 }));
      return {
        update(t) {
          const fl = t % 7 > 6.8 ? 0.55 + 0.45 * Math.sin(t * 90) : 1;
          for (const b of beams) set(b, { opacity: f2(0.9 * fl + 0.1 * Math.sin(t * 2)) });
          cardEls.forEach((g, i) => set(g, { transform: `rotate(${f2(cards[i].rot + Math.sin(t * 0.9 + i * 1.7) * 0.9)} ${pins[i][0]} ${pins[i][1]})` }));
          for (const p of dots) set(p.e, { opacity: f2(0.25 + 0.75 * smooth(0.2, 0.8, 0.5 + 0.5 * Math.sin(t * 2.4 + p.i * 1.3))) });
          const [cx, cy] = along(route, t * 0.07 % 1);
          set(carDot, { cx: f2(cx), cy: f2(cy) });
          set(carRing, { cx: f2(cx), cy: f2(cy), r: f2(9 + 4 * (t * 1.3 % 1)), opacity: f2(1 - t * 1.3 % 1) });
          clk(t);
          for (const m of mons) {
            const sp = 18 + m.i * 9;
            const x = m.x - 40 + (t * sp + m.i * 50) % 190;
            const cy2 = m.i === 1 ? 394 : 398 + m.i * 2;
            set(m.car, { transform: `translate(${f2(x)} ${cy2}) scale(1.5)` });
            if (m.box) set(m.box, { x: f2(x - 6), y: cy2 - 16, opacity: f2(0.5 + 0.5 * Math.sin(t * 6)) });
            set(m.scan, { y: f2(326 + (t * 40 + m.i * 20) % 100), opacity: f2(0.08 + 0.05 * Math.sin(t * 30)) });
          }
          steam.forEach((s, i) => {
            const a = (t * 0.5 + i / 3) % 1;
            set(s, { transform: `translate(${f2(384 + Math.sin(a * 6 + i) * 4)} ${f2(438 - a * 26)}) scale(0.6)`, opacity: f2((1 - a) * 0.55) });
          });
          for (const m of motes) set(m.e, { cx: f2(m.x + Math.sin(t * 0.4 + m.ph) * 14), cy: f2(20 + (m.y - 20 + t * m.s) % 520), opacity: f2(0.15 + 0.2 * Math.sin(t + m.ph)) });
        }
      };
    }
  };

  // src/backgrounds/idaho/lab.ts
  var lab = {
    id: "dna-lab",
    name: "DNK laboratoriyasi",
    sceneNo: 4,
    build(root) {
      const d = mk(root, "defs");
      lin(d, "lb-wall", [[0, "#d3e3ed"], [1, "#a9c2d3"]]);
      lin(d, "lb-scr", [[0, "#0a1b31"], [1, "#12315a"]]);
      lin(d, "lb-beam", [[0, "#ffffff", 0.3], [1, "#ffffff", 0]]);
      mk(root, "rect", { width: W, height: H, fill: "url(#lb-wall)" });
      for (let x = 0; x < W; x += 160) mk(root, "rect", { x, y: 0, width: 2, height: 470, fill: "#9db6c7", opacity: 0.5 });
      mk(root, "rect", { y: 590, width: W, height: H - 590, fill: "#8ea5b8" });
      for (let y = 620; y < H; y += 34) mk(root, "rect", { y, width: W, height: 2, fill: "#7a93a8" });
      mk(root, "rect", { y: 470, width: W, height: 120, fill: "#243447" });
      for (let x = 0; x < W; x += 160) {
        mk(root, "rect", { x: x + 8, y: 480, width: 144, height: 100, rx: 4, fill: "#2d4157" });
        mk(root, "rect", { x: x + 60, y: 496, width: 40, height: 6, rx: 3, fill: "#8aa2b8" });
      }
      mk(root, "rect", { y: 440, width: W, height: 30, fill: "#e7eef3" });
      mk(root, "rect", { y: 466, width: W, height: 5, fill: "#b8c7d3" });
      const beams = [300, 720].map((x) => {
        mk(root, "rect", { x, y: 0, width: 260, height: 14, fill: "#ffffff" });
        return mk(root, "path", { d: `M${x} 14 L${x + 260} 14 L${x + 340} 440 L${x - 80} 440 Z`, fill: "url(#lb-beam)" });
      });
      mk(root, "rect", { x: 90, y: 60, width: 500, height: 270, rx: 10, fill: "#0e1522" });
      mk(root, "rect", { x: 102, y: 72, width: 476, height: 246, rx: 4, fill: "url(#lb-scr)" });
      mk(root, "rect", { x: 330, y: 330, width: 20, height: 40, fill: "#0e1522" });
      mk(root, "rect", { x: 300, y: 368, width: 80, height: 8, rx: 3, fill: "#0e1522" });
      const X0 = 135, X1 = 545, CY = 185, A = 58, N = 64, R = 28;
      const rungs = Array.from({ length: R }, (_, i) => mk(root, "line", { stroke: i % 2 ? "#ffd24a" : "#7cf5a0", "stroke-width": 3, "stroke-linecap": "round" }));
      const s1 = mk(root, "path", { fill: "none", stroke: "#46d2ff", "stroke-width": 5, "stroke-linecap": "round" });
      const s2 = mk(root, "path", { fill: "none", stroke: "#ff5ea8", "stroke-width": 5, "stroke-linecap": "round" });
      const barCols = ["#ffd24a", "#ff6b8a", "#5be0a2", "#59b8ff"];
      const rb = rng(3);
      const bars = Array.from({ length: 36 }, (_, i) => ({ e: mk(root, "rect", { x: 135 + i * 11.4, width: 7, fill: barCols[rb() * 4 | 0] }), ph: rb() * 6.28 }));
      mk(root, "rect", { x: 650, y: 60, width: 540, height: 270, rx: 10, fill: "#0e1522" });
      mk(root, "rect", { x: 662, y: 72, width: 516, height: 246, rx: 4, fill: "url(#lb-scr)" });
      mk(root, "rect", { x: 910, y: 330, width: 20, height: 40, fill: "#0e1522" });
      mk(root, "rect", { x: 880, y: 368, width: 80, height: 8, rx: 3, fill: "#0e1522" });
      const lv = [
        [[920, 100]],
        [[800, 155], [1040, 155]],
        [[740, 212], [860, 212], [980, 212], [1100, 212]],
        [710, 770, 830, 890, 950, 1010, 1070, 1130].map((x) => [x, 268])
      ];
      const gold = [[0, 0], [1, 1], [2, 2], [3, 5]];
      const edges = [];
      const nodes = [];
      for (let l = 1; l < 4; l++)
        lv[l].forEach((c, i) => {
          const p = lv[l - 1][i >> 1];
          const isG = gold[l][1] === i && gold[l - 1][1] === i >> 1;
          edges.push({ e: mk(root, "line", { x1: p[0], y1: p[1], x2: c[0], y2: c[1], stroke: isG ? "#ffd24a" : "#59b8ff", "stroke-width": isG ? 3.5 : 2 }), lvl: l, gold: isG });
        });
      lv.forEach(
        (row, l) => row.forEach((c, i) => nodes.push({ e: mk(root, "circle", { cx: c[0], cy: c[1], r: 11 - l * 1.5, fill: gold[l][1] === i ? "#ffd24a" : "#59b8ff" }), lvl: l, gold: gold[l][1] === i }))
      );
      const scan = mk(root, "rect", { x: 662, width: 516, height: 3, fill: "#7fe9ff", opacity: 0.2 });
      mk(root, "rect", { x: 128, y: 430, width: 76, height: 10, rx: 3, fill: "#34495e" });
      mk(root, "path", { d: "M180 432 V382 Q180 352 206 346", stroke: "#34495e", "stroke-width": 13, fill: "none", "stroke-linecap": "round" });
      mk(root, "rect", { x: 197, y: 322, width: 15, height: 50, rx: 3, fill: "#2c3e50", transform: "rotate(20 204 347)" });
      mk(root, "rect", { x: 150, y: 407, width: 52, height: 7, rx: 2, fill: "#9fb2c1" });
      mk(root, "rect", { x: 330, y: 374, width: 112, height: 66, rx: 8, fill: "#e2eaf0", stroke: "#9fb2c1", "stroke-width": 2 });
      mk(root, "circle", { cx: 386, cy: 402, r: 24, fill: "#16222f" });
      const rotor = mk(root, "g");
      for (let i = 0; i < 4; i++) mk(rotor, "rect", { x: 384, y: 382, width: 4, height: 20, fill: i % 2 ? "#ff5ea8" : "#46d2ff", transform: `rotate(${i * 90} 386 402)` });
      mk(root, "circle", { cx: 386, cy: 402, r: 4, fill: "#cfd9e2" });
      const led = mk(root, "circle", { cx: 425, cy: 384, r: 3.5, fill: "#5be0a2" });
      mk(root, "rect", { x: 518, y: 418, width: 164, height: 22, rx: 4, fill: "#2f4156" });
      const liq = ["#46d2ff", "#ff5ea8", "#ffd24a", "#7cf5a0", "#b58cff"];
      const bub = [];
      liq.forEach((c, i) => {
        const x = 532 + i * 30;
        mk(root, "rect", { x, y: 366, width: 16, height: 56, rx: 7, fill: "#e9f4fb", opacity: 0.55 });
        mk(root, "rect", { x: x + 1, y: 392, width: 14, height: 30, rx: 6, fill: c, opacity: 0.9 });
        for (let j = 0; j < 2; j++) bub.push({ e: mk(root, "circle", { r: 2, fill: "#fff" }), x: x + 8, ph: (i * 0.37 + j * 0.5) % 1, s: 0.5 + 0.1 * i });
      });
      mk(root, "rect", { x: 766, y: 430, width: 128, height: 10, rx: 3, fill: "#394b5e" });
      mk(root, "rect", { x: 776, y: 358, width: 108, height: 74, rx: 4, fill: "#0f1c2b" });
      mk(mk(d, "clipPath", { id: "lb-lap" }), "rect", { x: 782, y: 364, width: 96, height: 62 });
      const lap = mk(root, "g", { "clip-path": "url(#lb-lap)" });
      const lines = Array.from({ length: 7 }, (_, i) => ({ e: mk(lap, "rect", { x: 788, height: 3, rx: 1.5, fill: "#5be0a2", width: 30 + i * 37 % 50 }), i }));
      mk(root, "rect", { x: 960, y: 360, width: 220, height: 80, rx: 8, fill: "#cfd9e2", stroke: "#9fb2c1", "stroke-width": 2 });
      mk(root, "rect", { x: 975, y: 372, width: 104, height: 36, rx: 3, fill: "#0f1c2b" });
      const sb = Array.from({ length: 10 }, (_, i) => mk(root, "rect", { x: 981 + i * 10, width: 6, fill: "#59b8ff" }));
      const leds = Array.from({ length: 6 }, (_, i) => mk(root, "circle", { cx: 1105 + i * 12, cy: 382, r: 4, fill: i % 2 ? "#ffd24a" : "#5be0a2" }));
      mk(root, "rect", { x: 975, y: 418, width: 190, height: 12, rx: 3, fill: "#9fb2c1" });
      return {
        update(t, s) {
          for (const b of beams) set(b, { opacity: f2(0.85 + 0.1 * Math.sin(t * 2.1)) });
          const ph = t * 1.5;
          let d1 = "", d2 = "";
          for (let i = 0; i <= N; i++) {
            const x = X0 + (X1 - X0) * i / N;
            const a = i * 0.28 + ph;
            d1 += `${i ? "L" : "M"}${f2(x)} ${f2(CY + A * Math.sin(a))} `;
            d2 += `${i ? "L" : "M"}${f2(x)} ${f2(CY - A * Math.sin(a))} `;
          }
          set(s1, { d: d1 });
          set(s2, { d: d2 });
          rungs.forEach((e, j) => {
            const x = X0 + (X1 - X0) * (j + 0.5) / R;
            const a = (j + 0.5) * (N / R) * 0.28 + ph;
            set(e, { x1: f2(x), y1: f2(CY + A * Math.sin(a)), x2: f2(x), y2: f2(CY - A * Math.sin(a)), opacity: f2(0.3 + 0.7 * Math.abs(Math.cos(a))) });
          });
          for (const b of bars) {
            const h = 6 + 16 * (0.5 + 0.5 * Math.sin(t * 2.2 + b.ph));
            set(b.e, { y: f2(312 - h), height: f2(h), opacity: 0.85 });
          }
          const p = s?.treeGrowth ?? Math.min(1, t % 14 / 10);
          const sc = (l) => smooth(l / 4.2, (l + 0.9) / 4.2, p);
          for (const e of edges) set(e.e, { opacity: f2(sc(e.lvl)) });
          for (const n of nodes) {
            const pulse = n.gold && n.lvl === 3 && p > 0.9 ? 1 + 0.35 * Math.sin(t * 7) : 1;
            set(n.e, { opacity: f2(sc(n.lvl)), r: f2((11 - n.lvl * 1.5) * pulse) });
          }
          set(scan, { y: f2(72 + t * 60 % 243) });
          set(rotor, { transform: `rotate(${f2(t * 540)} 386 402)` });
          set(led, { opacity: f2(0.4 + 0.6 * (Math.sin(t * 6) > 0 ? 1 : 0.2)) });
          for (const b of bub) {
            const a = (t * b.s + b.ph) % 1;
            set(b.e, { cx: f2(b.x + Math.sin(a * 9 + b.ph * 6) * 3), cy: f2(416 - a * 46), opacity: f2(Math.sin(a * Math.PI) * 0.8) });
          }
          for (const l of lines) set(l.e, { y: f2(366 + (l.i * 9 + t * 12) % 60) });
          sb.forEach((e, i) => {
            const h = 6 + 22 * (0.5 + 0.5 * Math.sin(t * 3 + i * 0.9));
            set(e, { y: f2(404 - h), height: f2(h) });
          });
          leds.forEach((e, i) => set(e, { opacity: f2((Math.floor(t * 3) + i * 2) % 5 < 2 ? 1 : 0.2) }));
        }
      };
    }
  };

  // src/backgrounds/idaho/home.ts
  var home = {
    id: "pennsylvania-home",
    name: "Pensilvaniya uyi \xB7 qishki tong",
    sceneNo: 5,
    build(root) {
      const d = mk(root, "defs");
      lin(d, "pn-sky", [[0, "#46598a"], [0.55, "#9db0cc"], [1, "#f3c9a4"]]);
      lin(d, "pn-gnd", [[0, "#e9eff7"], [1, "#bccbe0"]]);
      rad(d, "pn-sun", [[0, "#fff0c2", 0.95], [0.25, "#ffd9a0", 0.5], [1, "#ffd9a0", 0]]);
      rad(d, "pn-win", [[0, "#ffd27a", 0.55], [1, "#ffd27a", 0]]);
      rad(d, "pn-red", [[0, "#ff3b3b", 0.85], [1, "#ff3b3b", 0]]);
      rad(d, "pn-blue", [[0, "#3b7bff", 0.85], [1, "#3b7bff", 0]]);
      mk(root, "rect", { width: W, height: H, fill: "url(#pn-sky)" });
      const sunG = mk(root, "circle", { cx: 230, r: 220, fill: "url(#pn-sun)" });
      const sun = mk(root, "circle", { cx: 230, r: 30, fill: "#fff3cf" });
      mk(root, "path", { d: "M0 470 Q200 380 420 440 T800 420 T1280 450 V520 H0 Z", fill: "#8497b8" });
      const rp = rng(12);
      let pines = "";
      for (let x = 10; x < W; x += 34 + rp() * 20) {
        const h = 40 + rp() * 44;
        pines += `M${f2(x - 16)} 500 L${f2(x)} ${f2(500 - h)} L${f2(x + 16)} 500 Z `;
      }
      mk(root, "path", { d: pines, fill: "#4f6485" });
      mk(root, "rect", { y: 495, width: W, height: H - 495, fill: "url(#pn-gnd)" });
      mk(root, "path", { d: `M0 560 Q320 520 700 560 T1280 545 V${H} H0 Z`, fill: "#f3f7fc", opacity: 0.8 });
      mk(root, "path", { d: "M760 520 L1000 520 L1200 720 L520 720 Z", fill: "#aebbd0", opacity: 0.55 });
      mk(root, "rect", { x: 760, y: 300, width: 410, height: 222, fill: "#a99f98" });
      mk(root, "path", { d: "M738 308 L965 198 L1192 308 Z", fill: "#3a3f4d" });
      mk(root, "path", { d: "M738 308 L965 198 L1192 308 L1176 308 L965 212 L754 308 Z", fill: "#f4f8fd" });
      mk(root, "rect", { x: 1085, y: 218, width: 34, height: 70, fill: "#7a4a3a" });
      mk(root, "rect", { x: 1080, y: 210, width: 44, height: 10, rx: 4, fill: "#f4f8fd" });
      const win = (x, y, w, h) => {
        const g = mk(root, "circle", { cx: x + w / 2, cy: y + h / 2, r: 80, fill: "url(#pn-win)" });
        mk(root, "rect", { x: x - 4, y: y - 4, width: w + 8, height: h + 8, fill: "#f4f8fd" });
        const f = mk(root, "rect", { x, y, width: w, height: h, fill: "#f0c366" });
        mk(root, "path", { d: `M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, stroke: "#6d5030", "stroke-width": 3 });
        return [g, f];
      };
      const wins = [win(790, 335, 62, 70), win(1070, 335, 62, 70), win(790, 438, 62, 62), win(1075, 438, 62, 62)];
      mk(root, "rect", { x: 925, y: 420, width: 80, height: 102, fill: "#5a3a2a" });
      mk(root, "rect", { x: 915, y: 522, width: 100, height: 10, fill: "#e5ecf5" });
      const porchG = mk(root, "circle", { cx: 912, cy: 445, r: 55, fill: "url(#pn-win)" });
      mk(root, "circle", { cx: 912, cy: 445, r: 5, fill: "#fff2c0" });
      mk(root, "rect", { x: 548, y: 548, width: 46, height: 62, rx: 5, fill: "#2f5a45" });
      mk(root, "rect", { x: 543, y: 540, width: 56, height: 12, rx: 4, fill: "#244636" });
      mk(root, "rect", { x: 566, y: 575, width: 10, height: 18, rx: 2, fill: "#244636" });
      mk(root, "rect", { x: 688, y: 520, width: 5, height: 50, fill: "#4a3a2e" });
      mk(root, "rect", { x: 676, y: 506, width: 30, height: 18, rx: 6, fill: "#3b4a63" });
      mk(root, "path", { d: "M28 640 V612 Q28 596 48 594 L98 590 L124 562 H238 L268 590 L300 596 Q316 600 316 616 V640 Z", fill: "#161c2a" });
      mk(root, "path", { d: "M132 568 H232 L256 592 H108 Z", fill: "#2c3a52" });
      mk(root, "rect", { x: 28, y: 610, width: 288, height: 14, fill: "#dfe5ee" });
      mk(root, "rect", { x: 138, y: 548, width: 40, height: 14, rx: 3, fill: "#c0392b" });
      mk(root, "rect", { x: 182, y: 548, width: 40, height: 14, rx: 3, fill: "#2d63d6" });
      for (const cx of [84, 262]) {
        mk(root, "circle", { cx, cy: 642, r: 20, fill: "#0a0d14" });
        mk(root, "circle", { cx, cy: 642, r: 8, fill: "#8a94a6" });
      }
      const gr = mk(root, "circle", { cx: 158, cy: 555, r: 140, fill: "url(#pn-red)" });
      const gb = mk(root, "circle", { cx: 202, cy: 555, r: 140, fill: "url(#pn-blue)" });
      const tL = tree(root, 70, 590, 150, 4, "#3b4560", 4);
      const tR = tree(root, 1230, 600, 130, 8, "#3b4560", 4);
      const smoke = Array.from({ length: 7 }, (_, i) => ({ e: mk(root, "circle", { fill: "#dfe6f0" }), i }));
      const s1 = snow(root, 90, 5, { r: [1, 2.4], v: [20, 50], sway: 12, wind: 10, color: "#ffffff", op: 0.95 });
      const s2 = snow(root, 40, 6, { r: [2.4, 4], v: [50, 90], sway: 20, wind: 16, color: "#ffffff", op: 0.8 });
      return {
        update(t, s) {
          const y = lerp(440, 352, smooth(0, 40, t));
          set(sun, { cy: f2(y) });
          set(sunG, { cy: f2(y) });
          wins.forEach(([g, f], i) => {
            const fl = 0.92 + 0.06 * Math.sin(t * 1.7 + i * 2);
            set(f, { opacity: f2(fl) });
            set(g, { opacity: f2(fl) });
          });
          set(porchG, { opacity: f2(0.8 + 0.2 * Math.sin(t * 4)) });
          set(tL, { transform: `rotate(${f2(Math.sin(t * 0.9) * 1.5)} 70 590)` });
          set(tR, { transform: `rotate(${f2(Math.sin(t * 0.7 + 2) * 1.3)} 1230 600)` });
          for (const p of smoke) {
            const a = (t * 0.22 + p.i / 7) % 1;
            set(p.e, { cx: f2(1102 + a * 55 + Math.sin(a * 5 + p.i) * 9), cy: f2(206 - a * 130), r: f2(7 + a * 24), opacity: f2((1 - a) * 0.5) });
          }
          s1(t);
          s2(t);
          const k = clamp(s?.sirens ?? 0);
          const ph = Math.floor(t * 4) % 2;
          set(gr, { opacity: f2(k * (ph ? 1 : 0.1)) });
          set(gb, { opacity: f2(k * (ph ? 0.1 : 1)) });
        }
      };
    }
  };

  // src/backgrounds/idaho/court.ts
  var FLAG_TOP = 110;
  var court = {
    id: "courtroom",
    name: "Sud zali",
    sceneNo: 6,
    build(root) {
      const d = mk(root, "defs");
      lin(d, "ct-wall", [[0, "#7a6554"], [1, "#5b483b"]]);
      lin(d, "ct-floor", [[0, "#1f2938"], [1, "#2d3a4f"]]);
      lin(d, "ct-shaft", [[0, "#ffe2a0", 0.34], [1, "#ffe2a0", 0]]);
      lin(d, "ct-win", [[0, "#9fc3ea"], [1, "#e8f0f9"]]);
      rad(d, "ct-lamp", [[0, "#ffd9a0", 0.6], [1, "#ffd9a0", 0]]);
      mk(root, "rect", { width: W, height: 720, fill: "url(#ct-wall)" });
      mk(root, "rect", { y: 330, width: W, height: 240, fill: "#3a281d" });
      for (let x = 0; x < W; x += 80) mk(root, "rect", { x: x + 6, y: 346, width: 68, height: 196, rx: 3, fill: "#47311f", stroke: "#2a1c14", "stroke-width": 2 });
      mk(root, "rect", { y: 326, width: W, height: 10, fill: "#2a1c14" });
      mk(root, "rect", { y: 560, width: W, height: 160, fill: "url(#ct-floor)" });
      for (let y = 590; y < 720; y += 30) mk(root, "rect", { y, width: W, height: 2, fill: "#3a4860", opacity: 0.6 });
      for (const x of [100, 1050]) {
        mk(root, "rect", { x, y: 90, width: 130, height: 250, rx: 60, fill: "#2a1c14" });
        mk(root, "rect", { x: x + 10, y: 100, width: 110, height: 240, rx: 52, fill: "url(#ct-win)" });
        mk(root, "path", { d: `M${x + 65} 100V340M${x + 10} 200H${x + 120}`, stroke: "#2a1c14", "stroke-width": 4 });
      }
      mk(root, "rect", { x: 575, y: 196, width: 130, height: 114, rx: 22, fill: "#2a2230" });
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) mk(root, "circle", { cx: 607 + i * 33, cy: 226 + j * 26, r: 2.5, fill: "#4a3d55" });
      mk(root, "rect", { x: 400, y: 296, width: 480, height: 22, rx: 3, fill: "#4f321f" });
      mk(root, "rect", { x: 410, y: 318, width: 460, height: 160, fill: "#5b3a26" });
      for (let i = 0; i < 3; i++) mk(root, "rect", { x: 428 + i * 150, y: 334, width: 130, height: 126, rx: 3, fill: "#4a2f1f", stroke: "#2f1d12", "stroke-width": 2 });
      mk(root, "rect", { x: 404, y: 476, width: 472, height: 12, fill: "#3b2616" });
      const seal = mk(root, "g");
      mk(seal, "circle", { cx: 640, cy: 132, r: 92, fill: "url(#ct-lamp)" });
      mk(seal, "circle", { cx: 640, cy: 132, r: 60, fill: "#c9a24b" });
      mk(seal, "circle", { cx: 640, cy: 132, r: 52, fill: "#3b2a3f" });
      let star = "";
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 - Math.PI / 2;
        const rr = i % 2 ? 13 : 30;
        star += `${i ? "L" : "M"}${f2(640 + Math.cos(a) * rr)} ${f2(132 + Math.sin(a) * rr)} `;
      }
      mk(seal, "path", { d: star + "Z", fill: "#e8c86a" });
      const clk = clock(root, 780, 112, 34, "#f4ecd6", "#2a1c14", true);
      mk(root, "rect", { x: 438, y: 284, width: 24, height: 12, rx: 3, fill: "#c9a24b" });
      mk(root, "rect", { x: 447, y: 246, width: 6, height: 40, fill: "#c9a24b" });
      const beam = mk(root, "g");
      mk(beam, "line", { x1: 406, y1: 246, x2: 494, y2: 246, stroke: "#c9a24b", "stroke-width": 4, "stroke-linecap": "round" });
      const pans = [406, 494].map((x) => {
        const g = mk(beam, "g");
        mk(g, "path", { d: `M${x} 246 L${x - 14} 274 M${x} 246 L${x + 14} 274`, stroke: "#c9a24b", "stroke-width": 1.5 });
        mk(g, "path", { d: `M${x - 18} 274 H${x + 18} Q${x} 290 ${x - 18} 274 Z`, fill: "#c9a24b" });
        return { g, x };
      });
      mk(root, "circle", { cx: 450, cy: 244, r: 5, fill: "#e8c86a" });
      const warp = (ox, dir, w, h, u, v, t) => [
        ox + dir * u * w * (1 - 0.04 * Math.sin(u * 5 - t * 3)),
        FLAG_TOP + v * h + Math.sin(u * 5 - t * 3.4 + v * 0.6) * 7 * u
      ];
      for (const x of [286, 994]) {
        mk(root, "rect", { x: x - 3, y: 96, width: 6, height: 464, fill: "#6a5a3a" });
        mk(root, "circle", { cx: x, cy: 92, r: 7, fill: "#e8c86a" });
      }
      const usW = 170, usH = 104;
      const stripes = Array.from({ length: 13 }, (_, i) => mk(root, "path", { fill: i % 2 ? "#f2f2f2" : "#b22234" }));
      const canton = mk(root, "path", { fill: "#3c3b6e" });
      const starsF = Array.from({ length: 16 }, () => mk(root, "circle", { r: 2.2, fill: "#fff" }));
      const stW = 150, stH = 100;
      const stateFlag = mk(root, "path", { fill: "#1f4aa0" });
      const stateSeal = mk(root, "circle", { r: 15, fill: "#e8c86a" });
      const stateSeal2 = mk(root, "circle", { r: 9, fill: "#7a5a2a" });
      const poly = (ox, dir, w, h, u0, u1, v0, v1, t) => {
        let top = "", bot = "";
        for (let i = 0; i <= 4; i++) {
          const u = lerp(u0, u1, i / 4);
          const a = warp(ox, dir, w, h, u, v0, t);
          const b = warp(ox, dir, w, h, u, v1, t);
          top += `${i ? "L" : "M"}${f2(a[0])} ${f2(a[1])} `;
          bot = `L${f2(b[0])} ${f2(b[1])} ` + bot;
        }
        return top + bot + "Z";
      };
      const lamps = [420, 640, 860].map((x, i) => {
        const g = mk(root, "g");
        mk(g, "line", { x1: x, y1: 0, x2: x, y2: 40, stroke: "#2a1c14", "stroke-width": 3 });
        const glow = mk(g, "circle", { cx: x, cy: 78, r: 130, fill: "url(#ct-lamp)" });
        mk(g, "path", { d: `M${x - 36} 70 L${x - 14} 40 L${x + 14} 40 L${x + 36} 70 Z`, fill: "#2b2a30" });
        mk(g, "circle", { cx: x, cy: 73, r: 8, fill: "#ffe6b0" });
        return { g, glow, x, i };
      });
      const shafts = [
        { top: [120, 220], bot: [290, 480] },
        { top: [1060, 1160], bot: [800, 990] }
      ];
      const shaftEls = shafts.map((s) => mk(root, "path", { d: `M${s.top[0]} 120 L${s.top[1]} 120 L${s.bot[1]} 600 L${s.bot[0]} 600 Z`, fill: "url(#ct-shaft)" }));
      const rm = rng(5);
      const motes = Array.from({ length: 34 }, (_, i) => ({ e: mk(root, "circle", { r: f2(0.9 + rm() * 1.3), fill: "#fff3cf" }), s: shafts[i % 2], v: rm(), u: rm(), sp: 0.01 + rm() * 0.02, ph: rm() * 6.28 }));
      for (const [x0, x1] of [[0, 560], [720, W]]) {
        mk(root, "rect", { x: x0, y: 540, width: x1 - x0, height: 10, fill: "#3a281d" });
        for (let x = x0 + 8; x < x1 - 8; x += 26) mk(root, "rect", { x, y: 550, width: 7, height: 56, fill: "#47311f" });
      }
      mk(root, "rect", { x: 552, y: 520, width: 16, height: 90, fill: "#2a1c14" });
      mk(root, "rect", { x: 712, y: 520, width: 16, height: 90, fill: "#2a1c14" });
      return {
        update(t) {
          clk(t);
          stripes.forEach((e, i) => set(e, { d: poly(290, 1, usW, usH, 0, 1, i / 13, (i + 1) / 13, t) }));
          set(canton, { d: poly(290, 1, usW, usH, 0, 0.42, 0, 7 / 13, t) });
          starsF.forEach((e, k) => {
            const c = k % 4, r = k / 4 | 0;
            const [x, y] = warp(290, 1, usW, usH, 0.06 + c * 0.1, 0.07 + r * 0.13, t);
            set(e, { cx: f2(x), cy: f2(y) });
          });
          set(stateFlag, { d: poly(990, -1, stW, stH, 0, 1, 0, 1, t + 1.3) });
          const [sx, sy] = warp(990, -1, stW, stH, 0.5, 0.5, t + 1.3);
          set(stateSeal, { cx: f2(sx), cy: f2(sy) });
          set(stateSeal2, { cx: f2(sx), cy: f2(sy) });
          for (const l of lamps) {
            set(l.g, { transform: `rotate(${f2(Math.sin(t * 0.7 + l.i * 1.4) * 1.2)} ${l.x} 0)` });
            set(l.glow, { opacity: f2(0.85 + 0.1 * Math.sin(t * 3 + l.i) + 0.05 * Math.sin(t * 17 + l.i * 3)) });
          }
          shaftEls.forEach((e, i) => set(e, { opacity: f2(0.8 + 0.2 * Math.sin(t * 0.6 + i * 2)) }));
          for (const m of motes) {
            const v = (m.v + t * m.sp) % 1;
            const u = 0.5 + 0.45 * Math.sin(m.u * 6.28 + t * 0.3 + m.ph);
            const x = lerp(lerp(m.s.top[0], m.s.bot[0], v), lerp(m.s.top[1], m.s.bot[1], v), u);
            set(m.e, { cx: f2(x), cy: f2(lerp(120, 600, v)), opacity: f2(0.45 * Math.sin(v * Math.PI) * (0.7 + 0.3 * Math.sin(t * 2 + m.ph))) });
          }
          const a = Math.sin(t * 0.7) * 4;
          set(beam, { transform: `rotate(${f2(a)} 450 246)` });
          for (const p of pans) set(p.g, { transform: `rotate(${f2(-a)} ${p.x} 246)` });
          set(seal, { opacity: f2(0.95 + 0.05 * Math.sin(t * 1.5)) });
        }
      };
    }
  };

  // src/characters/studentGirl.ts
  var PIVOTS = {
    root: [0, 0],
    hairBack: [0, -138],
    legL: [-14, 0],
    shinL: [0, 95],
    footL: [0, 95],
    legR: [14, 0],
    shinR: [0, 95],
    footR: [0, 95],
    torso: [0, 0],
    armL: [-20, -112],
    forearmL: [0, 72],
    wristL: [0, 68],
    armR: [20, -112],
    forearmR: [0, 72],
    wristR: [0, 68],
    head: [0, -138],
    jaw: [0, 0]
  };
  var REST = {
    root: 0,
    rootX: 0,
    rootY: 0,
    hairBack: 0,
    legL: 0,
    shinL: 0,
    footL: 0,
    legR: 0,
    shinR: 0,
    footR: 0,
    torso: 0,
    armL: 0,
    forearmL: 0,
    wristL: 0,
    armR: 0,
    forearmR: 0,
    wristR: 0,
    head: 0,
    jaw: 0,
    mouth: 2,
    laptop: true,
    coffee: true
  };
  var preset = (patch) => ({ ...REST, ...patch });
  var STUDENT_GIRL_PRESET_POSES = {
    stand: preset({
      head: 0,
      torso: 0,
      armL: 14,
      forearmL: -22,
      wristL: 10,
      armR: -16,
      forearmR: -24,
      wristR: -10,
      legL: 4,
      shinL: 2,
      footL: -3,
      legR: -4,
      shinR: 2,
      footR: 3,
      mouth: 2
    }),
    wave: preset({
      head: 4,
      torso: -3,
      armL: 14,
      forearmL: -18,
      wristL: 10,
      armR: -130,
      forearmR: -48,
      wristR: 20,
      legL: 4,
      shinL: 2,
      legR: -4,
      shinR: 2,
      mouth: 8
    }),
    study: preset({
      head: 14,
      torso: 8,
      armL: -68,
      forearmL: -52,
      wristL: 15,
      armR: -62,
      forearmR: -54,
      wristR: 15,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 3
    }),
    coffee: preset({
      head: -4,
      torso: 2,
      armL: 16,
      forearmL: -20,
      wristL: 10,
      armR: -95,
      forearmR: -80,
      wristR: 25,
      legL: 4,
      shinL: 2,
      legR: -4,
      shinR: 2,
      mouth: 6
    }),
    walk: preset({
      rootX: 6,
      head: -2,
      torso: 5,
      armL: 24,
      forearmL: 14,
      wristL: 0,
      armR: -26,
      forearmR: -15,
      wristR: 10,
      legL: -24,
      shinL: 14,
      footL: 10,
      legR: 24,
      shinR: 22,
      footR: -8,
      mouth: 4
    }),
    think: preset({
      head: -8,
      torso: 4,
      armL: 16,
      forearmL: -24,
      wristL: 10,
      armR: -95,
      forearmR: -105,
      wristR: 40,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 2
    }),
    sit: preset({
      rootY: 46,
      head: -2,
      torso: 8,
      armL: -55,
      forearmL: -45,
      wristL: 15,
      armR: -50,
      forearmR: -45,
      wristR: 15,
      legL: -60,
      shinL: 80,
      footL: -10,
      legR: -40,
      shinR: 85,
      footR: -15,
      mouth: 7
    })
  };
  function safePrefix(prefix) {
    if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
      throw new Error("StudentGirl idPrefix must start with a letter/underscore and contain only valid characters.");
    }
    return prefix;
  }
  function getStudentGirlMarkup(idPrefix = "sg_") {
    const p = safePrefix(idPrefix);
    const paint = (name) => `url(#${p}${name})`;
    const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
    const linear = (name, colors, x2 = 1, y2 = 1) => `<linearGradient id="${p}${name}" x1="0" y1="0" x2="${x2}" y2="${y2}">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
    const joint = (name, body) => {
      const [x, y] = PIVOTS[name];
      return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
    };
    const sneaker = (side) => `<g transform="scale(${side}, 1)">
    <!-- Asosiy krossovka tanasi -->
    ${path("M-13 -6 L8 -6 Q12 -2 22 4 Q28 8 27 15 L-14 15 Q-16 6 -13 -6 Z", "#ffffff", 'stroke="#cbd5e1" stroke-width="1.2"')}
    <!-- Pushti dizayn chizig'i -->
    ${path("M-6 1 Q5 3 17 -1", "none", 'stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"')}
    <!-- Qalin platforma taglik (Sole) -->
    ${path("M-15 13 L28 13 L27 18 L-15 18 Z", "#f1f5f9", 'stroke="#94a3b8" stroke-width="1"')}
    <line x1="-15" y1="15" x2="28" y2="15" stroke="#cbd5e1" stroke-width="0.8"/>
    <!-- Bog'ichlar (Shoelaces) -->
    ${path("M-2 -3 L4 1 M2 -3 L8 1", "none", 'stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"')}
  </g>`;
    const leg = (s) => joint(`leg${s}`, `
    <!-- Son (Thigh) \u2014 y=-10 dan 99 gacha to'liq qamrab oladi -->
    ${path("M-14 -10 Q0 -16 14 -10 L12 45 L10 99 Q0 104 -10 99 L-13 45 Z", paint("jeans"), 'stroke="#1d4ed8" stroke-width="1.4"')}
    <!-- Jins vertikal yorug'lik chizig'i -->
    ${path("M-1 0 L-1 95", "none", 'stroke="#93c5fd" stroke-width="1" opacity="0.6"')}
    <!-- Tizza bo'g'ini qoplamasi (Hech qanday teshik/bo'shliq bo'lmaydi) -->
    <circle cx="0" cy="95" r="9.5" fill="${paint("jeans")}" stroke="#1d4ed8" stroke-width="1"/>
    ${joint(`shin${s}`, `
      <!-- Boldir (Shin) \u2014 pivot 95 da, y=-6 dan 95 gacha to'liq -->
      ${path("M-9.5 -6 Q0 -10 9.5 -6 L8.5 50 L9.5 95 L-9.5 95 L-8.5 50 Z", paint("jeans"), 'stroke="#1d4ed8" stroke-width="1.3"')}
      ${path("M0 0 L0 90", "none", 'stroke="#93c5fd" stroke-width="0.9" opacity="0.6"')}
      <!-- To'piq -->
      <circle cx="0" cy="95" r="7.5" fill="${paint("jeans")}" stroke="#1d4ed8" stroke-width="0.8"/>
      ${joint(`foot${s}`, sneaker(s === "L" ? -1 : 1))}
    `)}
  `);
    const laptopProp = `<g transform="translate(0, 10)">
    <!-- Ekran qopqog'i -->
    ${path("M-18 -22 L18 -22 L16 3 L-16 3 Z", paint("silver"), 'stroke="#334155" stroke-width="1.3"')}
    <!-- Ekran oynasi -->
    <rect x="-15" y="-19" width="30" height="19" rx="1.5" fill="#0f172a"/>
    <!-- Ekrandagi rangli kod chiziqlari -->
    <rect x="-12" y="-16" width="20" height="2.5" rx="1" fill="#38bdf8"/>
    <rect x="-12" y="-11" width="14" height="2" rx="1" fill="#f472b6" opacity="0.85"/>
    <rect x="-12" y="-7" width="17" height="2" rx="1" fill="#a78bfa" opacity="0.85"/>
    <!-- Klaviatura paneli -->
    ${path("M-17 3 L17 3 L20 16 L-20 16 Z", "#475569", 'stroke="#1e293b" stroke-width="1.2"')}
    <rect x="-13" y="6" width="26" height="5" rx="1" fill="#1e293b"/>
    <rect x="-5" y="12" width="10" height="3" rx="0.8" fill="#334155"/>
  </g>`;
    const coffeeProp = `<g transform="translate(0, 10)">
    <!-- Stakan qopqog'i -->
    ${path("M-9 -16 L9 -16 L8 -12 L-8 -12 Z", "#ffffff", 'stroke="#94a3b8" stroke-width="1"')}
    <rect x="-3" y="-19" width="6" height="4" rx="1" fill="#e2e8f0"/>
    <!-- Stakan korpusi -->
    ${path("M-8 -12 L8 -12 L6 20 L-6 20 Z", paint("pinkCup"), 'stroke="#be185d" stroke-width="1.3"')}
    <!-- Qog'oz ushlagich (Sleeve) -->
    ${path("M-7.5 -3 L7.5 -3 L6.8 11 L-6.8 11 Z", "#fdf2f8", 'stroke="#f472b6" stroke-width="1"')}
    <!-- Qizil yurakcha -->
    ${path("M-2.5 3 C-2.5 1 -1 0 0 2 C1 0 2.5 1 2.5 3 C2.5 5 0 7 0 7 C0 7 -2.5 5 -2.5 3 Z", "#db2777")}
  </g>`;
    const arm = (s) => joint(`arm${s}`, `
    <!-- Yelka qismi (Hoodie yengi) -->
    ${path("M-11 -2 Q0 -10 11 -2 L12 40 L10 74 L-10 74 L-12 40 Z", paint("hoodie"), 'stroke="#be185d" stroke-width="1.4"')}
    <!-- Yelka burmasi -->
    ${path("M-8 0 Q0 -6 8 0", "none", 'stroke="#fbcfe8" stroke-width="1.2" opacity="0.8"')}
    ${joint(`forearm${s}`, `
      <!-- Bilak (Forearm) -->
      ${path("M-10 -4 Q0 -8 10 -4 L9 35 L8 65 L-8 65 L-9 35 Z", paint("hoodie"), 'stroke="#be185d" stroke-width="1.3"')}
      <!-- Qalin elastik manjet -->
      <rect x="-9.5" y="58" width="19" height="10" rx="3" fill="#ec4899" stroke="#be185d" stroke-width="1.2"/>
      <line x1="-8" y1="63" x2="8" y2="63" stroke="#fbcfe8" stroke-width="0.8"/>
      ${joint(`wrist${s}`, `
        <!-- Nozik qizbola kafti -->
        <ellipse cx="0" cy="8" rx="6" ry="7" fill="${paint("skin")}" stroke="#ea580c" stroke-width="1"/>
        ${s === "L" ? laptopProp : coffeeProp}
      `)}
    `)}
  `);
    const eye = (side) => `<g transform="translate(${side * 9}, -30)">
    <!-- Oq sklera -->
    <ellipse cx="0" cy="0" rx="5.8" ry="6.8" fill="#ffffff" stroke="#334155" stroke-width="1.1"/>
    <!-- Moviy ko'z qorachig'i -->
    <ellipse cx="${side * 0.4}" cy="0.2" rx="4" ry="5.2" fill="${paint("eyeBlue")}"/>
    <ellipse cx="${side * 0.4}" cy="0.4" rx="2.8" ry="3.8" fill="#082f49"/>
    <!-- Chaqnoq nurlar -->
    <circle cx="-1.6" cy="-2.4" r="1.7" fill="#ffffff"/>
    <circle cx="2" cy="1.6" r="0.9" fill="#ffffff"/>
    <!-- Qalin qora yuqori kiprik -->
    ${path("M-7 -4.5 Q0 -8.5 7 -4.5", "none", 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
    <!-- Yon kipriklar -->
    <line x1="${side * 6}" y1="-4" x2="${side * 8}" y2="-7" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="${side * 4}" y1="-6" x2="${side * 5.5}" y2="-9" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>
  </g>`;
    return joint("root", `
  <defs>
    <!-- Pushti kofta (Soft Pink Hoodie) gradienti -->
    ${linear("hoodie", ["#fdf2f8", "#fbcfe8", "#f472b6", "#db2777"])}
    <!-- Ko'm-ko'k jins (Blue Denim) gradienti -->
    ${linear("jeans", ["#1d4ed8", "#2563eb", "#3b82f6", "#1e40af"], 1, 0)}
    <!-- Ipakdek och oltin soch gradienti -->
    ${linear("hair", ["#fef9c3", "#fde047", "#eab308", "#ca8a04"], 0.3, 1)}
    ${linear("hairShadow", ["#eab308", "#ca8a04", "#a16207", "#78350f"], 0.3, 1)}
    <!-- Qiz bola mayin yuzi (Fair Soft Rosy Skin) -->
    ${linear("skin", ["#fff7ed", "#ffedd5", "#fed7aa"], 1, 0)}
    <!-- Ko'z moviyligi -->
    ${linear("eyeBlue", ["#38bdf8", "#0284c7", "#0369a1"])}
    <!-- Noutbuk kumush rangi -->
    ${linear("silver", ["#f8fafc", "#cbd5e1", "#64748b"])}
    <!-- Kofe stakani pushti -->
    ${linear("pinkCup", ["#fdf2f8", "#f472b6", "#be185d"])}
  </defs>

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
       1. ORQA UZUN SOCH (HAIRBACK \u2014 BUTUNLAY GAVDA VA BO'YIN ORQASIDA)
       Pivot [0, -138] da, y=0 dan boshlab pastga (+Y) 160px tushadi!
       Hech qachon yuqoriga uchmaydi va iyak ostiga soqol bo'lmaydi!
       \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  ${joint("hairBack", `
    <!-- Orqa chuqur soya qatlami -->
    ${path("M-24 -40 C-44 10 -46 60 -38 110 C-32 145 -20 165 -12 170 C-8 155 -14 125 -20 85 C-25 45 -22 5 -14 -30 Z", paint("hairShadow"), 'stroke="#92400e" stroke-width="1"')}
    ${path("M24 -40 C44 10 46 60 38 110 C32 145 20 165 12 170 C8 155 14 125 20 85 C25 45 22 5 14 -30 Z", paint("hairShadow"), 'stroke="#92400e" stroke-width="1"')}
    <!-- Markaziy asosiy qalin soch to'lqini -->
    ${path("M-30 -35 C-36 30 -30 95 -18 145 C-10 162 0 165 10 162 C20 145 26 95 30 35 C26 -35 18 -55 0 -58 C-18 -55 -26 -35 -30 -35 Z", paint("hair"), 'stroke="#b45309" stroke-width="1.2"')}
    <!-- Soch tolalari va jilvasi (Highlights) -->
    ${path("M-18 20 C-24 70 -20 120 -10 150", "none", 'stroke="#fef08a" stroke-width="1.5" opacity="0.6" stroke-linecap="round"')}
    ${path("M18 20 C24 70 20 120 10 150", "none", 'stroke="#fef08a" stroke-width="1.5" opacity="0.6" stroke-linecap="round"')}
    ${path("M0 10 C-2 65 0 120 2 155", "none", 'stroke="#fef08a" stroke-width="1.8" opacity="0.5" stroke-linecap="round"')}
  `)}

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
       2. OYOQLAR (TO'LIQ BIRLASHTIRILGAN, BO'SHLIQLARSIZ)
       \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  ${leg("L")}${leg("R")}

  <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
       3. TORSO (PUSHTI HOODIE \u2014 OYOQLARNING TEPASINI QOPLAYDI)
       \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
  ${joint("torso", `
    <!-- Asosiy kofta tanasi \u2014 pastki chegarasi y=12 da, shuning uchun jins bilan 0 uzilish! -->
    ${path("M-24 -118 Q0 -125 24 -118 L28 -105 L24 -45 L22 12 Q11 18 0 14 Q-11 18 -22 12 L-24 -45 L-28 -105 Z", paint("hoodie"), 'stroke="#be185d" stroke-width="1.6"')}
    <!-- Kofta quyi etagi (Elastic waistband) -->
    ${path("M-22 2 L22 2 L21 13 L-21 13 Z", "#ec4899", 'stroke="#be185d" stroke-width="1.2"')}
    <line x1="-18" y1="7" x2="18" y2="7" stroke="#db2777" stroke-width="0.8"/>

    <!-- Kangaroo old cho'ntagi -->
    ${path("M-15 -52 Q0 -56 15 -52 L12 -20 L-12 -20 Z", "#f472b6", 'stroke="#db2777" stroke-width="1.4" opacity="0.85"')}
    ${path("M-13 -20 L13 -20", "none", 'stroke="#be185d" stroke-width="1"')}

    <!-- Kapyushon yoqasi (Draped hood around neck) -->
    ${path("M-21 -118 Q0 -104 21 -118 Q14 -94 0 -92 Q-14 -94 -21 -118 Z", "#fbcfe8", 'stroke="#db2777" stroke-width="1.4"')}

    <!-- Oq kapyushon iplari (White hood drawstrings) -->
    <path d="M-6 -96 L-7 -58" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="-8.5" y="-58" width="3" height="5" rx="1" fill="#cbd5e1"/>
    <path d="M6 -96 L7 -62" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="5.5" y="-62" width="3" height="5" rx="1" fill="#cbd5e1"/>

    <!-- Qo'llar (Torso ichida o'rnatilgan) -->
    ${arm("L")}${arm("R")}

    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
         4. BOSH VA HARAKATLANUVCHI JAG' (HEAD & JAW)
         \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
    ${joint("head", `
      <!-- Nozik bo'yin (Clean neck \u2014 hech qanday soqolsiz, toza teri) -->
      ${path("M-7 -8 L-7 18 Q0 24 7 18 L7 -8 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.1"')}

      <!-- Nafis, chiroyli oval yuz -->
      ${path("M-20 -44 C-22 -62 0 -63 20 -44 C24 -24 20 -4 12 1 Q0 8 -12 1 C-20 -4 -24 -24 -20 -44 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.5"')}

      <!-- Quloqlar va yoqimli marvarid sirg'alar -->
      <ellipse cx="-21" cy="-26" rx="3" ry="5.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="-21" cy="-20" r="2.2" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>

      <ellipse cx="21" cy="-26" rx="3" ry="5.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="21" cy="-20" r="2.2" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>

      <!-- Nozik qoshlar -->
      ${path("M-15 -41 Q-8 -46 -2 -42", "none", 'stroke="#92400e" stroke-width="1.8" stroke-linecap="round"')}
      ${path("M2 -42 Q8 -46 15 -41", "none", 'stroke="#92400e" stroke-width="1.8" stroke-linecap="round"')}

      <!-- Katta, porloq ko'zlar -->
      ${eye(-1)}${eye(1)}

      <!-- Mayin pushti yonoqlar (Rosy blush) -->
      <ellipse cx="-14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>
      <ellipse cx="14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>

      <!-- Jajji yoqimli burun -->
      ${path("M0 -25 Q1.2 -21 0 -19", "none", 'stroke="#ea580c" stroke-width="1.2" stroke-linecap="round"')}

      <!-- STATSIONAR OG'IZ BO'SHLIG'I (Yuqori lab ostidagi bo'shliq, tish va til) -->
      <!-- Qorong'i ochiladigan og'iz bo'shlig'i -->
      ${path("M-9 -12 Q0 -16 9 -12 L8 0 Q0 8 -8 0 Z", "#4c0519")}
      <!-- Yuqori oppoq tishlar -->
      ${path("M-7 -11 Q0 -7 7 -11 L6 -6 Q0 -3 -6 -6 Z", "#ffffff")}
      <!-- Qizg'ish tilcha -->
      ${path("M-5 1 Q0 -2 5 1 Q3 5 0 5 Q-3 5 -5 1 Z", "#fb7185")}
      <!-- Yuqori lab (Stationary) -->
      ${path("M-9 -12 Q-5 -9 0 -10 Q5 -9 9 -12 Q5 -8 0 -8 Q-5 -8 -9 -12 Z", "#f43f5e")}

      <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
           HARAKATLANUVCHI JAG' (JAW) \u2014 LIP-SYNC SHU YERDA ISHLAYDI!
           Gapirganda yoki mouth o'zgarganda pastga siljiydi!
           \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
      ${joint("jaw", `
        <!-- Pastki iyak (Chin \u2014 toza terida, hech qanday soqolsiz!) -->
        ${path("M-12 -6 Q-10 4 -5 8 Q0 12 5 8 Q10 4 12 -6 L8 -2 Q0 5 -8 -2 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1"')}
        <!-- Pastki oppoq tishlar (og'iz katta ochilganda ko'rinadi) -->
        ${path("M-6 -2 Q0 2 6 -2 L5 1 Q0 4 -5 1 Z", "#ffffff")}
        <!-- Pastki nafis lab -->
        ${path("M-9 -6 Q0 0 9 -6 Q0 4 -9 -6 Z", "#f43f5e")}
        <!-- Lab markaziy chizig'i -->
        ${path("M-7 -6 Q0 -2 7 -6", "none", 'stroke="#be185d" stroke-width="1.1"')}
      `)}

      <!-- \u2500\u2500 OLD SOCH VA KOKILLAR (FRONT HAIR \u2014 YUZNI GO'ZAL O'RAYDI) \u2500\u2500 -->
      <!-- Peshona usti asosiy sochi -->
      ${path("M-22 -35 C-26 -58 -10 -67 0 -67 C10 -67 26 -58 22 -35 C18 -46 10 -52 0 -51 C-10 -52 -18 -46 -22 -35 Z", paint("hair"), 'stroke="#b45309" stroke-width="1.5"')}
      <!-- Peshona yaltirashi -->
      ${path("M-12 -58 C-4 -62 4 -62 12 -58 C6 -60 -6 -60 -12 -58 Z", "#ffffff", 'opacity="0.6"')}
      <!-- Nozik peshona kokillari (Cute wispy bangs) -->
      ${path("M-13 -48 Q-6 -40 0 -45 Q6 -40 13 -48", "none", 'stroke="#fde047" stroke-width="2.2" stroke-linecap="round"')}

      <!-- Chap tomondagi nozik soch tolasi (Faqat yonoq chekkasida, yelkaga tushadi!) -->
      ${path("M-21 -34 C-25 -15 -23 5 -20 22 C-18 26 -19 12 -19 -15", paint("hair"), 'stroke="#b45309" stroke-width="1"')}

      <!-- O'ng tomondagi nozik soch tolasi -->
      ${path("M21 -34 C25 -15 23 5 20 22 C18 26 19 12 19 -15", paint("hair"), 'stroke="#b45309" stroke-width="1"')}
    `)}
  `)}
  `);
  }
  function applyStudentGirlPose(element, poseOrPrefix, prefixOrPose) {
    let p = "sg_";
    let pose = {};
    if (typeof poseOrPrefix === "string") {
      p = poseOrPrefix;
      pose = prefixOrPose || {};
    } else {
      pose = poseOrPrefix || {};
      if (typeof prefixOrPose === "string") {
        p = prefixOrPose;
      }
    }
    const rootEl = element.querySelector(`#${p}root`);
    if (rootEl) {
      const rx = pose.rootX ?? pose.hx ?? 0;
      const ry = pose.rootY ?? pose.hy ?? 0;
      const rot = pose.root ?? pose.rootRot ?? 0;
      rootEl.setAttribute("transform", `translate(${rx}, ${ry}) rotate(${rot})`);
    }
    for (const [name, [px, py]] of Object.entries(PIVOTS)) {
      if (name === "root") continue;
      const el = element.querySelector(`#${p}${name}`);
      if (el) {
        if (name === "jaw") {
          const rawMouth = pose.mouth ?? (pose.jaw !== void 0 ? pose.jaw / 2 : 2);
          const dropY = Math.min(10, Math.max(0, (rawMouth - 2) * 0.8));
          const rotJaw = Math.min(6, Math.max(0, (rawMouth - 2) * 0.4));
          el.setAttribute("transform", `translate(${px}, ${py + dropY}) rotate(${rotJaw})`);
        } else if (name === "hairBack") {
          const headRot = pose.head ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${headRot * 0.6})`);
        } else {
          const angle = pose[name] ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${angle})`);
        }
      }
    }
  }

  // src/characters/studentGirl2.ts
  var PIVOTS2 = {
    root: [0, 0],
    hairBack: [0, -138],
    legL: [-14, 0],
    shinL: [0, 95],
    footL: [0, 95],
    legR: [14, 0],
    shinR: [0, 95],
    footR: [0, 95],
    torso: [0, 0],
    armL: [-20, -112],
    forearmL: [0, 72],
    wristL: [0, 68],
    armR: [20, -112],
    forearmR: [0, 72],
    wristR: [0, 68],
    head: [0, -138],
    jaw: [0, 0]
  };
  var REST2 = {
    root: 0,
    rootX: 0,
    rootY: 0,
    hairBack: 0,
    legL: 0,
    shinL: 0,
    footL: 0,
    legR: 0,
    shinR: 0,
    footR: 0,
    torso: 0,
    armL: 0,
    forearmL: 0,
    wristL: 0,
    armR: 0,
    forearmR: 0,
    wristR: 0,
    head: 0,
    jaw: 0,
    mouth: 2
  };
  var preset2 = (patch) => ({ ...REST2, ...patch });
  var STUDENT_GIRL_2_PRESET_POSES = {
    stand: preset2({
      head: 0,
      torso: 0,
      armL: 14,
      forearmL: -22,
      wristL: 10,
      armR: -16,
      forearmR: -24,
      wristR: -10,
      legL: 4,
      shinL: 2,
      footL: -3,
      legR: -4,
      shinR: 2,
      footR: 3,
      mouth: 2
    }),
    wave: preset2({
      head: 4,
      torso: -3,
      armL: 14,
      forearmL: -18,
      wristL: 10,
      armR: -130,
      forearmR: -48,
      wristR: 20,
      legL: 4,
      shinL: 2,
      legR: -4,
      shinR: 2,
      mouth: 8
    }),
    study: preset2({
      head: 14,
      torso: 8,
      armL: -68,
      forearmL: -52,
      wristL: 15,
      armR: -62,
      forearmR: -54,
      wristR: 15,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 3
    }),
    walk: preset2({
      rootX: 6,
      head: -2,
      torso: 5,
      armL: 24,
      forearmL: 14,
      wristL: 0,
      armR: -26,
      forearmR: -15,
      wristR: 10,
      legL: -24,
      shinL: 14,
      footL: 10,
      legR: 24,
      shinR: 22,
      footR: -8,
      mouth: 4
    }),
    think: preset2({
      head: -8,
      torso: 4,
      armL: 16,
      forearmL: -24,
      wristL: 10,
      armR: -95,
      forearmR: -105,
      wristR: 40,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 2
    }),
    sit: preset2({
      rootY: 46,
      head: -2,
      torso: 8,
      armL: -55,
      forearmL: -45,
      wristL: 15,
      armR: -50,
      forearmR: -45,
      wristR: 15,
      legL: -60,
      shinL: 80,
      footL: -10,
      legR: -40,
      shinR: 85,
      footR: -15,
      mouth: 7
    })
  };
  function safePrefix2(prefix) {
    if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
      throw new Error("StudentGirl2 idPrefix must start with a letter/underscore.");
    }
    return prefix;
  }
  function getStudentGirl2Markup(idPrefix = "sg2_") {
    const p = safePrefix2(idPrefix);
    const paint = (name) => `url(#${p}${name})`;
    const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
    const linear = (name, colors, x2 = 1, y2 = 1) => `<linearGradient id="${p}${name}" x1="0" y1="0" x2="${x2}" y2="${y2}">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
    const joint = (name, body) => {
      const [x, y] = PIVOTS2[name];
      return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
    };
    const shoe = (side) => `<g transform="scale(${side}, 1)">
    ${path("M-13 -6 L8 -6 Q12 -2 22 4 Q28 8 27 15 L-14 15 Q-16 6 -13 -6 Z", "#1e293b", 'stroke="#0f172a" stroke-width="1.2"')}
    ${path("M-6 1 Q5 3 17 -1", "none", 'stroke="#10b981" stroke-width="2.5" stroke-linecap="round"')}
    ${path("M-15 13 L28 13 L27 18 L-15 18 Z", "#334155", 'stroke="#0f172a" stroke-width="1"')}
    <line x1="-15" y1="15" x2="28" y2="15" stroke="#475569" stroke-width="0.8"/>
  </g>`;
    const leg = (s) => joint(`leg${s}`, `
    ${path("M-14 -10 Q0 -16 14 -10 L12 45 L10 99 Q0 104 -10 99 L-13 45 Z", paint("pants"), 'stroke="#1e293b" stroke-width="1.4"')}
    ${path("M-1 0 L-1 95", "none", 'stroke="#64748b" stroke-width="1" opacity="0.6"')}
    <circle cx="0" cy="95" r="9.5" fill="${paint("pants")}" stroke="#1e293b" stroke-width="1"/>
    ${joint(`shin${s}`, `
      ${path("M-9.5 -6 Q0 -10 9.5 -6 L8.5 50 L9.5 95 L-9.5 95 L-8.5 50 Z", paint("pants"), 'stroke="#1e293b" stroke-width="1.3"')}
      ${path("M0 0 L0 90", "none", 'stroke="#64748b" stroke-width="0.9" opacity="0.6"')}
      <circle cx="0" cy="95" r="7.5" fill="${paint("pants")}" stroke="#1e293b" stroke-width="0.8"/>
      ${joint(`foot${s}`, shoe(s === "L" ? -1 : 1))}
    `)}
  `);
    const booksProp = `<g transform="translate(0, 10)">
    <rect x="-16" y="-18" width="32" height="24" rx="2" fill="#047857" stroke="#064e3b" stroke-width="1.2"/>
    <rect x="-14" y="-16" width="28" height="20" rx="1.5" fill="#059669"/>
    <line x1="-16" y1="-8" x2="16" y2="-8" stroke="#fef08a" stroke-width="1.5"/>
    <rect x="-15" y="6" width="30" height="14" rx="2" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1.2"/>
    <line x1="-15" y1="12" x2="15" y2="12" stroke="#fef08a" stroke-width="1.5"/>
  </g>`;
    const tabletProp = `<g transform="translate(0, 10)">
    <rect x="-12" y="-18" width="24" height="34" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="-10" y="-16" width="20" height="30" rx="2" fill="#0284c7"/>
    <circle cx="0" cy="11" r="1.5" fill="#e2e8f0"/>
  </g>`;
    const arm = (s) => joint(`arm${s}`, `
    ${path("M-11 -2 Q0 -10 11 -2 L12 40 L10 74 L-10 74 L-12 40 Z", paint("sweater"), 'stroke="#064e3b" stroke-width="1.4"')}
    ${path("M-8 0 Q0 -6 8 0", "none", 'stroke="#6ee7b7" stroke-width="1.2" opacity="0.8"')}
    ${joint(`forearm${s}`, `
      ${path("M-10 -4 Q0 -8 10 -4 L9 35 L8 65 L-8 65 L-9 35 Z", paint("sweater"), 'stroke="#064e3b" stroke-width="1.3"')}
      <rect x="-9.5" y="58" width="19" height="10" rx="3" fill="#047857" stroke="#064e3b" stroke-width="1.2"/>
      <line x1="-8" y1="63" x2="8" y2="63" stroke="#a7f3d0" stroke-width="0.8"/>
      ${joint(`wrist${s}`, `
        <ellipse cx="0" cy="8" rx="6" ry="7" fill="${paint("skin")}" stroke="#ea580c" stroke-width="1"/>
        ${s === "L" ? booksProp : tabletProp}
      `)}
    `)}
  `);
    const eye = (side) => `<g transform="translate(${side * 9}, -30)">
    <ellipse cx="0" cy="0" rx="5.8" ry="6.8" fill="#ffffff" stroke="#334155" stroke-width="1.1"/>
    <ellipse cx="${side * 0.4}" cy="0.2" rx="4" ry="5.2" fill="#15803d"/>
    <ellipse cx="${side * 0.4}" cy="0.4" rx="2.8" ry="3.8" fill="#052e16"/>
    <circle cx="-1.6" cy="-2.4" r="1.7" fill="#ffffff"/>
    <circle cx="2" cy="1.6" r="0.9" fill="#ffffff"/>
    ${path("M-7 -4.5 Q0 -8.5 7 -4.5", "none", 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
    <line x1="${side * 6}" y1="-4" x2="${side * 8}" y2="-7" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
  </g>`;
    return joint("root", `
  <defs>
    <!-- Yashil to'qilgan sviter (Emerald Knitted Sweater) -->
    ${linear("sweater", ["#d1fae5", "#34d399", "#059669", "#065f46"])}
    <!-- To'q kulrang/qora shim -->
    ${linear("pants", ["#334155", "#1e293b", "#0f172a"], 1, 0)}
    <!-- Uzun to'q qora-jigarrang soch gradienti -->
    ${linear("hair", ["#57534e", "#292524", "#1c1917", "#0c0a09"], 0.3, 1)}
    ${linear("hairShadow", ["#292524", "#1c1917", "#0c0a09"], 0.3, 1)}
    <!-- Tiniq terining mayin rangi -->
    ${linear("skin", ["#fff7ed", "#ffedd5", "#fed7aa"], 1, 0)}
  </defs>

  <!-- 1. ORQA UZUN TO'Q SOCH (HAIRBACK) -->
  ${joint("hairBack", `
    ${path("M-24 -40 C-44 10 -46 60 -38 110 C-32 145 -20 165 -12 170 C-8 155 -14 125 -20 85 C-25 45 -22 5 -14 -30 Z", paint("hairShadow"), 'stroke="#0c0a09" stroke-width="1"')}
    ${path("M24 -40 C44 10 46 60 38 110 C32 145 20 165 12 170 C8 155 14 125 20 85 C25 45 22 5 14 -30 Z", paint("hairShadow"), 'stroke="#0c0a09" stroke-width="1"')}
    ${path("M-30 -35 C-36 30 -30 95 -18 145 C-10 162 0 165 10 162 C20 145 26 95 30 35 C26 -35 18 -55 0 -58 C-18 -55 -26 -35 -30 -35 Z", paint("hair"), 'stroke="#1c1917" stroke-width="1.2"')}
    ${path("M-18 20 C-24 70 -20 120 -10 150", "none", 'stroke="#78716c" stroke-width="1.3" opacity="0.6" stroke-linecap="round"')}
    ${path("M18 20 C24 70 20 120 10 150", "none", 'stroke="#78716c" stroke-width="1.3" opacity="0.6" stroke-linecap="round"')}
  `)}

  <!-- 2. OYOQLAR -->
  ${leg("L")}${leg("R")}

  <!-- 3. TORSO (YASHIL SVITER) -->
  ${joint("torso", `
    ${path("M-24 -118 Q0 -125 24 -118 L28 -105 L24 -45 L22 12 Q11 18 0 14 Q-11 18 -22 12 L-24 -45 L-28 -105 Z", paint("sweater"), 'stroke="#064e3b" stroke-width="1.6"')}
    <!-- Sviter quyi etagi -->
    ${path("M-22 2 L22 2 L21 13 L-21 13 Z", "#047857", 'stroke="#064e3b" stroke-width="1.2"')}
    <line x1="-18" y1="7" x2="18" y2="7" stroke="#065f46" stroke-width="0.8"/>

    <!-- To'qilgan naqshlar (Cable knit texture) -->
    <path d="M-6 -100 L-6 -5 M6 -100 L6 -5" stroke="#047857" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.7"/>

    <!-- Sviter yoqasi (Crewneck collar) -->
    <ellipse cx="0" cy="-115" rx="14" ry="7" fill="#047857" stroke="#064e3b" stroke-width="1.5"/>
    <ellipse cx="0" cy="-117" rx="10" ry="4" fill="#ffffff" opacity="0.9"/> <!-- Oq ko'ylak yoqasi -->

    ${arm("L")}${arm("R")}

    <!-- 4. BOSH VA HARAKATLANUVCHI JAG' -->
    ${joint("head", `
      <!-- Bo'yin -->
      ${path("M-7 -8 L-7 18 Q0 24 7 18 L7 -8 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.1"')}

      <!-- Yuz -->
      ${path("M-20 -44 C-22 -62 0 -63 20 -44 C24 -24 20 -4 12 1 Q0 8 -12 1 C-20 -4 -24 -24 -20 -44 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.5"')}

      <!-- Quloqlar va zumrad sirg'alar -->
      <ellipse cx="-21" cy="-26" rx="3" ry="5.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="-21" cy="-20" r="2.2" fill="#10b981" stroke="#065f46" stroke-width="0.8"/>
      <ellipse cx="21" cy="-26" rx="3" ry="5.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="21" cy="-20" r="2.2" fill="#10b981" stroke="#065f46" stroke-width="0.8"/>

      <!-- Qoshlar -->
      ${path("M-15 -41 Q-8 -46 -2 -42", "none", 'stroke="#292524" stroke-width="1.8" stroke-linecap="round"')}
      ${path("M2 -42 Q8 -46 15 -41", "none", 'stroke="#292524" stroke-width="1.8" stroke-linecap="round"')}

      ${eye(-1)}${eye(1)}

      <ellipse cx="-14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>
      <ellipse cx="14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>

      ${path("M0 -25 Q1.2 -21 0 -19", "none", 'stroke="#ea580c" stroke-width="1.2" stroke-linecap="round"')}

      <!-- OG'IZ BO'SHLIG'I -->
      ${path("M-9 -12 Q0 -16 9 -12 L8 0 Q0 8 -8 0 Z", "#4c0519")}
      ${path("M-7 -11 Q0 -7 7 -11 L6 -6 Q0 -3 -6 -6 Z", "#ffffff")}
      ${path("M-5 1 Q0 -2 5 1 Q3 5 0 5 Q-3 5 -5 1 Z", "#fb7185")}
      ${path("M-9 -12 Q-5 -9 0 -10 Q5 -9 9 -12 Q5 -8 0 -8 Q-5 -8 -9 -12 Z", "#e11d48")}

      <!-- JAG' -->
      ${joint("jaw", `
        ${path("M-12 -6 Q-10 4 -5 8 Q0 12 5 8 Q10 4 12 -6 L8 -2 Q0 5 -8 -2 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1"')}
        ${path("M-6 -2 Q0 2 6 -2 L5 1 Q0 4 -5 1 Z", "#ffffff")}
        ${path("M-9 -6 Q0 0 9 -6 Q0 4 -9 -6 Z", "#e11d48")}
        ${path("M-7 -6 Q0 -2 7 -6", "none", 'stroke="#9f1239" stroke-width="1.1"')}
      `)}

      <!-- OLD SOCHLAR -->
      ${path("M-22 -35 C-26 -58 -10 -67 0 -67 C10 -67 26 -58 22 -35 C18 -46 10 -52 0 -51 C-10 -52 -18 -46 -22 -35 Z", paint("hair"), 'stroke="#1c1917" stroke-width="1.5"')}
      ${path("M-12 -58 C-4 -62 4 -62 12 -58 C6 -60 -6 -60 -12 -58 Z", "#78716c", 'opacity="0.5"')}
      ${path("M-13 -48 Q-6 -40 0 -45 Q6 -40 13 -48", "none", 'stroke="#44403c" stroke-width="2.2" stroke-linecap="round"')}
      ${path("M-21 -34 C-25 -15 -23 5 -20 22 C-18 26 -19 12 -19 -15", paint("hair"), 'stroke="#1c1917" stroke-width="1"')}
      ${path("M21 -34 C25 -15 23 5 20 22 C18 26 19 12 19 -15", paint("hair"), 'stroke="#1c1917" stroke-width="1"')}
    `)}
  `)}
  `);
  }
  function applyStudentGirl2Pose(element, poseOrPrefix, prefixOrPose) {
    let p = "sg2_";
    let pose = {};
    if (typeof poseOrPrefix === "string") {
      p = poseOrPrefix;
      pose = prefixOrPose || {};
    } else {
      pose = poseOrPrefix || {};
      if (typeof prefixOrPose === "string") {
        p = prefixOrPose;
      }
    }
    const rootEl = element.querySelector(`#${p}root`);
    if (rootEl) {
      const rx = pose.rootX ?? pose.hx ?? 0;
      const ry = pose.rootY ?? pose.hy ?? 0;
      const rot = pose.root ?? pose.rootRot ?? 0;
      rootEl.setAttribute("transform", `translate(${rx}, ${ry}) rotate(${rot})`);
    }
    for (const [name, [px, py]] of Object.entries(PIVOTS2)) {
      if (name === "root") continue;
      const el = element.querySelector(`#${p}${name}`);
      if (el) {
        if (name === "jaw") {
          const rawMouth = pose.mouth ?? (pose.jaw !== void 0 ? pose.jaw / 2 : 2);
          const dropY = Math.min(10, Math.max(0, (rawMouth - 2) * 0.8));
          const rotJaw = Math.min(6, Math.max(0, (rawMouth - 2) * 0.4));
          el.setAttribute("transform", `translate(${px}, ${py + dropY}) rotate(${rotJaw})`);
        } else if (name === "hairBack") {
          const headRot = pose.head ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${headRot * 0.6})`);
        } else {
          const angle = pose[name] ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${angle})`);
        }
      }
    }
  }

  // src/characters/studentGirl3.ts
  var PIVOTS3 = {
    root: [0, 0],
    hairBack: [0, -138],
    legL: [-14, 0],
    shinL: [0, 95],
    footL: [0, 95],
    legR: [14, 0],
    shinR: [0, 95],
    footR: [0, 95],
    torso: [0, 0],
    armL: [-20, -112],
    forearmL: [0, 72],
    wristL: [0, 68],
    armR: [20, -112],
    forearmR: [0, 72],
    wristR: [0, 68],
    head: [0, -138],
    jaw: [0, 0]
  };
  var REST3 = {
    root: 0,
    rootX: 0,
    rootY: 0,
    hairBack: 0,
    legL: 0,
    shinL: 0,
    footL: 0,
    legR: 0,
    shinR: 0,
    footR: 0,
    torso: 0,
    armL: 0,
    forearmL: 0,
    wristL: 0,
    armR: 0,
    forearmR: 0,
    wristR: 0,
    head: 0,
    jaw: 0,
    mouth: 2
  };
  var preset3 = (patch) => ({ ...REST3, ...patch });
  var STUDENT_GIRL_3_PRESET_POSES = {
    stand: preset3({
      head: 0,
      torso: 0,
      armL: 14,
      forearmL: -22,
      wristL: 10,
      armR: -16,
      forearmR: -24,
      wristR: -10,
      legL: 4,
      shinL: 2,
      footL: -3,
      legR: -4,
      shinR: 2,
      footR: 3,
      mouth: 2
    }),
    wave: preset3({
      head: 4,
      torso: -3,
      armL: 14,
      forearmL: -18,
      wristL: 10,
      armR: -130,
      forearmR: -48,
      wristR: 20,
      legL: 4,
      shinL: 2,
      legR: -4,
      shinR: 2,
      mouth: 8
    }),
    study: preset3({
      head: 14,
      torso: 8,
      armL: -68,
      forearmL: -52,
      wristL: 15,
      armR: -62,
      forearmR: -54,
      wristR: 15,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 3
    }),
    walk: preset3({
      rootX: 6,
      head: -2,
      torso: 5,
      armL: 24,
      forearmL: 14,
      wristL: 0,
      armR: -26,
      forearmR: -15,
      wristR: 10,
      legL: -24,
      shinL: 14,
      footL: 10,
      legR: 24,
      shinR: 22,
      footR: -8,
      mouth: 4
    }),
    think: preset3({
      head: -8,
      torso: 4,
      armL: 16,
      forearmL: -24,
      wristL: 10,
      armR: -95,
      forearmR: -105,
      wristR: 40,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 2
    }),
    sit: preset3({
      rootY: 46,
      head: -2,
      torso: 8,
      armL: -55,
      forearmL: -45,
      wristL: 15,
      armR: -50,
      forearmR: -45,
      wristR: 15,
      legL: -60,
      shinL: 80,
      footL: -10,
      legR: -40,
      shinR: 85,
      footR: -15,
      mouth: 7
    })
  };
  function safePrefix3(prefix) {
    if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
      throw new Error("StudentGirl3 idPrefix must start with a letter/underscore.");
    }
    return prefix;
  }
  function getStudentGirl3Markup(idPrefix = "sg3_") {
    const p = safePrefix3(idPrefix);
    const paint = (name) => `url(#${p}${name})`;
    const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
    const linear = (name, colors, x2 = 1, y2 = 1) => `<linearGradient id="${p}${name}" x1="0" y1="0" x2="${x2}" y2="${y2}">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
    const joint = (name, body) => {
      const [x, y] = PIVOTS3[name];
      return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
    };
    const sneaker = (side) => `<g transform="scale(${side}, 1)">
    ${path("M-13 -6 L8 -6 Q12 -2 22 4 Q28 8 27 15 L-14 15 Q-16 6 -13 -6 Z", "#ffffff", 'stroke="#cbd5e1" stroke-width="1.2"')}
    ${path("M-6 1 Q5 3 17 -1", "none", 'stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round"')}
    ${path("M-15 13 L28 13 L27 18 L-15 18 Z", "#f1f5f9", 'stroke="#94a3b8" stroke-width="1"')}
    <line x1="-15" y1="15" x2="28" y2="15" stroke="#cbd5e1" stroke-width="0.8"/>
  </g>`;
    const leg = (s) => joint(`leg${s}`, `
    ${path("M-14 -10 Q0 -16 14 -10 L12 45 L10 99 Q0 104 -10 99 L-13 45 Z", paint("darkPants"), 'stroke="#1e293b" stroke-width="1.4"')}
    ${path("M-1 0 L-1 95", "none", 'stroke="#64748b" stroke-width="1" opacity="0.6"')}
    <circle cx="0" cy="95" r="9.5" fill="${paint("darkPants")}" stroke="#1e293b" stroke-width="1"/>
    ${joint(`shin${s}`, `
      ${path("M-9.5 -6 Q0 -10 9.5 -6 L8.5 50 L9.5 95 L-9.5 95 L-8.5 50 Z", paint("darkPants"), 'stroke="#1e293b" stroke-width="1.3"')}
      ${path("M0 0 L0 90", "none", 'stroke="#64748b" stroke-width="0.9" opacity="0.6"')}
      <circle cx="0" cy="95" r="7.5" fill="${paint("darkPants")}" stroke="#1e293b" stroke-width="0.8"/>
      ${joint(`foot${s}`, sneaker(s === "L" ? -1 : 1))}
    `)}
  `);
    const phoneProp = `<g transform="translate(0, 10)">
    <rect x="-8" y="-14" width="16" height="28" rx="2.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
    <rect x="-7" y="-12" width="14" height="24" rx="1.5" fill="#1e293b"/>
    <circle cx="0" cy="9" r="1.2" fill="#94a3b8"/>
  </g>`;
    const notepadProp = `<g transform="translate(0, 10)">
    <rect x="-11" y="-16" width="22" height="30" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <rect x="-11" y="-16" width="4" height="30" fill="#3b82f6"/>
    <line x1="-4" y1="-8" x2="7" y2="-8" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="-4" y1="-2" x2="7" y2="-2" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="-4" y1="4" x2="7" y2="4" stroke="#cbd5e1" stroke-width="1"/>
  </g>`;
    const arm = (s) => joint(`arm${s}`, `
    ${path("M-11 -2 Q0 -10 11 -2 L12 40 L10 74 L-10 74 L-12 40 Z", paint("jacket"), 'stroke="#1e3a8a" stroke-width="1.4"')}
    ${path("M-8 0 Q0 -6 8 0", "none", 'stroke="#60a5fa" stroke-width="1.2" opacity="0.8"')}
    ${joint(`forearm${s}`, `
      ${path("M-10 -4 Q0 -8 10 -4 L9 35 L8 65 L-8 65 L-9 35 Z", paint("jacket"), 'stroke="#1e3a8a" stroke-width="1.3"')}
      <rect x="-9.5" y="58" width="19" height="10" rx="3" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="-8" y1="63" x2="8" y2="63" stroke="#93c5fd" stroke-width="0.8"/>
      ${joint(`wrist${s}`, `
        <ellipse cx="0" cy="8" rx="6" ry="7" fill="${paint("skin")}" stroke="#ea580c" stroke-width="1"/>
        ${s === "L" ? phoneProp : notepadProp}
      `)}
    `)}
  `);
    const eye = (side) => `<g transform="translate(${side * 9}, -30)">
    <ellipse cx="0" cy="0" rx="5.8" ry="6.8" fill="#ffffff" stroke="#334155" stroke-width="1.1"/>
    <ellipse cx="${side * 0.4}" cy="0.2" rx="4" ry="5.2" fill="#78350f"/>
    <ellipse cx="${side * 0.4}" cy="0.4" rx="2.8" ry="3.8" fill="#451a03"/>
    <circle cx="-1.6" cy="-2.4" r="1.7" fill="#ffffff"/>
    <circle cx="2" cy="1.6" r="0.9" fill="#ffffff"/>
    ${path("M-7 -4.5 Q0 -8.5 7 -4.5", "none", 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
    <line x1="${side * 6}" y1="-4" x2="${side * 8}" y2="-7" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
  </g>`;
    return joint("root", `
  <defs>
    <!-- Ko'k kurtka (Casual Blue Jacket) -->
    ${linear("jacket", ["#60a5fa", "#3b82f6", "#2563eb", "#1d4ed8"])}
    <!-- Qora-to'q ko'k shim -->
    ${linear("darkPants", ["#334155", "#1e293b", "#0f172a"], 1, 0)}
    <!-- O'rta uzunlikdagi jigarrang soch (Chestnut Brown Hair) -->
    ${linear("hair", ["#d97706", "#b45309", "#92400e", "#78350f"], 0.3, 1)}
    ${linear("hairShadow", ["#92400e", "#78350f", "#451a03"], 0.3, 1)}
    <!-- Teri rangi -->
    ${linear("skin", ["#fff7ed", "#ffedd5", "#fed7aa"], 1, 0)}
  </defs>

  <!-- 1. ORQA O'RTA JIGARRANG SOCH (HAIRBACK \u2014 YELKAGACHA) -->
  ${joint("hairBack", `
    <!-- O'rta uzunlikdagi nafis soch (Bob cut, yelkaga tushadi: y=105 gacha) -->
    ${path("M-22 -40 C-36 -10 -38 40 -30 85 C-24 105 -16 115 -10 118 C-6 108 -10 80 -16 50 C-20 20 -18 -5 -12 -30 Z", paint("hairShadow"), 'stroke="#78350f" stroke-width="1"')}
    ${path("M22 -40 C36 -10 38 40 30 85 C24 105 16 115 10 118 C6 108 10 80 16 50 C20 20 18 -5 12 -30 Z", paint("hairShadow"), 'stroke="#78350f" stroke-width="1"')}
    ${path("M-26 -35 C-30 20 -24 75 -14 110 C-8 120 0 122 8 120 C18 110 24 75 26 20 C24 -35 16 -55 0 -58 C-16 -55 -24 -35 -26 -35 Z", paint("hair"), 'stroke="#92400e" stroke-width="1.2"')}
    ${path("M-14 20 C-18 55 -15 90 -8 110", "none", 'stroke="#fde68a" stroke-width="1.4" opacity="0.6" stroke-linecap="round"')}
    ${path("M14 20 C18 55 15 90 8 110", "none", 'stroke="#fde68a" stroke-width="1.4" opacity="0.6" stroke-linecap="round"')}
  `)}

  <!-- 2. OYOQLAR -->
  ${leg("L")}${leg("R")}

  <!-- 3. TORSO (KO'K KURTKA + OQ FUTBOLKA) -->
  ${joint("torso", `
    <!-- Ko'k kurtka asosi -->
    ${path("M-24 -118 Q0 -125 24 -118 L28 -105 L24 -45 L22 12 Q11 18 0 14 Q-11 18 -22 12 L-24 -45 L-28 -105 Z", paint("jacket"), 'stroke="#1e3a8a" stroke-width="1.6"')}
    <!-- Kurtka pastki kamari -->
    ${path("M-22 2 L22 2 L21 13 L-21 13 Z", "#2563eb", 'stroke="#1d4ed8" stroke-width="1.2"')}

    <!-- Ichki oq futbolka qismi -->
    ${path("M-8 -118 L8 -118 L6 -50 L-6 -50 Z", "#ffffff", 'stroke="#cbd5e1" stroke-width="1"')}

    <!-- Kurtka zamogi (Silver zipper) -->
    <line x1="0" y1="-50" x2="0" y2="8" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="0" cy="-48" r="2" fill="#94a3b8"/>

    <!-- Kurtka yoqasi (Jacket lapels) -->
    ${path("M-18 -118 L-8 -118 L-14 -85 Z", "#1d4ed8", 'stroke="#1e3a8a" stroke-width="1"')}
    ${path("M18 -118 L8 -118 L14 -85 Z", "#1d4ed8", 'stroke="#1e3a8a" stroke-width="1"')}

    ${arm("L")}${arm("R")}

    <!-- 4. BOSH VA HARAKATLANUVCHI JAG' -->
    ${joint("head", `
      <!-- Bo'yin -->
      ${path("M-7 -8 L-7 18 Q0 24 7 18 L7 -8 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.1"')}

      <!-- Yuz -->
      ${path("M-20 -44 C-22 -62 0 -63 20 -44 C24 -24 20 -4 12 1 Q0 8 -12 1 C-20 -4 -24 -24 -20 -44 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.5"')}

      <!-- Quloqlar -->
      <ellipse cx="-21" cy="-26" rx="3" ry="5.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="-21" cy="-20" r="2.2" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8"/>
      <ellipse cx="21" cy="-26" rx="3" ry="5.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="21" cy="-20" r="2.2" fill="#3b82f6" stroke="#1d4ed8" stroke-width="0.8"/>

      <!-- Qoshlar -->
      ${path("M-15 -41 Q-8 -46 -2 -42", "none", 'stroke="#78350f" stroke-width="1.8" stroke-linecap="round"')}
      ${path("M2 -42 Q8 -46 15 -41", "none", 'stroke="#78350f" stroke-width="1.8" stroke-linecap="round"')}

      ${eye(-1)}${eye(1)}

      <ellipse cx="-14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>
      <ellipse cx="14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>

      ${path("M0 -25 Q1.2 -21 0 -19", "none", 'stroke="#ea580c" stroke-width="1.2" stroke-linecap="round"')}

      <!-- OG'IZ BO'SHLIG'I -->
      ${path("M-9 -12 Q0 -16 9 -12 L8 0 Q0 8 -8 0 Z", "#4c0519")}
      ${path("M-7 -11 Q0 -7 7 -11 L6 -6 Q0 -3 -6 -6 Z", "#ffffff")}
      ${path("M-5 1 Q0 -2 5 1 Q3 5 0 5 Q-3 5 -5 1 Z", "#fb7185")}
      ${path("M-9 -12 Q-5 -9 0 -10 Q5 -9 9 -12 Q5 -8 0 -8 Q-5 -8 -9 -12 Z", "#f43f5e")}

      <!-- JAG' -->
      ${joint("jaw", `
        ${path("M-12 -6 Q-10 4 -5 8 Q0 12 5 8 Q10 4 12 -6 L8 -2 Q0 5 -8 -2 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1"')}
        ${path("M-6 -2 Q0 2 6 -2 L5 1 Q0 4 -5 1 Z", "#ffffff")}
        ${path("M-9 -6 Q0 0 9 -6 Q0 4 -9 -6 Z", "#f43f5e")}
        ${path("M-7 -6 Q0 -2 7 -6", "none", 'stroke="#be185d" stroke-width="1.1"')}
      `)}

      <!-- OLD SOCH (Zamonaviy o'rta uzunlikdagi soch) -->
      ${path("M-22 -35 C-26 -58 -10 -67 0 -67 C10 -67 26 -58 22 -35 C18 -46 10 -52 0 -51 C-10 -52 -18 -46 -22 -35 Z", paint("hair"), 'stroke="#78350f" stroke-width="1.5"')}
      ${path("M-12 -58 C-4 -62 4 -62 12 -58 C6 -60 -6 -60 -12 -58 Z", "#fef3c7", 'opacity="0.5"')}
      ${path("M-13 -48 Q-6 -40 0 -45 Q6 -40 13 -48", "none", 'stroke="#d97706" stroke-width="2.2" stroke-linecap="round"')}
      ${path("M-21 -34 C-25 -15 -23 5 -20 18 C-18 22 -19 12 -19 -15", paint("hair"), 'stroke="#78350f" stroke-width="1"')}
      ${path("M21 -34 C25 -15 23 5 20 18 C18 22 19 12 19 -15", paint("hair"), 'stroke="#78350f" stroke-width="1"')}
    `)}
  `)}
  `);
  }
  function applyStudentGirl3Pose(element, poseOrPrefix, prefixOrPose) {
    let p = "sg3_";
    let pose = {};
    if (typeof poseOrPrefix === "string") {
      p = poseOrPrefix;
      pose = prefixOrPose || {};
    } else {
      pose = poseOrPrefix || {};
      if (typeof prefixOrPose === "string") {
        p = prefixOrPose;
      }
    }
    const rootEl = element.querySelector(`#${p}root`);
    if (rootEl) {
      const rx = pose.rootX ?? pose.hx ?? 0;
      const ry = pose.rootY ?? pose.hy ?? 0;
      const rot = pose.root ?? pose.rootRot ?? 0;
      rootEl.setAttribute("transform", `translate(${rx}, ${ry}) rotate(${rot})`);
    }
    for (const [name, [px, py]] of Object.entries(PIVOTS3)) {
      if (name === "root") continue;
      const el = element.querySelector(`#${p}${name}`);
      if (el) {
        if (name === "jaw") {
          const rawMouth = pose.mouth ?? (pose.jaw !== void 0 ? pose.jaw / 2 : 2);
          const dropY = Math.min(10, Math.max(0, (rawMouth - 2) * 0.8));
          const rotJaw = Math.min(6, Math.max(0, (rawMouth - 2) * 0.4));
          el.setAttribute("transform", `translate(${px}, ${py + dropY}) rotate(${rotJaw})`);
        } else if (name === "hairBack") {
          const headRot = pose.head ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${headRot * 0.6})`);
        } else {
          const angle = pose[name] ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${angle})`);
        }
      }
    }
  }

  // src/characters/studentGuy.ts
  var PIVOTS4 = {
    root: [0, 0],
    legL: [-15, 0],
    shinL: [0, 95],
    footL: [0, 95],
    legR: [15, 0],
    shinR: [0, 95],
    footR: [0, 95],
    torso: [0, 0],
    armL: [-22, -112],
    forearmL: [0, 72],
    wristL: [0, 68],
    armR: [22, -112],
    forearmR: [0, 72],
    wristR: [0, 68],
    head: [0, -138],
    jaw: [0, 0]
  };
  var REST4 = {
    root: 0,
    rootX: 0,
    rootY: 0,
    legL: 0,
    shinL: 0,
    footL: 0,
    legR: 0,
    shinR: 0,
    footR: 0,
    torso: 0,
    armL: 0,
    forearmL: 0,
    wristL: 0,
    armR: 0,
    forearmR: 0,
    wristR: 0,
    head: 0,
    jaw: 0,
    mouth: 2
  };
  var preset4 = (patch) => ({ ...REST4, ...patch });
  var STUDENT_GUY_PRESET_POSES = {
    stand: preset4({
      head: 0,
      torso: 0,
      armL: 14,
      forearmL: -20,
      wristL: 10,
      armR: -16,
      forearmR: -22,
      wristR: -10,
      legL: 4,
      shinL: 2,
      footL: -3,
      legR: -4,
      shinR: 2,
      footR: 3,
      mouth: 2
    }),
    wave: preset4({
      head: 4,
      torso: -2,
      armL: 14,
      forearmL: -15,
      wristL: 10,
      armR: -135,
      forearmR: -45,
      wristR: 20,
      legL: 4,
      shinL: 2,
      legR: -4,
      shinR: 2,
      mouth: 8
    }),
    study: preset4({
      head: 14,
      torso: 8,
      armL: -65,
      forearmL: -50,
      wristL: 15,
      armR: -60,
      forearmR: -52,
      wristR: 15,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 3
    }),
    walk: preset4({
      rootX: 6,
      head: -2,
      torso: 5,
      armL: 24,
      forearmL: 14,
      wristL: 0,
      armR: -26,
      forearmR: -15,
      wristR: 10,
      legL: -24,
      shinL: 14,
      footL: 10,
      legR: 24,
      shinR: 22,
      footR: -8,
      mouth: 4
    }),
    think: preset4({
      head: -8,
      torso: 4,
      armL: 16,
      forearmL: -24,
      wristL: 10,
      armR: -95,
      forearmR: -105,
      wristR: 40,
      legL: 5,
      shinL: 3,
      legR: -5,
      shinR: 3,
      mouth: 2
    }),
    sit: preset4({
      rootY: 46,
      head: -2,
      torso: 8,
      armL: -50,
      forearmL: -45,
      wristL: 15,
      armR: -45,
      forearmR: -45,
      wristR: 15,
      legL: -60,
      shinL: 80,
      footL: -10,
      legR: -40,
      shinR: 85,
      footR: -15,
      mouth: 7
    })
  };
  function safePrefix4(prefix) {
    if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
      throw new Error("StudentGuy idPrefix must start with a letter/underscore.");
    }
    return prefix;
  }
  function getStudentGuyMarkup(idPrefix = "sguy_") {
    const p = safePrefix4(idPrefix);
    const paint = (name) => `url(#${p}${name})`;
    const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
    const linear = (name, colors, x2 = 1, y2 = 1) => `<linearGradient id="${p}${name}" x1="0" y1="0" x2="${x2}" y2="${y2}">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
    const joint = (name, body) => {
      const [x, y] = PIVOTS4[name];
      return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
    };
    const sneaker = (side) => `<g transform="scale(${side}, 1)">
    ${path("M-13 -6 L8 -6 Q12 -2 22 4 Q28 8 27 15 L-14 15 Q-16 6 -13 -6 Z", "#ffffff", 'stroke="#94a3b8" stroke-width="1.2"')}
    ${path("M-6 1 Q5 3 17 -1", "none", 'stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"')}
    ${path("M-15 13 L28 13 L27 18 L-15 18 Z", "#1e293b", 'stroke="#0f172a" stroke-width="1"')}
    <line x1="-15" y1="15" x2="28" y2="15" stroke="#cbd5e1" stroke-width="0.8"/>
  </g>`;
    const leg = (s) => joint(`leg${s}`, `
    ${path("M-14 -10 Q0 -16 14 -10 L12 45 L10 99 Q0 104 -10 99 L-13 45 Z", paint("jeans"), 'stroke="#1d4ed8" stroke-width="1.4"')}
    ${path("M-1 0 L-1 95", "none", 'stroke="#93c5fd" stroke-width="1" opacity="0.6"')}
    <circle cx="0" cy="95" r="9.5" fill="${paint("jeans")}" stroke="#1d4ed8" stroke-width="1"/>
    ${joint(`shin${s}`, `
      ${path("M-9.5 -6 Q0 -10 9.5 -6 L8.5 50 L9.5 95 L-9.5 95 L-8.5 50 Z", paint("jeans"), 'stroke="#1d4ed8" stroke-width="1.3"')}
      ${path("M0 0 L0 90", "none", 'stroke="#93c5fd" stroke-width="0.9" opacity="0.6"')}
      <circle cx="0" cy="95" r="7.5" fill="${paint("jeans")}" stroke="#1d4ed8" stroke-width="0.8"/>
      ${joint(`foot${s}`, sneaker(s === "L" ? -1 : 1))}
    `)}
  `);
    const bottleProp = `<g transform="translate(0, 10)">
    <rect x="-6" y="-18" width="12" height="28" rx="3" fill="#0284c7" stroke="#0369a1" stroke-width="1"/>
    <rect x="-3" y="-22" width="6" height="4" rx="1" fill="#f8fafc"/>
    <line x1="-6" y1="-8" x2="6" y2="-8" stroke="#38bdf8" stroke-width="1"/>
  </g>`;
    const bookProp = `<g transform="translate(0, 10)">
    <rect x="-10" y="-16" width="20" height="28" rx="2" fill="#e11d48" stroke="#be123c" stroke-width="1.2"/>
    <rect x="-8" y="-14" width="16" height="24" rx="1" fill="#f43f5e"/>
    <line x1="-10" y1="-4" x2="10" y2="-4" stroke="#ffffff" stroke-width="1.2"/>
  </g>`;
    const arm = (s) => joint(`arm${s}`, `
    <!-- Futbolka qisqa yengi -->
    ${path("M-11 -2 Q0 -10 11 -2 L12 28 L-12 28 Z", paint("tshirt"), 'stroke="#1e3a8a" stroke-width="1.4"')}
    <line x1="-12" y1="28" x2="12" y2="28" stroke="#f8fafc" stroke-width="1.2"/>
    <!-- Ochiq yelkadan tirsakkacha bo'lgan qo'l qismi (Bare arm) -->
    ${path("M-10 28 L10 28 L9 74 L-9 74 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.2"')}
    ${joint(`forearm${s}`, `
      <!-- Bilak (Bare forearm) -->
      ${path("M-9 -4 L9 -4 L8 65 L-8 65 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.2"')}
      <!-- Qora sport soati (Faqat chap qo'lda) -->
      ${s === "L" ? '<rect x="-9" y="52" width="18" height="6" rx="1.5" fill="#0f172a"/>' : ""}
      ${joint(`wrist${s}`, `
        <!-- Erkakcha baquvvat kaft -->
        <ellipse cx="0" cy="8" rx="6.5" ry="7.5" fill="${paint("skin")}" stroke="#ea580c" stroke-width="1"/>
        ${s === "L" ? bottleProp : bookProp}
      `)}
    `)}
  `);
    const eye = (side) => `<g transform="translate(${side * 9}, -30)">
    <ellipse cx="0" cy="0" rx="5.5" ry="6.2" fill="#ffffff" stroke="#334155" stroke-width="1.1"/>
    <ellipse cx="${side * 0.4}" cy="0.2" rx="3.8" ry="4.8" fill="#451a03"/>
    <ellipse cx="${side * 0.4}" cy="0.4" rx="2.4" ry="3.2" fill="#1c0a00"/>
    <circle cx="-1.4" cy="-2.2" r="1.5" fill="#ffffff"/>
    <!-- Dadil erkakcha qosh -->
    ${path("M-7 -4 Q0 -7 7 -4", "none", 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
  </g>`;
    return joint("root", `
  <defs>
    <!-- Universitet futbolkasi (Navy Blue University Tee) -->
    ${linear("tshirt", ["#1e40af", "#1d4ed8", "#1e3a8a", "#172554"])}
    <!-- Klassik jins shim -->
    ${linear("jeans", ["#2563eb", "#3b82f6", "#1d4ed8"], 1, 0)}
    <!-- Qisqa jigarrang soch -->
    ${linear("hair", ["#78350f", "#522504", "#381702", "#240e02"], 0.3, 1)}
    <!-- Yigitning terisi -->
    ${linear("skin", ["#fff7ed", "#ffedd5", "#fed7aa"], 1, 0)}
  </defs>

  <!-- 1. OYOQLAR -->
  ${leg("L")}${leg("R")}

  <!-- 2. TORSO (UNIVERSITET FUTBOLKASI) -->
  ${joint("torso", `
    <!-- Futbolka asosi -->
    ${path("M-26 -118 Q0 -124 26 -118 L29 -102 L25 -45 L23 12 Q11 16 0 13 Q-11 16 -23 12 L-25 -45 L-29 -102 Z", paint("tshirt"), 'stroke="#1e3a8a" stroke-width="1.6"')}

    <!-- Kamar (Leather belt) -->
    ${path("M-23 2 L23 2 L22 13 L-22 13 Z", "#334155", 'stroke="#0f172a" stroke-width="1.2"')}
    <!-- Kamar to'qasi (Silver buckle) -->
    <rect x="-5" y="3" width="10" height="9" rx="1.5" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>

    <!-- Futbolka yoqasi (Crewneck) -->
    <ellipse cx="0" cy="-115" rx="13" ry="6" fill="#1e3a8a" stroke="#172554" stroke-width="1.5"/>

    <!-- UNIVERSITET LOGOSI (HAYOL UNIVERSITY) -->
    <g transform="translate(0, -78)">
      <rect x="-18" y="-14" width="36" height="22" rx="3" fill="#ffffff" opacity="0.15"/>
      <text x="0" y="-3" font-family="Arial, sans-serif" font-weight="900" font-size="9" fill="#f8fafc" text-anchor="middle" letter-spacing="1">HAYOL</text>
      <text x="0" y="6" font-family="Arial, sans-serif" font-weight="700" font-size="5" fill="#93c5fd" text-anchor="middle" letter-spacing="1">UNIVERSITY</text>
      <line x1="-14" y1="8" x2="14" y2="8" stroke="#f59e0b" stroke-width="1"/>
    </g>

    ${arm("L")}${arm("R")}

    <!-- 3. BOSH VA HARAKATLANUVCHI JAG' -->
    ${joint("head", `
      <!-- Bo'yin -->
      ${path("M-8 -8 L-8 18 Q0 24 8 18 L8 -8 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.2"')}

      <!-- Yigit yuzi (Aniqroq iyak, chiroyli erkakcha qiyofa) -->
      ${path("M-20 -44 C-22 -62 0 -63 20 -44 C23 -24 19 -4 11 2 Q0 9 -11 2 C-19 -4 -23 -24 -20 -44 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1.5"')}

      <!-- Quloqlar -->
      <ellipse cx="-21" cy="-26" rx="3.5" ry="6" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>
      <ellipse cx="21" cy="-26" rx="3.5" ry="6" fill="${paint("skin")}" stroke="#ea580c" stroke-width="0.9"/>

      <!-- Qalin erkakcha qoshlar -->
      ${path("M-16 -42 Q-8 -47 -2 -44", "none", 'stroke="#381702" stroke-width="2.6" stroke-linecap="round"')}
      ${path("M2 -44 Q8 -47 16 -42", "none", 'stroke="#381702" stroke-width="2.6" stroke-linecap="round"')}

      ${eye(-1)}${eye(1)}

      <!-- Burun -->
      ${path("M0 -26 Q1.8 -21 0 -19", "none", 'stroke="#ea580c" stroke-width="1.3" stroke-linecap="round"')}

      <!-- OG'IZ BO'SHLIG'I -->
      ${path("M-9 -12 Q0 -16 9 -12 L8 0 Q0 8 -8 0 Z", "#4c0519")}
      ${path("M-7 -11 Q0 -7 7 -11 L6 -6 Q0 -3 -6 -6 Z", "#ffffff")}
      ${path("M-5 1 Q0 -2 5 1 Q3 5 0 5 Q-3 5 -5 1 Z", "#fb7185")}
      ${path("M-9 -12 Q-5 -9 0 -10 Q5 -9 9 -12 Q5 -8 0 -8 Q-5 -8 -9 -12 Z", "#be123c")}

      <!-- JAG' -->
      ${joint("jaw", `
        ${path("M-12 -6 Q-10 4 -5 8 Q0 12 5 8 Q10 4 12 -6 L8 -2 Q0 5 -8 -2 Z", paint("skin"), 'stroke="#ea580c" stroke-width="1"')}
        ${path("M-6 -2 Q0 2 6 -2 L5 1 Q0 4 -5 1 Z", "#ffffff")}
        ${path("M-9 -6 Q0 0 9 -6 Q0 4 -9 -6 Z", "#be123c")}
        ${path("M-7 -6 Q0 -2 7 -6", "none", 'stroke="#881337" stroke-width="1.1"')}
      `)}

      <!-- QISQA ZAMONAVIY JIGARRANG SOCH (SHORT TEXTURED HAIR) -->
      ${path("M-22 -35 C-25 -58 -10 -67 0 -67 C10 -67 25 -58 22 -35 C18 -48 12 -54 0 -54 C-12 -54 -18 -48 -22 -35 Z", paint("hair"), 'stroke="#240e02" stroke-width="1.5"')}
      <!-- Soch tepasidagi tekstura va mayda tolalari -->
      ${path("M-18 -55 L-12 -62 L-8 -56 L0 -64 L6 -57 L12 -62 L18 -54", "none", 'stroke="#78350f" stroke-width="2.5" stroke-linecap="round"')}
      ${path("M-14 -46 Q-6 -42 0 -45 Q6 -42 14 -46", "none", 'stroke="#522504" stroke-width="2.4" stroke-linecap="round"')}
      <!-- Yon chakkalardagi silliq soch (Taper fade) -->
      ${path("M-21 -34 L-20 -20 L-18 -26", "none", 'stroke="#381702" stroke-width="1.8"')}
      ${path("M21 -34 L20 -20 L18 -26", "none", 'stroke="#381702" stroke-width="1.8"')}
    `)}
  `)}
  `);
  }
  function applyStudentGuyPose(element, poseOrPrefix, prefixOrPose) {
    let p = "sguy_";
    let pose = {};
    if (typeof poseOrPrefix === "string") {
      p = poseOrPrefix;
      pose = prefixOrPose || {};
    } else {
      pose = poseOrPrefix || {};
      if (typeof prefixOrPose === "string") {
        p = prefixOrPose;
      }
    }
    const rootEl = element.querySelector(`#${p}root`);
    if (rootEl) {
      const rx = pose.rootX ?? pose.hx ?? 0;
      const ry = pose.rootY ?? pose.hy ?? 0;
      const rot = pose.root ?? pose.rootRot ?? 0;
      rootEl.setAttribute("transform", `translate(${rx}, ${ry}) rotate(${rot})`);
    }
    for (const [name, [px, py]] of Object.entries(PIVOTS4)) {
      if (name === "root") continue;
      const el = element.querySelector(`#${p}${name}`);
      if (el) {
        if (name === "jaw") {
          const rawMouth = pose.mouth ?? (pose.jaw !== void 0 ? pose.jaw / 2 : 2);
          const dropY = Math.min(10, Math.max(0, (rawMouth - 2) * 0.8));
          const rotJaw = Math.min(6, Math.max(0, (rawMouth - 2) * 0.4));
          el.setAttribute("transform", `translate(${px}, ${py + dropY}) rotate(${rotJaw})`);
        } else {
          const angle = pose[name] ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${angle})`);
        }
      }
    }
  }

  // src/characters/investigation/catalog.ts
  var INVESTIGATION_CAST = {
    detective: { name: "Detektiv", tags: ["detektiv", "tergovchi", "detective"], coat: "#596575", pants: "#283546", hair: "#483329", skin: "#edbb91", accent: "#cba757", kind: "suit" },
    policeChief: { name: "Politsiya boshlig\u2018i", tags: ["politsiya boshligi", "police chief", "boshliq"], coat: "#20384f", pants: "#1b293b", hair: "#92959a", skin: "#dca77e", accent: "#e4bf68", kind: "chief" },
    fbiAgent: { name: "FBI agenti", tags: ["fbi", "fbi agenti", "federal agent"], coat: "#253e58", pants: "#927d60", hair: "#251e22", skin: "#b67d58", accent: "#f1d481", kind: "agent" },
    dnaExpert: { name: "DNK mutaxassisi", tags: ["dnk mutaxassisi", "dna expert", "genealog", "laborant"], coat: "#e5eaf0", pants: "#345561", hair: "#603b2a", skin: "#edc19f", accent: "#61b8c5", kind: "lab" },
    policeOfficer: { name: "Politsiyachi", tags: ["politsiyachi", "police officer", "ofitser"], coat: "#31506d", pants: "#25374d", hair: "#42342a", skin: "#dca983", accent: "#ccaa61", kind: "officer" },
    suspect: { name: "Gumondor", tags: ["gumondor", "suspect"], coat: "#414955", pants: "#303a4a", hair: "#47372e", skin: "#e2b99c", accent: "#8596a5", kind: "casual" },
    suspectCourt: { name: "Gumondor \u2014 sud kiyimi", tags: ["sud kiyimi", "suspect court"], coat: "#ba6b39", pants: "#a95e32", hair: "#47372e", skin: "#e2b99c", accent: "#e6b580", kind: "custody" },
    judge: { name: "Sudya", tags: ["sudya", "judge"], coat: "#292c38", pants: "#222633", hair: "#a4a5aa", skin: "#cc9672", accent: "#eee7d6", kind: "judge" },
    roommateOne: { name: "Uy sherigi 1", tags: ["uy sherigi 1", "roommate one"], coat: "#688a7e", pants: "#34465d", hair: "#d9b77b", skin: "#eec8a5", accent: "#d6e5cf", kind: "longHair" },
    roommateTwo: { name: "Uy sherigi 2", tags: ["uy sherigi 2", "roommate two"], coat: "#916b88", pants: "#2f3c50", hair: "#4c302c", skin: "#ddb293", accent: "#e6c6da", kind: "bobHair" }
  };

  // src/characters/investigation/render.ts
  var ink = "#202733";
  var PIVOTS5 = {
    root: [0, 0],
    torso: [0, 0],
    legL: [-11, 0],
    shinL: [-5, 45],
    footL: [-4, 45],
    legR: [11, 0],
    shinR: [5, 45],
    footR: [4, 45],
    armL: [-22, -58],
    forearmL: [-13, 33],
    wristL: [-7, 35],
    armR: [22, -58],
    forearmR: [13, 33],
    wristR: [7, 35],
    head: [0, -90],
    jaw: [0, 0]
  };
  var REST5 = {
    root: 0,
    rootX: 0,
    rootY: 0,
    torso: 0,
    legL: 0,
    shinL: 0,
    footL: 0,
    legR: 0,
    shinR: 0,
    footR: 0,
    armL: 0,
    forearmL: 0,
    wristL: 0,
    armR: 0,
    forearmR: 0,
    wristR: 0,
    head: 0,
    jaw: 0,
    mouth: 2
  };
  var preset5 = (patch) => ({ ...REST5, ...patch });
  var INVESTIGATION_PRESET_POSES = {
    stand: preset5({
      torso: 0,
      head: 0,
      armL: 12,
      forearmL: -16,
      wristL: 0,
      armR: -12,
      forearmR: -16,
      wristR: 0,
      legL: 2,
      shinL: 1,
      footL: -1,
      legR: -2,
      shinR: 1,
      footR: 1,
      mouth: 2
    }),
    walk: preset5({
      torso: 4,
      head: -2,
      armL: -28,
      forearmL: -15,
      armR: 28,
      forearmR: -25,
      legL: 24,
      shinL: -10,
      footL: 6,
      legR: -22,
      shinR: 24,
      footR: -8,
      mouth: 2
    }),
    investigate: preset5({
      torso: 5,
      head: 10,
      armL: -45,
      forearmL: -50,
      wristL: 15,
      armR: -30,
      forearmR: -60,
      wristR: 25,
      legL: 3,
      legR: -3,
      mouth: 2
    }),
    point: preset5({
      torso: -3,
      head: -2,
      armL: 10,
      forearmL: -10,
      armR: -75,
      forearmR: -5,
      wristR: 10,
      legL: -5,
      legR: 8,
      mouth: 5
    }),
    sit: preset5({
      rootY: 45,
      torso: 4,
      head: 0,
      armL: -30,
      forearmL: -45,
      armR: -30,
      forearmR: -45,
      legL: -75,
      shinL: 80,
      footL: 5,
      legR: -75,
      shinR: 80,
      footR: 5,
      mouth: 2
    }),
    talk: preset5({
      torso: 2,
      head: 4,
      armL: -25,
      forearmL: -35,
      armR: 15,
      forearmR: -25,
      mouth: 9
    }),
    scared: preset5({
      torso: -6,
      head: -5,
      armL: -60,
      forearmL: -70,
      armR: -60,
      forearmR: -70,
      legL: 8,
      shinL: 12,
      legR: -8,
      shinR: 12,
      mouth: 8
    })
  };
  function safePrefix5(prefix) {
    if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
      return prefix.replace(/[^A-Za-z0-9_.-]/g, "_");
    }
    return prefix;
  }
  function getInvestigationMarkup(idPrefix, type) {
    const p = safePrefix5(idPrefix);
    const c = INVESTIGATION_CAST[type] || INVESTIGATION_CAST.detective;
    const path = (d, fill, width = 1.5) => `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${width}" stroke-linejoin="round"/>`;
    const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="1"/>`;
    const limb = (a, b, color, w) => `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" fill="none" stroke="${ink}" stroke-width="${w + 2}" stroke-linecap="round"/><path d="M${a.x} ${a.y}L${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${a.x - 2} ${a.y}L${b.x - 2} ${b.y}" fill="none" stroke="#ffffff" opacity=".10" stroke-width="2"/>`;
    const detail = (markup, x, y) => `<g transform="translate(${x} ${y})" stroke-linecap="round" stroke-linejoin="round">${markup}</g>`;
    const joint = (name, body) => {
      const [x, y] = PIVOTS5[name];
      return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
    };
    const sneaker = c.kind === "longHair" || c.kind === "bobHair";
    const longHair = c.kind === "longHair" || c.kind === "lab";
    const hem = c.kind === "judge" ? 35 : c.kind === "lab" ? 16 : 5;
    const skin = c.kind === "lab" ? "#8bd1dc" : c.skin;
    const leftLeg = joint("legL", `
    ${limb({ x: 0, y: 0 }, { x: -5, y: 45 }, c.pants, 15)}
    ${joint("shinL", `
      ${limb({ x: 0, y: 0 }, { x: -4, y: 45 }, c.pants, 12)}
      ${detail('<path d="M-5-7l8 3-6 3m-1 5l7 2" fill="none" stroke="#122131" stroke-opacity=".5" stroke-width="1"/>', 0, 0)}
      ${joint("footL", `
        ${path("M-6 -3l12 0 7 10-22 0Z", "#292932")}
        ${detail(`
          <path d="M-7-5L5-5 8 0Q15 1 16 7L-8 7Z" fill="${sneaker ? "#d6dce0" : "#33313b"}" stroke="#17202c" stroke-width="1.3"/>
          <path d="M-8 7h24v3H-8Z" fill="${sneaker ? "#f4efe3" : "#111c28"}"/>
          <path d="M-3-3l8 1m-8 2l8 1m-8 2l8 1" stroke="${sneaker ? "#8a929a" : "#9e9388"}" stroke-width=".8"/>
          <path d="M9 2q5 0 5 3" stroke="#fff" opacity=".25" fill="none"/>
        `, 0, 0)}
      `)}
    `)}
  `);
    const rightLeg = joint("legR", `
    ${limb({ x: 0, y: 0 }, { x: 5, y: 45 }, c.pants, 15)}
    ${joint("shinR", `
      ${limb({ x: 0, y: 0 }, { x: 4, y: 45 }, c.pants, 12)}
      ${detail('<path d="M-5-7l8 3-6 3m-1 5l7 2" fill="none" stroke="#122131" stroke-opacity=".5" stroke-width="1"/>', 0, 0)}
      ${joint("footR", `
        ${path("M-6 -3l12 0 7 10-22 0Z", "#292932")}
        ${detail(`
          <path d="M-7-5L5-5 8 0Q15 1 16 7L-8 7Z" fill="${sneaker ? "#d6dce0" : "#33313b"}" stroke="#17202c" stroke-width="1.3"/>
          <path d="M-8 7h24v3H-8Z" fill="${sneaker ? "#f4efe3" : "#111c28"}"/>
          <path d="M-3-3l8 1m-8 2l8 1m-8 2l8 1" stroke="${sneaker ? "#8a929a" : "#9e9388"}" stroke-width=".8"/>
          <path d="M9 2q5 0 5 3" stroke="#fff" opacity=".25" fill="none"/>
        `, 0, 0)}
      `)}
    `)}
  `);
    const leftArm = joint("armL", `
    ${limb({ x: 0, y: 0 }, { x: -13, y: 33 }, c.coat, 16)}
    ${joint("forearmL", `
      ${limb({ x: 0, y: 0 }, { x: -7, y: 35 }, c.coat, 13)}
      ${detail('<path d="M-5-3l8 2m-7 3l6 2" fill="none" stroke="#101c2a" stroke-opacity=".4" stroke-width=".7"/>', 0, 0)}
      ${joint("wristL", `
        ${circle(0, 0, 5, skin)}
        <g transform="rotate(11.3)">
          <path d="M-6-10h12v7H-6Z" fill="${c.kind === "suit" ? "#dddeda" : c.coat}" stroke="#243543" stroke-width=".7"/>
          <path d="M-4-3h8l2 7-1 6-2 2-6-1-2-5-2-2 1-3 2 1Z" fill="${skin}" stroke="#634d45" stroke-width=".7"/>
          <path d="M0 4v6m3-6v6m-6-7l1 5" fill="none" stroke="#835e4d" stroke-opacity=".6" stroke-width=".5"/>
          <circle cx="3" cy="-7" r=".8" fill="${c.accent}"/>
        </g>
        ${c.kind === "suit" ? detail('<rect x="-6" y="-12" width="12" height="5" rx="2" fill="#b8b9b1"/><circle cy="-9.5" r="3" fill="#1b2b3c" stroke="#d3cbb9" stroke-width=".8"/><path d="M0-11v2h2" stroke="#e9debe" stroke-width=".6" fill="none"/>', 0, 0) : ""}
      `)}
    `)}
  `);
    const rightArm = joint("armR", `
    ${limb({ x: 0, y: 0 }, { x: 13, y: 33 }, c.coat, 16)}
    ${joint("forearmR", `
      ${limb({ x: 0, y: 0 }, { x: 7, y: 35 }, c.coat, 13)}
      ${detail('<path d="M-5-3l8 2m-7 3l6 2" fill="none" stroke="#101c2a" stroke-opacity=".4" stroke-width=".7"/>', 0, 0)}
      ${joint("wristR", `
        ${circle(0, 0, 5, skin)}
        <g transform="rotate(-11.3)">
          <path d="M-6-10h12v7H-6Z" fill="${c.kind === "suit" ? "#dddeda" : c.coat}" stroke="#243543" stroke-width=".7"/>
          <path d="M-4-3h8l2 7-1 6-2 2-6-1-2-5-2-2 1-3 2 1Z" fill="${skin}" stroke="#634d45" stroke-width=".7"/>
          <path d="M0 4v6m3-6v6m-6-7l1 5" fill="none" stroke="#835e4d" stroke-opacity=".6" stroke-width=".5"/>
          <circle cx="3" cy="-7" r=".8" fill="${c.accent}"/>
        </g>
      `)}
    `)}
  `);
    let outfit = "";
    if (c.kind === "suit") {
      outfit = `<path d="M-18-58l10 5 7 38-15-17 5-6-9-7ZM18-58l-10 5-7 38 15-17-5-6 9-7Z" fill="#73808e" stroke="#263748"/><path d="M-19-16h13v5h-13m26-2h11v5H7" fill="#354458" stroke="#8b96a1" stroke-width=".6"/><path d="M-17-42h9v3h-9" stroke="#d2c6b3" stroke-width="1"/><circle cx="1" cy="-11" r="1.4" fill="#d4b36e"/><path d="M-20-4q7 2 14 0M8 0q6 1 11-1" fill="none" stroke="#8e9ba5" stroke-width=".6"/>`;
    }
    if (["chief", "officer"].includes(c.kind)) {
      outfit = `<path d="M-19-35h14v16h-14ZM5-35h14v16H5Z" fill="#28445e" stroke="#61788a" stroke-width=".7"/><path d="M-19-35l7 5 7-5m10 0l7 5 7-5" fill="none" stroke="#99a9b6" stroke-width=".7"/><circle cx="-12" cy="-29" r="1" fill="#d6bd7c"/><circle cx="12" cy="-29" r="1" fill="#d6bd7c"/><path d="M0-39v34" stroke="#0f2337" stroke-width="2"/><path d="M0-36v30" stroke="#c4b17e" stroke-width="1.5" stroke-dasharray="1 7"/><rect x="-17" y="-43" width="12" height="4" rx=".6" fill="#d4bd84"/><path d="M-15-41h8" stroke="#4e4835" stroke-width=".8"/><rect x="17" y="-8" width="9" height="16" rx="2" fill="#152534" stroke="#677482"/><rect x="-27" y="-9" width="9" height="17" rx="2" fill="#152534" stroke="#677482"/><path d="M-23-9v-7m-2 12h4m-4 3h4" stroke="#8795a0" stroke-width="1"/>`;
    }
    if (c.kind === "chief") {
      outfit += `<path d="M-18-57h10m-10 3h10m16-3h10m-10 3h10" stroke="#dec17d" stroke-width="2"/><rect x="6" y="-44" width="4" height="3" fill="#a65955"/><rect x="10" y="-44" width="4" height="3" fill="#76a2af"/><rect x="14" y="-44" width="4" height="3" fill="#d7c283"/>`;
    }
    if (c.kind === "agent") {
      outfit = `<path d="M-18-55l8-4v11h20v-11l8 4 3 48h-42Z" fill="#26394a" stroke="#111f2c" stroke-width="1.5"/><path d="M-16-53v13m32-13v13" stroke="#5b6b74" stroke-width="5"/><text x="0" y="-33" text-anchor="middle" fill="#e8c978" font-family="Arial" font-size="11" font-weight="bold">FBI</text><path d="M-17-25h14v13h-14Zm20 0h14v13H3Z" fill="#304b5a" stroke="#829194" stroke-width=".6"/><path d="M-14-21h8m12 0h8m-28 5h8m12 0h8" stroke="#172a38" stroke-width="1.5"/><rect x="-22" y="-53" width="7" height="13" rx="1" fill="#162635"/><path d="M-19-53v-7m-2 14h4m-4 3h4" stroke="#8e9ca2" stroke-width=".8"/>`;
    }
    if (c.kind === "lab") {
      outfit = `<path d="M-19-58l8 3 10 26-13-9 4-5-10-7m39-8l-8 3-10 26 13-9-4-5 10-7" fill="#fcfaf2" stroke="#96a7b1" stroke-width=".6"/><path d="M-19-12h13V3h-13ZM7-12h13V3H7Z" fill="#d3dce3" stroke="#93a4ae" stroke-width=".7"/><path d="M-16-15v8m3-9v9" stroke="#527d91" stroke-width="2"/><path d="M-5-47l5 18 6-18" fill="none" stroke="#3b7c8f" stroke-width="1.5"/><rect x="-5" y="-30" width="11" height="15" rx="1" fill="#fffaf0" stroke="#819aa9" stroke-width=".7"/><circle cx=".5" cy="-26" r="2" fill="#86a6b2"/><path d="M-3-22h7m-7 3h5" stroke="#5e8394" stroke-width=".7"/><path d="M0-10v23" stroke="#9aa9b3"/><path d="M1-8v18" stroke="#617d8c" stroke-width="1.5" stroke-dasharray="1 6"/>`;
    }
    if (c.kind === "judge") {
      outfit = `<path d="M-18-57l8 4-2 82h-7Zm36 0l-8 4 2 82h7Z" fill="#444451" stroke="#76717a" stroke-width=".6"/><path d="M-8-48l-2 78m18-78l2 78M-2-35v65m6-65v65" stroke="#141d2a" stroke-width="2"/><path d="M-7-54l7 8 7-8-3 18H-4Z" fill="#e9e5d9" stroke="#9ea3a4" stroke-width=".6"/><path d="M-4-46h8m-8 4h8" stroke="#b7b6b0" stroke-width=".6"/>`;
    }
    if (c.kind === "casual") {
      outfit = `<path d="M-18-56l10 3 8 12 8-12 10-3-5 17-13 4-13-4Z" fill="#59616e" stroke="#25313f"/><path d="M-7-42v18m14-18v18" stroke="#adb0b3" stroke-width="1"/><path d="M-14-18h28l5 13h-38Z" fill="#394654" stroke="#7a8490" stroke-width=".8"/><path d="M-15-14l5 5m25-5l-5 5" stroke="#172c3e"/>`;
    }
    if (c.kind === "custody") {
      outfit = `<path d="M-14-57l14 15 14-15-7 1-7 7-7-7Z" fill="#e39c5b" stroke="#77482f"/><path d="M-18-33h14v14h-14Z" fill="#b05f32" stroke="#e6a46c" stroke-width=".8"/><path d="M0-40V4" stroke="#82492e"/><path d="M-20-6H20" stroke="#e2a16b" stroke-width="1.3"/>`;
    }
    if (c.kind === "longHair" || c.kind === "bobHair") {
      outfit = `<path d="M-12-58q12 14 24 0" fill="none" stroke="${c.accent}" stroke-width="3"/><path d="M-21 0h42" stroke="${c.accent}" stroke-width="4"/><path d="M-19-48v42m8-42v42m11-40v40m11-42v42m8-42v42" stroke="${c.accent}" stroke-opacity=".25" stroke-width=".7"/>`;
      for (let yy = -40; yy < -5; yy += 7) {
        outfit += `<path d="M-16 ${yy}l3 2 3-2m5 0l3 2 3-2m5 0l3 2 3-2" stroke="${c.accent}" stroke-opacity=".45" stroke-width=".6" fill="none"/>`;
      }
      if (c.kind === "bobHair") {
        outfit += `<path d="M-10-55q10 18 20 0" fill="none" stroke="#e3bc78" stroke-width=".8"/><circle cx="0" cy="-42" r="2" fill="#e6bc74"/>`;
      }
    }
    let torsoDetails = "";
    if (["suit", "chief", "officer", "lab", "judge"].includes(c.kind)) {
      torsoDetails += path(`M-11 -62L0 -42L11 -62Z`, c.kind === "lab" ? "#65a8b4" : "#e9e9e4");
      if (c.kind !== "lab" && c.kind !== "judge") {
        torsoDetails += path(`M0 -53l-4 7 3 22 5-2-2-20 3-5Z`, "#344456");
      }
      torsoDetails += path(`M-19 -55L-8 -36L-3 ${hem - 3}M19 -55L8 -36`, "none", 1);
    } else {
      torsoDetails += path(`M-12 -61Q0 -45 12 -61M0 -51L0 ${hem}`, "none", 1);
    }
    if (["chief", "officer", "suit"].includes(c.kind)) {
      torsoDetails += path(`M10 -41l6-3 6 3-1 8-5 4-5-4Z`, c.accent);
    }
    if (c.kind === "chief") {
      torsoDetails += path(`M-22 -58l12 2M10 -56l12-2`, "none", 4).replace(`stroke="${ink}"`, `stroke="${c.accent}"`);
    }
    if (c.kind === "agent") {
      torsoDetails += `<text x="0" y="-31" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="${c.accent}">FBI</text>`;
    }
    if (c.kind === "lab") {
      torsoDetails += `<rect x="7" y="-34" width="12" height="16" rx="2" fill="white" stroke="${ink}"/><path d="M10 -29h6m-6 4h6" stroke="${c.accent}" stroke-width="2"/>`;
    }
    if (["chief", "officer", "agent"].includes(c.kind)) {
      torsoDetails += `<rect x="-22" y="-3" width="44" height="6" rx="2" fill="#202832"/><rect x="-4" y="-4" width="8" height="8" fill="${c.accent}"/>`;
    }
    torsoDetails += detail(outfit, 0, 0);
    let hairLines = "";
    for (let i = 0; i < 7; i++) {
      hairLines += `<path d="M${-17 + i * 5} -15q${c.kind === "casual" || c.kind === "custody" ? -5 : 6} -9 ${10 - i * 2} -9" fill="none" stroke="#f6dab2" stroke-opacity=".19" stroke-width=".8"/>`;
    }
    if (longHair || c.kind === "bobHair") {
      for (const sign of [-1, 1]) {
        hairLines += `<path d="M${sign * 19} -12q${sign * 4} 12 ${sign * 2} 28t${sign * 2} ${longHair ? 23 : 8}" fill="none" stroke="#f0cda7" stroke-opacity=".4" stroke-width="1"/>`;
      }
    }
    let beardWrinkles = "";
    if (c.kind === "suit") {
      beardWrinkles = detail('<path d="M-16 10q16 19 32 0l-4 10q-12 11-24 0Z" fill="#4d3f39" opacity=".22"/><path d="M-9 15l1 2m3 1l1 2m3 0v2m4-3l-1 2m4-5l-1 2" stroke="#594335" stroke-width=".5"/>', 0, 0);
    }
    if (c.kind === "chief" || c.kind === "judge") {
      beardWrinkles = detail('<path d="M-8-9q8-2 16 0m-23 13l-3 2m33-2l3 2m-29 6l-2 5m22-5l2 5" stroke="#9d725b" fill="none" stroke-width=".6"/><path d="M-18-14l-1 8m37-8l1 8" stroke="#c5c5c1" stroke-width="2"/>', 0, 0);
    }
    let headAccessories = "";
    if (c.kind === "lab" || c.kind === "judge") {
      headAccessories += `<g fill="none" stroke="#334757" stroke-width="1.3"><circle cx="-8" cy="-2" r="7"/><circle cx="8" cy="-2" r="7"/><path d="M-1 -2h2"/></g>`;
    }
    if (c.kind === "officer") {
      headAccessories += path("M-22 -14L-18 -27Q0 -34 18 -27L22 -14Z", c.coat) + path("M-23 -14Q0 -5 24 -14Z", "#202d3d") + circle(0, -23, 3, c.accent);
    }
    if (c.kind === "longHair" || c.kind === "bobHair") {
      headAccessories += detail('<circle cx="-21" cy="8" r="1.8" fill="#e8c47b"/><circle cx="21" cy="8" r="1.8" fill="#e8c47b"/>', 0, 0);
    }
    const headPart = joint("head", `
    <!-- Quloqlar -->
    ${circle(-21, 2, 4, c.skin)}
    ${circle(21, 2, 4, c.skin)}
    <!-- Yuz shakli -->
    ${path("M-20 -10Q-22 -26 0 -24Q22 -24 20 -6L17 12Q0 30 -17 12Z", c.skin)}
    <!-- Soch asosi -->
    ${path("M-21 -3L-22 -17Q-12 -32 12 -24L23 -12L20 1L13 -14Q-3 -6 -14 -14Z", c.hair)}
    <!-- Yuz soyasi -->
    ${detail('<path d="M14-12q7 8 2 23L4 21 0 20Q14 13 12 0Z" fill="#805849" opacity=".17"/><path d="M-16 7q4 4 8 2m16 0q4 2 8-2" fill="none" stroke="#a97058" stroke-opacity=".45" stroke-width=".7"/><path d="M-21 0l2 3-2 3m42-6l-2 3 2 3" fill="none" stroke="#9d6e57" stroke-width=".6"/>', 0, 0)}
    <!-- Soch jilvalari -->
    ${detail(hairLines, 0, 0)}
    <!-- Soqol va yosh chiziqlari -->
    ${beardWrinkles}
    <!-- Ko'zlar (Sklera + chaqnoq nur) -->
    <ellipse cx="-8" cy="-2" rx="4" ry="3" fill="#fff8ed"/>
    ${circle(-8, -2, 1.8, "#28394b")}
    <ellipse cx="8" cy="-2" rx="4" ry="3" fill="#fff8ed"/>
    ${circle(8, -2, 1.8, "#28394b")}
    ${detail('<circle cx="-8.5" cy="-2.7" r=".6" fill="white"/><path d="M-12-3q4-3 8 0" fill="none" stroke="#513d37" stroke-width=".7"/>', 0, 0)}
    ${detail('<circle cx="7.5" cy="-2.7" r=".6" fill="white"/><path d="M4-3q4-3 8 0" fill="none" stroke="#513d37" stroke-width=".7"/>', 0, 0)}
    <!-- Qoshlar -->
    ${path("M-13 -9l9 0M4 -9l9 0", "none", 1.7)}
    <!-- Burun -->
    ${path("M0 0l-2 6 4 0", "none", 0.8)}
    <!-- Aksessuarlar (Ko'zoynak, Furaqa) -->
    ${headAccessories}
    <!-- Harakatlanuvchi Og'iz / Jag' (Lip-Sync qo'llab-quvvatlaydi) -->
    ${joint("jaw", `
      ${path("M-6 13Q0 13 6 13", "none", 1.4)}
    `)}
  `);
    let backHair = "";
    if (longHair || c.kind === "bobHair") {
      backHair = path(`M-22 -90Q-29 -122 0 -117Q28 -118 23 -76L26 ${-90 + (longHair ? 50 : 27)}L-26 ${-90 + (longHair ? 50 : 27)}Z`, c.hair);
    }
    return joint("root", `
    <!-- Orqa soch qatlami -->
    ${backHair}

    <!-- Oyoqlar -->
    ${leftLeg}
    ${rightLeg}

    <!-- Gavda -->
    ${joint("torso", `
      <!-- Bo'yin -->
      ${limb({ x: 0, y: -65 }, { x: 0, y: -90 }, c.skin, 12)}
      <!-- Kostyum/forma tanasi -->
      ${path(`M-22 -61Q0 -69 22 -61L23 ${hem}Q0 ${hem + 5} -23 ${hem}Z`, c.coat)}
      ${path(`M5 -62L20 ${hem}L8 ${hem}Z`, "#000000", 0).replace('fill="#000000"', 'fill="#000000" opacity=".12"')}
      <!-- Kasb belgilari va kiyim naqshlari -->
      ${torsoDetails}

      <!-- Qo'llar (Torso ichida ulangan) -->
      ${leftArm}
      ${rightArm}

      <!-- Bosh (Torso ichida ulangan) -->
      ${headPart}
    `)}
  `);
  }
  function applyInvestigationPose(element, poseOrPrefix, prefixOrPose) {
    let p = "";
    let pose = {};
    if (typeof poseOrPrefix === "string") {
      p = poseOrPrefix;
      pose = prefixOrPose || {};
    } else {
      pose = poseOrPrefix || {};
      if (typeof prefixOrPose === "string") {
        p = prefixOrPose;
      }
    }
    let activeP = p;
    let rootEl = element.querySelector(`#${activeP}root`);
    if (!rootEl) {
      const anyRoot = element.querySelector(`[id$="root"]`);
      if (anyRoot && anyRoot.id) {
        activeP = anyRoot.id.replace(/root$/, "");
        rootEl = anyRoot;
      }
    }
    if (rootEl) {
      const rx = pose.rootX ?? pose.hx ?? 0;
      const ry = pose.rootY ?? pose.hy ?? 0;
      const rot = pose.root ?? pose.rootRot ?? 0;
      rootEl.setAttribute("transform", `translate(${rx}, ${ry}) rotate(${rot})`);
    }
    for (const [name, [px, py]] of Object.entries(PIVOTS5)) {
      if (name === "root") continue;
      const el = element.querySelector(`#${activeP}${name}`);
      if (el) {
        if (name === "jaw") {
          const rawMouth = pose.mouth ?? (pose.jaw !== void 0 ? pose.jaw / 2 : 2);
          const dropY = Math.min(6, Math.max(0, (rawMouth - 2) * 0.5));
          el.setAttribute("transform", `translate(${px}, ${py + dropY})`);
        } else {
          const angle = pose[name] ?? 0;
          el.setAttribute("transform", `translate(${px}, ${py}) rotate(${angle})`);
        }
      }
    }
  }

  // src/movie/idahoMovie.ts
  var SCENES = [
    {
      id: 0,
      title: "1-Sahna: Moskva shaharchasi (Kechqurun)",
      duration: 32.6,
      bgDef: town,
      audioEn: "story-video/audio/en_scene1_natural.mp3",
      audioUz: "story-video/audio/uz_scene1.mp3",
      subEn: "Moscow, Idaho. A quiet college town built around the University of Idaho. On November 2022, Madison, Kaylee, Xana, and Ethan were living ordinary student lives, laughing with friends, with their whole lives ahead of them.",
      subUz: "Moskva shaharchasi, Aydaxo. Universitet atrofidagi osoyishta talabalar shaharchasi. Medison, Keyli, Zana va Itan kulib, do'stlari bilan kelgusi kunlar rejalarini tuzishar edi. Ularning butun hayoti hali oldinda edi.",
      setup: (svg, t) => {
        let content = "";
        if (t >= 14) {
          const progress = Math.min(1, (t - 14) / 3.5);
          const walkOff = t >= 25 ? (t - 25) * 40 : 0;
          const isWalking = t < 25 || t >= 27.5;
          const yBob = isWalking ? Math.abs(Math.sin(t * 6.2)) * 3.5 : Math.sin(t * 2) * 1.5;
          const x1 = 300 - (1 - progress) * 120 + walkOff;
          const x2 = 470 - (1 - progress) * 120 + walkOff;
          const x3 = 650 - (1 - progress) * 120 + walkOff;
          const x4 = 820 - (1 - progress) * 120 + walkOff;
          content += `
              <g class="students-group" opacity="${Math.min(1, (t - 14) * 0.9)}">
                <!-- Madison Mogen -->
                <g transform="translate(${x1}, ${475 - yBob}) scale(1)">
                  ${getStudentGirlMarkup("s1_mad_")}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#ec4899" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#fbcfe8">Madison M.</text>
                </g>

                <!-- Kaylee Goncalves -->
                <g transform="translate(${x2}, ${475 - yBob}) scale(1)">
                  ${getStudentGirl2Markup("s1_kay_")}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#38bdf8" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#bae6fd">Kaylee G.</text>
                </g>

                <!-- Xana Kernodle -->
                <g transform="translate(${x3}, ${475 - yBob}) scale(1)">
                  ${getStudentGirl3Markup("s1_xan_")}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#10b981" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#a7f3d0">Xana K.</text>
                </g>

                <!-- Ethan Chapin -->
                <g transform="translate(${x4}, ${475 - yBob}) scale(1)">
                  ${getStudentGuyMarkup("s1_eth_")}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#f59e0b" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#fde68a">Ethan C.</text>
                </g>
              </g>
            `;
        }
        return content;
      }
    },
    {
      id: 1,
      title: "2-Sahna: Ijara uy, tun",
      duration: 25,
      bgDef: house,
      audioEn: "story-video/audio/en_scene2_natural.mp3",
      audioUz: "story-video/audio/uz_scene2.mp3",
      subEn: "In the early hours of November 13th, a masked figure entered the rented house. Within minutes, four lives were taken. Two roommates survived in fear. Police were called late that morning.",
      subUz: "13-noyabr tongida uyga niqobli odam kirdi. Bir necha daqiqada 4 begunoh yosh hayotdan ko'z yumdi. Ikki uy sherigi omon qoldi. Politsiyaga esa o'sha kuni, tushga yaqin xabar berildi.",
      setup: (svg, t) => {
        let content = "";
        content += getClockSvg(1160, 95, 0.9);
        if (t >= 3 && t < 11.5) {
          const walk = Math.min(480, (t - 3) * 60);
          const creepBob = Math.sin(t * 6.5) * 2.5;
          content += `
              <g transform="translate(${1050 - walk}, ${485 + creepBob}) scale(0.95)" opacity="${t > 10.5 ? 0 : 0.95}">
                <!-- Black Masked Figure Silhouette -->
                <path d="M-15,-110 C-15,-125 15,-125 15,-110 C15,-95 10,-85 -15,-85 Z" fill="#000000"/>
                <path d="M-22,-85 L22,-85 L28,0 L-28,0 Z" fill="#050508"/>
                <rect x="-24" y="0" width="20" height="90" fill="#020204"/>
                <rect x="4" y="0" width="20" height="90" fill="#020204"/>
                <line x1="-12" y1="-95" x2="12" y2="-95" stroke="#1e293b" stroke-width="2"/>
              </g>
            `;
        }
        if (t >= 13.5) {
          const tremble = Math.sin(t * 28) * 1.5;
          const breath = Math.sin(t * 5) * 1.8;
          content += `
              <g transform="translate(${420 + tremble}, ${500 + breath}) scale(0.82)" opacity="${Math.min(1, (t - 13.5) * 1.5)}">
                <g transform="translate(-35, 0)">
                  ${getInvestigationMarkup("rm1_", "roommateOne")}
                </g>
                <g transform="translate(35, 0)">
                  ${getInvestigationMarkup("rm2_", "roommateTwo")}
                </g>
                <rect x="-85" y="-235" width="170" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#ef4444" stroke-width="1"/>
                <text x="0" y="-220" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="10" font-weight="800" fill="#fca5a5">SURVIVING ROOMMATES \u{1F628}</text>
              </g>
            `;
        }
        if (t >= 19) {
          content += getPoliceTapeSvg(100, 560, 1200, -2);
        }
        return content;
      }
    },
    {
      id: 2,
      title: "3-Sahna: Politsiya bo\u2018limi va Oq Elantra",
      duration: 28,
      bgDef: station,
      audioEn: "story-video/audio/en_scene3_natural.mp3",
      audioUz: "story-video/audio/uz_scene3.mp3",
      subEn: "The investigation hit a wall. Weeks passed in fear. Then investigators spotted a detail on surveillance: a white Hyundai Elantra passing the house again and again. Whose car was it?",
      subUz: "Tergov boshi berk ko'chaga kirdi. Guvoh ham, qurol ham yo'q. Shunda videolarda bitta detal topildi: uy oldidan qayta-qayta o'tgan oq Hyundai Elantra mashinasi. Bu kimniki edi?",
      setup: (svg, t) => {
        let content = "";
        const chiefBob = Math.sin(t * 1.5) * 1.5;
        const detBob = Math.sin(t * 1.8) * 1.5;
        content += `
            <g transform="translate(360, ${485 + chiefBob}) scale(1)">
              ${getInvestigationMarkup("s3_chief_", "policeChief")}
            </g>
            <g transform="translate(860, ${485 + detBob}) scale(1)">
              ${getInvestigationMarkup("s3_det_", "detective")}
            </g>
          `;
        if (t >= 2 && t < 10) {
          content += `
              <g transform="translate(640, 220)">
                <rect x="-140" y="-50" width="280" height="95" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
                <text x="0" y="-25" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="13" font-weight="900" fill="#f87171">CRITICAL OBSTACLES:</text>
                <text x="0" y="-3" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">\u274C NO EYE WITNESSES</text>
                <text x="0" y="18" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">\u274C NO WEAPON FOUND</text>
                <text x="0" y="38" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">\u274C NO SUSPECT CONNECTION</text>
              </g>
            `;
        }
        if (t >= 10 && t < 18) {
          content += getCalendarSvg(640, 260, 1.1);
        }
        if (t >= 18) {
          content += getCctvMonitorSvg(640, 280, 1.25);
        }
        return content;
      }
    },
    {
      id: 3,
      title: "4-Sahna: DNK Laboratoriyasi (Genetik Genealogiya)",
      duration: 38,
      bgDef: lab,
      audioEn: "story-video/audio/en_scene4_natural.mp3",
      audioUz: "story-video/audio/uz_scene4.mp3",
      subEn: "A knife sheath was found with touch DNA. When it matched no one in CODIS, Othram lab built a genetic family tree. Step by step, it pointed to one family in Pennsylvania.",
      subUz: "Pichoq g'ilofidan DNK izi topildi. Bazada u hech kimga to'g'ri kelmadi. Shunda genetik genealogiya orqali oila daraxti tuzildi va u Pensilvaniyadagi bitta oilaga olib bordi.",
      setup: (svg, t) => {
        let content = "";
        const s4detBob = Math.sin(t * 1.6) * 1.5;
        const s4dnaBob = Math.sin(t * 2.2) * 1.2;
        const s4fbiBob = Math.sin(t * 1.8) * 1.2;
        content += `
            <g transform="translate(280, ${485 + s4detBob}) scale(1)">
              ${getInvestigationMarkup("s4_det_", "detective")}
            </g>
            <g transform="translate(640, ${485 + s4dnaBob}) scale(1)">
              ${getInvestigationMarkup("s4_dna_", "dnaExpert")}
            </g>
            <g transform="translate(1000, ${485 + s4fbiBob}) scale(1)">
              ${getInvestigationMarkup("s4_fbi_", "fbiAgent")}
            </g>
          `;
        if (t < 9) {
          content += getEvidenceBagSvg(460, 360, 1);
        }
        if (t >= 9 && t < 19) {
          content += getDnaHelixSvg(640, 210, 0.95, false);
        }
        if (t >= 19) {
          content += getFamilyTreeSvg(640, 220, 1.15);
        }
        return content;
      }
    },
    {
      id: 4,
      title: "5-Sahna: Pensilvaniya va Qo\u2018lga olish",
      duration: 32.5,
      bgDef: home,
      audioEn: "story-video/audio/en_scene5_natural.mp3",
      audioUz: "story-video/audio/uz_scene5.mp3",
      subEn: "The suspect was Bryan Kohberger, a criminology student. Investigators collected a swab from his parents' trash\u2014a 99.99% DNA match. Six weeks after the murders, he was arrested.",
      subUz: "Gumondor kriminologiya talabasi Brayan Koberger bo'lib chiqdi. Ota-onasi axlatidan olingan DNK g'ilofdagi bilan 99.99% mos tushdi. Olti hafta o'tgach, u hibsga olindi.",
      setup: (svg, t) => {
        let content = "";
        if (t < 10) {
          const susBob = Math.sin(t * 1.5) * 1.2;
          content += `
              <g transform="translate(640, ${485 + susBob}) scale(1.05)">
                ${getInvestigationMarkup("s5_sus_", "suspect")}
                <rect x="-140" y="-245" width="280" height="26" rx="6" fill="rgba(15,23,42,0.92)" stroke="#38bdf8" stroke-width="1.2"/>
                <text x="0" y="-228" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#e2e8f0">Bryan Kohberger \xB7 Criminology Student</text>
              </g>
            `;
        }
        if (t >= 10 && t < 21) {
          content += getTrashCanSvg(420, 480, 1.1);
          content += `
              <g transform="translate(320, 485) scale(1)">
                ${getInvestigationMarkup("s5_det2_", "detective")}
              </g>
            `;
          content += getDnaHelixSvg(880, 220, 0.9, true);
        }
        if (t >= 21) {
          content += getPoliceCarSvg(980, 480, 1.2, true);
          const susArrBob = Math.sin(t * 1.4) * 1;
          content += `
              <g transform="translate(640, ${485 + susArrBob}) scale(1)">
                <!-- Suspect Handcuffed -->
                ${getInvestigationMarkup("s5_sus_arr_", "suspect")}
              </g>
              <g transform="translate(520, 485) scale(1)">
                ${getInvestigationMarkup("s5_fbi2_", "fbiAgent")}
              </g>
              <g transform="translate(760, 485) scale(1)">
                ${getInvestigationMarkup("s5_off_", "policeOfficer")}
              </g>
              <!-- Arrest Banner -->
              <rect x="490" y="220" width="300" height="32" rx="6" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
              <text x="640" y="242" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="13" font-weight="900" fill="#fca5a5">6 WEEKS LATER \xB7 ARREST IN PA</text>
            `;
        }
        return content;
      }
    },
    {
      id: 5,
      title: "6-Sahna: Sud zali va Abadiy Xotira",
      duration: 31.5,
      bgDef: court,
      audioEn: "story-video/audio/en_scene6_natural.mp3",
      audioUz: "story-video/audio/uz_scene6.mp3",
      subEn: "In July 2025, he pleaded guilty. Sentence: four consecutive life terms. Four names remain: Madison, Kaylee, Xana, Ethan. We remember them not for how they died, but for how they lived.",
      subUz: "2025-yil iyulida u aybini tan oldi. Hukm: to'rtta umrbod qamoq jazosi. Biz uchun to'rt ism abadiy qoldi: Medison, Keyli, Zana, Itan. Biz ularni go'zal hayoti bilan eslaymiz.",
      setup: (svg, t) => {
        let content = "";
        if (t < 18) {
          const judgeBob = Math.sin(t * 1.4) * 1;
          const susCourtBob = Math.sin(t * 1.2) * 0.8;
          content += `
              <!-- Judge at bench -->
              <g transform="translate(640, ${430 + judgeBob}) scale(1.15)">
                ${getInvestigationMarkup("s6_judge_", "judge")}
              </g>
              <!-- Suspect on left with bowed head in orange custody suit -->
              <g transform="translate(320, ${485 + susCourtBob}) scale(1)">
                ${getInvestigationMarkup("s6_suscourt_", "suspectCourt")}
              </g>
              <!-- Benches with survivors on right -->
              <g transform="translate(980, 490) scale(0.9)">
                ${getInvestigationMarkup("s6_rm1_", "roommateOne")}
              </g>
            `;
          const isStriking = t >= 6 && t <= 9 || t >= 14 && t <= 17;
          const strikeRot = isStriking ? -25 + Math.sin(t % 1.5 * 8) * 35 : -25;
          content += getGavelSvg(640, 520, 1.15, strikeRot);
        }
        if (t >= 18) {
          const vigilProgress = Math.min(1, (t - 18) / 3);
          const float1 = Math.sin(t * 1.8) * 5;
          const float2 = Math.sin(t * 1.8 + 1.2) * 5;
          const float3 = Math.sin(t * 1.8 + 2.4) * 5;
          const float4 = Math.sin(t * 1.8 + 3.6) * 5;
          content += `
              <!-- 4 Memorial Candles -->
              ${getCandlesSvg(640, 480, 1.25)}

              <!-- 4 Translucent Smiling Students (Gentle floating & glowing halo) -->
              <g class="memorial-souls" opacity="${0.85 * vigilProgress}">
                <g transform="translate(320, ${390 + float1}) scale(0.95)">
                  ${getStudentGirlMarkup("mem_mad_")}
                </g>
                <g transform="translate(530, ${390 + float2}) scale(0.95)">
                  ${getStudentGirl2Markup("mem_kay_")}
                </g>
                <g transform="translate(750, ${390 + float3}) scale(0.95)">
                  ${getStudentGirl3Markup("mem_xan_")}
                </g>
                <g transform="translate(960, ${390 + float4}) scale(0.95)">
                  ${getStudentGuyMarkup("mem_eth_")}
                </g>
                <!-- Final Memorial Dedication -->
                <rect x="340" y="580" width="600" height="34" rx="8" fill="rgba(15,23,42,0.92)" stroke="#fbbf24" stroke-width="1.5"/>
                <text x="640" y="602" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="13" font-weight="800" fill="#fde68a" letter-spacing="1">
                  MADISON \xB7 KAYLEE \xB7 XANA \xB7 ETHAN \u2014 FOREVER IN OUR HEARTS
                </text>
              </g>
            `;
        }
        return content;
      }
    }
  ];
  var currentSceneIdx = 0;
  var sceneStartTime = 0;
  var isPlaying = false;
  var isUzbek = false;
  var showSubtitles = true;
  var animFrame = null;
  var currentBgInstance = null;
  var audioPlayer = document.getElementById("audio-player");
  var stageSvg = document.getElementById("stage-svg");
  var subtitleBar = document.getElementById("subtitle-bar");
  var fadeOverlay = document.getElementById("fade-overlay");
  var playPauseBtn = document.getElementById("play-pause-btn");
  var currentTimeEl = document.getElementById("current-time");
  var timelineFill = document.getElementById("timeline-fill");
  var sceneIndicator = document.getElementById("scene-indicator");
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }
  var activeBgKey = null;
  function applyBackground(targetKey, bgDef) {
    if (activeBgKey === targetKey && currentBgInstance) return;
    const bgGroup = document.getElementById("bg-container");
    if (!bgGroup) return;
    if (activeBgKey && activeBgKey.startsWith("sc5_") && targetKey.startsWith("sc5_")) {
      fadeOverlay.classList.add("blackout");
      setTimeout(() => {
        fadeOverlay.classList.remove("blackout");
      }, 400);
    }
    activeBgKey = targetKey;
    bgGroup.innerHTML = "";
    currentBgInstance = bgDef.build(bgGroup);
  }
  function loadScene(idx, autoPlay = true) {
    currentSceneIdx = Math.max(0, Math.min(SCENES.length - 1, idx));
    const sc = SCENES[currentSceneIdx];
    document.querySelectorAll(".chapter-tab").forEach((tab, i) => {
      tab.classList.toggle("active", i === currentSceneIdx);
    });
    sceneIndicator.textContent = sc.title;
    const audioSrc = isUzbek ? sc.audioUz : sc.audioEn;
    audioPlayer.src = audioSrc;
    audioPlayer.currentTime = 0;
    sceneStartTime = 0;
    subtitleBar.textContent = isUzbek ? sc.subUz : sc.subEn;
    subtitleBar.style.display = showSubtitles ? "block" : "none";
    stageSvg.innerHTML = "";
    const bgGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    bgGroup.setAttribute("id", "bg-container");
    stageSvg.appendChild(bgGroup);
    const sceneLayer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    sceneLayer.setAttribute("id", "scene-layer");
    stageSvg.appendChild(sceneLayer);
    activeBgKey = null;
    currentBgInstance = null;
    const initialKey = currentSceneIdx === 5 && sceneStartTime >= 18 ? "sc5_town_vigil" : currentSceneIdx === 5 ? "sc5_court" : `sc${currentSceneIdx}`;
    const initialDef = currentSceneIdx === 5 && sceneStartTime >= 18 ? town : sc.bgDef;
    applyBackground(initialKey, initialDef);
    renderFrame(0);
    if (autoPlay) {
      audioPlayer.play().then(() => {
        isPlaying = true;
        playPauseBtn.textContent = "\u23F8";
      }).catch(() => {
        isPlaying = false;
        playPauseBtn.textContent = "\u25B6";
      });
    } else {
      isPlaying = false;
      playPauseBtn.textContent = "\u25B6";
    }
  }
  function getSpeechMouth(t, isSpeaking = true) {
    if (!isSpeaking) return 1.5;
    const phraseCycle = t % 2.6;
    if (phraseCycle > 2.05) return 1.5;
    const syl = Math.sin(t * 6.2);
    if (syl <= 0) return 1.5;
    const variation = 0.75 + 0.25 * Math.sin(t * 2.8);
    return 1.8 + Math.pow(syl, 1.3) * 3.6 * variation;
  }
  function animateSceneCharacters(sceneIdx, t, stage) {
    if (sceneIdx === 0) {
      if (t >= 20) {
        const isWalking = t < 36 || t >= 39;
        const walkPhase = t * 6.2;
        const legSwing = isWalking ? Math.sin(walkPhase) * 22 : 0;
        const armSwing = isWalking ? -Math.sin(walkPhase) * 18 : 0;
        const madSpeaking = t >= 36 && t < 39;
        applyStudentGirlPose(stage, {
          legL: isWalking ? legSwing : 3,
          shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
          legR: isWalking ? -legSwing : -3,
          shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
          torso: isWalking ? 3 : Math.sin(t * 1.8) * 1.5,
          head: isWalking ? -1 : 3 + Math.sin(t * 1.5) * 3,
          armL: isWalking ? armSwing : 14 + Math.sin(t * 2) * 3,
          forearmL: isWalking ? -15 + armSwing * 0.4 : -22,
          armR: isWalking ? -armSwing : -20 + Math.sin(t * 2.5) * 5,
          forearmR: isWalking ? -15 - armSwing * 0.4 : -35,
          mouth: getSpeechMouth(t, madSpeaking)
        }, "s1_mad_");
        const kaySpeaking = t >= 42 && t < 45;
        applyStudentGirl2Pose(stage, {
          legL: isWalking ? legSwing : 3,
          shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
          legR: isWalking ? -legSwing : -3,
          shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
          torso: isWalking ? 3 : -2 + Math.sin(t * 1.6) * 1.5,
          head: isWalking ? -1 : -4 + Math.sin(t * 2.4) * 4,
          armL: isWalking ? armSwing : 14,
          forearmL: -20,
          armR: isWalking ? -armSwing : -85 + Math.sin(t * 2) * 5,
          forearmR: isWalking ? -15 : -70,
          mouth: getSpeechMouth(t, kaySpeaking)
        }, "s1_kay_");
        applyStudentGirl3Pose(stage, {
          legL: isWalking ? legSwing : 4,
          shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
          legR: isWalking ? -legSwing : -4,
          shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
          torso: isWalking ? 3 : 2 + Math.sin(t * 2.1) * 1.2,
          head: isWalking ? -1 : 4 + Math.sin(t * 1.6) * 3,
          armL: isWalking ? armSwing : -55 + Math.sin(t * 1.5) * 4,
          forearmL: -45,
          armR: isWalking ? -armSwing : -20,
          forearmR: -25,
          mouth: 1.8
        }, "s1_xan_");
        const ethSpeaking = t >= 39 && t < 42;
        applyStudentGuyPose(stage, {
          legL: isWalking ? legSwing : 4,
          shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
          legR: isWalking ? -legSwing : -4,
          shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
          torso: isWalking ? 3 : Math.sin(t * 1.4) * 2,
          head: isWalking ? -1 : Math.sin(t * 2) * 3,
          armL: isWalking ? armSwing : 15,
          forearmL: -15,
          armR: isWalking ? -armSwing : -25 + Math.sin(t * 1.8) * 6,
          forearmR: -30,
          mouth: getSpeechMouth(t, ethSpeaking)
        }, "s1_eth_");
      }
    } else if (sceneIdx === 1) {
      if (t >= 25) {
        const tremble = Math.sin(t * 28) * 1.5;
        const breath = Math.sin(t * 5) * 1.5;
        applyInvestigationPose(stage, {
          torso: breath,
          head: -5 + tremble * 0.6,
          armL: 24,
          forearmL: -60,
          armR: -24,
          forearmR: -60,
          legL: 6,
          legR: -6,
          mouth: 2.2
          // frozen fearful gasp, steady (no flapping)
        }, "rm1_");
        applyInvestigationPose(stage, {
          torso: -breath,
          head: 6 - tremble * 0.6,
          armL: 28,
          forearmL: -50,
          armR: -22,
          forearmR: -55,
          legL: 5,
          legR: -5,
          mouth: 2.2
        }, "rm2_");
      }
    } else if (sceneIdx === 2) {
      applyInvestigationPose(stage, {
        torso: Math.sin(t * 1.5) * 1.5,
        head: 4 + Math.sin(t * 1.1) * 3,
        armL: 16,
        forearmL: -25,
        armR: -16,
        forearmR: -25,
        mouth: 1.5
        // Chief silent, focused
      }, "s3_chief_");
      if (t >= 28) {
        applyInvestigationPose(stage, {
          torso: 8,
          head: -4 + Math.sin(t * 1.2) * 2,
          armL: 14,
          forearmL: -15,
          armR: -54 + Math.sin(t * 1.8) * 2.5,
          forearmR: -22,
          mouth: getSpeechMouth(t, true)
          // Detective explaining car lead
        }, "s3_det_");
      } else {
        applyInvestigationPose(stage, {
          torso: 2,
          head: Math.sin(t * 1.3) * 5,
          armL: 14,
          forearmL: -20,
          armR: -78 + Math.sin(t * 1.5) * 3,
          forearmR: -85,
          mouth: getSpeechMouth(t, t >= 4 && t <= 14)
        }, "s3_det_");
      }
    } else if (sceneIdx === 3) {
      const typeOsc = Math.sin(t * 7.5);
      applyInvestigationPose(stage, {
        torso: 4,
        head: Math.sin(t * 1.4) * 6,
        armL: -38,
        forearmL: -45 + typeOsc * 4,
        armR: -38,
        forearmR: -45 - typeOsc * 4,
        mouth: getSpeechMouth(t, t >= 16 && t <= 32)
      }, "s4_dna_");
      applyInvestigationPose(stage, {
        torso: 2,
        head: 6 + Math.sin(t * 1.2) * 2,
        armL: -32,
        forearmL: -42,
        armR: -36,
        forearmR: -48,
        mouth: 1.5
      }, "s4_det_");
      const fbiNod = t >= 32 ? Math.sin((t - 32) * 3) * 6 : 0;
      applyInvestigationPose(stage, {
        torso: -2,
        head: fbiNod,
        armL: 20,
        forearmL: -55,
        armR: -20,
        forearmR: -55,
        mouth: 1.5
      }, "s4_fbi_");
    } else if (sceneIdx === 4) {
      if (t < 16) {
        applyInvestigationPose(stage, {
          torso: Math.sin(t * 1.5) * 1,
          head: Math.sin(t * 0.8) * 2.5,
          armL: -42,
          forearmL: -48,
          armR: -12,
          forearmR: -16,
          mouth: 1.5
          // Kohberger silent!
        }, "s5_sus_");
      } else if (t >= 16 && t < 36) {
        applyInvestigationPose(stage, {
          torso: 25,
          head: 18,
          legL: 14,
          shinL: -10,
          legR: -12,
          shinR: 16,
          armL: -15,
          forearmL: -20,
          armR: 44,
          forearmR: 20 + Math.sin(t * 2) * 3,
          mouth: 1.5
        }, "s5_det2_");
      } else if (t >= 36) {
        applyInvestigationPose(stage, {
          torso: 6,
          head: 16 + Math.sin(t * 1.2) * 1.5,
          armL: 26,
          forearmL: -55,
          armR: -26,
          forearmR: -55,
          mouth: 1.5
          // Silent!
        }, "s5_sus_arr_");
        applyInvestigationPose(stage, {
          torso: Math.sin(t * 2) * 1.2,
          head: -2,
          armL: 15,
          forearmL: -20,
          armR: -35,
          forearmR: -35,
          mouth: 1.5
        }, "s5_fbi2_");
        applyInvestigationPose(stage, {
          torso: -Math.sin(t * 2) * 1.2,
          head: 2,
          armL: 35,
          forearmL: -35,
          armR: -15,
          forearmR: -20,
          mouth: 1.5
        }, "s5_off_");
      }
    } else if (sceneIdx === 5) {
      if (t < 28) {
        const isStriking = t >= 8 && t <= 11 || t >= 20 && t <= 23;
        const strikePhase = isStriking ? Math.sin(t % 1.5 * 8) : 0;
        applyInvestigationPose(stage, {
          torso: 0,
          head: 2 + Math.sin(t * 1.2) * 2,
          armL: 14,
          forearmL: -25,
          armR: isStriking ? -70 + strikePhase * 40 : -25,
          forearmR: isStriking ? -45 : -35,
          mouth: getSpeechMouth(t, true)
        }, "s6_judge_");
        applyInvestigationPose(stage, {
          torso: 8,
          head: 22,
          armL: 20,
          forearmL: -45,
          armR: -20,
          forearmR: -45,
          mouth: 1.5
          // Kohberger completely silent in court!
        }, "s6_suscourt_");
        applyInvestigationPose(stage, {
          torso: 4,
          head: -6,
          armL: 15,
          forearmL: -35,
          armR: -15,
          forearmR: -35,
          mouth: 1.5
        }, "s6_rm1_");
      } else {
        const memTilt = (i) => Math.sin(t * 1.2 + i * 0.9) * 2;
        applyStudentGirlPose(stage, {
          torso: memTilt(0),
          head: -memTilt(0),
          armL: 14,
          forearmL: -18,
          armR: -14,
          forearmR: -18,
          mouth: 2.8
          // gentle peaceful smile
        }, "mem_mad_");
        applyStudentGirl2Pose(stage, {
          torso: memTilt(1),
          head: -memTilt(1),
          armL: 14,
          forearmL: -18,
          armR: -14,
          forearmR: -18,
          mouth: 2.8
        }, "mem_kay_");
        applyStudentGirl3Pose(stage, {
          torso: memTilt(2),
          head: -memTilt(2),
          armL: 14,
          forearmL: -18,
          armR: -14,
          forearmR: -18,
          mouth: 2.8
        }, "mem_xan_");
        applyStudentGuyPose(stage, {
          torso: memTilt(3),
          head: -memTilt(3),
          armL: 14,
          forearmL: -18,
          armR: -14,
          forearmR: -18,
          mouth: 2.8
        }, "mem_eth_");
      }
    }
  }
  function renderFrame(time) {
    sceneStartTime = time;
    const sc = SCENES[currentSceneIdx];
    if (!sc) return;
    let neededKey = `sc${currentSceneIdx}`;
    let neededDef = sc.bgDef;
    if (currentSceneIdx === 5) {
      if (sceneStartTime >= 18) {
        neededKey = "sc5_town_vigil";
        neededDef = town;
      } else {
        neededKey = "sc5_court";
        neededDef = court;
      }
    }
    applyBackground(neededKey, neededDef);
    if (currentBgInstance) {
      const isVigil = currentSceneIdx === 5 && sceneStartTime >= 18;
      currentBgInstance.update(sceneStartTime, {
        dawn: currentSceneIdx === 1 ? Math.min(1, sceneStartTime / 25) : 0,
        sirens: currentSceneIdx === 1 && sceneStartTime >= 19 || currentSceneIdx === 4 && sceneStartTime >= 21 ? 1 : 0,
        vigil: isVigil ? 1 : 0,
        treeGrowth: currentSceneIdx === 3 ? Math.min(1, sceneStartTime / 25) : 0
      });
    }
    const sceneLayer = document.getElementById("scene-layer");
    if (sceneLayer && sc.setup) {
      sceneLayer.innerHTML = sc.setup(stageSvg, sceneStartTime);
    }
    animateSceneCharacters(currentSceneIdx, sceneStartTime, stageSvg);
    if (currentSceneIdx === 1 && sceneStartTime >= 11.5 && sceneStartTime <= 13.5) {
      fadeOverlay.classList.add("blackout");
    } else if (sceneStartTime >= sc.duration - 0.5) {
      fadeOverlay.classList.add("blackout");
    } else {
      fadeOverlay.classList.remove("blackout");
    }
    currentTimeEl.textContent = formatTime(sceneStartTime);
    const pct = sceneStartTime / sc.duration * 100;
    timelineFill.style.width = `${Math.min(100, pct).toFixed(1)}%`;
  }
  function tick() {
    if (isPlaying && !audioPlayer.paused) {
      renderFrame(audioPlayer.currentTime);
    }
    animFrame = requestAnimationFrame(tick);
  }
  audioPlayer.onended = () => {
    fadeOverlay.classList.add("blackout");
    setTimeout(() => {
      fadeOverlay.classList.remove("blackout");
      if (currentSceneIdx < SCENES.length - 1) {
        loadScene(currentSceneIdx + 1, true);
      } else {
        isPlaying = false;
        playPauseBtn.textContent = "\u21BA";
      }
    }, 500);
  };
  playPauseBtn.addEventListener("click", () => {
    if (audioPlayer.paused) {
      audioPlayer.play().then(() => {
        isPlaying = true;
        playPauseBtn.textContent = "\u23F8";
      }).catch((err) => {
        console.warn("Audio play error:", err);
        isPlaying = true;
        playPauseBtn.textContent = "\u23F8";
      });
    } else {
      audioPlayer.pause();
      isPlaying = false;
      playPauseBtn.textContent = "\u25B6";
    }
  });
  document.getElementById("prev-scene-btn")?.addEventListener("click", () => {
    loadScene(currentSceneIdx - 1, isPlaying);
  });
  document.getElementById("next-scene-btn")?.addEventListener("click", () => {
    loadScene(currentSceneIdx + 1, isPlaying);
  });
  document.getElementById("restart-scene-btn")?.addEventListener("click", () => {
    loadScene(currentSceneIdx, isPlaying);
  });
  document.querySelectorAll(".chapter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = parseInt(tab.getAttribute("data-scene"), 10);
      loadScene(idx, true);
    });
  });
  document.getElementById("btn-lang-en")?.addEventListener("click", (e) => {
    isUzbek = false;
    document.getElementById("btn-lang-en").classList.add("active");
    document.getElementById("btn-lang-uz").classList.remove("active");
    loadScene(currentSceneIdx, isPlaying);
  });
  document.getElementById("btn-lang-uz")?.addEventListener("click", (e) => {
    isUzbek = true;
    document.getElementById("btn-lang-uz").classList.add("active");
    document.getElementById("btn-lang-en").classList.remove("active");
    loadScene(currentSceneIdx, isPlaying);
  });
  document.getElementById("btn-toggle-sub")?.addEventListener("click", () => {
    showSubtitles = !showSubtitles;
    subtitleBar.style.display = showSubtitles ? "block" : "none";
  });
  document.getElementById("fullscreen-btn")?.addEventListener("click", () => {
    const vp = document.getElementById("viewport");
    if (!document.fullscreenElement) {
      vp.requestFullscreen().catch(() => {
      });
    } else {
      document.exitFullscreen().catch(() => {
      });
    }
  });
  document.getElementById("timeline-track")?.addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const sc = SCENES[currentSceneIdx];
    audioPlayer.currentTime = ratio * sc.duration;
    renderFrame(audioPlayer.currentTime);
  });
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && e.target === document.body) {
      e.preventDefault();
      playPauseBtn.click();
    }
  });
  loadScene(0, false);
  animFrame = requestAnimationFrame(tick);
  window.renderFrame = renderFrame;
  window.loadScene = loadScene;
  var exportModal = document.getElementById("export-modal");
  var exportModalTitle = document.getElementById("export-modal-title");
  var exportModalDesc = document.getElementById("export-modal-desc");
  var exportProgressBox = document.getElementById("export-progress-box");
  var exportProgressFill = document.getElementById("export-progress-fill");
  var exportProgressText = document.getElementById("export-progress-text");
  var exportActionBtn = document.getElementById("export-action-btn");
  var exportCloseBtn = document.getElementById("export-close-btn");
  var exportPollTimer = null;
  async function checkExportStatus() {
    try {
      const res = await fetch("/api/ai/movie/status");
      if (!res.ok) throw new Error("API unavailable");
      return await res.json();
    } catch (err) {
      return null;
    }
  }
  async function openExportModal() {
    if (!exportModal) return;
    exportModal.style.display = "flex";
    if (exportProgressBox) exportProgressBox.style.display = "none";
    const status = await checkExportStatus();
    if (!status) {
      if (exportModalTitle) exportModalTitle.textContent = "\u{1F3AC} Videoga aylantirish";
      if (exportModalDesc) {
        exportModalDesc.innerHTML = "Video fayl kompyuteringizda tayyorlangan:<br><strong style='color:#38bdf8'>idaho_investigation_full_movie.mp4</strong><br><small style='color:#94a3b8'>Fayl: hayol papkasida joylashgan.</small>";
      }
      if (exportActionBtn) {
        exportActionBtn.textContent = "\u{1F4C2} Papkadan ochish";
        exportActionBtn.onclick = () => {
          alert("Fayl sizning hayol papkangizda saqlangan: idaho_investigation_full_movie.mp4");
        };
      }
      return;
    }
    if (status.isRendering) {
      showRenderingProgress();
      return;
    }
    if (status.exists) {
      if (exportModalTitle) exportModalTitle.textContent = "\u{1F389} Video tayyor!";
      if (exportModalDesc) {
        exportModalDesc.innerHTML = `MP4 video muvaffaqiyatli yaratilgan.<br><strong>Hajmi:</strong> ${status.sizeMb} MB | <strong>Sifat:</strong> 1280x720 HD @ 24fps | <strong>Ovoz:</strong> Brian (Tabiiy tezlikda)`;
      }
      if (exportActionBtn) {
        exportActionBtn.textContent = "\u2B07\uFE0F Videoni yuklab olish (MP4)";
        exportActionBtn.style.background = "#10b981";
        exportActionBtn.style.borderColor = "#34d399";
        exportActionBtn.onclick = () => {
          window.location.href = "/api/ai/movie/download";
        };
      }
    } else {
      if (exportModalTitle) exportModalTitle.textContent = "\u{1F3AC} Videoga aylantirish (MP4)";
      if (exportModalDesc) {
        exportModalDesc.textContent = "Tugmani bossangiz, dastur butun filmni avtomatik ravishda YouTube HD formatidagi MP4 videoga aylantiradi.";
      }
      if (exportActionBtn) {
        exportActionBtn.textContent = "\u{1F680} Videoga aylantirishni boshlash";
        exportActionBtn.style.background = "#ef4444";
        exportActionBtn.onclick = startExport;
      }
    }
  }
  function showRenderingProgress() {
    if (exportProgressBox) exportProgressBox.style.display = "block";
    if (exportProgressText) exportProgressText.textContent = "Video render qilinmoqda... Iltimos kuting...";
    if (exportActionBtn) {
      exportActionBtn.disabled = true;
      exportActionBtn.style.opacity = "0.5";
      exportActionBtn.textContent = "\u23F3 Jarayon davom etmoqda...";
    }
    if (exportPollTimer) clearInterval(exportPollTimer);
    exportPollTimer = setInterval(async () => {
      const s = await checkExportStatus();
      if (s && !s.isRendering && s.exists) {
        clearInterval(exportPollTimer);
        if (exportProgressFill) exportProgressFill.style.width = "100%";
        if (exportProgressText) exportProgressText.textContent = "\u2705 Video to'liq tayyor!";
        if (exportActionBtn) {
          exportActionBtn.disabled = false;
          exportActionBtn.style.opacity = "1";
        }
        openExportModal();
      }
    }, 3e3);
  }
  async function startExport() {
    try {
      if (exportActionBtn) exportActionBtn.disabled = true;
      await fetch("/api/ai/movie/export", { method: "POST" });
      showRenderingProgress();
    } catch (err) {
      alert("Eksport qilishda xatolik: " + (err.message || err));
      if (exportActionBtn) exportActionBtn.disabled = false;
    }
  }
  document.getElementById("btn-export-mp4")?.addEventListener("click", openExportModal);
  document.getElementById("btn-export-quick")?.addEventListener("click", openExportModal);
  exportCloseBtn?.addEventListener("click", () => {
    if (exportModal) exportModal.style.display = "none";
    if (exportPollTimer) clearInterval(exportPollTimer);
  });
})();
