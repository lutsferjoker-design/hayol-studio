// ============================================================================
// WATTS INVESTIGATION PROPS — HIGH RESOLUTION VECTOR ELEMENTS
// Bodycam HUD, Ring Doorbell HUD, White Work Truck, Polygraph Rig,
// Cervi 319 Oil Tanks, Evidence Phone & Ring, Media Microphones, Memorial Tribute
// ============================================================================

export interface PropRenderOptions {
  scale?: number;
  opacity?: number;
  active?: boolean;
}

/**
 * 1. Bodycam HUD (Axon Body 2) — Realistic Police Recording Overlay
 */
export function getBodycamOverlay(timestamp = "2018-08-13 13:58:24 MDT", officer = "OFCR S. COONROD #140"): string {
  return `
    <g class="prop-bodycam-hud">
      <!-- Top Left Axon Header -->
      <rect x="25" y="25" width="310" height="42" rx="6" fill="rgba(15,23,42,0.8)" stroke="#38bdf8" stroke-width="1.2"/>
      <circle cx="45" cy="46" r="6" fill="#ef4444">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite"/>
      </circle>
      <text x="60" y="42" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#f8fafc">AXON BODY 2 · REC</text>
      <text x="60" y="58" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="600" fill="#94a3b8">${officer}</text>

      <!-- Top Right Timestamp -->
      <rect x="940" y="25" width="315" height="34" rx="6" fill="rgba(15,23,42,0.8)" stroke="#475569" stroke-width="1"/>
      <text x="1097" y="47" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="700" fill="#fbbf24">
        ${timestamp}
      </text>

      <!-- Corner Framing Reticles -->
      <path d="M 40,90 L 40,40 L 90,40" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2.5"/>
      <path d="M 1240,90 L 1240,40 L 1190,40" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2.5"/>
      <path d="M 40,630 L 40,680 L 90,680" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2.5"/>
      <path d="M 1240,630 L 1240,680 L 1190,680" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2.5"/>
    </g>
  `;
}

/**
 * 2. CCTV / Ring Doorbell Screen HUD (Neighbor Nate's Camera)
 */
export function getNeighborCctvHud(x = 100, y = 80, scale = 1): string {
  return `
    <g class="prop-cctv-hud" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Television Screen Bezel -->
      <rect x="0" y="0" width="700" height="420" rx="14" fill="#090d16" stroke="#334155" stroke-width="6"/>
      <rect x="10" y="10" width="680" height="400" rx="8" fill="#020617"/>

      <!-- Scanlines Pattern -->
      <defs>
        <pattern id="cctvScan" width="100" height="4" patternUnits="userSpaceOnUse">
          <line x1="0" y1="2" x2="100" y2="2" stroke="rgba(255,255,255,0.04)" stroke-width="1.5"/>
        </pattern>
      </defs>
      <rect x="10" y="10" width="680" height="400" fill="url(#cctvScan)"/>

      <!-- Camera Feed Label -->
      <rect x="25" y="25" width="280" height="28" rx="4" fill="rgba(15,23,42,0.9)" stroke="#10b981" stroke-width="1"/>
      <circle cx="40" cy="39" r="4.5" fill="#10b981"/>
      <text x="52" y="44" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#f8fafc">CAM 02 - DRIVEWAY (LIVE PLAYBACK)</text>

      <!-- Timestamp -->
      <text x="660" y="44" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="800" fill="#f59e0b">2018-08-13 05:18:32 AM</text>

      <!-- Surveillance Driveway Scene Illustration Inside TV -->
      <g opacity="0.85">
        <!-- Garage & Driveway pavement -->
        <polygon points="120,380 560,380 480,220 200,220" fill="#1e293b"/>
        <rect x="240" y="150" width="200" height="90" fill="#334155" stroke="#475569" stroke-width="2"/>
        <!-- White Pickup Truck backed into garage -->
        <rect x="270" y="200" width="140" height="65" rx="6" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
        <rect x="280" y="210" width="40" height="35" rx="3" fill="#1e293b"/>
        <circle cx="295" cy="265" r="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
        <circle cx="385" cy="265" r="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
        <!-- Silhouette loading item -->
        <circle cx="345" cy="188" r="8" fill="#e2e8f0"/>
        <line x1="345" y1="196" x2="345" y2="230" stroke="#e2e8f0" stroke-width="4"/>
        <line x1="345" y1="210" x2="330" y2="225" stroke="#e2e8f0" stroke-width="3"/>
        <line x1="345" y1="210" x2="360" y2="225" stroke="#e2e8f0" stroke-width="3"/>
      </g>

      <!-- Red Target Reticle over the truck -->
      <circle cx="340" cy="235" r="55" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="8 4">
        <animateTransform attributeName="transform" type="rotate" from="0 340 235" to="360 340 235" dur="10s" repeatCount="indefinite"/>
      </circle>
      <line x1="340" y1="170" x2="340" y2="300" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4 2"/>
      <line x1="275" y1="235" x2="405" y2="235" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4 2"/>
      <rect x="360" y="165" width="135" height="24" rx="4" fill="#ef4444"/>
      <text x="427" y="181" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#fff">SUSPECT VEHICLE</text>
    </g>
  `;
}

/**
 * 3. White Work Truck (Chris Watts' Ford F-250)
 */
export function getWhiteWorkTruck(x = 0, y = 0, scale = 1): string {
  return `
    <g class="prop-truck" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="160" cy="115" rx="155" ry="14" fill="rgba(0,0,0,0.4)" filter="blur(4px)"/>

      <!-- Truck Body -->
      <!-- Bed -->
      <rect x="30" y="45" width="140" height="50" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <!-- Cab -->
      <path d="M 170,95 L 170,35 L 215,35 L 255,55 L 280,55 L 285,95 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <!-- Windows -->
      <polygon points="180,42 215,42 245,58 180,58" fill="#1e293b"/>
      <polygon points="220,42 250,58 220,58" fill="#38bdf8" opacity="0.3"/>
      <!-- Tool Box in Bed -->
      <rect x="40" y="32" width="45" height="20" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.5"/>
      <circle cx="62" cy="42" r="2.5" fill="#cbd5e1"/>

      <!-- Front Grille & Headlight -->
      <rect x="282" y="60" width="8" height="28" rx="2" fill="#475569"/>
      <polygon points="280,62 288,65 288,75 280,75" fill="#fef08a"/>

      <!-- Door Handle & Details -->
      <rect x="195" y="66" width="12" height="3" rx="1.5" fill="#334155"/>
      <line x1="225" y1="35" x2="225" y2="95" stroke="#cbd5e1" stroke-width="1.5"/>

      <!-- Wheels -->
      <g transform="translate(85, 95)">
        <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#334155" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#64748b"/>
        <circle cx="0" cy="0" r="6" fill="#f8fafc"/>
      </g>
      <g transform="translate(245, 95)">
        <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#334155" stroke-width="3"/>
        <circle cx="0" cy="0" r="14" fill="#64748b"/>
        <circle cx="0" cy="0" r="6" fill="#f8fafc"/>
      </g>
    </g>
  `;
}

/**
 * 4. Polygraph Test Rig & Waveform Display (Special Agent Tammy Lee)
 */
export function getPolygraphMachine(x = 0, y = 0, scale = 1, score = -18): string {
  return `
    <g class="prop-polygraph" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Polygraph Box Housing -->
      <rect x="0" y="0" width="340" height="210" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="10" y="10" width="320" height="135" rx="6" fill="#020617" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Grid lines -->
      ${Array.from({ length: 6 }).map((_, i) => `<line x1="10" y1="${25 + i * 20}" x2="330" y2="${25 + i * 20}" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>`).join('')}
      ${Array.from({ length: 10 }).map((_, i) => `<line x1="${30 + i * 30}" y1="10" x2="${30 + i * 30}" y2="145" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>`).join('')}

      <!-- Polygraph Waveforms -->
      <!-- Pneumograph (Breathing) Top Green Wave -->
      <path d="M 15,35 Q 40,20 65,35 T 115,35 T 165,35 T 215,20 T 265,45 T 315,35" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round"/>
      <text x="20" y="24" font-family="'JetBrains Mono', monospace" font-size="9" fill="#10b981" font-weight="700">PNEUMO (RESPIRATION)</text>

      <!-- Galvanic Skin Response (GSR) Middle Cyan Wave with spikes -->
      <path d="M 15,75 Q 45,75 70,70 Q 95,60 120,85 Q 150,110 180,65 Q 210,50 245,85 T 320,75" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
      <text x="20" y="64" font-family="'JetBrains Mono', monospace" font-size="9" fill="#38bdf8" font-weight="700">GALVANIC SKIN RESPONSE</text>

      <!-- Cardiograph (Heart Rate) Bottom Red Spikes -->
      <path d="M 15,115 L 60,115 L 65,130 L 72,95 L 80,125 L 85,115 L 140,115 L 145,135 L 152,90 L 160,130 L 165,115 L 230,115 L 235,140 L 243,85 L 252,135 L 258,115 L 320,115" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
      <text x="20" y="104" font-family="'JetBrains Mono', monospace" font-size="9" fill="#ef4444" font-weight="700">CARDIOGRAPH (PULSE/BP)</text>

      <!-- Bottom Status Bar -->
      <rect x="15" y="155" width="310" height="42" rx="6" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
      <text x="30" y="174" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="800" fill="#f8fafc">CBI POLYGRAPH SCORE:</text>
      <text x="185" y="175" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="900" fill="#ef4444">${score}</text>
      <text x="30" y="190" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#fca5a5">STATUS: DECEPTION INDICATED (EXTREME)</text>
    </g>
  `;
}

/**
 * 5. Cervi 319 Oil Tanks (Roggen, Colorado Site)
 */
export function getCerviOilTanks(x = 0, y = 0, scale = 1): string {
  return `
    <g class="prop-cervi-tanks" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Ground Shadow -->
      <ellipse cx="260" cy="275" rx="280" ry="24" fill="rgba(0,0,0,0.5)" filter="blur(6px)"/>

      <!-- Tank 1 (Left 20-ft Steel Cylinder) -->
      <g transform="translate(60, 40)">
        <defs>
          <linearGradient id="tankGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="35%" stop-color="#64748b"/>
            <stop offset="70%" stop-color="#475569"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="20" rx="80" ry="18" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <rect x="0" y="20" width="160" height="210" fill="url(#tankGrad1)" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="80" cy="230" rx="80" ry="18" fill="#1e293b"/>
        
        <!-- Top 8-inch Hatch -->
        <ellipse cx="80" cy="18" rx="16" ry="7" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="80" y1="18" x2="80" y2="6" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="80" cy="5" r="3" fill="#ef4444"/>

        <!-- Ladder & Safety Cage -->
        <line x1="140" y1="20" x2="140" y2="230" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="152" y1="20" x2="152" y2="230" stroke="#cbd5e1" stroke-width="2"/>
        ${Array.from({ length: 9 }).map((_, i) => `<line x1="140" y1="${35 + i * 22}" x2="152" y2="${35 + i * 22}" stroke="#cbd5e1" stroke-width="2"/>`).join('')}

        <!-- Industrial Markings -->
        <rect x="25" y="80" width="110" height="35" rx="4" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="80" y="96" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="800" fill="#f8fafc">CERVI 319</text>
        <text x="80" y="108" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="700" fill="#f59e0b">ANADARKO PETROLEUM</text>
      </g>

      <!-- Tank 2 (Right Steel Cylinder) -->
      <g transform="translate(260, 40)">
        <ellipse cx="80" cy="20" rx="80" ry="18" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <rect x="0" y="20" width="160" height="210" fill="url(#tankGrad1)" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="80" cy="230" rx="80" ry="18" fill="#1e293b"/>
        <!-- Top 8-inch Hatch -->
        <ellipse cx="80" cy="18" rx="16" ry="7" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>
        <!-- Catwalk between tanks -->
        <line x1="-40" y1="20" x2="0" y2="20" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="-40" y1="10" x2="0" y2="10" stroke="#cbd5e1" stroke-width="1.5"/>
      </g>

      <!-- Pipe Manifold System on the Ground -->
      <path d="M 40,240 L 460,240 L 460,255 L 40,255 Z" fill="#64748b" stroke="#334155" stroke-width="1.5"/>
      <circle cx="150" cy="247" r="8" fill="#ef4444"/>
      <circle cx="340" cy="247" r="8" fill="#ef4444"/>

      <!-- Police Evidence Flag Marker -->
      <g transform="translate(480, 210)">
        <line x1="0" y1="0" x2="0" y2="55" stroke="#cbd5e1" stroke-width="2.5"/>
        <polygon points="0,0 25,10 0,20" fill="#f59e0b"/>
        <text x="30" y="14" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#f59e0b">SITE EVIDENCE</text>
      </g>
    </g>
  `;
}

/**
 * 6. Evidence Phone, Purse, & Wedding Ring Left Behind
 */
export function getEvidencePhoneAndRing(x = 0, y = 0, scale = 1): string {
  return `
    <g class="prop-evidence-set" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Evidence Tray / Table Base -->
      <rect x="0" y="0" width="280" height="170" rx="10" fill="#0f172a" stroke="#334155" stroke-width="2"/>

      <!-- Shanann's iPhone (Active incoming notifications) -->
      <g transform="translate(25, 25)">
        <rect x="0" y="0" width="75" height="125" rx="12" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <rect x="4" y="6" width="67" height="113" rx="8" fill="#020617"/>
        <!-- Lockscreen Wallpaper Glow -->
        <rect x="6" y="8" width="63" height="109" rx="6" fill="#38bdf8" opacity="0.15"/>
        <!-- Incoming Notification Alert -->
        <rect x="8" y="28" width="59" height="34" rx="4" fill="rgba(30,41,59,0.9)" stroke="#38bdf8" stroke-width="0.8"/>
        <text x="12" y="38" font-family="'Segoe UI', sans-serif" font-size="7" font-weight="700" fill="#38bdf8">Nickole Atkinson</text>
        <text x="12" y="47" font-family="'Segoe UI', sans-serif" font-size="6" fill="#f8fafc">Are you okay? Where</text>
        <text x="12" y="55" font-family="'Segoe UI', sans-serif" font-size="6" fill="#f8fafc">are you and the girls??</text>
        <circle cx="37" cy="112" r="3.5" fill="#475569"/>
      </g>

      <!-- Shanann's Purse -->
      <g transform="translate(125, 35)">
        <path d="M 15,20 C 15,5 55,5 55,20" fill="none" stroke="#b45309" stroke-width="3"/>
        <rect x="5" y="20" width="60" height="55" rx="6" fill="#92400e" stroke="#78350f" stroke-width="2"/>
        <rect x="5" y="20" width="60" height="18" fill="#b45309"/>
        <circle cx="35" cy="28" r="4" fill="#fbbf24"/>
        <text x="35" y="90" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="700" fill="#cbd5e1">Purse & ID</text>
      </g>

      <!-- Diamond Wedding Ring -->
      <g transform="translate(210, 45)">
        <circle cx="25" cy="30" r="14" fill="none" stroke="#fbbf24" stroke-width="4"/>
        <!-- Diamond Sparkle -->
        <polygon points="25,12 30,16 25,20 20,16" fill="#38bdf8" stroke="#f8fafc" stroke-width="1"/>
        <line x1="25" y1="8" x2="25" y2="4" stroke="#38bdf8" stroke-width="2"/>
        <line x1="33" y1="16" x2="37" y2="16" stroke="#38bdf8" stroke-width="2"/>
        <text x="25" y="65" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#fbbf24">Wedding Ring</text>
        <text x="25" y="76" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7" fill="#ef4444">LEFT BEHIND</text>
      </g>

      <!-- Evidence Marker -->
      <rect x="25" y="142" width="230" height="18" rx="4" fill="#f59e0b"/>
      <text x="140" y="154" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#0f172a">EVIDENCE ITEM #1 — KITCHEN COUNTER</text>
    </g>
  `;
}

/**
 * 7. Broadcast Media Microphones (Front Porch Interview)
 */
export function getMediaMicrophones(x = 0, y = 0, scale = 1): string {
  return `
    <g class="prop-media-mics" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Mic 1 (Left - CBS4 Denver) -->
      <g transform="translate(0, 40) rotate(-18)">
        <line x1="0" y1="100" x2="0" y2="0" stroke="#334155" stroke-width="6"/>
        <rect x="-14" y="-30" width="28" height="30" rx="3" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/>
        <text x="0" y="-12" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900" fill="#3b82f6">CBS</text>
        <ellipse cx="0" cy="-36" rx="10" ry="12" fill="#475569"/>
      </g>

      <!-- Mic 2 (Center - Denver 7) -->
      <g transform="translate(60, 20)">
        <line x1="0" y1="110" x2="0" y2="0" stroke="#334155" stroke-width="6"/>
        <rect x="-14" y="-30" width="28" height="30" rx="3" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
        <text x="0" y="-12" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900" fill="#fff">7</text>
        <ellipse cx="0" cy="-36" rx="10" ry="12" fill="#334155"/>
      </g>

      <!-- Mic 3 (Right - FOX 31) -->
      <g transform="translate(120, 40) rotate(18)">
        <line x1="0" y1="100" x2="0" y2="0" stroke="#334155" stroke-width="6"/>
        <rect x="-14" y="-30" width="28" height="30" rx="3" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
        <text x="0" y="-12" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900" fill="#f59e0b">FOX</text>
        <ellipse cx="0" cy="-36" rx="10" ry="12" fill="#64748b"/>
      </g>
    </g>
  `;
}

/**
 * 8. Memorial Vigil Tribute (Shanann, Bella, Celeste & Nico)
 */
export function getMemorialTribute(x = 0, y = 0, scale = 1): string {
  return `
    <g class="prop-memorial" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Glow effect -->
      <defs>
        <radialGradient id="vigilGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(245,158,11,0.3)"/>
          <stop offset="100%" stop-color="rgba(245,158,11,0)"/>
        </radialGradient>
      </defs>
      <circle cx="200" cy="100" r="180" fill="url(#vigilGlow)"/>

      <!-- Memorial Table Altar -->
      <rect x="0" y="110" width="400" height="35" rx="6" fill="#1e293b" stroke="#475569" stroke-width="2"/>
      <rect x="15" y="145" width="370" height="20" rx="4" fill="#0f172a"/>

      <!-- Four Memorial Picture Frames -->
      <!-- Frame 1: Shanann -->
      <g transform="translate(30, 20)">
        <rect x="0" y="0" width="70" height="90" rx="4" fill="#334155" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="6" y="6" width="58" height="78" rx="2" fill="#0f172a"/>
        <circle cx="35" cy="38" r="18" fill="#cbd5e1"/>
        <text x="35" y="74" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#f8fafc">Shanann</text>
      </g>

      <!-- Frame 2: Bella (4) -->
      <g transform="translate(120, 20)">
        <rect x="0" y="0" width="70" height="90" rx="4" fill="#334155" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="6" y="6" width="58" height="78" rx="2" fill="#0f172a"/>
        <circle cx="35" cy="38" r="15" fill="#f472b6"/>
        <text x="35" y="74" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#f8fafc">Bella (4)</text>
      </g>

      <!-- Frame 3: Celeste (3) -->
      <g transform="translate(210, 20)">
        <rect x="0" y="0" width="70" height="90" rx="4" fill="#334155" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="6" y="6" width="58" height="78" rx="2" fill="#0f172a"/>
        <circle cx="35" cy="38" r="14" fill="#fbbf24"/>
        <text x="35" y="74" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#f8fafc">CeCe (3)</text>
      </g>

      <!-- Frame 4: Nico -->
      <g transform="translate(300, 20)">
        <rect x="0" y="0" width="70" height="90" rx="4" fill="#334155" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="6" y="6" width="58" height="78" rx="2" fill="#0f172a"/>
        <circle cx="35" cy="38" r="16" fill="#38bdf8"/>
        <text x="35" y="74" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="700" fill="#f8fafc">Baby Nico</text>
      </g>

      <!-- Candles on table -->
      ${[65, 155, 245, 335].map(cx => `
        <g transform="translate(${cx}, 90)">
          <rect x="-6" y="0" width="12" height="20" rx="3" fill="#f8fafc"/>
          <ellipse cx="0" cy="-6" rx="4" ry="7" fill="#fbbf24">
            <animate attributeName="ry" values="7;5;7" dur="0.8s" repeatCount="indefinite"/>
          </ellipse>
        </g>
      `).join('')}

      <!-- Memorial Banner -->
      <rect x="50" y="170" width="300" height="26" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
      <text x="200" y="187" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#fbbf24">
        FOREVER IN OUR HEARTS · NEVER FORGOTTEN
      </text>
    </g>
  `;
}

