// ============================================================================
// WATTS INVESTIGATION BACKGROUNDS — COLORADO TRUE CRIME SCENES
// 1. saratogaStreet: 2825 Saratoga Trail suburban street
// 2. wattsHouseInterior: Living room & kitchen entryway
// 3. neighborLivingRoom: Nate's house with wall TV
// 4. porchInterview: Front porch with pillars & door
// 5. polygraphRoom: CBI interview room with two-way mirror
// 6. cervi319Plains: Remote oil field in Roggen, Colorado at twilight
// 7. weldCourtroom: Weld County District Court
// ============================================================================

export interface BackgroundDefinition {
  id: string;
  name: string;
  render: (t?: number) => string;
}

/**
 * 1. Saratoga Street (2825 Saratoga Trail, Frederick, Colorado)
 */
export const saratogaStreet: BackgroundDefinition = {
  id: 'saratogaStreet',
  name: 'Saratoga Trail, Frederick, Colorado',
  render: (t = 0) => `
    <g class="bg-saratoga-street">
      <defs>
        <linearGradient id="skyGradWatts" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="70%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#f0f9ff"/>
        </linearGradient>
        <linearGradient id="lawnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#15803d"/>
          <stop offset="100%" stop-color="#166534"/>
        </linearGradient>
      </defs>

      <!-- Sunny Sky -->
      <rect x="0" y="0" width="1280" height="720" fill="url(#skyGradWatts)"/>
      <circle cx="1120" cy="110" r="45" fill="#fef08a" opacity="0.8"/>

      <!-- Distant Rocky Mountains silhouette -->
      <polygon points="0,420 180,310 320,380 520,290 680,360 890,280 1080,370 1280,320 1280,480 0,480" fill="#94a3b8" opacity="0.45"/>
      <polygon points="120,440 280,350 480,410 720,340 940,400 1200,350 1280,380 1280,480 0,480" fill="#64748b" opacity="0.5"/>

      <!-- Sunny Suburban House (2825 Saratoga Trail) -->
      <!-- Main House Body -->
      <g transform="translate(180, 160)">
        <!-- Roofs -->
        <polygon points="80,140 280,20 480,140" fill="#334155" stroke="#1e293b" stroke-width="2"/>
        <polygon points="460,140 600,45 740,140" fill="#475569" stroke="#1e293b" stroke-width="2"/>

        <!-- Walls -->
        <rect x="120" y="140" width="320" height="260" fill="#d6d3d1" stroke="#a8a29e" stroke-width="2"/>
        <rect x="440" y="140" width="260" height="260" fill="#e7e5e4" stroke="#a8a29e" stroke-width="2"/>

        <!-- Stone veneer facade bottom -->
        <rect x="120" y="330" width="580" height="70" fill="#78716c" stroke="#57534e" stroke-width="2"/>

        <!-- Windows upstairs -->
        <rect x="180" y="180" width="70" height="90" rx="3" fill="#0284c7" stroke="#f8fafc" stroke-width="3"/>
        <line x1="215" y1="180" x2="215" y2="270" stroke="#f8fafc" stroke-width="2"/>
        <line x1="180" y1="225" x2="250" y2="225" stroke="#f8fafc" stroke-width="2"/>

        <rect x="330" y="180" width="70" height="90" rx="3" fill="#0284c7" stroke="#f8fafc" stroke-width="3"/>
        <line x1="365" y1="180" x2="365" y2="270" stroke="#f8fafc" stroke-width="2"/>
        <line x1="330" y1="225" x2="400" y2="225" stroke="#f8fafc" stroke-width="2"/>

        <!-- Garage Door -->
        <rect x="480" y="220" width="200" height="180" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
        ${Array.from({ length: 4 }).map((_, i) => `<line x1="480" y1="${260 + i * 36}" x2="680" y2="${260 + i * 36}" stroke="#cbd5e1" stroke-width="2"/>`).join('')}

        <!-- Front Porch & Door -->
        <rect x="230" y="270" width="90" height="130" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <circle cx="305" cy="340" r="4" fill="#fbbf24"/>
        <!-- Porch Pillars -->
        <rect x="200" y="240" width="16" height="160" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="340" y="240" width="16" height="160" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      </g>

      <!-- Front Lawn -->
      <polygon points="0,520 1280,520 1280,600 0,600" fill="url(#lawnGrad)"/>

      <!-- Concrete Driveway -->
      <polygon points="650,520 880,520 950,600 600,600" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>

      <!-- Sidewalk & Road -->
      <rect x="0" y="600" width="1280" height="30" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/>
      <rect x="0" y="630" width="1280" height="90" fill="#334155"/>
      <line x1="0" y1="675" x2="1280" y2="675" stroke="#fde047" stroke-width="3" stroke-dasharray="24 18"/>

      <!-- Street Sign "Saratoga Trail" -->
      <g transform="translate(100, 500)">
        <line x1="0" y1="0" x2="0" y2="120" stroke="#64748b" stroke-width="6"/>
        <rect x="-10" y="-30" width="140" height="32" rx="4" fill="#15803d" stroke="#f8fafc" stroke-width="2"/>
        <text x="60" y="-10" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#f8fafc">SARATOGA TR</text>
      </g>
    </g>
  `
};

/**
 * 2. Watts House Interior (Entryway, living room & kitchen)
 */
export const wattsHouseInterior: BackgroundDefinition = {
  id: 'wattsHouseInterior',
  name: 'Watts Home Interior (2825 Saratoga Trail)',
  render: (t = 0) => `
    <g class="bg-watts-interior">
      <!-- Walls: Modern Warm Gray / Greige -->
      <rect x="0" y="0" width="1280" height="520" fill="#e2e8f0"/>
      <!-- Crown Molding -->
      <rect x="0" y="0" width="1280" height="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>

      <!-- Hardwood Floor -->
      <rect x="0" y="520" width="1280" height="200" fill="#78350f"/>
      ${Array.from({ length: 6 }).map((_, i) => `<line x1="0" y1="${540 + i * 30}" x2="1280" y2="${540 + i * 30}" stroke="#451a03" stroke-width="1.5"/>`).join('')}

      <!-- Open Staircase (Left) -->
      <g transform="translate(40, 100)">
        <polygon points="0,0 240,420 0,420" fill="#334155" opacity="0.2"/>
        ${Array.from({ length: 12 }).map((_, i) => `
          <rect x="${i * 18}" y="${i * 32}" width="22" height="12" fill="#92400e" stroke="#451a03" stroke-width="1.5"/>
          <line x1="${i * 18 + 10}" y1="${i * 32}" x2="${i * 18 + 10}" y2="${i * 32 - 40}" stroke="#f8fafc" stroke-width="2"/>
        `).join('')}
        <!-- Handrail -->
        <line x1="10" y1="-20" x2="220" y2="340" stroke="#78350f" stroke-width="6"/>
      </g>

      <!-- Front Door with Glass Transom (Center Left) -->
      <g transform="translate(320, 140)">
        <rect x="0" y="0" width="140" height="380" rx="4" fill="#334155" stroke="#1e293b" stroke-width="3"/>
        <rect x="15" y="20" width="110" height="90" rx="2" fill="#38bdf8" opacity="0.4"/>
        <rect x="15" y="130" width="110" height="230" fill="#475569"/>
        <circle cx="28" cy="240" r="5" fill="#fbbf24"/>
        <!-- Deadbolt latch lock -->
        <rect x="22" y="215" width="14" height="8" rx="2" fill="#ef4444"/>
      </g>

      <!-- Kitchen Island Counter (Right) -->
      <g transform="translate(680, 360)">
        <!-- Granite Countertop -->
        <rect x="0" y="0" width="460" height="28" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2"/>
        <rect x="20" y="28" width="420" height="140" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <!-- Cabinet doors -->
        <rect x="40" y="45" width="110" height="105" rx="3" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="175" y="45" width="110" height="105" rx="3" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="310" y="45" width="110" height="105" rx="3" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
      </g>

      <!-- Living Room Sofa (Center) -->
      <g transform="translate(480, 420)">
        <rect x="0" y="0" width="180" height="80" rx="12" fill="#475569" stroke="#334155" stroke-width="2"/>
        <rect x="10" y="30" width="75" height="40" rx="6" fill="#64748b"/>
        <rect x="95" y="30" width="75" height="40" rx="6" fill="#64748b"/>
      </g>
    </g>
  `
};

/**
 * 3. Neighbor Nate's Living Room with TV
 */
export const neighborLivingRoom: BackgroundDefinition = {
  id: 'neighborLivingRoom',
  name: "Neighbor Nate's Living Room",
  render: (t = 0) => `
    <g class="bg-nate-living-room">
      <!-- Dark Modern Accent Wall -->
      <rect x="0" y="0" width="1280" height="540" fill="#1e293b"/>
      <rect x="0" y="540" width="1280" height="180" fill="#0f172a"/>
      <!-- Baseboard -->
      <rect x="0" y="530" width="1280" height="15" fill="#f8fafc"/>

      <!-- Ambient ceiling downlight over TV -->
      <ellipse cx="640" cy="80" rx="380" ry="120" fill="rgba(56,189,248,0.08)"/>

      <!-- Wall Art frames on sides -->
      <rect x="60" y="160" width="100" height="140" rx="4" fill="#334155" stroke="#475569" stroke-width="2"/>
      <rect x="1120" y="160" width="100" height="140" rx="4" fill="#334155" stroke="#475569" stroke-width="2"/>

      <!-- Media Console Table below TV -->
      <rect x="220" y="500" width="840" height="50" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
    </g>
  `
};

/**
 * 4. Front Porch Interview Background
 */
export const porchInterview: BackgroundDefinition = {
  id: 'porchInterview',
  name: 'Front Porch Media Interview',
  render: (t = 0) => `
    <g class="bg-porch-interview">
      <!-- Exterior Siding Wall -->
      <rect x="0" y="0" width="1280" height="720" fill="#e7e5e4"/>
      ${Array.from({ length: 20 }).map((_, i) => `<line x1="0" y1="${i * 36}" x2="1280" y2="${i * 36}" stroke="#d6d3d1" stroke-width="2"/>`).join('')}

      <!-- Front Door (Center) -->
      <rect x="520" y="160" width="240" height="560" rx="6" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <!-- Sidelight Windows -->
      <rect x="440" y="180" width="60" height="420" rx="3" fill="#0284c7" opacity="0.3" stroke="#f8fafc" stroke-width="2"/>
      <rect x="780" y="180" width="60" height="420" rx="3" fill="#0284c7" opacity="0.3" stroke="#f8fafc" stroke-width="2"/>

      <!-- Stone Pillars on Sides -->
      <rect x="180" y="120" width="90" height="600" fill="#78716c" stroke="#57534e" stroke-width="3"/>
      <rect x="1010" y="120" width="90" height="600" fill="#78716c" stroke="#57534e" stroke-width="3"/>

      <!-- Overhang Roof -->
      <polygon points="120,120 640,30 1160,120" fill="#334155" stroke="#1e293b" stroke-width="3"/>

      <!-- American Flag Mounted on Left Pillar -->
      <g transform="translate(240, 260) rotate(35)">
        <line x1="0" y1="0" x2="0" y2="140" stroke="#cbd5e1" stroke-width="4"/>
        <rect x="0" y="0" width="90" height="55" fill="#ef4444"/>
        <rect x="0" y="11" width="90" height="11" fill="#fff"/>
        <rect x="0" y="33" width="90" height="11" fill="#fff"/>
        <rect x="0" y="0" width="40" height="30" fill="#1e40af"/>
      </g>
    </g>
  `
};

/**
 * 5. Polygraph Interrogation Room
 */
export const polygraphRoom: BackgroundDefinition = {
  id: 'polygraphRoom',
  name: 'CBI Polygraph Examination Room',
  render: (t = 0) => `
    <g class="bg-polygraph-room">
      <!-- Sterile Institutional Walls -->
      <rect x="0" y="0" width="1280" height="500" fill="#334155"/>
      <rect x="0" y="500" width="1280" height="220" fill="#1e293b"/>
      <line x1="0" y1="500" x2="1280" y2="500" stroke="#0f172a" stroke-width="3"/>

      <!-- Two-Way Observation Mirror (Left) -->
      <rect x="100" y="100" width="280" height="240" rx="8" fill="#0f172a" stroke="#475569" stroke-width="6"/>
      <polygon points="120,120 360,120 280,320 120,320" fill="#1e293b" opacity="0.3"/>

      <!-- Clock on Wall -->
      <circle cx="640" cy="80" r="32" fill="#f8fafc" stroke="#475569" stroke-width="3"/>
      <line x1="640" y1="80" x2="640" y2="58" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="640" y1="80" x2="656" y2="80" stroke="#0f172a" stroke-width="2.5"/>

      <!-- Interrogation Table -->
      <g transform="translate(380, 420)">
        <rect x="0" y="0" width="520" height="25" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <!-- Metal Legs -->
        <rect x="40" y="25" width="16" height="140" fill="#64748b"/>
        <rect x="464" y="25" width="16" height="140" fill="#64748b"/>
      </g>
    </g>
  `
};

/**
 * 6. Cervi 319 Oil Field (Roggen, Colorado plains at twilight)
 */
export const cervi319Plains: BackgroundDefinition = {
  id: 'cervi319Plains',
  name: 'Cervi 319 Oil Field (Roggen, Colorado)',
  render: (t = 0) => `
    <g class="bg-cervi-plains">
      <defs>
        <linearGradient id="twilightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="35%" stop-color="#4c1d95"/>
          <stop offset="70%" stop-color="#9d174d"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
      </defs>

      <!-- Dramatic Twilight Sky -->
      <rect x="0" y="0" width="1280" height="420" fill="url(#twilightGrad)"/>

      <!-- Distant plains horizon & silhouette pumpjacks -->
      <rect x="0" y="420" width="1280" height="300" fill="#451a03"/>
      <polygon points="0,420 1280,420 1280,460 0,460" fill="#78350f"/>

      <!-- Distant Oil Pumpjack Silhouettes -->
      <g transform="translate(140, 360) scale(0.6)" opacity="0.6">
        <polygon points="40,100 20,40 60,40" fill="#0f172a"/>
        <line x1="20" y1="40" x2="70" y2="20" stroke="#0f172a" stroke-width="4"/>
        <polygon points="70,10 90,20 70,30" fill="#0f172a"/>
      </g>
      <g transform="translate(980, 370) scale(0.5)" opacity="0.5">
        <polygon points="40,100 20,40 60,40" fill="#0f172a"/>
        <line x1="20" y1="40" x2="70" y2="20" stroke="#0f172a" stroke-width="4"/>
      </g>

      <!-- Dirt road & tire tracks -->
      <polygon points="120,720 1160,720 780,440 500,440" fill="#573a21" stroke="#3d2817" stroke-width="2"/>
      <line x1="580" y1="440" x2="360" y2="720" stroke="#2e1f13" stroke-width="4" stroke-dasharray="16 8"/>
      <line x1="700" y1="440" x2="920" y2="720" stroke="#2e1f13" stroke-width="4" stroke-dasharray="16 8"/>
    </g>
  `
};

/**
 * 7. Weld County District Courtroom
 */
export const weldCourtroom: BackgroundDefinition = {
  id: 'weldCourtroom',
  name: 'Weld County District Courtroom',
  render: (t = 0) => `
    <g class="bg-weld-courtroom">
      <!-- Dark Mahogany Wood Paneling -->
      <rect x="0" y="0" width="1280" height="520" fill="#2d1810"/>
      <rect x="0" y="520" width="1280" height="200" fill="#1f110b"/>
      ${Array.from({ length: 14 }).map((_, i) => `<line x1="${i * 95}" y1="0" x2="${i * 95}" y2="520" stroke="#3f2317" stroke-width="2"/>`).join('')}

      <!-- State of Colorado Seal (Center Wall) -->
      <circle cx="640" cy="140" r="50" fill="#1e3a8a" stroke="#fbbf24" stroke-width="4"/>
      <polygon points="640,105 650,135 680,135 655,155 665,185 640,165 615,185 625,155 600,135 630,135" fill="#fbbf24"/>
      <text x="640" y="210" text-anchor="middle" font-family="'Segoe UI', serif" font-size="12" font-weight="800" fill="#fbbf24">STATE OF COLORADO · 1876</text>

      <!-- Elevated Judge's Bench -->
      <g transform="translate(360, 260)">
        <polygon points="40,80 520,80 500,260 60,260" fill="#4a2818" stroke="#2d1810" stroke-width="3"/>
        <rect x="80" y="100" width="400" height="150" fill="#3f2317" stroke="#2d1810" stroke-width="2"/>
        <!-- Bench Top Surface -->
        <polygon points="20,80 540,80 560,100 0,100" fill="#5c321e" stroke="#2d1810" stroke-width="2"/>
      </g>

      <!-- Spectator Wooden Railing (Foreground) -->
      <rect x="0" y="660" width="1280" height="18" fill="#4a2818" stroke="#2d1810" stroke-width="2"/>
      ${Array.from({ length: 16 }).map((_, i) => `<rect x="${60 + i * 75}" y="678" width="12" height="42" fill="#3f2317"/>`).join('')}
    </g>
  `
};

