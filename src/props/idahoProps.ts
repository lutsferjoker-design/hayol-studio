// ============================================================================
// IDAHO INVESTIGATION PROPS — HIGH RESOLUTION VECTOR ELEMENTS
// Clock (04:00), Police Tape, Calendar, CCTV Monitors (Elantra), DNA Helix,
// Family Tree, Evidence Bag (Sheath + ?), Trash Can, Police Cruiser, Gavel, Candles
// ============================================================================

export interface PropRenderOptions {
  scale?: number;
  opacity?: number;
  active?: boolean;
}

/**
 * 1. Clock (04:00 AM) — Shows the critical night timestamp
 */
export function getClockSvg(x = 0, y = 0, scale = 1): string {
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
        const rad = (angle * Math.PI) / 180;
        const x1 = Math.sin(rad) * 34;
        const y1 = -Math.cos(rad) * 34;
        const x2 = Math.sin(rad) * 39;
        const y2 = -Math.cos(rad) * 39;
        const isMain = i % 3 === 0;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMain ? '#f8fafc' : '#64748b'}" stroke-width="${isMain ? 2.5 : 1.2}" stroke-linecap="round"/>`;
      }).join('')}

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

/**
 * 2. Police Crime Scene Tape — Bold yellow caution diagonal banner
 */
export function getPoliceTapeSvg(x = 0, y = 0, width = 1280, angle = -3): string {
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

/**
 * 3. Calendar — November 2022 with the 13th highlighted
 */
export function getCalendarSvg(x = 0, y = 0, scale = 1): string {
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
      <text x="0" y="28" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="700" fill="#64748b">SUNDAY · MOSCOW, ID</text>
      <!-- Red Circle Marker -->
      <circle cx="0" cy="-3" r="26" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 3"/>
      <!-- Subtext -->
      <line x1="-45" y1="42" x2="45" y2="42" stroke="#e2e8f0" stroke-width="1"/>
      <text x="0" y="56" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="9" font-weight="600" fill="#dc2626">CRITICAL TIMELINE</text>
    </g>
  `;
}

/**
 * 4. CCTV Monitor & White Hyundai Elantra — Surveillance camera with car loop
 */
export function getCctvMonitorSvg(x = 0, y = 0, scale = 1): string {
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
      <text x="-96" y="-59" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#f8fafc">REC · CAM 04 (KING RD)</text>
      <text x="110" y="-59" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#38bdf8">03:29–04:04 AM</text>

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
      <text x="0" y="56" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#f59e0b" letter-spacing="0.5">WHITE HYUNDAI ELANTRA ×3</text>
      <!-- Question mark hovering over car -->
      <circle cx="0" cy="-28" r="14" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
      <text x="0" y="-21" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="18" font-weight="900" fill="#ffffff">?</text>
    </g>
  `;
}

/**
 * 5. DNA Double Helix — Glowing scientific genetic strand with base pairs
 */
export function getDnaHelixSvg(x = 0, y = 0, scale = 1, isMatch = false): string {
  return `
    <g class="prop-dna" transform="translate(${x}, ${y}) scale(${scale})">
      <defs>
        <filter id="dnaGlow">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="${isMatch ? '#10b981' : '#38bdf8'}" flood-opacity="0.6"/>
        </filter>
      </defs>
      <!-- DNA strands -->
      <g filter="url(#dnaGlow)">
        ${Array.from({ length: 8 }).map((_, i) => {
          const dy = i * 20 - 70;
          const phase = (i * 45 * Math.PI) / 180;
          const x1 = Math.sin(phase) * 36;
          const x2 = -Math.sin(phase) * 36;
          const color1 = i % 2 === 0 ? '#38bdf8' : '#818cf8';
          const color2 = i % 2 === 0 ? '#f43f5e' : '#34d399';
          return `
            <!-- Base pair bridge -->
            <line x1="${x1.toFixed(1)}" y1="${dy}" x2="${x2.toFixed(1)}" y2="${dy}" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 2"/>
            <!-- Left strand node -->
            <circle cx="${x1.toFixed(1)}" cy="${dy}" r="5" fill="${color1}" stroke="#ffffff" stroke-width="1.5"/>
            <!-- Right strand node -->
            <circle cx="${x2.toFixed(1)}" cy="${dy}" r="5" fill="${color2}" stroke="#ffffff" stroke-width="1.5"/>
          `;
        }).join('')}
      </g>
      <!-- Status Badge -->
      <rect x="-70" y="80" width="140" height="24" rx="6" fill="${isMatch ? 'rgba(6,78,59,0.92)' : 'rgba(127,29,29,0.92)'}" stroke="${isMatch ? '#34d399' : '#f87171'}" stroke-width="1.5"/>
      <text x="0" y="96" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#ffffff" letter-spacing="0.5">
        ${isMatch ? 'DNA PROFILE MATCH ✓' : 'NO CODIS DATABASE MATCH'}
      </text>
    </g>
  `;
}

/**
 * 6. Family Tree (Genetic Genealogy) — Branch diagram narrowing down to suspect
 */
export function getFamilyTreeSvg(x = 0, y = 0, scale = 1): string {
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
      <text x="0" y="29" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#a7f3d0">PENNSYLVANIA FAMILY LINE ✓</text>

      <!-- Line down to suspect -->
      <line x1="0" y1="38" x2="0" y2="52" stroke="#10b981" stroke-width="2.5"/>

      <!-- Target Node -->
      <rect x="-65" y="52" width="130" height="28" rx="6" fill="#1e1b4b" stroke="#a855f7" stroke-width="2" filter="url(#treeGlow)"/>
      <text x="0" y="70" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="900" fill="#fbcfe8">BRYAN KOHBERGER</text>
    </g>
  `;
}

/**
 * 7. Evidence Bag (Knife Sheath + Question Mark)
 * STRICT RULE: No knife drawn, only the leather sheath and a question mark!
 */
export function getEvidenceBagSvg(x = 0, y = 0, scale = 1): string {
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
        <text x="0" y="9" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="9" font-weight="800" fill="#fca5a5">KNIFE: NEVER FOUND ❓</text>
      </g>
    </g>
  `;
}

/**
 * 8. Trash Can (Pennsylvania curb collection)
 */
export function getTrashCanSvg(x = 0, y = 0, scale = 1): string {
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
        <text x="0" y="3" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="8" font-weight="700" fill="#38bdf8">DNA SWAB 🔍</text>
      </g>
    </g>
  `;
}

/**
 * 9. Police Cruiser with Flashing Lights
 */
export function getPoliceCarSvg(x = 0, y = 0, scale = 1, isNight = true): string {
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

/**
 * 10. Judge Gavel and Sounding Block
 */
export function getGavelSvg(x = 0, y = 0, scale = 1, strikeAngle = -25): string {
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
      <text x="0" y="52" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="10" font-weight="900" fill="#fbbf24">VERDICT: 4 × LIFE</text>
    </g>
  `;
}

/**
 * 11. Memorial Candles (4 glowing candles for the 4 students)
 */
export function getCandlesSvg(x = 0, y = 0, scale = 1): string {
  const students = ['Madison', 'Kaylee', 'Xana', 'Ethan'];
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
      }).join('')}
    </g>
  `;
}

