"use strict";
(() => {
  // src/backgrounds/watts/wattsBackgrounds.ts
  var saratogaStreet = {
    id: "saratogaStreet",
    name: "Saratoga Trail, Frederick, Colorado",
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
        ${Array.from({ length: 4 }).map((_, i) => `<line x1="480" y1="${260 + i * 36}" x2="680" y2="${260 + i * 36}" stroke="#cbd5e1" stroke-width="2"/>`).join("")}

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
  var wattsHouseInterior = {
    id: "wattsHouseInterior",
    name: "Watts Home Interior (2825 Saratoga Trail)",
    render: (t = 0) => `
    <g class="bg-watts-interior">
      <!-- Walls: Modern Warm Gray / Greige -->
      <rect x="0" y="0" width="1280" height="520" fill="#e2e8f0"/>
      <!-- Crown Molding -->
      <rect x="0" y="0" width="1280" height="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>

      <!-- Hardwood Floor -->
      <rect x="0" y="520" width="1280" height="200" fill="#78350f"/>
      ${Array.from({ length: 6 }).map((_, i) => `<line x1="0" y1="${540 + i * 30}" x2="1280" y2="${540 + i * 30}" stroke="#451a03" stroke-width="1.5"/>`).join("")}

      <!-- Open Staircase (Left) -->
      <g transform="translate(40, 100)">
        <polygon points="0,0 240,420 0,420" fill="#334155" opacity="0.2"/>
        ${Array.from({ length: 12 }).map((_, i) => `
          <rect x="${i * 18}" y="${i * 32}" width="22" height="12" fill="#92400e" stroke="#451a03" stroke-width="1.5"/>
          <line x1="${i * 18 + 10}" y1="${i * 32}" x2="${i * 18 + 10}" y2="${i * 32 - 40}" stroke="#f8fafc" stroke-width="2"/>
        `).join("")}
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
  var neighborLivingRoom = {
    id: "neighborLivingRoom",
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
  var porchInterview = {
    id: "porchInterview",
    name: "Front Porch Media Interview",
    render: (t = 0) => `
    <g class="bg-porch-interview">
      <!-- Exterior Siding Wall -->
      <rect x="0" y="0" width="1280" height="720" fill="#e7e5e4"/>
      ${Array.from({ length: 20 }).map((_, i) => `<line x1="0" y1="${i * 36}" x2="1280" y2="${i * 36}" stroke="#d6d3d1" stroke-width="2"/>`).join("")}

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
  var polygraphRoom = {
    id: "polygraphRoom",
    name: "CBI Polygraph Examination Room",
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
  var cervi319Plains = {
    id: "cervi319Plains",
    name: "Cervi 319 Oil Field (Roggen, Colorado)",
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
  var weldCourtroom = {
    id: "weldCourtroom",
    name: "Weld County District Courtroom",
    render: (t = 0) => `
    <g class="bg-weld-courtroom">
      <!-- Dark Mahogany Wood Paneling -->
      <rect x="0" y="0" width="1280" height="520" fill="#2d1810"/>
      <rect x="0" y="520" width="1280" height="200" fill="#1f110b"/>
      ${Array.from({ length: 14 }).map((_, i) => `<line x1="${i * 95}" y1="0" x2="${i * 95}" y2="520" stroke="#3f2317" stroke-width="2"/>`).join("")}

      <!-- State of Colorado Seal (Center Wall) -->
      <circle cx="640" cy="140" r="50" fill="#1e3a8a" stroke="#fbbf24" stroke-width="4"/>
      <polygon points="640,105 650,135 680,135 655,155 665,185 640,165 615,185 625,155 600,135 630,135" fill="#fbbf24"/>
      <text x="640" y="210" text-anchor="middle" font-family="'Segoe UI', serif" font-size="12" font-weight="800" fill="#fbbf24">STATE OF COLORADO \xB7 1876</text>

      <!-- Elevated Judge's Bench -->
      <g transform="translate(360, 260)">
        <polygon points="40,80 520,80 500,260 60,260" fill="#4a2818" stroke="#2d1810" stroke-width="3"/>
        <rect x="80" y="100" width="400" height="150" fill="#3f2317" stroke="#2d1810" stroke-width="2"/>
        <!-- Bench Top Surface -->
        <polygon points="20,80 540,80 560,100 0,100" fill="#5c321e" stroke="#2d1810" stroke-width="2"/>
      </g>

      <!-- Spectator Wooden Railing (Foreground) -->
      <rect x="0" y="660" width="1280" height="18" fill="#4a2818" stroke="#2d1810" stroke-width="2"/>
      ${Array.from({ length: 16 }).map((_, i) => `<rect x="${60 + i * 75}" y="678" width="12" height="42" fill="#3f2317"/>`).join("")}
    </g>
  `
  };

  // src/props/wattsProps.ts
  function getBodycamOverlay(timestamp = "2018-08-13 13:58:24 MDT", officer = "OFCR S. COONROD #140") {
    return `
    <g class="prop-bodycam-hud">
      <!-- Top Left Axon Header -->
      <rect x="25" y="25" width="310" height="42" rx="6" fill="rgba(15,23,42,0.8)" stroke="#38bdf8" stroke-width="1.2"/>
      <circle cx="45" cy="46" r="6" fill="#ef4444">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite"/>
      </circle>
      <text x="60" y="42" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#f8fafc">AXON BODY 2 \xB7 REC</text>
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
  function getNeighborCctvHud(x = 100, y = 80, scale = 1) {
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
  function getPolygraphMachine(x = 0, y = 0, scale = 1, score = -18) {
    return `
    <g class="prop-polygraph" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Polygraph Box Housing -->
      <rect x="0" y="0" width="340" height="210" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
      <rect x="10" y="10" width="320" height="135" rx="6" fill="#020617" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Grid lines -->
      ${Array.from({ length: 6 }).map((_, i) => `<line x1="10" y1="${25 + i * 20}" x2="330" y2="${25 + i * 20}" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>`).join("")}
      ${Array.from({ length: 10 }).map((_, i) => `<line x1="${30 + i * 30}" y1="10" x2="${30 + i * 30}" y2="145" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>`).join("")}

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
  function getCerviOilTanks(x = 0, y = 0, scale = 1) {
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
        ${Array.from({ length: 9 }).map((_, i) => `<line x1="140" y1="${35 + i * 22}" x2="152" y2="${35 + i * 22}" stroke="#cbd5e1" stroke-width="2"/>`).join("")}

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
  function getEvidencePhoneAndRing(x = 0, y = 0, scale = 1) {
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
      <text x="140" y="154" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="800" fill="#0f172a">EVIDENCE ITEM #1 \u2014 KITCHEN COUNTER</text>
    </g>
  `;
  }
  function getMediaMicrophones(x = 0, y = 0, scale = 1) {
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
  function getMemorialTribute(x = 0, y = 0, scale = 1) {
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
      ${[65, 155, 245, 335].map((cx) => `
        <g transform="translate(${cx}, 90)">
          <rect x="-6" y="0" width="12" height="20" rx="3" fill="#f8fafc"/>
          <ellipse cx="0" cy="-6" rx="4" ry="7" fill="#fbbf24">
            <animate attributeName="ry" values="7;5;7" dur="0.8s" repeatCount="indefinite"/>
          </ellipse>
        </g>
      `).join("")}

      <!-- Memorial Banner -->
      <rect x="50" y="170" width="300" height="26" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
      <text x="200" y="187" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="700" fill="#fbbf24">
        FOREVER IN OUR HEARTS \xB7 NEVER FORGOTTEN
      </text>
    </g>
  `;
  }

  // src/characters/watts/wattsCharacters.ts
  function getChrisWattsMarkup(x = 0, y = 0, scale = 1, pose = "neutral", outfit = "work", speaking = false, mouthOpen = 0) {
    let shirtColor = "#94a3b8";
    let shirtStroke = "#64748b";
    let pantsColor = "#1e3a8a";
    let shirtDecal = "";
    if (outfit === "nc_tee") {
      shirtColor = "#38bdf8";
      shirtStroke = "#0284c7";
      shirtDecal = `
      <rect x="-16" y="22" width="32" height="18" rx="2" fill="#0369a1"/>
      <text x="0" y="35" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" fill="#f8fafc">NC</text>
    `;
    } else if (outfit === "polo") {
      shirtColor = "#1e293b";
      shirtStroke = "#0f172a";
      shirtDecal = `
      <polygon points="0,5 -10,18 0,16 10,18" fill="#334155"/>
      <circle cx="0" cy="22" r="1.5" fill="#cbd5e1"/>
      <circle cx="0" cy="28" r="1.5" fill="#cbd5e1"/>
    `;
    } else if (outfit === "prison") {
      shirtColor = "#ea580c";
      shirtStroke = "#c2410c";
      pantsColor = "#ea580c";
      shirtDecal = `
      <rect x="-18" y="24" width="36" height="14" rx="2" fill="#0f172a" opacity="0.6"/>
      <text x="0" y="34" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="900" fill="#fff">DOC</text>
    `;
    }
    const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;
    let armsSvg = "";
    let headTransform = "";
    let handsBehindHeadSvg = "";
    if (pose === "handsOnHead") {
      headTransform = 'transform="translate(0, 2) rotate(4)"';
      armsSvg = `
      <!-- Left Arm raised to back of head -->
      <path d="M -22,12 C -42,-10 -25,-35 -12,-35" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="-10" cy="-35" r="7" fill="#fed7aa"/>
      <!-- Right Arm raised to back of head -->
      <path d="M 22,12 C 42,-10 25,-35 12,-35" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="10" cy="-35" r="7" fill="#fed7aa"/>
    `;
    } else if (pose === "shrug") {
      headTransform = 'transform="translate(0, -2) rotate(-3)"';
      armsSvg = `
      <!-- Crossed arms across chest -->
      <path d="M -22,14 C -15,35 15,35 24,24" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 22,14 C 15,35 -15,35 -24,24" fill="none" stroke="${shirtColor}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="22" cy="24" r="6" fill="#fed7aa"/>
      <circle cx="-22" cy="24" r="6" fill="#fed7aa"/>
    `;
    } else if (pose === "headDown") {
      headTransform = 'transform="translate(0, 20) rotate(18)"';
      armsSvg = `
      <!-- Arms spread on desk -->
      <path d="M -22,14 L -45,45 L -10,50" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 22,14 L 45,45 L 10,50" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-10" cy="50" r="6" fill="#fed7aa"/>
      <circle cx="10" cy="50" r="6" fill="#fed7aa"/>
    `;
    } else if (pose === "cuffed") {
      armsSvg = `
      <path d="M -22,14 L -8,48" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <path d="M 22,14 L 8,48" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-6" cy="50" r="6" fill="#fed7aa"/>
      <circle cx="6" cy="50" r="6" fill="#fed7aa"/>
      <!-- Steel handcuffs and chain -->
      <rect x="-12" y="47" width="24" height="6" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
      <line x1="-3" y1="50" x2="3" y2="50" stroke="#cbd5e1" stroke-width="2"/>
    `;
    } else {
      armsSvg = `
      <path d="M -22,14 L -26,52" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-26" cy="54" r="6" fill="#fed7aa"/>
      <path d="M 22,14 L 26,52" fill="none" stroke="${shirtColor}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="26" cy="54" r="6" fill="#fed7aa"/>
    `;
    }
    return `
    <g class="char-chris-watts" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="32" ry="7" fill="rgba(0,0,0,0.35)" filter="blur(2px)"/>

      <!-- Legs & Pants -->
      <path d="M -12,55 L -12,112" stroke="${pantsColor}" stroke-width="13" stroke-linecap="round"/>
      <path d="M 12,55 L 12,112" stroke="${pantsColor}" stroke-width="13" stroke-linecap="round"/>
      <!-- Work Boots / Shoes -->
      <rect x="-19" y="110" width="16" height="10" rx="4" fill="#451a03"/>
      <rect x="5" y="110" width="16" height="10" rx="4" fill="#451a03"/>

      <!-- Torso -->
      <path d="M -22,12 L 22,12 L 18,58 L -18,58 Z" fill="${shirtColor}" stroke="${shirtStroke}" stroke-width="2"/>
      ${shirtDecal}

      <!-- Arms -->
      ${armsSvg}

      <!-- Head & Neck -->
      <g ${headTransform}>
        <!-- Neck -->
        <rect x="-6" y="-3" width="12" height="16" fill="#fbcfe8"/>
        <!-- Head base -->
        <circle cx="0" cy="-22" r="19" fill="#fed7aa" stroke="#fcd34d" stroke-width="0.8"/>
        <!-- Buzzed short brown hair -->
        <path d="M -18,-24 C -18,-42 18,-42 18,-24 C 15,-36 -15,-36 -18,-24 Z" fill="#451a03"/>
        <!-- Stubble / Goatee beard -->
        <path d="M -10,-12 C -5,-8 5,-8 10,-12 C 12,-4 0,-1 -10,-12 Z" fill="#78350f" opacity="0.75"/>

        <!-- Eyes -->
        <circle cx="-7" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="7" cy="-22" r="2.5" fill="#0f172a"/>
        <line x1="-12" y1="-27" x2="-3" y2="-26" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        <line x1="3" y1="-26" x2="12" y2="-27" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>

        <!-- Nose -->
        <path d="M 0,-21 L 2,-16 L -1,-15" fill="none" stroke="#d97706" stroke-width="1.4" stroke-linecap="round"/>

        <!-- Mouth (Mouth flaps if speaking) -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4.5" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : pose === "shrug" ? `
          <!-- Awkward crooked smile from the famous porch interview -->
          <path d="M -6,-10 Q 0,-8 7,-12" fill="none" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        ` : `
          <line x1="-6" y1="-9" x2="6" y2="-9" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        `}
      </g>
    </g>
  `;
  }
  function getOfficerCoonrodMarkup(x = 0, y = 0, scale = 1, pose = "stand", speaking = false, mouthOpen = 0) {
    const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;
    let armLeft = '<path d="M -24,14 L -28,52" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/><circle cx="-28" cy="54" r="6" fill="#fed7aa"/>';
    let armRight = '<path d="M 24,14 L 28,52" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/><circle cx="28" cy="54" r="6" fill="#fed7aa"/>';
    if (pose === "investigate") {
      armRight = `
      <path d="M 24,14 L 48,28" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
      <circle cx="50" cy="28" r="6" fill="#fed7aa"/>
      <!-- Flashlight beam -->
      <rect x="46" y="24" width="16" height="8" rx="2" fill="#334155"/>
      <polygon points="62,24 160,-10 160,70 62,32" fill="rgba(254,240,138,0.3)"/>
    `;
    } else if (pose === "radio") {
      armRight = `
      <path d="M 24,14 L 18,-6" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round"/>
      <circle cx="18" cy="-6" r="6" fill="#fed7aa"/>
    `;
    }
    return `
    <g class="char-officer-coonrod" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="34" ry="7" fill="rgba(0,0,0,0.35)" filter="blur(2px)"/>

      <!-- Dark Navy Duty Pants -->
      <path d="M -13,58 L -13,114" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
      <path d="M 13,58 L 13,114" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
      <rect x="-21" y="112" width="18" height="10" rx="3" fill="#020617"/>
      <rect x="5" y="112" width="18" height="10" rx="3" fill="#020617"/>

      <!-- Navy Blue Uniform Shirt -->
      <path d="M -24,12 L 24,12 L 20,58 L -20,58 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
      
      <!-- Gold Police Shield Badge on Chest -->
      <polygon points="-12,22 -6,20 0,22 -6,32" fill="#fbbf24" stroke="#d97706" stroke-width="1"/>
      <!-- Police Nameplate -->
      <rect x="4" y="24" width="15" height="5" rx="1" fill="#cbd5e1"/>

      <!-- Body Camera (Axon Body 2) on Center Chest with blinking red LED -->
      <rect x="-5" y="32" width="10" height="12" rx="2" fill="#1e293b" stroke="#475569" stroke-width="1"/>
      <circle cx="0" cy="36" r="2.5" fill="#ef4444">
        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
      </circle>

      <!-- Duty Belt with Holster & Radio -->
      <rect x="-22" y="54" width="44" height="8" rx="2" fill="#020617" stroke="#334155" stroke-width="1.5"/>
      <rect x="-3" y="54" width="6" height="8" rx="1" fill="#fbbf24"/>
      <!-- Radio on Left Shoulder -->
      <rect x="-20" y="4" width="8" height="14" rx="2" fill="#020617"/>
      <line x1="-16" y1="4" x2="-16" y2="-8" stroke="#020617" stroke-width="2"/>

      <!-- Arms -->
      ${armLeft}
      ${armRight}

      <!-- Head with Police Officer Cap -->
      <g>
        <circle cx="0" cy="-22" r="19" fill="#fed7aa"/>
        <!-- Eyes -->
        <circle cx="-6" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="6" cy="-22" r="2.5" fill="#0f172a"/>
        <!-- Serious Eyebrows -->
        <line x1="-11" y1="-27" x2="-2" y2="-25" stroke="#451a03" stroke-width="2"/>
        <line x1="2" y1="-25" x2="11" y2="-27" stroke="#451a03" stroke-width="2"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4.5" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-5" y1="-9" x2="5" y2="-9" stroke="#451a03" stroke-width="2"/>
        `}

        <!-- Peaked Police Cap -->
        <path d="M -22,-25 Q 0,-44 22,-25 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
        <rect x="-24" y="-27" width="48" height="6" rx="2" fill="#020617"/>
        <!-- Gold Star Badge on Cap -->
        <polygon points="0,-36 3,-30 8,-30 4,-26 6,-20 0,-24 -6,-20 -4,-26 -8,-30 -3,-30" fill="#fbbf24"/>
      </g>
    </g>
  `;
  }
  function getNeighborNateMarkup(x = 0, y = 0, scale = 1, pose = "watch", speaking = false, mouthOpen = 0) {
    const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;
    let armLeft = '<path d="M -22,14 L -26,52" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/><circle cx="-26" cy="54" r="6" fill="#fed7aa"/>';
    let armRight = '<path d="M 22,14 L 26,52" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/><circle cx="26" cy="54" r="6" fill="#fed7aa"/>';
    if (pose === "whisper") {
      armRight = `
      <path d="M 22,14 L 6,-6" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
      <circle cx="6" cy="-6" r="6" fill="#fed7aa"/>
    `;
    }
    return `
    <g class="char-neighbor-nate" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="30" ry="7" fill="rgba(0,0,0,0.3)" filter="blur(2px)"/>

      <!-- Pants -->
      <path d="M -11,55 L -11,112" stroke="#334155" stroke-width="12" stroke-linecap="round"/>
      <path d="M 11,55 L 11,112" stroke="#334155" stroke-width="12" stroke-linecap="round"/>
      <rect x="-17" y="110" width="14" height="10" rx="3" fill="#1e293b"/>
      <rect x="5" y="110" width="14" height="10" rx="3" fill="#1e293b"/>

      <!-- Casual Gray Hoodie / Long-sleeve -->
      <path d="M -22,12 L 22,12 L 18,56 L -18,56 Z" fill="#475569" stroke="#334155" stroke-width="2"/>

      <!-- Arms -->
      ${armLeft}
      ${armRight}

      <!-- Head with Glasses -->
      <g>
        <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
        <!-- Brown Hair -->
        <path d="M -18,-24 C -18,-40 18,-40 18,-24 Z" fill="#78350f"/>
        
        <!-- Glasses Wireframe -->
        <rect x="-14" y="-27" width="11" height="9" rx="2" fill="none" stroke="#020617" stroke-width="1.8"/>
        <rect x="3" y="-27" width="11" height="9" rx="2" fill="none" stroke="#020617" stroke-width="1.8"/>
        <line x1="-3" y1="-22" x2="3" y2="-22" stroke="#020617" stroke-width="1.8"/>

        <!-- Eyes behind glasses -->
        <circle cx="-8.5" cy="-22.5" r="2" fill="#0f172a"/>
        <circle cx="8.5" cy="-22.5" r="2" fill="#0f172a"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-5" y1="-9" x2="5" y2="-9" stroke="#451a03" stroke-width="1.8"/>
        `}
      </g>
    </g>
  `;
  }
  function getAgentTammyLeeMarkup(x = 0, y = 0, scale = 1, pose = "sit", speaking = false, mouthOpen = 0) {
    const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;
    return `
    <g class="char-agent-tammy" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Shadow -->
      <ellipse cx="0" cy="120" rx="30" ry="7" fill="rgba(0,0,0,0.3)" filter="blur(2px)"/>

      <!-- Professional Dark Slacks -->
      <path d="M -11,55 L -11,112" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>
      <path d="M 11,55 L 11,112" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>
      <rect x="-17" y="110" width="14" height="10" rx="3" fill="#020617"/>
      <rect x="5" y="110" width="14" height="10" rx="3" fill="#020617"/>

      <!-- FBI/CBI Blazer Jacket -->
      <path d="M -22,12 L 22,12 L 18,56 L -18,56 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <polygon points="0,12 -12,32 0,42 12,32" fill="#f8fafc"/>
      <circle cx="-12" cy="46" r="3" fill="#fbbf24"/> <!-- Gold CBI badge on waist -->

      <!-- Arms resting on table / holding pen -->
      <path d="M -22,14 L -8,48 L 10,48" fill="none" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/>
      <circle cx="12" cy="48" r="5" fill="#fed7aa"/>
      <line x1="8" y1="44" x2="18" y2="44" stroke="#38bdf8" stroke-width="2"/> <!-- Pen -->

      <!-- Head & Blonde/Brown Hair -->
      <g transform="${pose === "leanIn" ? "translate(4, 2) rotate(6)" : ""}">
        <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
        <!-- Professional Hair Cut -->
        <path d="M -18,-24 C -18,-42 18,-42 18,-24 C 20,-10 18,2 14,8 C 14,-15 -14,-15 -14,8 C -18,2 -20,-10 -18,-24 Z" fill="#b45309"/>

        <!-- Calm, penetrating eyes -->
        <circle cx="-6" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="6" cy="-22" r="2.5" fill="#0f172a"/>
        <line x1="-10" y1="-26" x2="-2" y2="-25" stroke="#78350f" stroke-width="1.8"/>
        <line x1="2" y1="-25" x2="10" y2="-26" stroke="#78350f" stroke-width="1.8"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-5" y1="-9" x2="5" y2="-9" stroke="#451a03" stroke-width="1.8"/>
        `}
      </g>
    </g>
  `;
  }
  function getJudgeKopcowMarkup(x = 0, y = 0, scale = 1, speaking = false, mouthOpen = 0) {
    const mouthHeight = speaking ? 4 + mouthOpen * 6 : 2;
    return `
    <g class="char-judge-kopcow" transform="translate(${x}, ${y}) scale(${scale})">
      <!-- Black Judicial Robes -->
      <path d="M -26,12 L 26,12 L 32,85 L -32,85 Z" fill="#0f172a" stroke="#020617" stroke-width="2"/>
      <polygon points="0,12 -8,28 0,35 8,28" fill="#f8fafc"/> <!-- White judicial collar -->

      <!-- Hands on Gavel -->
      <circle cx="-6" cy="45" r="5" fill="#fed7aa"/>
      <circle cx="6" cy="45" r="5" fill="#fed7aa"/>
      <line x1="-12" y1="42" x2="14" y2="42" stroke="#78350f" stroke-width="4"/>
      <rect x="12" y="36" width="12" height="14" rx="2" fill="#451a03"/> <!-- Gavel head -->

      <!-- Head with Silver / Gray Hair -->
      <g>
        <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
        <!-- Silver Hair -->
        <path d="M -18,-24 C -18,-42 18,-42 18,-24 Z" fill="#94a3b8"/>

        <!-- Serious Judicial Eyes -->
        <circle cx="-6" cy="-22" r="2.5" fill="#0f172a"/>
        <circle cx="6" cy="-22" r="2.5" fill="#0f172a"/>
        <line x1="-10" y1="-26" x2="-2" y2="-25" stroke="#475569" stroke-width="2"/>
        <line x1="2" y1="-25" x2="10" y2="-26" stroke="#475569" stroke-width="2"/>

        <!-- Mouth -->
        ${speaking ? `
          <ellipse cx="0" cy="-9" rx="4.5" ry="${mouthHeight}" fill="#881337" stroke="#451a03" stroke-width="1"/>
        ` : `
          <line x1="-6" y1="-9" x2="6" y2="-9" stroke="#451a03" stroke-width="2"/>
        `}
      </g>
    </g>
  `;
  }

  // src/movie/wattsMovie.ts
  var WATTS_SCENES = [
    // --------------------------------------------------------------------------
    // SCENE 1 (0:00 - 1:15, 75s): Saratoga Trail — Sirli Yo'qolish
    // --------------------------------------------------------------------------
    {
      id: 0,
      title: "1-Sahna: Saratoga Trail \u2014 Sirli Yo'qolish",
      duration: 75,
      bgDef: saratogaStreet,
      audioEn: "story-video/audio/watts/watts_scene1.mp3",
      subEn: "August 13, 2018. Frederick, Colorado. Saratoga Trail is a quiet, sunny suburban street. Shanann Watts, fifteen weeks pregnant, missed a morning ultrasound. Her close friend Nickole drove to the house, saw Shanann's car parked inside, and found all doors deadbolted from the inside. At one-forty PM, she called police.",
      subUz: "2018-yil 13-avgust. Kolorado shtati, Frederik shaharchasi. Homilador Shenenn Vatts ertalabki shifokor ko'rigiga kelmadi. Do'sti Nikol uyga bordi, mashinasi garajda, lekin eshiklar ichkaridan zanjirlangan edi. Soat 13:40 da u politsiyaga xabar berdi.",
      setup: (svg, t) => {
        let content = "";
        const carOffset = Math.min(0, -320 + t * 40);
        content += `
        <g transform="translate(${280 + carOffset}, 510) scale(0.9)">
          <!-- Police Cruiser -->
          <rect x="0" y="40" width="220" height="70" rx="8" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
          <path d="M 60,40 L 90,5 L 170,5 L 195,40 Z" fill="#1e293b"/>
          <rect x="85" y="10" width="75" height="28" fill="#38bdf8" opacity="0.3"/>
          <!-- Police Decal -->
          <text x="130" y="75" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#f8fafc">POLICE</text>
          <text x="130" y="90" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" fill="#fbbf24">FREDERICK PD #140</text>
          <!-- Flashing Lightbar -->
          <rect x="110" y="-3" width="40" height="10" rx="2" fill="#ef4444">
            <animate attributeName="fill" values="#ef4444;#3b82f6;#ef4444" dur="0.6s" repeatCount="indefinite"/>
          </rect>
          <!-- Wheels -->
          <circle cx="50" cy="110" r="20" fill="#020617" stroke="#475569" stroke-width="3"/>
          <circle cx="175" cy="110" r="20" fill="#020617" stroke="#475569" stroke-width="3"/>
        </g>
      `;
        const speakingCoonrod = t >= 10 && t <= 25;
        const mouthVal = (Math.sin(t * 12) + 1) / 2;
        content += getOfficerCoonrodMarkup(620, 480, 1.25, "stand", speakingCoonrod, mouthVal);
        content += `
        <g transform="translate(480, 490) scale(1.15)">
          <!-- Worried friend with phone -->
          <ellipse cx="0" cy="115" rx="24" ry="6" fill="rgba(0,0,0,0.3)"/>
          <path d="M -9,52 L -9,110" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/>
          <path d="M 9,52 L 9,110" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/>
          <path d="M -18,12 L 18,12 L 14,54 L -14,54 Z" fill="#db2777"/>
          <path d="M -18,14 L 0,-5" stroke="#db2777" stroke-width="9" stroke-linecap="round"/>
          <circle cx="0" cy="-22" r="16" fill="#fed7aa"/>
          <path d="M -16,-24 C -16,-38 16,-38 16,-24 C 16,-8 -16,-8 -16,-24 Z" fill="#92400e"/>
          <!-- Cellphone to ear -->
          <rect x="-3" y="-12" width="7" height="14" rx="2" fill="#0f172a"/>
        </g>
      `;
        content += `
        <g transform="translate(60, 60)">
          <rect x="0" y="0" width="340" height="58" rx="8" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="20" y="24" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="800" fill="#38bdf8">CASE FILE: 2018-08-13</text>
          <text x="20" y="44" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="800" fill="#f8fafc">2825 Saratoga Trail \xB7 1:40 PM</text>
        </g>
      `;
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 2 (1:15 - 2:30, 75s): Bodi-kamera va Qulflangan Uy
    // --------------------------------------------------------------------------
    {
      id: 1,
      title: "2-Sahna: Bodi-kamera va Qulflangan Uy",
      duration: 75,
      bgDef: wattsHouseInterior,
      audioEn: "story-video/audio/watts/watts_scene2.mp3",
      subEn: "Officer Scott Coonrod arrived for a welfare check. Chris Watts pulled in with his work truck, casually chatting while unlocking the door. Inside, investigators found Shanann's purse, cell phone, and wedding ring left behind. If a pregnant mother left voluntarily, why leave everything behind?",
      subUz: "Zobit Skott Kunrod tekshiruvga keldi. Kris Vatts ish mashinasida yetib kelib, eshikni ochdi. Ichkarida Shenennning sumkasi, telefoni va hatto nikoh uzugi qolgan edi. Agar u o'z xohishi bilan ketgan bo'lsa, nega barcha buyumlarini tashlab ketadi?",
      setup: (svg, t) => {
        let content = "";
        const seconds = Math.floor(t % 60).toString().padStart(2, "0");
        content += getBodycamOverlay(`2018-08-13 13:58:${seconds} MDT`);
        const chrisSpeaking = t >= 12 && t <= 32;
        const mouthVal = (Math.sin(t * 14) + 1) / 2;
        content += getChrisWattsMarkup(540, 430, 1.35, "nervous", "work", chrisSpeaking, mouthVal);
        content += getOfficerCoonrodMarkup(380, 430, 1.4, "investigate", !chrisSpeaking && t < 45, mouthVal);
        content += getEvidencePhoneAndRing(820, 240, 1.1);
        if (t >= 25) {
          content += `
          <g transform="translate(860, 460)">
            <rect x="0" y="0" width="300" height="60" rx="8" fill="rgba(239,68,68,0.9)" stroke="#fff" stroke-width="2"/>
            <text x="20" y="25" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="900" fill="#fff">RED FLAG EVIDENCE</text>
            <text x="20" y="45" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#fee2e2">Wedding ring & purse left behind</text>
          </g>
        `;
        }
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 3 (2:30 - 3:45, 75s): Qo'shni Neytning Kuzatuv Kamerasi
    // --------------------------------------------------------------------------
    {
      id: 2,
      title: "3-Sahna: Qo'shni Neytning Kuzatuv Kamerasi",
      duration: 75,
      bgDef: neighborLivingRoom,
      audioEn: "story-video/audio/watts/watts_scene3.mp3",
      subEn: "Across the street, neighbor Nathaniel Trinastich had surveillance footage. At 5:18 AM, Chris had backed his truck into the garage, loading unknown items for twenty minutes. As the footage played, Chris rocked nervously, hands clutching the back of his head. Nate whispered: 'He's not acting right.'",
      subUz: "Qo'shni Neytning kuzatuv kamerasida tonggi soat 05:18 da Krisning mashinasini garajga teskari qo'yib, nimalarnidir yuklagani ko'rinadi. Videoni ko'rib, Kris boshini ushlab titray boshladi. Neyt esa pichirladi: 'U o'zini g'alati tutmoqda'.",
      setup: (svg, t) => {
        let content = "";
        content += getNeighborCctvHud(290, 80, 1);
        content += getChrisWattsMarkup(880, 450, 1.35, "handsOnHead", "work");
        const nateSpeaking = t >= 30;
        const mouthVal = (Math.sin(t * 12) + 1) / 2;
        content += getNeighborNateMarkup(420, 460, 1.35, nateSpeaking ? "whisper" : "watch", nateSpeaking, mouthVal);
        content += getOfficerCoonrodMarkup(220, 450, 1.35, "stand");
        if (t >= 32 && t <= 55) {
          content += `
          <g transform="translate(320, 310)">
            <rect x="0" y="0" width="220" height="50" rx="8" fill="rgba(15,23,42,0.95)" stroke="#38bdf8" stroke-width="1.5"/>
            <polygon points="110,50 120,65 130,50" fill="rgba(15,23,42,0.95)"/>
            <text x="110" y="24" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#f8fafc">"He doesn't act like that."</text>
            <text x="110" y="40" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#38bdf8">"He's not acting right at all."</text>
          </g>
        `;
        }
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 4 (3:45 - 5:00, 75s): Mashhur Televizion Intervyu
    // --------------------------------------------------------------------------
    {
      id: 3,
      title: "4-Sahna: Mashhur Televizion Intervyu",
      duration: 75,
      bgDef: porchInterview,
      audioEn: "story-video/audio/watts/watts_scene4.mp3",
      subEn: "National news crews surrounded the house. Chris stood on his porch in a North Carolina t-shirt, giving a chilling live interview. Smiling inappropriately with no tears, he pleaded: 'If you're out there, just come home.' The public immediately noticed the terrifying lack of emotion.",
      subUz: "Ertasiga telekanallar yetib keldi. Kris ayvonga chiqib, Shimoliy Karolina futbolkasida intervyu berdi. Biror tomchi ko'z yoshsiz, noo'rin kulimsirab 'Ular shunchaki qaytishsa bo'ldi' dedi. Millionlab insonlar uning ko'zidagi sovuqlikni payqadi.",
      setup: (svg, t) => {
        let content = "";
        content += `
        <g transform="translate(0, 610)">
          <rect x="0" y="0" width="1280" height="90" fill="rgba(15,23,42,0.92)" stroke="#ef4444" stroke-width="2"/>
          <rect x="0" y="0" width="160" height="90" fill="#dc2626"/>
          <text x="80" y="42" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#fff">BREAKING</text>
          <text x="80" y="65" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900" fill="#fff">NEWS</text>

          <text x="190" y="38" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="900" fill="#f8fafc">COLORADO MOTHER & TWO YOUNG DAUGHTERS MISSING</text>
          <text x="190" y="66" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="700" fill="#fca5a5">Husband Chris Watts pleads on national television: "I just want them back"</text>
          
          <rect x="1140" y="25" width="110" height="38" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1"/>
          <circle cx="1160" cy="44" r="5" fill="#ef4444">
            <animate attributeName="opacity" values="1;0.2;1" dur="0.8s" repeatCount="indefinite"/>
          </circle>
          <text x="1175" y="48" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#fff">LIVE</text>
        </g>
      `;
        const chrisSpeaking = t >= 10 && t <= 45;
        const mouthVal = (Math.sin(t * 14) + 1) / 2;
        content += getChrisWattsMarkup(640, 420, 1.45, "shrug", "nc_tee", chrisSpeaking, mouthVal);
        content += getMediaMicrophones(580, 460, 1.25);
        content += getMediaMicrophones(680, 470, -1.25);
        if (t >= 25 && t <= 60) {
          content += `
          <g transform="translate(140, 180)">
            <rect x="0" y="0" width="320" height="90" rx="8" fill="rgba(15,23,42,0.9)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="20" y="28" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="900" fill="#fbbf24">BEHAVIORAL ANALYSIS (FBI)</text>
            <text x="20" y="50" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">\u26A0\uFE0F Inappropriate smiling & micro-expressions</text>
            <text x="20" y="70" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">\u26A0\uFE0F Lack of emotional distress or tears</text>
          </g>
        `;
        }
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 5 (5:00 - 6:15, 75s): Poligraf va Tergovchi Temmi Li
    // --------------------------------------------------------------------------
    {
      id: 4,
      title: "5-Sahna: Poligraf va Tergovchi Temmi Li",
      duration: 75,
      bgDef: polygraphRoom,
      audioEn: "story-video/audio/watts/watts_scene5.mp3",
      subEn: "August 15th. Chris agreed to a polygraph exam administered by CBI Special Agent Tammy Lee. 'If you had anything to do with this, the polygraph will know.' The threshold for truth was plus 4. Chris Watts scored a devastating minus 18: extreme deception indicated.",
      subUz: "15-avgust. Kris yolg'on detektori (poligraf) sinovidan o'tishga rozi bo'ldi. Maxsus agent Temmi Li bilan suhbat. Natija esa dahshatli bo'ldi: MINUS 18 BALL. Bu mutlaq aldov va fosh bo'lishni anglatardi.",
      setup: (svg, t) => {
        let content = "";
        content += getPolygraphMachine(470, 240, 1, -18);
        const tammySpeaking = t >= 10 && t <= 35;
        const mouthVal = (Math.sin(t * 12) + 1) / 2;
        content += getAgentTammyLeeMarkup(380, 420, 1.35, t > 40 ? "leanIn" : "sit", tammySpeaking, mouthVal);
        content += getChrisWattsMarkup(880, 420, 1.35, "nervous", "polo");
        content += `
        <path d="M 640,380 C 720,440 760,420 860,430" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="4 2"/>
        <path d="M 640,390 C 720,460 760,440 860,450" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="4 2"/>
      `;
        if (t >= 45) {
          content += `
          <g transform="translate(420, 100)">
            <rect x="0" y="0" width="440" height="54" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
            <text x="220" y="32" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#fca5a5">
              "There's not a doubt in my mind that you're not telling me the truth."
            </text>
          </g>
        `;
        }
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 6 (6:15 - 7:35, 80s): Ruhiy Sinish va Tan Olish
    // --------------------------------------------------------------------------
    {
      id: 5,
      title: "6-Sahna: Ruhiy Sinish va Tan Olish",
      duration: 80,
      bgDef: polygraphRoom,
      audioEn: "story-video/audio/watts/watts_scene6.mp3",
      subEn: "Faced with the minus 18 score, Chris's composure broke. Investigators offered a face-saving scenario. Chris asked to speak privately with his father Ronnie. Leaning his head into his hands, he whispered the confession and gave the location: Cervi 319, sixty miles away.",
      subUz: "Minus 18 balldan so'ng Kris ruhiy sindi. U otasi Ronni bilan yolg'iz qolishni so'radi. Boshini stolga qo'yib, past ovozda dastlabki haqiqatni aytdi va jasadlar qayerda ekanligini fosh qildi: Cervi 319 neft hududi.",
      setup: (svg, t) => {
        let content = "";
        content += `
        <defs>
          <radialGradient id="lampCone" cx="50%" cy="0%" r="90%">
            <stop offset="0%" stop-color="rgba(254,240,138,0.3)"/>
            <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
          </radialGradient>
        </defs>
        <polygon points="560,0 720,0 950,560 330,560" fill="url(#lampCone)"/>
      `;
        content += getChrisWattsMarkup(640, 410, 1.4, "headDown", "polo");
        content += `
        <g transform="translate(480, 420) scale(1.35)">
          <ellipse cx="0" cy="115" rx="26" ry="6" fill="rgba(0,0,0,0.3)"/>
          <path d="M -10,55 L -10,112" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
          <path d="M 10,55 L 10,112" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
          <path d="M -20,12 L 20,12 L 16,56 L -16,56 Z" fill="#334155"/>
          <!-- Hand on Chris's back -->
          <path d="M 20,16 L 45,30" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
          <circle cx="48" cy="30" r="5" fill="#fed7aa"/>
          <circle cx="0" cy="-22" r="18" fill="#fed7aa"/>
          <path d="M -18,-24 C -18,-40 18,-40 18,-24 Z" fill="#cbd5e1"/>
        </g>
      `;
        if (t >= 35) {
          content += `
          <g transform="translate(360, 120)">
            <rect x="0" y="0" width="560" height="70" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
            <text x="280" y="30" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="900" fill="#ef4444">CONFESSION GPS LOCATION DISCLOSED</text>
            <text x="280" y="52" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="700" fill="#f8fafc">Anadarko Petroleum \xB7 Cervi 319 Battery Site \xB7 Roggen, Colorado</text>
          </g>
        `;
        }
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 7 (7:35 - 8:50, 75s): Ikki Xil Hayot va Cervi 319
    // --------------------------------------------------------------------------
    {
      id: 6,
      title: "7-Sahna: Ikki Xil Hayot va Cervi 319",
      duration: 75,
      bgDef: cervi319Plains,
      audioEn: "story-video/audio/watts/watts_scene7.mp3",
      subEn: "Forensics raced to Roggen, Colorado. At Cervi 319, Shanann was found in a shallow grave. Inside two twenty-foot steel oil batteries, submerged through eight-inch hatches, were Bella and Celeste. Forensics revealed the motive: massive debt and an intense affair with Nichol Kessinger.",
      subUz: "Tergovchilar Roggen dashtidagi Cervi 319 neft maydoniga yetib kelishdi. Shannanning jasadi qazilgan chuqurlikdan, 4 yoshli Bella va 3 yoshli Selestening jasadlari esa ulkan neft baklari ichidan topildi. Qotillik sababi: katta qarzlar va ma'shuqasi bilan yangi hayot boshlash edi.",
      setup: (svg, t) => {
        let content = "";
        content += getCerviOilTanks(340, 220, 1.25);
        content += `
        <polygon points="0,520 1280,480 1280,505 0,545" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>
        <text x="640" y="525" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="900" fill="#0f172a" letter-spacing="4">
          CRIME SCENE DO NOT CROSS \xB7 CBI FORENSIC UNIT \xB7 CERVI 319
        </text>
      `;
        content += `
        <g transform="translate(60, 80)">
          <rect x="0" y="0" width="320" height="150" rx="8" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="20" y="28" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="900" fill="#38bdf8">DIGITAL MOTIVE UNCOVERED</text>
          <line x1="20" y1="36" x2="300" y2="36" stroke="#334155" stroke-width="1"/>
          <text x="20" y="58" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#f8fafc">\u{1F4F1} Secret affair with co-worker Nichol K.</text>
          <text x="20" y="82" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#f8fafc">\u{1F4B3} $70,000+ debt & pending foreclosure</text>
          <text x="20" y="106" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="700" fill="#f8fafc">\u{1F50D} Premeditated internet searches</text>
          <text x="20" y="130" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="800" fill="#ef4444">\u26A0\uFE0F Intent: Erase family for a fresh start</text>
        </g>
      `;
        svg.innerHTML += content;
      }
    },
    // --------------------------------------------------------------------------
    // SCENE 8 (8:50 - 10:00, 70s): Sud Hukmi va Begunoh Qurbonlar Xotirasi
    // --------------------------------------------------------------------------
    {
      id: 7,
      title: "8-Sahna: Sud Hukmi va Begunoh Qurbonlar Xotirasi",
      duration: 70,
      bgDef: weldCourtroom,
      audioEn: "story-video/audio/watts/watts_scene8.mp3",
      subEn: "In Weld County District Court, Judge Marcelo Kopcow pronounced justice: five consecutive life sentences without parole, plus 84 years. This case remains a harrowing psychological study of deceit. We honor the memory of Shanann, Bella, Celeste, and unborn Nico.",
      subUz: "Veld okrugi sudi. Sudya Marselo Kopkou 5 ta umrbod qamoq jazosini e'lon qildi. Bu fojia inson qiyofasidagi soxtalikning mudhish namunasidir. Biz begunoh qurbonlar: Shenenn, Bella, Seleste va tug'ilmagan Niko xotirasini hurmat bilan yodga olamiz.",
      setup: (svg, t) => {
        let content = "";
        const judgeSpeaking = t >= 5 && t <= 25;
        const mouthVal = (Math.sin(t * 12) + 1) / 2;
        content += getJudgeKopcowMarkup(640, 220, 1.25, judgeSpeaking, mouthVal);
        content += getChrisWattsMarkup(880, 460, 1.35, "cuffed", "prison");
        content += getMemorialTribute(220, 380, 1.15);
        if (t >= 20) {
          content += `
          <g transform="translate(680, 80)">
            <rect x="0" y="0" width="460" height="85" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
            <text x="230" y="32" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="16" font-weight="900" fill="#ef4444">
              FINAL COURT VERDICT
            </text>
            <text x="230" y="56" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="800" fill="#f8fafc">
              5 CONSECUTIVE LIFE SENTENCES WITHOUT PAROLE
            </text>
            <text x="230" y="74" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#94a3b8">
              Weld County District Court \xB7 Judge Marcelo Kopcow
            </text>
          </g>
        `;
        }
        svg.innerHTML += content;
      }
    }
  ];
  if (typeof window !== "undefined") {
    window.WATTS_SCENES = WATTS_SCENES;
  }
  function initWattsMoviePlayer() {
    let currentSceneIdx = 0;
    let isPlaying = false;
    let isUzbek = false;
    let showSubtitles = true;
    let animFrame = null;
    const audioPlayer = document.getElementById("audio-player");
    const stageSvg = document.getElementById("stage-svg");
    const subtitleBar = document.getElementById("subtitle-bar");
    const fadeOverlay = document.getElementById("fade-overlay");
    const playPauseBtn = document.getElementById("play-pause-btn");
    const currentTimeEl = document.getElementById("current-time");
    const totalTimeEl = document.getElementById("total-time");
    const timelineFill = document.getElementById("timeline-fill");
    const timelineTrack = document.getElementById("timeline-track");
    const sceneIndicator = document.getElementById("scene-indicator");
    const chapterTabs = document.querySelectorAll(".chapter-tab");
    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? "0" : ""}${s}`;
    }
    function getCumulativeTime(sceneIdx) {
      let t = 0;
      for (let i = 0; i < sceneIdx; i++) {
        t += WATTS_SCENES[i].duration;
      }
      return t;
    }
    function renderFrame(sceneTime) {
      if (!stageSvg) return;
      const sc = WATTS_SCENES[currentSceneIdx];
      if (!sc) return;
      let html = sc.bgDef ? sc.bgDef.render(sceneTime) : "";
      stageSvg.innerHTML = html;
      sc.setup(stageSvg, sceneTime);
      const cumTime = getCumulativeTime(currentSceneIdx) + sceneTime;
      if (currentTimeEl) currentTimeEl.textContent = formatTime(cumTime);
      if (timelineFill) {
        const pct = Math.min(100, cumTime / 600 * 100);
        timelineFill.style.width = `${pct}%`;
      }
    }
    function loadScene(idx, autoPlay = false) {
      if (idx < 0 || idx >= WATTS_SCENES.length) return;
      currentSceneIdx = idx;
      const sc = WATTS_SCENES[idx];
      chapterTabs.forEach((tab, i) => {
        tab.classList.toggle("active", i === idx);
      });
      if (sceneIndicator) sceneIndicator.textContent = sc.title;
      if (audioPlayer) {
        audioPlayer.src = sc.audioEn;
        audioPlayer.currentTime = 0;
      }
      if (subtitleBar) {
        subtitleBar.textContent = isUzbek ? sc.subUz : sc.subEn;
        subtitleBar.style.display = showSubtitles ? "block" : "none";
      }
      renderFrame(0);
      if (autoPlay && audioPlayer) {
        audioPlayer.play().then(() => {
          isPlaying = true;
          if (playPauseBtn) playPauseBtn.textContent = "\u23F8";
        }).catch(() => {
          isPlaying = false;
          if (playPauseBtn) playPauseBtn.textContent = "\u25B6";
        });
      } else {
        isPlaying = false;
        if (playPauseBtn) playPauseBtn.textContent = "\u25B6";
      }
    }
    function tick() {
      if (isPlaying && audioPlayer && !audioPlayer.paused) {
        renderFrame(audioPlayer.currentTime);
      }
      animFrame = requestAnimationFrame(tick);
    }
    if (audioPlayer) {
      audioPlayer.onended = () => {
        if (fadeOverlay) fadeOverlay.classList.add("blackout");
        setTimeout(() => {
          if (fadeOverlay) fadeOverlay.classList.remove("blackout");
          if (currentSceneIdx < WATTS_SCENES.length - 1) {
            loadScene(currentSceneIdx + 1, true);
          } else {
            isPlaying = false;
            if (playPauseBtn) playPauseBtn.textContent = "\u25B6";
          }
        }, 400);
      };
    }
    playPauseBtn?.addEventListener("click", () => {
      if (!audioPlayer) return;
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
    chapterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const s = parseInt(tab.getAttribute("data-scene") || "0", 10);
        loadScene(s, isPlaying);
      });
    });
    document.getElementById("btn-lang-en")?.addEventListener("click", (e) => {
      isUzbek = false;
      e.target.classList.add("active");
      document.getElementById("btn-lang-uz")?.classList.remove("active");
      const sc = WATTS_SCENES[currentSceneIdx];
      if (subtitleBar && sc) subtitleBar.textContent = sc.subEn;
    });
    document.getElementById("btn-lang-uz")?.addEventListener("click", (e) => {
      isUzbek = true;
      e.target.classList.add("active");
      document.getElementById("btn-lang-en")?.classList.remove("active");
      const sc = WATTS_SCENES[currentSceneIdx];
      if (subtitleBar && sc) subtitleBar.textContent = sc.subUz;
    });
    document.getElementById("btn-toggle-sub")?.addEventListener("click", () => {
      showSubtitles = !showSubtitles;
      if (subtitleBar) subtitleBar.style.display = showSubtitles ? "block" : "none";
    });
    timelineTrack?.addEventListener("click", (e) => {
      if (!audioPlayer) return;
      const rect = timelineTrack.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const ratio = Math.max(0, Math.min(1, clickX / rect.width));
      const sc = WATTS_SCENES[currentSceneIdx];
      audioPlayer.currentTime = ratio * sc.duration;
      renderFrame(audioPlayer.currentTime);
    });
    document.getElementById("fullscreen-btn")?.addEventListener("click", () => {
      const vp = document.getElementById("viewport");
      if (vp) {
        if (!document.fullscreenElement) {
          vp.requestFullscreen().catch(() => {
          });
        } else {
          document.exitFullscreen().catch(() => {
          });
        }
      }
    });
    loadScene(0, false);
    animFrame = requestAnimationFrame(tick);
    const exportModal = document.getElementById("export-modal");
    const exportModalTitle = document.getElementById("export-modal-title");
    const exportModalDesc = document.getElementById("export-modal-desc");
    const exportProgressBox = document.getElementById("export-progress-box");
    const exportProgressFill = document.getElementById("export-progress-fill");
    const exportProgressText = document.getElementById("export-progress-text");
    const exportActionBtn = document.getElementById("export-action-btn");
    const exportCloseBtn = document.getElementById("export-close-btn");
    let exportPollTimer = null;
    async function checkExportStatus() {
      try {
        const res = await fetch("/api/ai/watts/status");
        if (!res.ok) throw new Error("API unavailable");
        return await res.json();
      } catch {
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
          exportModalDesc.innerHTML = "Video fayl kompyuteringizda tayyorlanmoqda:<br><strong style='color:#38bdf8'>watts_investigation_10min.mp4</strong>";
        }
        return;
      }
      if (status.isRendering) {
        showRenderingProgress();
        return;
      }
      if (status.exists) {
        if (exportModalTitle) exportModalTitle.textContent = "\u{1F389} 10 Daqiqalik Video Tayyor!";
        if (exportModalDesc) {
          exportModalDesc.innerHTML = `Film to'liq 10 daqiqalik YouTube HD (1280x720) formatda Brian ovozida yaratildi.<br><strong>Hajmi:</strong> ${status.sizeMb} MB | <strong>Davomiyligi:</strong> 10:00 daqiqa.`;
        }
        if (exportActionBtn) {
          exportActionBtn.textContent = "\u2B07\uFE0F Videoni yuklab olish (MP4)";
          exportActionBtn.style.background = "#10b981";
          exportActionBtn.onclick = () => {
            window.location.href = "/api/ai/watts/download";
          };
        }
      } else {
        if (exportModalTitle) exportModalTitle.textContent = "\u{1F3AC} 10 Daqiqalik Videoga aylantirish (MP4)";
        if (exportModalDesc) {
          exportModalDesc.textContent = "Tugmani bossangiz, dastur butun 10 daqiqalik filmni avtomatik ravishda YouTube HD formatidagi MP4 videoga aylantiradi.";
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
      if (exportProgressText) exportProgressText.textContent = "10 daqiqalik video render qilinmoqda... Iltimos kuting...";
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
      }, 4e3);
    }
    async function startExport() {
      try {
        if (exportActionBtn) exportActionBtn.disabled = true;
        await fetch("/api/ai/watts/export", { method: "POST" });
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
  }
  if (typeof document !== "undefined") {
    if (document.getElementById("stage-svg")) {
      initWattsMoviePlayer();
    } else {
      document.addEventListener("DOMContentLoaded", initWattsMoviePlayer);
    }
  }
})();
