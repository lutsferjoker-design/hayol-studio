// ============================================================================
// ANIMATED BACKGROUNDS (LIVING SVG SCENES WITH SUBTLE AMBIENT MOTION)
// Every character in Stickman Studio has a tailored animated background
// with subtle micro-motion (gentle drifting snow, floating light particles,
// ticking clock, swaying torch flames, flickering gas lamps, pulsing sirens,
// waving flags, rising steam, and sweeping searchlights).
// ============================================================================

import { DrawContext } from '../core/types';

function appendSvgMarkup(svg: any, markup: string): void {
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    svg.node.appendChild(document.importNode(child, true));
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 0. CLEAN WHITE STUDIO (STANDART OQ FON)
// ─────────────────────────────────────────────────────────────────────────────
export function drawWhiteBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  svg.rect(width, height).fill('#ffffff');
}

// ─────────────────────────────────────────────────────────────────────────────
// 0B. ZAMONAVIY YEROSTI METRO BEKATI (SUBWAY / METRO STATION — METRO LOYIHALARI UCHUN)
//     Xususiyatlari: Marmar va kafel gumbaz, sarg'ish xavfsizlik chizig'i,
//                   relslar, yo'lovchi platformasi, "METRO" yozuvi va chiroqlar.
// ─────────────────────────────────────────────────────────────────────────────
export function drawMetroStationBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `met_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-metro-station" data-layer="background" class="bg-parallax">
      <defs>
        <!-- Metro tunnel va gumbaz gradienti -->
        <linearGradient id="${p}tunnelGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Platforma marmar poli -->
        <linearGradient id="${p}platformGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="30%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Rels va tunnel tubi to'q qorong'u gradienti -->
        <linearGradient id="${p}tracksGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Neon metro lavhasi gradienti -->
        <linearGradient id="${p}neonMetro" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
      </defs>

      <!-- 1. METRO GUMBAZI VA ORQA DEVOR KAFELLARI -->
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${p}tunnelGrad)"/>

      <!-- Kafel chiziqlari (Tiled wall) -->
      <g stroke="#1e293b" stroke-width="1" opacity="0.4">
        ${Array.from({ length: 14 }).map((_, i) => `<line x1="0" y1="${i * 35}" x2="${width}" y2="${i * 35}" />`).join('')}
        ${Array.from({ length: 26 }).map((_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="${height * 0.65}" />`).join('')}
      </g>

      <!-- 2. GUMBAZ ARCHALARI (VAULTED ARCHES) -->
      <path d="M0,0 Q${width * 0.25},120 ${width * 0.5},120 Q${width * 0.75},120 ${width},0 L${width},${height * 0.62} L0,${height * 0.62} Z" fill="none" stroke="#475569" stroke-width="4" opacity="0.5"/>

      <!-- 3. METRO BEKATI NOM NISHONI (STATION SIGN) -->
      <g transform="translate(${width * 0.5 - 120}, 45)">
        <rect x="0" y="0" width="240" height="52" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
        <rect x="6" y="6" width="228" height="40" rx="6" fill="url(#${p}neonMetro)"/>
        <text x="120" y="32" font-family="sans-serif" font-weight="900" font-size="20" fill="#ffffff" text-anchor="middle" letter-spacing="4">★ METRO ★</text>
      </g>

      <!-- 4. SHIFT CHIPORALARI VA YORUG'LIK PARTICLLAR -->
      <g opacity="0.8">
        <circle cx="${width * 0.2}" cy="130" r="14" fill="#fef08a" opacity="0.35"/>
        <circle cx="${width * 0.5}" cy="130" r="14" fill="#fef08a" opacity="0.35"/>
        <circle cx="${width * 0.8}" cy="130" r="14" fill="#fef08a" opacity="0.35"/>
        <!-- Nur nurlanishi -->
        <polygon points="${width * 0.2 - 60},${height * 0.65} ${width * 0.2 + 60},${height * 0.65} ${width * 0.2 + 10},130 ${width * 0.2 - 10},130" fill="#fef08a" opacity="0.08"/>
        <polygon points="${width * 0.8 - 60},${height * 0.65} ${width * 0.8 + 60},${height * 0.65} ${width * 0.8 + 10},130 ${width * 0.8 - 10},130" fill="#fef08a" opacity="0.08"/>
      </g>

      <!-- 5. POYEZD RELSLARI VA PASTKI HUDUD (TRACKS PIT) -->
      <rect x="0" y="${height * 0.55}" width="${width * 0.42}" height="${height * 0.45}" fill="url(#${p}tracksGrad)"/>
      <!-- Shpallar va temir relslar -->
      <g stroke="#52525b" stroke-width="3">
        <line x1="20" y1="${height * 0.65}" x2="${width * 0.4}" y2="${height * 0.65}"/>
        <line x1="20" y1="${height * 0.72}" x2="${width * 0.4}" y2="${height * 0.72}"/>
        <line x1="20" y1="${height * 0.79}" x2="${width * 0.4}" y2="${height * 0.79}"/>
        ${Array.from({ length: 10 }).map((_, i) => `<line x1="${30 + i * 40}" y1="${height * 0.62}" x2="${40 + i * 40}" y2="${height * 0.82}" stroke="#3f3f46" stroke-width="4"/>`).join('')}
      </g>

      <!-- 6. YO'LOVCHI PLATFORMASI (RAISED PASSENGER PLATFORM) -->
      <path d="M${width * 0.38},${height * 0.52} L${width},${height * 0.52} L${width},${height} L${width * 0.38},${height} Z" fill="url(#${p}platformGrad)"/>

      <!-- Platforma cheti sarg'ish xavfsizlik chizig'i (Yellow Safety Line) -->
      <rect x="${width * 0.38}" y="${height * 0.52}" width="16" height="${height * 0.48}" fill="#eab308"/>
      <g stroke="#09090b" stroke-width="2">
        ${Array.from({ length: 16 }).map((_, i) => `<line x1="${width * 0.38}" y1="${height * 0.52 + i * 25}" x2="${width * 0.38 + 16}" y2="${height * 0.52 + i * 25 + 12}" stroke="#ca8a04"/>`).join('')}
      </g>

      <!-- Platformadagi marmar bo'linishlar -->
      <line x1="${width * 0.4}" y1="${height * 0.68}" x2="${width}" y2="${height * 0.68}" stroke="#1e293b" stroke-width="2"/>
      <line x1="${width * 0.4}" y1="${height * 0.84}" x2="${width}" y2="${height * 0.84}" stroke="#1e293b" stroke-width="2"/>

      <!-- 7. METRO TUNNELI CHUQURLIGI VA KELAYOTGAN POYEZD CHIRoQLARI -->
      <g transform="translate(40, ${height * 0.52})">
        <!-- Tunnel tuynugi -->
        <ellipse cx="60" cy="50" rx="55" ry="60" fill="#020617" stroke="#1e293b" stroke-width="3"/>
        <!-- Yaqinlashayotgan poyezd proyektori (Approaching Train Headlights) -->
        <circle cx="45" cy="55" r="7" fill="#fef08a">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="r" values="6.5;8;6.5" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="75" cy="55" r="7" fill="#fef08a">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="r" values="6.5;8;6.5" dur="2s" repeatCount="indefinite"/>
        </circle>
        <!-- Nur yoyilishi -->
        <ellipse cx="60" cy="55" rx="35" ry="25" fill="#fef08a" opacity="0.15">
          <animate attributeName="opacity" values="0.1;0.25;0.1" dur="2s" repeatCount="indefinite"/>
        </ellipse>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. ZAMONAVIY MAKTAB SINFXONASI (SCHOOL CLASSROOM — MAKTAB O'QUVCHILARI UCHUN)
//    Mos personajlar: schoolgirl (Maktab o'quvchisi qiz), schoolboy (o'g'il bola)
//    Kichik qimirlash: Deraza nurida suzuvchi chang zarralari, devor soati mili,
//                      pardaning mayin tebranishi, daraxt shoxlari silkinishi.
// ─────────────────────────────────────────────────────────────────────────────
export function drawClassroomBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `cls_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-classroom">
      <defs>
        <!-- Sinfxona devor gradienti (Soft Cream to Pastel Mint) -->
        <linearGradient id="${p}wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="65%" stop-color="#f1f5f9"/>
          <stop offset="65%" stop-color="#0f766e"/>
          <stop offset="100%" stop-color="#115e59"/>
        </linearGradient>

        <!-- Yog'och parket poli (Warm Oak Parquet) -->
        <linearGradient id="${p}floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d97706"/>
          <stop offset="40%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Katta yashil doska (Classroom Chalkboard) -->
        <linearGradient id="${p}chalkboard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064e3b"/>
          <stop offset="100%" stop-color="#022c22"/>
        </linearGradient>

        <!-- Quyosh nuri (Sunbeam light cone) -->
        <linearGradient id="${p}sunbeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.38"/>
          <stop offset="70%" stop-color="#fde047" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- 1. Sinfxona devori -->
      <rect x="0" y="0" width="${width}" height="${height * 0.7}" fill="url(#${p}wallGrad)"/>
      <!-- Devor yog'och chizig'i (Dado rail trim) -->
      <rect x="0" y="${height * 0.455}" width="${width}" height="10" fill="#0d9488" stroke="#134e4a" stroke-width="1.5"/>

      <!-- 2. Yog'och parket pol -->
      <rect x="0" y="${height * 0.7}" width="${width}" height="${height * 0.3}" fill="url(#${p}floorGrad)"/>
      <line x1="0" y1="${height * 0.7}" x2="${width}" y2="${height * 0.7}" stroke="#451a03" stroke-width="4"/>
      <!-- Parket chiziqlari (Perspective floor planks) -->
      <line x1="${width * 0.1}" y1="${height * 0.7}" x2="${width * 0.05}" y2="${height}" stroke="#92400e" stroke-width="2" opacity="0.6"/>
      <line x1="${width * 0.3}" y1="${height * 0.7}" x2="${width * 0.25}" y2="${height}" stroke="#92400e" stroke-width="2" opacity="0.6"/>
      <line x1="${width * 0.5}" y1="${height * 0.7}" x2="${width * 0.5}" y2="${height}" stroke="#92400e" stroke-width="2" opacity="0.6"/>
      <line x1="${width * 0.7}" y1="${height * 0.7}" x2="${width * 0.75}" y2="${height}" stroke="#92400e" stroke-width="2" opacity="0.6"/>
      <line x1="${width * 0.9}" y1="${height * 0.7}" x2="${width * 0.95}" y2="${height}" stroke="#92400e" stroke-width="2" opacity="0.6"/>

      <!-- 3. KATTA MAKTAB DERAZASI (Chap tomonda: Quyoshli shahar va daraxt manzarasi) -->
      <g transform="translate(60, 40)">
        <!-- Deraza ortidagi moviy osmon va daraxt -->
        <rect x="0" y="0" width="220" height="260" rx="10" fill="#38bdf8"/>
        <circle cx="190" cy="40" r="32" fill="#fef08a" opacity="0.9"/>
        <!-- Uzoqdagi yashil daraxt shoxi (Mayin tebranuvchi) -->
        <g>
          <path d="M-20,260 Q40,160 120,180 Q180,120 220,170 L220,260 Z" fill="#15803d"/>
          <path d="M10,260 Q60,180 130,200 Q190,150 220,200 L220,260 Z" fill="#22c55e" opacity="0.8"/>
          <!-- Shoxlarning mayin shamolda tebranishi (Micro-motion) -->
          <animateTransform attributeName="transform" type="rotate" values="-1.5 60 220; 1.5 60 220; -1.5 60 220" dur="5.5s" repeatCount="indefinite"/>
        </g>
        <!-- Deraza ramkasi va to'siqlari -->
        <rect x="0" y="0" width="220" height="260" rx="10" fill="none" stroke="#ffffff" stroke-width="12"/>
        <line x1="110" y1="0" x2="110" y2="260" stroke="#ffffff" stroke-width="8"/>
        <line x1="0" y1="130" x2="220" y2="130" stroke="#ffffff" stroke-width="8"/>
        <rect x="-10" y="254" width="240" height="14" rx="3" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
        <!-- Deraza pardasi (Mayin shabada bilan tebranuvchi) -->
        <path d="M-8,6 Q16,80 -2,160 Q20,220 4,250 L-8,250 Z" fill="#ffffff" opacity="0.75">
          <animateTransform attributeName="transform" type="skewX" values="-1.5; 1.5; -1.5" dur="4.2s" repeatCount="indefinite"/>
        </path>
      </g>

      <!-- 4. DERAZADAN TUSHAYOTGAN QUYOSH NURLARI VA SUZUVCHI ZARRALAR -->
      <polygon points="120,45 850,${height * 0.72} 320,${height * 0.72} 60,300" fill="url(#${p}sunbeam)"/>
      <!-- Havoda mayin suzuvchi oltin quyosh chang zarralari (Ambient floating particles) -->
      <g>
        <circle cx="280" cy="180" r="2.8" fill="#fef08a" opacity="0.7">
          <animate attributeName="cy" values="180;320;180" dur="6.2s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="280;305;280" dur="6.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.2;0.85;0.2" dur="4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="420" cy="240" r="2.2" fill="#ffffff" opacity="0.8">
          <animate attributeName="cy" values="240;380;240" dur="7.5s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="420;440;420" dur="7.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="200" cy="220" r="2.4" fill="#fef08a" opacity="0.75">
          <animate attributeName="cy" values="220;340;220" dur="5.8s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.15;0.8;0.15" dur="3.8s" repeatCount="indefinite"/>
        </circle>
        <circle cx="560" cy="300" r="2.0" fill="#fde047" opacity="0.6">
          <animate attributeName="cy" values="300;410;300" dur="8.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="4.5s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 5. KATTA MAKTAB DOSKASI (Markazda: "BILIM — KUCHDIR!", Formulalar va Chizmalar) -->
      <g transform="translate(${width * 0.28}, 45)">
        <!-- Yog'och hoshiya -->
        <rect x="-10" y="-8" width="560" height="236" rx="8" fill="#92400e" stroke="#78350f" stroke-width="4"/>
        <rect x="0" y="0" width="540" height="220" rx="4" fill="url(#${p}chalkboard)"/>
        <!-- Bo'r va latta qo'yish taxtachasi -->
        <rect x="-15" y="218" width="570" height="12" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>
        <!-- Oq va rangli bo'rlar -->
        <rect x="180" y="214" width="22" height="6" rx="1.5" fill="#ffffff"/>
        <rect x="210" y="214" width="22" height="6" rx="1.5" fill="#fde047"/>
        <rect x="240" y="214" width="22" height="6" rx="1.5" fill="#f43f5e"/>
        <!-- Latta -->
        <rect x="360" y="212" width="45" height="10" rx="2" fill="#475569"/>

        <!-- Doskadagi yozuvlar (Chalk Drawings & Math) -->
        <text x="270" y="38" font-family="'Comic Sans MS', sans-serif" font-size="20" font-weight="900" fill="#fef08a" text-anchor="middle" letter-spacing="2">★ BILIM — NURLI KELAJAK! ★</text>
        <line x1="80" y1="48" x2="460" y2="48" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="8,4" opacity="0.6"/>

        <!-- Matematika: Pifagor teoremasi va formula -->
        <text x="50" y="88" font-family="'Courier New', monospace" font-size="18" font-weight="bold" fill="#ffffff">2 + 2 = 4</text>
        <text x="50" y="120" font-family="'Courier New', monospace" font-size="17" font-weight="bold" fill="#67e8f9">a² + b² = c²</text>
        <text x="50" y="152" font-family="'Courier New', monospace" font-size="17" font-weight="bold" fill="#f472b6">E = m · c²</text>

        <!-- Pifagor uchburchagi chizmasi -->
        <polygon points="210,150 270,150 270,90" fill="none" stroke="#fde047" stroke-width="2.2"/>
        <rect x="256" y="136" width="14" height="14" fill="none" stroke="#fde047" stroke-width="1.5"/>
        <text x="240" y="165" font-family="sans-serif" font-size="12" fill="#fde047">a</text>
        <text x="280" y="125" font-family="sans-serif" font-size="12" fill="#fde047">b</text>
        <text x="230" y="112" font-family="sans-serif" font-size="12" fill="#fde047">c</text>

        <!-- Doskadagi ilhomlantiruvchi rasm (Oftobcha va Kitob doodle) -->
        <g transform="translate(420, 115)">
          <!-- Ochiq kitob -->
          <path d="M-30,20 Q-15,10 0,16 Q15,10 30,20 L30,45 Q15,35 0,40 Q-15,35 -30,45 Z" fill="none" stroke="#ffffff" stroke-width="2.2"/>
          <line x1="0" y1="16" x2="0" y2="40" stroke="#ffffff" stroke-width="2"/>
          <!-- Nur taratayotgan bilim quyoshi -->
          <circle cx="0" cy="-20" r="14" fill="none" stroke="#fef08a" stroke-width="2.5"/>
          <line x1="0" y1="-38" x2="0" y2="-46" stroke="#fef08a" stroke-width="2"/>
          <line x1="0" y1="-2" x2="0" y2="6" stroke="#fef08a" stroke-width="2"/>
          <line x1="-20" y1="-20" x2="-28" y2="-20" stroke="#fef08a" stroke-width="2"/>
          <line x1="20" y1="-20" x2="28" y2="-20" stroke="#fef08a" stroke-width="2"/>
          <text x="0" y="58" font-family="sans-serif" font-size="11" fill="#86efac" text-anchor="middle">A'lochi</text>
        </g>
      </g>

      <!-- 6. MAKTAB DEVOR SOATI (O'ng tomonda: Sekund mili aylanib turuvchi - Micro-motion) -->
      <g transform="translate(${width - 160}, 90)">
        <circle cx="0" cy="0" r="42" fill="#ffffff" stroke="#334155" stroke-width="5"/>
        <circle cx="0" cy="0" r="38" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
        <!-- Soat belgilari (12, 3, 6, 9) -->
        <rect x="-2" y="-34" width="4" height="8" fill="#0f172a"/>
        <rect x="26" y="-2" width="8" height="4" fill="#0f172a"/>
        <rect x="-2" y="26" width="4" height="8" fill="#0f172a"/>
        <rect x="-34" y="-2" width="8" height="4" fill="#0f172a"/>
        <!-- Soat va minut millari -->
        <line x1="0" y1="0" x2="0" y2="-18" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="16" y2="6" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Qizil sekund mili (Uzluksiz aylanib turadi - Micro-motion) -->
        <g>
          <line x1="0" y1="6" x2="0" y2="-26" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="3" fill="#ef4444"/>
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="60s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- 7. O'NG DEVORDAGI GLOBUS VA FAN PLAKATI -->
      <g transform="translate(${width - 190}, 165)">
        <rect x="0" y="0" width="130" height="110" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
        <text x="65" y="24" font-family="sans-serif" font-size="12" font-weight="bold" fill="#9a3412" text-anchor="middle">ATLAS / GLOBUS</text>
        <circle cx="65" cy="65" r="26" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
        <path d="M50,55 Q65,45 80,55 Q85,75 70,82 Q55,75 50,55 Z" fill="#22c55e"/>
        <path d="M65,39 A26,26 0 0,1 65,91" fill="none" stroke="#b45309" stroke-width="2.5"/>
      </g>

      <!-- 8. ORQA FONDAGI ZAMONAVIY MAKTAB PARTALARI (O'ng va chap tomonda simmetrik) -->
      <!-- Chap parta -->
      <g transform="translate(80, ${height * 0.62})">
        <!-- Parta stoli -->
        <path d="M0,0 L180,0 L160,35 L-20,35 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
        <rect x="5" y="10" width="150" height="60" fill="#92400e"/>
        <rect x="15" y="70" width="10" height="70" fill="#334155"/>
        <rect x="135" y="70" width="10" height="70" fill="#334155"/>
        <!-- Parta ustidagi kitob va qalamdon -->
        <rect x="25" y="-12" width="40" height="20" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
        <rect x="80" y="-18" width="16" height="24" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
      </g>

      <!-- O'ng parta -->
      <g transform="translate(${width - 260}, ${height * 0.62})">
        <path d="M0,0 L180,0 L160,35 L-20,35 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
        <rect x="5" y="10" width="150" height="60" fill="#92400e"/>
        <rect x="15" y="70" width="10" height="70" fill="#334155"/>
        <rect x="135" y="70" width="10" height="70" fill="#334155"/>
        <!-- Parta ustidagi darsliklar to'plami -->
        <rect x="30" y="-10" width="45" height="16" rx="2" fill="#ec4899" stroke="#be185d" stroke-width="1.5"/>
        <rect x="34" y="-18" width="38" height="10" rx="2" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. QAHRATON ARTIKA MUZLIKLARI VA BO'RON (ARCTIC GLACIER — MUZ ZOMBI UCHUN)
//    Mos personaj: frost_zombie (Muz zombi / Qor murdasi)
//    Kichik qimirlash: Shimoliy qutb yog'dusi (Aurora Borealis), sekin yog'ayotgan
//                      qor parchalari, kristall muzlarning miltillashi.
// ─────────────────────────────────────────────────────────────────────────────
export function drawArcticTundraBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `arc_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-arctic-tundra">
      <defs>
        <!-- Tungi qutb osmoni gradienti -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="45%" stop-color="#0c4a6e"/>
          <stop offset="85%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>

        <!-- Qutb yog'dusi (Aurora Borealis Emerald & Cyan Glow) -->
        <linearGradient id="${p}aurora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0"/>
          <stop offset="25%" stop-color="#34d399" stop-opacity="0.6"/>
          <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.75"/>
          <stop offset="75%" stop-color="#a855f7" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/>
        </linearGradient>

        <!-- Kristall muz qoyalari (Glacial Ice) -->
        <linearGradient id="${p}iceRock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="45%" stop-color="#38bdf8"/>
          <stop offset="80%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </linearGradient>

        <!-- Qorli qirovli yer (Snowdrift ground) -->
        <linearGradient id="${p}snowGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="50%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>

      <!-- 1. Qutb tungi osmon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.72}" fill="url(#${p}sky)"/>

      <!-- 2. SHIMOLIY QUTB YOG'DUSI (AURORA BOREALIS — Micro-motion) -->
      <g>
        <path d="M0,80 Q320,10 640,90 T${width},50 L${width},220 Q960,160 640,240 T0,180 Z" fill="url(#${p}aurora)" opacity="0.65">
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur="7s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="skewX" values="-5; 5; -5" dur="11s" repeatCount="indefinite"/>
        </path>
        <path d="M0,120 Q350,190 700,100 T${width},140 L${width},260 Q900,200 600,280 T0,210 Z" fill="url(#${p}aurora)" opacity="0.45">
          <animate attributeName="opacity" values="0.3;0.65;0.3" dur="5.5s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="skewX" values="4; -4; 4" dur="9s" repeatCount="indefinite"/>
        </path>
      </g>

      <!-- 3. CHAQLOVCHI QUTB YULDUZLARI -->
      <g>
        <circle cx="180" cy="50" r="2.2" fill="#ffffff"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.8s" repeatCount="indefinite"/></circle>
        <circle cx="420" cy="35" r="1.8" fill="#e0f2fe"><animate attributeName="opacity" values="0.3;1;0.3" dur="3.5s" repeatCount="indefinite"/></circle>
        <circle cx="850" cy="45" r="2.5" fill="#ffffff"><animate attributeName="opacity" values="0.1;1;0.1" dur="2.1s" repeatCount="indefinite"/></circle>
        <circle cx="1120" cy="65" r="2.0" fill="#bae6fd"><animate attributeName="opacity" values="0.4;1;0.4" dur="4.2s" repeatCount="indefinite"/></circle>
      </g>

      <!-- 4. UZOQDAGI MUZLIK CHO'QQILARI (DISTANT GLACIAL PEAKS) -->
      <polygon points="0,${height * 0.65} 180,${height * 0.32} 360,${height * 0.65}" fill="#0f172a" opacity="0.8"/>
      <polygon points="180,${height * 0.32} 150,${height * 0.42} 210,${height * 0.42}" fill="#ffffff"/>

      <polygon points="280,${height * 0.65} 520,${height * 0.22} 760,${height * 0.65}" fill="#1e293b"/>
      <polygon points="520,${height * 0.22} 470,${height * 0.34} 570,${height * 0.34}" fill="#ffffff"/>

      <polygon points="680,${height * 0.65} 950,${height * 0.28} ${width},${height * 0.65}" fill="#0f172a" opacity="0.85"/>
      <polygon points="950,${height * 0.28} 900,${height * 0.38} 1000,${height * 0.38}" fill="#ffffff"/>

      <!-- 5. O'RTA REJADAGI SHAFFAF KRISTALL MUZ QOYALARI (SHARP ICE SPIKES) -->
      <g>
        <polygon points="40,${height * 0.68} 120,${height * 0.42} 180,${height * 0.68}" fill="url(#${p}iceRock)" stroke="#0284c7" stroke-width="2"/>
        <polygon points="120,${height * 0.42} 140,${height * 0.52} 170,${height * 0.68}" fill="#e0f2fe" opacity="0.6"/>

        <polygon points="${width - 240},${height * 0.68} ${width - 150},${height * 0.38} ${width - 60},${height * 0.68}" fill="url(#${p}iceRock)" stroke="#0284c7" stroke-width="2"/>
        <polygon points="${width - 150},${height * 0.38} ${width - 120},${height * 0.50} ${width - 70},${height * 0.68}" fill="#ffffff" opacity="0.7"/>
      </g>

      <!-- 6. QOR VA MUZ BILAN QOPLANGAN YER (FOREGROUND SNOWDRIFT) -->
      <path d="M0,${height * 0.62} Q320,${height * 0.58} 640,${height * 0.64} T${width},${height * 0.60} L${width},${height} L0,${height} Z" fill="url(#${p}snowGround)"/>
      <path d="M0,${height * 0.68} Q400,${height * 0.64} 800,${height * 0.70} T${width},${height * 0.67} L${width},${height} L0,${height} Z" fill="#bae6fd"/>

      <!-- Muz stalagmitlari va qirovli qoyalar -->
      <polygon points="260,${height * 0.75} 275,${height * 0.68} 290,${height * 0.75}" fill="#ffffff"/>
      <polygon points="860,${height * 0.78} 880,${height * 0.69} 900,${height * 0.78}" fill="#ffffff"/>

      <!-- 7. SEKIN YOG'AYOTGAN QOR BO'RONI (GENTLE LOOPING SNOWFALL — Micro-motion) -->
      <g>
        <!-- 1-qatlam qor parchalari (Yirikroq) -->
        <circle cx="80" cy="40" r="3.2" fill="#ffffff">
          <animate attributeName="cy" values="-20;${height + 20}" dur="4.2s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="80;160" dur="4.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="260" cy="100" r="2.8" fill="#e0f2fe">
          <animate attributeName="cy" values="-20;${height + 20}" dur="5.0s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="260;330" dur="5.0s" repeatCount="indefinite"/>
        </circle>
        <circle cx="480" cy="20" r="3.5" fill="#ffffff">
          <animate attributeName="cy" values="-20;${height + 20}" dur="4.5s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="480;560" dur="4.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="680" cy="80" r="2.6" fill="#e0f2fe">
          <animate attributeName="cy" values="-20;${height + 20}" dur="5.8s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="680;750" dur="5.8s" repeatCount="indefinite"/>
        </circle>
        <circle cx="920" cy="50" r="3.2" fill="#ffffff">
          <animate attributeName="cy" values="-20;${height + 20}" dur="4.8s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="920;990" dur="4.8s" repeatCount="indefinite"/>
        </circle>
        <circle cx="1140" cy="110" r="2.5" fill="#bae6fd">
          <animate attributeName="cy" values="-20;${height + 20}" dur="6.2s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="1140;1210" dur="6.2s" repeatCount="indefinite"/>
        </circle>

        <!-- 2-qatlam mayda qor qirov zarralari -->
        <circle cx="150" cy="160" r="1.8" fill="#ffffff">
          <animate attributeName="cy" values="-10;${height + 10}" dur="6.5s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="150;210" dur="6.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="380" cy="200" r="1.5" fill="#e0f2fe">
          <animate attributeName="cy" values="-10;${height + 10}" dur="7.2s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="380;430" dur="7.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="820" cy="180" r="1.6" fill="#ffffff">
          <animate attributeName="cy" values="-10;${height + 10}" dur="6.8s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="820;870" dur="6.8s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. ZAHARLI KIMYOVIY ZONA (TOXIC BIOHAZARD WASTELAND — TOKSIK ZOMBI UCHUN)
//    Mos personajlar: toxic_zombie (Toksik zombi), zombie (Vahimali zombi)
//    Kichik qimirlash: Zaharli ko'lmakdan ko'tarilayotgan pufakchalar,
//                      yuqoriga o'rlayotgan neon bug', miltillovchi ogohlantirish chirog'i.
// ─────────────────────────────────────────────────────────────────────────────
export function drawToxicZoneBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `txz_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-toxic-zone">
      <defs>
        <!-- Zaharli tumanli osmon (Murky Acid Smog) -->
        <linearGradient id="${p}toxicSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#052e16"/>
          <stop offset="50%" stop-color="#14532d"/>
          <stop offset="85%" stop-color="#3f6212"/>
          <stop offset="100%" stop-color="#4d7c0f"/>
        </linearGradient>

        <!-- Zaharli neon yashil kislota suyuqligi (Toxic Slime Liquid) -->
        <linearGradient id="${p}acidPool" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#166534"/>
          <stop offset="35%" stop-color="#22c55e"/>
          <stop offset="70%" stop-color="#84cc16"/>
          <stop offset="100%" stop-color="#a3e635"/>
        </linearGradient>

        <!-- Zavod devori metall (Rusted Industrial Metal) -->
        <linearGradient id="${p}rustMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- 1. Zaharli osmon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}toxicSky)"/>

      <!-- 2. UZOQDAGI KIMYOVIY ZAVOD SILUETLARI VA QUWURLAR -->
      <g opacity="0.85">
        <!-- Zavod binolari -->
        <rect x="80" y="${height * 0.28}" width="180" height="${height * 0.4}" fill="#0f172a"/>
        <rect x="230" y="${height * 0.18}" width="50" height="${height * 0.5}" fill="#090d16"/>
        <!-- 2 ta tutun quvuri -->
        <rect x="110" y="${height * 0.12}" width="28" height="${height * 0.2}" fill="#1e293b"/>
        <rect x="190" y="${height * 0.08}" width="32" height="${height * 0.25}" fill="#1e293b"/>

        <!-- O'ng tomondagi kimyoviy rezervuarlar -->
        <rect x="${width - 320}" y="${height * 0.24}" width="240" height="${height * 0.45}" rx="15" fill="#1e293b"/>
        <!-- Silindr qopqog'i -->
        <ellipse cx="${width - 200}" cy="${height * 0.24}" rx="120" ry="24" fill="#334155"/>
      </g>

      <!-- 3. KIMYOVIY QUWURLAR VA OGOHLANTIRUVCHI BELGILAR (HAZARD STRIPES) -->
      <g>
        <!-- Gorizontal quvur -->
        <rect x="0" y="${height * 0.42}" width="${width}" height="24" fill="url(#${p}rustMetal)" stroke="#090d16" stroke-width="2"/>
        <!-- Sariq-qora xavf chiziqlari -->
        <g transform="translate(180, ${height * 0.42})">
          <rect x="0" y="0" width="120" height="24" fill="#facc15"/>
          <line x1="15" y1="0" x2="35" y2="24" stroke="#000000" stroke-width="8"/>
          <line x1="45" y1="0" x2="65" y2="24" stroke="#000000" stroke-width="8"/>
          <line x1="75" y1="0" x2="95" y2="24" stroke="#000000" stroke-width="8"/>
          <line x1="105" y1="0" x2="125" y2="24" stroke="#000000" stroke-width="8"/>
        </g>

        <!-- Quvur uchidagi ogohlantiruvchi strob chiroq (Blinking Hazard Strobe) -->
        <g transform="translate(125, ${height * 0.11})">
          <circle cx="0" cy="0" r="10" fill="#facc15">
            <animate attributeName="opacity" values="0.15; 1; 0.15" dur="1.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="0" r="18" fill="#facc15" opacity="0.35">
            <animate attributeName="r" values="10; 24; 10" dur="1.2s" repeatCount="indefinite"/>
          </circle>
        </g>
      </g>

      <!-- 4. YIRTILGAN VA ZAHARLANGAN YER (CORROSIVE GROUND) -->
      <path d="M0,${height * 0.62} Q380,${height * 0.58} 740,${height * 0.64} T${width},${height * 0.60} L${width},${height} L0,${height} Z" fill="#14532d"/>
      <rect x="0" y="${height * 0.68}" width="${width}" height="${height * 0.32}" fill="#052e16"/>

      <!-- 5. NEON KISLOTA KO'LMAGI (GLOWING TOXIC ACID VAT) -->
      <g transform="translate(${width * 0.22}, ${height * 0.70})">
        <ellipse cx="280" cy="40" rx="340" ry="55" fill="url(#${p}acidPool)" stroke="#84cc16" stroke-width="4"/>
        <ellipse cx="280" cy="40" rx="300" ry="42" fill="#bef264" opacity="0.55"/>

        <!-- 6. KO'TARILAYOTGAN VA YORILAYOTGAN PUFAKCHALAR (BUBBLING VAT — Micro-motion) -->
        <circle cx="160" cy="35" r="7" fill="#fef08a" opacity="0.9">
          <animate attributeName="cy" values="45; 10; 45" dur="2.8s" repeatCount="indefinite"/>
          <animate attributeName="r" values="3; 10; 0" dur="2.8s" repeatCount="indefinite"/>
        </circle>
        <circle cx="280" cy="40" r="9" fill="#fef08a" opacity="0.85">
          <animate attributeName="cy" values="50; 5; 50" dur="3.4s" repeatCount="indefinite"/>
          <animate attributeName="r" values="4; 12; 0" dur="3.4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="390" cy="38" r="6" fill="#fef08a" opacity="0.9">
          <animate attributeName="cy" values="48; 12; 48" dur="2.2s" repeatCount="indefinite"/>
          <animate attributeName="r" values="3; 9; 0" dur="2.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="480" cy="42" r="8" fill="#fef08a" opacity="0.8">
          <animate attributeName="cy" values="52; 15; 52" dur="3.8s" repeatCount="indefinite"/>
          <animate attributeName="r" values="3; 11; 0" dur="3.8s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 7. YUQORIGA O'RLAYOTGAN NEON-YASHIL BUG' (RISING ACID VAPOR) -->
      <g opacity="0.45">
        <path d="M${width * 0.35},${height * 0.70} Q${width * 0.32},${height * 0.45} ${width * 0.38},${height * 0.32} T${width * 0.35},${height * 0.15}" stroke="#bef264" stroke-width="26" fill="none" stroke-linecap="round" filter="blur(8px)">
          <animate attributeName="opacity" values="0.25;0.65;0.25" dur="3.6s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="translate" values="0 0; 12 -20; 0 0" dur="3.6s" repeatCount="indefinite"/>
        </path>
        <path d="M${width * 0.58},${height * 0.70} Q${width * 0.62},${height * 0.48} ${width * 0.55},${height * 0.35} T${width * 0.60},${height * 0.18}" stroke="#84cc16" stroke-width="22" fill="none" stroke-linecap="round" filter="blur(8px)">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4.2s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="translate" values="0 0; -10 -25; 0 0" dur="4.2s" repeatCount="indefinite"/>
        </path>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. TUMANLI LONDON TUNGI KO'CHASI (LONDON STREET — SHERLOK VA NOIR DETEKTIV)
//    Mos personajlar: sherlock, detective, noir_detective
//    Kichik qimirlash: Qadimiy gaz chirog'ining miltillashi va nafas olishi,
//                      yer ustidagi suzuvchi tuman, uzoqdagi deraza nurlari.
// ─────────────────────────────────────────────────────────────────────────────
export function drawLondonStreetBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `ldn_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-london-street">
      <defs>
        <!-- Tungi London osmoni (Victorian Navy to Amber Glow) -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#090d16"/>
          <stop offset="55%" stop-color="#1e293b"/>
          <stop offset="90%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>

        <!-- Qadimiy tosh ko'cha (Wet Cobblestone Pavement) -->
        <linearGradient id="${p}cobble" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="40%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Gaz fonarining iliq oltin nuri (Gas Lamp Radial Glow) -->
        <radialGradient id="${p}lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="1"/>
          <stop offset="40%" stop-color="#f59e0b" stop-opacity="0.6"/>
          <stop offset="75%" stop-color="#d97706" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#b45309" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Tungi tumanli osmon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.72}" fill="url(#${p}sky)"/>

      <!-- 2. UZOQDAGI LONDON SHAHRI VA BIG BEN SILUETI (DISTANT SKYLINE) -->
      <g fill="#090d16">
        <!-- London g'ishtli uylari va mo'rilari -->
        <polygon points="60,${height * 0.65} 60,${height * 0.35} 120,${height * 0.28} 180,${height * 0.35} 180,${height * 0.65}"/>
        <polygon points="180,${height * 0.65} 180,${height * 0.38} 250,${height * 0.32} 320,${height * 0.38} 320,${height * 0.65}"/>

        <!-- Uzoqdagi BIG BEN minorasi (Gothic Clock Tower Silhouette) -->
        <rect x="420" y="${height * 0.18}" width="50" height="${height * 0.5}" fill="#090d16"/>
        <polygon points="420,${height * 0.18} 445,${height * 0.08} 470,${height * 0.18}" fill="#090d16"/>
        <circle cx="445" cy="${height * 0.24}" r="14" fill="#fef08a" stroke="#78350f" stroke-width="2"/>
        <circle cx="445" cy="${height * 0.24}" r="2" fill="#0f172a"/>

        <!-- O'ng tomondagi viktoriya binolari -->
        <polygon points="${width - 340},${height * 0.65} ${width - 340},${height * 0.32} ${width - 250},${height * 0.24} ${width - 160},${height * 0.32} ${width - 160},${height * 0.65}"/>
        <polygon points="${width - 160},${height * 0.65} ${width - 160},${height * 0.28} ${width - 60},${height * 0.20} ${width},${height * 0.28} ${width},${height * 0.65}"/>
      </g>

      <!-- 3. BINOLARDAGI ILIQ DEROZA CHIROQLARI -->
      <g fill="#fde047" opacity="0.8">
        <rect x="90" y="${height * 0.42}" width="20" height="28" rx="2"/>
        <rect x="140" y="${height * 0.42}" width="20" height="28" rx="2"/>
        <rect x="${width - 300}" y="${height * 0.40}" width="22" height="30" rx="2"/>
        <rect x="${width - 240}" y="${height * 0.40}" width="22" height="30" rx="2"/>
      </g>

      <!-- 4. HO'L TOSH KO'CHA (WET COBBLESTONE PAVEMENT) -->
      <rect x="0" y="${height * 0.65}" width="${width}" height="${height * 0.35}" fill="url(#${p}cobble)"/>
      <line x1="0" y1="${height * 0.65}" x2="${width}" y2="${height * 0.65}" stroke="#1e293b" stroke-width="4"/>

      <!-- Tosh yo'l qatlamlari (Cobblestone texture lines) -->
      <g stroke="#0f172a" stroke-width="1.8" opacity="0.6">
        <line x1="0" y1="${height * 0.72}" x2="${width}" y2="${height * 0.72}"/>
        <line x1="0" y1="${height * 0.80}" x2="${width}" y2="${height * 0.80}"/>
        <line x1="0" y1="${height * 0.89}" x2="${width}" y2="${height * 0.89}"/>
      </g>

      <!-- 5. QADIMIY VIKTORIYA DAVRI KO'CHA GAZ FONARI (VICTORIAN STREET LAMP) -->
      <g transform="translate(140, ${height * 0.18})">
        <!-- Chiroq ustuni (Cast Iron Pole) -->
        <rect x="-6" y="80" width="12" height="${height * 0.5}" fill="#0f172a" stroke="#1e293b" stroke-width="1"/>
        <polygon points="-16,80 16,80 10,70 -10,70" fill="#0f172a"/>
        <!-- Fonar oynavand qutisi -->
        <polygon points="-22,10 22,10 16,70 -16,70" fill="#090d16" stroke="#f59e0b" stroke-width="2"/>
        <polygon points="-26,10 26,10 0,-15" fill="#090d16"/>

        <!-- 6. GAZ CHIROG'INING ILIQ NURI VA YALTIRASHI (GASLIGHT FLICKER — Micro-motion) -->
        <!-- Oltin nur radiusi -->
        <circle cx="0" cy="40" r="140" fill="url(#${p}lanternGlow)">
          <animate attributeName="opacity" values="0.75; 1; 0.82; 0.98; 0.78; 1" dur="2.1s" repeatCount="indefinite"/>
          <animate attributeName="r" values="135; 155; 138; 150; 135" dur="2.1s" repeatCount="indefinite"/>
        </circle>
        <!-- Ichki olov tili -->
        <ellipse cx="0" cy="40" rx="8" ry="16" fill="#ffffff">
          <animate attributeName="ry" values="14; 18; 13; 17; 14" dur="0.8s" repeatCount="indefinite"/>
        </ellipse>
      </g>

      <!-- 7. KO'CHA BO'YLAB OQAYOTGAN YER TUMANI (DRAPING STREET FOG — Micro-motion) -->
      <g opacity="0.38">
        <path d="M-60,${height * 0.76} Q220,${height * 0.68} 540,${height * 0.76} T1100,${height * 0.72} T${width + 100},${height * 0.78} L${width + 100},${height} L-60,${height} Z" fill="#94a3b8">
          <animateTransform attributeName="transform" type="translate" values="-40 0; 40 0; -40 0" dur="11s" repeatCount="indefinite"/>
        </path>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. MUHTASHAM QASR ZALI (ROYAL CASTLE HALL — JANGCHI VA QIROL UCHUN)
//    Mos personajlar: warrior (Ritsar), king (Qirol)
//    Kichik qimirlash: Devordagi mash'alalarning raqsga tushuvchi olovi,
//                      deraza ortidagi bulutlar, qizil bayroq etagining hilpirashi.
// ─────────────────────────────────────────────────────────────────────────────
export function drawCastleHallBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `cst_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-castle-hall">
      <defs>
        <!-- Tosh qasr devori gradienti -->
        <linearGradient id="${p}stoneWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="60%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Qirollik qizil baxmal gilami (Royal Carpet) -->
        <linearGradient id="${p}royalCarpet" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#881337"/>
          <stop offset="50%" stop-color="#be123c"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>

        <!-- Mash'ala olovi nurlanishi (Torch radial glow) -->
        <radialGradient id="${p}torchGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="1"/>
          <stop offset="35%" stop-color="#f59e0b" stop-opacity="0.6"/>
          <stop offset="70%" stop-color="#ea580c" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#9a3412" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Tosh qasr devori -->
      <rect x="0" y="0" width="${width}" height="${height * 0.72}" fill="url(#${p}stoneWall)"/>

      <!-- Tosh bloklari chiziqlari (Stone Ashlar Masonry) -->
      <g stroke="#0f172a" stroke-width="1.8" opacity="0.4">
        <line x1="0" y1="${height * 0.18}" x2="${width}" y2="${height * 0.18}"/>
        <line x1="0" y1="${height * 0.36}" x2="${width}" y2="${height * 0.36}"/>
        <line x1="0" y1="${height * 0.54}" x2="${width}" y2="${height * 0.54}"/>
      </g>

      <!-- 2. MARKAZIY GOTIK KAMARLI DEROZA (ARBITRARY GOTHIC ARCH WINDOW) -->
      <g transform="translate(${width * 0.42}, 40)">
        <!-- Oyna ortidagi quyosh botishi osmoni -->
        <path d="M0,220 L0,80 Q100,0 200,80 L200,220 Z" fill="#fdba74"/>
        <circle cx="100" cy="120" r="45" fill="#fde047" opacity="0.85"/>
        <!-- Suzuvchi mayin bulutlar (Micro-motion) -->
        <ellipse cx="60" cy="140" rx="40" ry="14" fill="#ffffff" opacity="0.75">
          <animateTransform attributeName="transform" type="translate" values="-30 0; 40 0; -30 0" dur="14s" repeatCount="indefinite"/>
        </ellipse>
        <!-- Gotik tosh ramka -->
        <path d="M0,220 L0,80 Q100,0 200,80 L200,220 Z" fill="none" stroke="#0f172a" stroke-width="16"/>
        <line x1="100" y1="40" x2="100" y2="220" stroke="#0f172a" stroke-width="8"/>
        <line x1="0" y1="130" x2="200" y2="130" stroke="#0f172a" stroke-width="6"/>
      </g>

      <!-- 3. QIROLLIK QIZIL VA OLTIN BAYROQLARI (ROYAL BANNERS) -->
      <!-- Chap bayroq -->
      <g transform="translate(120, 60)">
        <rect x="0" y="0" width="80" height="220" fill="url(#${p}royalCarpet)" stroke="#fbbf24" stroke-width="3"/>
        <polygon points="0,220 40,180 80,220" fill="#1e293b"/>
        <!-- Oltin qirollik geraldik sher/yulduz belgisi -->
        <polygon points="40,60 48,80 70,80 52,94 58,114 40,102 22,114 28,94 10,80 32,80" fill="#fbbf24"/>
        <!-- Bayroq uchining mayin hilpirashi (Micro-motion) -->
        <animateTransform attributeName="transform" type="skewY" values="-1.8; 1.8; -1.8" dur="4.2s" repeatCount="indefinite"/>
      </g>

      <!-- O'ng bayroq -->
      <g transform="translate(${width - 200}, 60)">
        <rect x="0" y="0" width="80" height="220" fill="url(#${p}royalCarpet)" stroke="#fbbf24" stroke-width="3"/>
        <polygon points="0,220 40,180 80,220" fill="#1e293b"/>
        <polygon points="40,60 48,80 70,80 52,94 58,114 40,102 22,114 28,94 10,80 32,80" fill="#fbbf24"/>
        <animateTransform attributeName="transform" type="skewY" values="1.8; -1.8; 1.8" dur="4.5s" repeatCount="indefinite"/>
      </g>

      <!-- 4. POLISHLANGAN TOSH POL VA REGAL GILAM (ROYAL CARPET) -->
      <rect x="0" y="${height * 0.72}" width="${width}" height="${height * 0.28}" fill="#0f172a"/>
      <line x1="0" y1="${height * 0.72}" x2="${width}" y2="${height * 0.72}" stroke="#334155" stroke-width="4"/>
      <!-- Markaziy qizil baxmal gilam (Perspektiva bilan) -->
      <polygon points="${width * 0.38},${height * 0.72} ${width * 0.62},${height * 0.72} ${width * 0.72},${height} ${width * 0.28},${height}" fill="url(#${p}royalCarpet)"/>
      <polygon points="${width * 0.38},${height * 0.72} ${width * 0.62},${height * 0.72} ${width * 0.72},${height} ${width * 0.28},${height}" fill="none" stroke="#fbbf24" stroke-width="4"/>

      <!-- 5. DEVORGA O'RNATILGAN OLOVLI MASH'ALLAR (DANCING TORCHES — Micro-motion) -->
      <!-- Chap mash'ala -->
      <g transform="translate(260, 200)">
        <!-- Temir ushlagich -->
        <rect x="-6" y="25" width="12" height="40" fill="#090d16"/>
        <polygon points="-16,25 16,25 10,45 -10,45" fill="#090d16"/>
        <!-- Mash'ala nuri doirasi -->
        <circle cx="0" cy="10" r="90" fill="url(#${p}torchGlow)">
          <animate attributeName="opacity" values="0.75; 1; 0.85; 0.98; 0.75" dur="0.9s" repeatCount="indefinite"/>
        </circle>
        <!-- Olov tillari (Raqsga tushuvchi) -->
        <g>
          <path d="M-12,25 Q-16,-5 0,-25 Q16,-5 12,25 Z" fill="#ea580c"/>
          <path d="M-7,22 Q-10,2 0,-14 Q10,2 7,22 Z" fill="#f59e0b"/>
          <path d="M-3,20 Q0,8 0,-6 Q0,8 3,20 Z" fill="#ffffff"/>
          <animateTransform attributeName="transform" type="scale" values="1 1; 1.08 1.18; 0.96 0.94; 1.04 1.1; 1 1" dur="0.8s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- O'ng mash'ala -->
      <g transform="translate(${width - 260}, 200)">
        <rect x="-6" y="25" width="12" height="40" fill="#090d16"/>
        <polygon points="-16,25 16,25 10,45 -10,45" fill="#090d16"/>
        <circle cx="0" cy="10" r="90" fill="url(#${p}torchGlow)">
          <animate attributeName="opacity" values="0.85; 0.75; 1; 0.82; 0.85" dur="1.1s" repeatCount="indefinite"/>
        </circle>
        <g>
          <path d="M-12,25 Q-16,-5 0,-25 Q16,-5 12,25 Z" fill="#ea580c"/>
          <path d="M-7,22 Q-10,2 0,-14 Q10,2 7,22 Z" fill="#f59e0b"/>
          <path d="M-3,20 Q0,8 0,-6 Q0,8 3,20 Z" fill="#ffffff"/>
          <animateTransform attributeName="transform" type="scale" values="1.05 1.1; 0.95 0.92; 1.08 1.16; 1 1" dur="0.95s" repeatCount="indefinite"/>
        </g>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. TUNGI MEGAPOLIS POLIKSIYA POSTI (CITY POLICE POST — POLIKSIYA UCHUN)
//    Mos personaj: police_officer (Politsiya xodimi)
//    Kichik qimirlash: Ko'k va qizil politsiya miltillovchi chiroqlari,
//                      osmono'par binolar antennalaridagi qizil diodlar.
// ─────────────────────────────────────────────────────────────────────────────
export function drawPoliceCityBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `plc_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-police-city">
      <defs>
        <linearGradient id="${p}nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <linearGradient id="${p}road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#090d16"/>
        </linearGradient>
      </defs>

      <!-- 1. Tungi shahar osmoni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.7}" fill="url(#${p}nightSky)"/>

      <!-- 2. OSMONO'PAR BINOLAR SILUETLARI (METROPOLIS SKYSCRAPERS) -->
      <g fill="#090d16">
        <rect x="60" y="${height * 0.22}" width="140" height="${height * 0.5}" fill="#0f172a"/>
        <line x1="130" y1="${height * 0.22}" x2="130" y2="${height * 0.14}" stroke="#334155" stroke-width="3"/>
        <circle cx="130" cy="${height * 0.14}" r="3" fill="#ef4444"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.4s" repeatCount="indefinite"/></circle>

        <rect x="220" y="${height * 0.15}" width="180" height="${height * 0.55}" fill="#090d16"/>
        <rect x="420" y="${height * 0.26}" width="120" height="${height * 0.45}" fill="#0f172a"/>

        <rect x="${width - 480}" y="${height * 0.18}" width="200" height="${height * 0.52}" fill="#0f172a"/>
        <line x1="${width - 380}" y1="${height * 0.18}" x2="${width - 380}" y2="${height * 0.10}" stroke="#334155" stroke-width="3"/>
        <circle cx="${width - 380}" cy="${height * 0.10}" r="3.5" fill="#ef4444"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite"/></circle>

        <rect x="${width - 260}" y="${height * 0.24}" width="200" height="${height * 0.5}" fill="#090d16"/>
      </g>

      <!-- 3. BINOLARDAGI CHIROQLAR (Lit office windows) -->
      <g fill="#fef08a" opacity="0.75">
        <rect x="90" y="${height * 0.28}" width="14" height="18"/>
        <rect x="120" y="${height * 0.28}" width="14" height="18"/>
        <rect x="90" y="${height * 0.36}" width="14" height="18"/>
        <rect x="150" y="${height * 0.44}" width="14" height="18"/>
        <rect x="260" y="${height * 0.22}" width="16" height="20"/>
        <rect x="300" y="${height * 0.22}" width="16" height="20"/>
        <rect x="260" y="${height * 0.32}" width="16" height="20"/>
        <rect x="${width - 440}" y="${height * 0.26}" width="16" height="20"/>
        <rect x="${width - 400}" y="${height * 0.26}" width="16" height="20"/>
      </g>

      <!-- 4. ASFALT KO'CHA VA POLIKSIYA NAZORAT POSTI -->
      <rect x="0" y="${height * 0.7}" width="${width}" height="${height * 0.3}" fill="url(#${p}road)"/>
      <line x1="0" y1="${height * 0.7}" x2="${width}" y2="${height * 0.7}" stroke="#334155" stroke-width="4"/>

      <!-- Yo'l to'siqlari va konuslar (Barricades) -->
      <g transform="translate(180, ${height * 0.72})">
        <rect x="0" y="0" width="160" height="35" rx="3" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <line x1="20" y1="0" x2="40" y2="35" stroke="#000000" stroke-width="12"/>
        <line x1="60" y1="0" x2="80" y2="35" stroke="#000000" stroke-width="12"/>
        <line x1="100" y1="0" x2="120" y2="35" stroke="#000000" stroke-width="12"/>
        <rect x="10" y="35" width="12" height="25" fill="#334155"/>
        <rect x="138" y="35" width="12" height="25" fill="#334155"/>
      </g>

      <!-- 5. POLIKSIYA NAVBATMA-NAVBAT MILTILLOVCHI SIRENA CHIROQLARI (POLICE FLASHERS — Micro-motion) -->
      <!-- Qizil strob nuri -->
      <g opacity="0.75">
        <circle cx="${width * 0.38}" cy="${height * 0.70}" r="220" fill="#ef4444" filter="blur(30px)">
          <animate attributeName="opacity" values="0.85; 0.05; 0.85; 0.05" dur="0.85s" repeatCount="indefinite"/>
        </circle>
      </g>
      <!-- Ko'k strob nuri -->
      <g opacity="0.75">
        <circle cx="${width * 0.62}" cy="${height * 0.70}" r="220" fill="#3b82f6" filter="blur(30px)">
          <animate attributeName="opacity" values="0.05; 0.85; 0.05; 0.85" dur="0.85s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. TUNGI NEON MAGISTRAL (NEON HIGHWAY — TAKSI HAYDOVCHISI UCHUN)
//    Mos personaj: taxi_driver (Taksi haydovchisi)
//    Kichik qimirlash: Katta tezlikda o'tuvchi mashina chiroqlari izi,
//                      neon "TAXI 24/7" yorug'ligi nafas olishi.
// ─────────────────────────────────────────────────────────────────────────────
export function drawNeonHighwayBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `neo_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-neon-highway">
      <defs>
        <!-- Sayberpank tungi osmoni -->
        <linearGradient id="${p}cyberSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#05020c"/>
          <stop offset="45%" stop-color="#1e0b36"/>
          <stop offset="85%" stop-color="#3b0764"/>
          <stop offset="100%" stop-color="#581c87"/>
        </linearGradient>

        <!-- Ho'l ko'zgu-asfalt gradienti -->
        <linearGradient id="${p}road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#090514"/>
          <stop offset="35%" stop-color="#180c2e"/>
          <stop offset="100%" stop-color="#030008"/>
        </linearGradient>

        <!-- Neon nur aulasi -->
        <radialGradient id="${p}neonAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.8"/>
          <stop offset="50%" stop-color="#ec4899" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#090514" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Tungi osmon va neon shafaq -->
      <rect x="0" y="0" width="${width}" height="${height * 0.66}" fill="url(#${p}cyberSky)"/>

      <!-- Osmon fonidagi raqamli to'r (Cyber Grid) -->
      <g stroke="#8b5cf6" stroke-width="0.75" opacity="0.15">
        <line x1="0" y1="${height * 0.2}" x2="${width}" y2="${height * 0.2}"/>
        <line x1="0" y1="${height * 0.35}" x2="${width}" y2="${height * 0.35}"/>
        <line x1="0" y1="${height * 0.5}" x2="${width}" y2="${height * 0.5}"/>
      </g>

      <!-- 2. OSMONO'PAR SAYBERPANK BINOLARI SILUETLARI (NEON MEGASTRUCTURES) -->
      <g fill="#090514">
        <!-- Chap bino -->
        <polygon points="60,${height * 0.66} 60,${height * 0.18} 180,${height * 0.12} 180,${height * 0.66}" stroke="#06b6d4" stroke-width="2"/>
        <line x1="120" y1="${height * 0.12}" x2="120" y2="${height * 0.05}" stroke="#06b6d4" stroke-width="2"/>
        <circle cx="120" cy="${height * 0.05}" r="3" fill="#06b6d4"><animate attributeName="opacity" values="0.2;1;0.2" dur="0.9s" repeatCount="indefinite"/></circle>

        <!-- Markaziy orqa bino -->
        <polygon points="200,${height * 0.66} 200,${height * 0.25} 320,${height * 0.25} 320,${height * 0.66}" stroke="#8b5cf6" stroke-width="2"/>

        <!-- O'ng gigant megastruktura -->
        <polygon points="${width - 340},${height * 0.66} ${width - 340},${height * 0.15} ${width - 180},${height * 0.08} ${width - 180},${height * 0.66}" stroke="#ec4899" stroke-width="2"/>
        <line x1="${width - 260}" y1="${height * 0.08}" x2="${width - 260}" y2="${height * 0.02}" stroke="#ec4899" stroke-width="2"/>
        <circle cx="${width - 260}" cy="${height * 0.02}" r="3" fill="#ec4899"><animate attributeName="opacity" values="1;0.2;1" dur="1.3s" repeatCount="indefinite"/></circle>

        <!-- Chetdagi o'ng bino -->
        <polygon points="${width - 160},${height * 0.66} ${width - 160},${height * 0.22} ${width - 40},${height * 0.22} ${width - 40},${height * 0.66}" stroke="#3b82f6" stroke-width="1.5"/>
      </g>

      <!-- 3. NEON REKLAMALAR VA KANJI YORUQLIKLARI -->
      <!-- Moviy KANJI reklama belgisi -->
      <g transform="translate(100, ${height * 0.22})">
        <rect x="0" y="0" width="36" height="120" rx="4" fill="#030712" stroke="#06b6d4" stroke-width="2"/>
        <text x="18" y="32" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#06b6d4" text-anchor="middle">電</text>
        <text x="18" y="68" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#06b6d4" text-anchor="middle">脳</text>
        <text x="18" y="104" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" fill="#06b6d4" text-anchor="middle">街</text>
        <animate attributeName="opacity" values="0.75; 1; 0.8; 1; 0.75" dur="2s" repeatCount="indefinite"/>
      </g>

      <!-- NEON "TAXI 24/7" REKLAMA PESHLAVHASI (Pulsing Neon Sign) -->
      <g transform="translate(${width * 0.42}, ${height * 0.16})">
        <rect x="-10" y="-8" width="220" height="62" rx="10" fill="#090514" stroke="#facc15" stroke-width="3">
          <animate attributeName="stroke" values="#facc15;#fde047;#ca8a04;#facc15" dur="1.6s" repeatCount="indefinite"/>
        </rect>
        <circle cx="15" cy="23" r="6" fill="#facc15"/>
        <circle cx="185" cy="23" r="6" fill="#facc15"/>
        <text x="100" y="33" font-family="'Impact', sans-serif" font-size="32" font-weight="900" fill="#facc15" text-anchor="middle" letter-spacing="4">
          TAXI 24/7
          <animate attributeName="opacity" values="0.8; 1; 0.75; 1; 0.85" dur="1.2s" repeatCount="indefinite"/>
        </text>
      </g>

      <!-- Magenta neon strelkalar (Chevron Arrows) -->
      <g transform="translate(${width - 290}, ${height * 0.24})" stroke="#ec4899" stroke-width="3" fill="none">
        <polyline points="0,0 20,15 0,30">
          <animate attributeName="stroke-opacity" values="0.3;1;0.3" dur="1.2s" repeatCount="indefinite"/>
        </polyline>
        <polyline points="25,0 45,15 25,30">
          <animate attributeName="stroke-opacity" values="0.6;1;0.6" dur="1.2s" begin="0.3s" repeatCount="indefinite"/>
        </polyline>
        <polyline points="50,0 70,15 50,30">
          <animate attributeName="stroke-opacity" values="0.9;1;0.9" dur="1.2s" begin="0.6s" repeatCount="indefinite"/>
        </polyline>
      </g>

      <!-- Havoda uchuvchi sayber aerodin / speder (Hover-Car in sky) -->
      <g>
        <animateTransform attributeName="transform" type="translate" values="-200,${height * 0.12}; ${width + 200},${height * 0.14}" dur="7s" repeatCount="indefinite"/>
        <ellipse cx="0" cy="0" rx="35" ry="8" fill="#090514" stroke="#06b6d4" stroke-width="1.5"/>
        <!-- Dvigatel ko'k olovi -->
        <polygon points="-35,-3 -55,0 -35,3" fill="#38bdf8"/>
        <circle cx="20" cy="0" r="3" fill="#facc15"/>
      </g>

      <!-- 4. KENG HO'L MAGISTRAL VA KO'ZGUSIMON POL (WET CYBER HIGHWAY) -->
      <polygon points="0,${height * 0.66} ${width},${height * 0.66} ${width},${height} 0,${height}" fill="url(#${p}road)"/>
      <line x1="0" y1="${height * 0.66}" x2="${width}" y2="${height * 0.66}" stroke="#8b5cf6" stroke-width="3"/>

      <!-- Sariq yo'l markirovkasi -->
      <line x1="${width * 0.5}" y1="${height * 0.66}" x2="${width * 0.5}" y2="${height}" stroke="#facc15" stroke-width="6" stroke-dasharray="35,25"/>
      <line x1="${width * 0.25}" y1="${height * 0.66}" x2="${width * 0.08}" y2="${height}" stroke="#06b6d4" stroke-width="4" stroke-dasharray="25,25" opacity="0.8"/>
      <line x1="${width * 0.75}" y1="${height * 0.66}" x2="${width * 0.92}" y2="${height}" stroke="#ec4899" stroke-width="4" stroke-dasharray="25,25" opacity="0.8"/>

      <!-- 5. TEZ O'TUVCHI MASHINA CHIROQLARI IZI (SPEED TRAFFIC LIGHT STREAKS — Micro-motion) -->
      <!-- Qizil gabarit izlari (O'ng tomonga harakatlanuvchi) -->
      <g>
        <rect x="0" y="${height * 0.68}" width="340" height="6" rx="3" fill="#ef4444" opacity="0.9">
          <animate attributeName="x" values="${width + 200}; -400" dur="1.8s" repeatCount="indefinite"/>
        </rect>
        <rect x="0" y="${height * 0.73}" width="420" height="7" rx="3.5" fill="#f43f5e" opacity="0.85">
          <animate attributeName="x" values="${width + 300}; -500" dur="2.3s" repeatCount="indefinite"/>
        </rect>
      </g>

      <!-- Oq-sariq va zangori faralar izlari (Chapdan o'ngga) -->
      <g>
        <rect x="0" y="${height * 0.78}" width="380" height="8" rx="4" fill="#fef08a" opacity="0.95">
          <animate attributeName="x" values="-400; ${width + 300}" dur="2.1s" repeatCount="indefinite"/>
        </rect>
        <rect x="0" y="${height * 0.85}" width="300" height="6" rx="3" fill="#38bdf8" opacity="0.85">
          <animate attributeName="x" values="-350; ${width + 250}" dur="1.6s" repeatCount="indefinite"/>
        </rect>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. RESTORAN OSHXONASI (CHEF KITCHEN — USTA OSHPAZ UCHUN)
//    Mos personaj: chef (Usta oshpaz)
//    Harakatli effektlar: Gaz plitasining ko'k olov halqalari, qozondan ko'tariluvchi
//                          quyuq taom bug'i, tovada qovurilayotgan yog' uchqunlari,
//                          tebranuvchi osilgan mis tovalar va oshxona soati.
// ─────────────────────────────────────────────────────────────────────────────
export function drawChefKitchenBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `chf_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-chef-kitchen">
      <defs>
        <!-- Kafel devor gradienti -->
        <linearGradient id="${p}tileWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>

        <!-- Zanglamas po'lat stol gradienti -->
        <linearGradient id="${p}steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="30%" stop-color="#94a3b8"/>
          <stop offset="70%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>

        <!-- Mis idishlar yaltirashi -->
        <linearGradient id="${p}copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fdba74"/>
          <stop offset="50%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>
      </defs>

      <!-- 1. Oq kafel devor -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}tileWall)"/>

      <!-- Kafel to'ri (Subway Tiles) -->
      <g stroke="#cbd5e1" stroke-width="1.2" opacity="0.6">
        <line x1="0" y1="50" x2="${width}" y2="50"/>
        <line x1="0" y1="100" x2="${width}" y2="100"/>
        <line x1="0" y1="150" x2="${width}" y2="150"/>
        <line x1="0" y1="200" x2="${width}" y2="200"/>
        <line x1="0" y1="250" x2="${width}" y2="250"/>
      </g>

      <!-- 2. SHIFTGA OSILGAN MIS TOVALAR RASTASI (HANGING COPPER POT RACK) -->
      <g transform="translate(${width * 0.5 - 180}, 25)">
        <!-- Qora temir to'sin -->
        <rect x="0" y="0" width="360" height="8" rx="3" fill="#1e293b"/>
        <!-- Osma zanjirlar -->
        <line x1="40" y1="0" x2="40" y2="-25" stroke="#334155" stroke-width="2.5"/>
        <line x1="320" y1="0" x2="320" y2="-25" stroke="#334155" stroke-width="2.5"/>

        <!-- 1-mis tova (Mayin chayqaluvchi — Micro-motion) -->
        <g transform="translate(60, 8)">
          <animateTransform attributeName="transform" type="rotate" values="-3 0 0; 3 0 0; -3 0 0" dur="4s" repeatCount="indefinite"/>
          <line x1="0" y1="0" x2="0" y2="25" stroke="#78350f" stroke-width="3"/>
          <circle cx="0" cy="45" r="22" fill="url(#${p}copper)" stroke="#9a3412" stroke-width="2"/>
        </g>

        <!-- 2-qora cho'yan tova -->
        <g transform="translate(150, 8)">
          <animateTransform attributeName="transform" type="rotate" values="3 0 0; -3 0 0; 3 0 0" dur="4.6s" repeatCount="indefinite"/>
          <line x1="0" y1="0" x2="0" y2="30" stroke="#18181b" stroke-width="3"/>
          <circle cx="0" cy="55" r="25" fill="#18181b" stroke="#090d16" stroke-width="2"/>
        </g>

        <!-- 3-mis cho'mich va sanchqi -->
        <g transform="translate(240, 8)">
          <animateTransform attributeName="transform" type="rotate" values="-2 0 0; 2 0 0; -2 0 0" dur="3.8s" repeatCount="indefinite"/>
          <line x1="0" y1="0" x2="0" y2="40" stroke="#78350f" stroke-width="2.5"/>
          <ellipse cx="0" cy="52" rx="14" ry="12" fill="url(#${p}copper)"/>
        </g>
      </g>

      <!-- Devor soati (Kitchen Wall Clock) -->
      <g transform="translate(${width - 120}, 75)">
        <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
        <circle cx="0" cy="0" r="3" fill="#ef4444"/>
        <!-- Soat mili -->
        <line x1="0" y1="0" x2="12" y2="0" stroke="#0f172a" stroke-width="3"/>
        <!-- Daqiqa mili (Aylanuvchi — Micro-motion) -->
        <line x1="0" y1="0" x2="0" y2="-22" stroke="#ef4444" stroke-width="1.5">
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="60s" repeatCount="indefinite"/>
        </line>
      </g>

      <!-- 3. ZANGLAMAS PO'LAT KITCHEN STOL VA GAZ PLITASI -->
      <rect x="0" y="${height * 0.65}" width="${width}" height="${height * 0.35}" fill="url(#${p}steel)"/>
      <line x1="0" y1="${height * 0.65}" x2="${width}" y2="${height * 0.65}" stroke="#334155" stroke-width="4"/>

      <!-- Stol old paneli va shkaflar -->
      <g stroke="#334155" stroke-width="2" opacity="0.6">
        <line x1="${width * 0.33}" y1="${height * 0.65}" x2="${width * 0.33}" y2="${height}"/>
        <line x1="${width * 0.66}" y1="${height * 0.65}" x2="${width * 0.66}" y2="${height}"/>
      </g>

      <!-- 4. PROFESSIONAL GAZ PLITASI VA DANCING GAZ OLOVI -->
      <g transform="translate(${width * 0.38}, ${height * 0.52})">
        <!-- Plita yuzasi -->
        <rect x="-20" y="35" width="240" height="20" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>

        <!-- Gaz burner halqasi ko'k olovi (Dancing Gas Flame Ring — Micro-motion) -->
        <g transform="translate(100, 36)">
          <ellipse cx="0" cy="0" rx="45" ry="8" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6,4">
            <animate attributeName="stroke" values="#38bdf8;#0284c7;#60a5fa;#38bdf8" dur="0.8s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="0" cy="0" rx="42" ry="7" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="4,6">
            <animate attributeName="stroke-dashoffset" values="0; 10; 0" dur="0.8s" repeatCount="indefinite"/>
          </ellipse>
        </g>

        <!-- Bahaybat restoron qozoni (Grand Stockpot) -->
        <rect x="35" y="-35" width="130" height="70" rx="10" fill="#94a3b8" stroke="#334155" stroke-width="3"/>
        <rect x="18" y="-18" width="18" height="12" rx="3" fill="#475569"/>
        <rect x="164" y="-18" width="18" height="12" rx="3" fill="#475569"/>

        <!-- QOZONDAN KO'TARILAYOTGAN QUYUQ TAOM BUG'I (RISING SWIRLING STEAM — Micro-motion) -->
        <g opacity="0.75" fill="none" stroke="#ffffff" stroke-linecap="round">
          <path d="M75,-40 Q60,-80 85,-120 T70,-170" stroke-width="15" filter="blur(4px)">
            <animate attributeName="d" values="
              M75,-40 Q60,-80 85,-120 T70,-170;
              M75,-40 Q85,-85 65,-125 T80,-175;
              M75,-40 Q60,-80 85,-120 T70,-170" dur="2.8s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.75; 0.2; 0.75" dur="2.8s" repeatCount="indefinite"/>
          </path>
          <path d="M125,-40 Q145,-75 115,-115 T130,-165" stroke-width="12" filter="blur(3px)">
            <animate attributeName="d" values="
              M125,-40 Q145,-75 115,-115 T130,-165;
              M125,-40 Q110,-80 135,-120 T115,-170;
              M125,-40 Q145,-75 115,-115 T130,-165" dur="2.4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.85; 0.15; 0.85" dur="2.4s" repeatCount="indefinite"/>
          </path>
        </g>
      </g>

      <!-- 5. OSHPAZ PREP STOLI: TAOM MASALLIQLARI VA CHIQILLOVCHI TIKLAR -->
      <g transform="translate(80, ${height * 0.60})">
        <!-- Yog'och doska -->
        <rect x="0" y="0" width="110" height="18" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>
        <!-- Qizil pomidor va ko'katlar -->
        <circle cx="35" cy="-8" r="12" fill="#ef4444"/>
        <circle cx="35" cy="-18" r="3" fill="#15803d"/>
        <circle cx="65" cy="-7" r="10" fill="#ef4444"/>
        <!-- Oshpaz pichog'i -->
        <polygon points="10,-6 100,-6 95,-10 10,-10" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. TAKTIK HARBIY LAGER (MILITARY CAMP — ASKAR UCHUN)
//    Mos personaj: soldier (Harbiy askar)
//    Harakatli effektlar: Ikkita aylanuvchi kuchli projektor nurlari,
//                          radar stansiyasi antennasi aylanishi, qizil diodlar,
//                          taktik kordon simlari va uzoqdagi vertolyot silueti.
// ─────────────────────────────────────────────────────────────────────────────
export function drawMilitaryCampBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `mil_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-military-camp">
      <defs>
        <!-- Taktik tungi osmon -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#021c14"/>
          <stop offset="45%" stop-color="#062e20"/>
          <stop offset="80%" stop-color="#14281f"/>
          <stop offset="100%" stop-color="#18181b"/>
        </linearGradient>

        <!-- Yer va aerodrom qoplamasi -->
        <linearGradient id="${p}ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="50%" stop-color="#1c1917"/>
          <stop offset="100%" stop-color="#090d16"/>
        </linearGradient>
      </defs>

      <!-- 1. Tungi taktik osmon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}sky)"/>

      <!-- Tungi yulduzlar -->
      <g fill="#ffffff" opacity="0.6">
        <circle cx="120" cy="50" r="1.5"/>
        <circle cx="340" cy="80" r="1.8"/>
        <circle cx="680" cy="45" r="1.5"/>
        <circle cx="890" cy="70" r="2"/>
      </g>

      <!-- Uzoqdagi tog' tizmalari -->
      <polygon points="0,${height * 0.68} 180,${height * 0.45} 380,${height * 0.68}" fill="#091a13"/>
      <polygon points="${width - 400},${height * 0.68} ${width - 200},${height * 0.40} ${width},${height * 0.68}" fill="#091a13"/>

      <!-- Uzoqda parvoz qilayotgan harbiy vertolyot (Hovering Helicopter — Micro-motion) -->
      <g transform="translate(${width * 0.72}, ${height * 0.22})">
        <!-- Parrak aylanishi (Spinning Rotor Blade Blur) -->
        <line x1="-35" y1="-8" x2="35" y2="-8" stroke="#cbd5e1" stroke-width="2" opacity="0.6">
          <animate attributeName="opacity" values="0.2; 0.9; 0.2" dur="0.1s" repeatCount="indefinite"/>
        </line>
        <rect x="-18" y="-6" width="36" height="14" rx="6" fill="#090d16"/>
        <rect x="18" y="-2" width="22" height="4" fill="#090d16"/>
        <circle cx="-10" cy="0" r="3" fill="#38bdf8"/>
        <circle cx="38" cy="0" r="2" fill="#ef4444"><animate attributeName="opacity" values="0.2;1;0.2" dur="0.8s" repeatCount="indefinite"/></circle>
      </g>

      <!-- 2. HARBIY CHODIRLAR VA KAMUFLYAJ BAZA (MILITARY TENTS) -->
      <!-- Chap katta chodir -->
      <polygon points="60,${height * 0.68} 180,${height * 0.38} 300,${height * 0.68}" fill="#1c2820" stroke="#09120c" stroke-width="3"/>
      <line x1="180" y1="${height * 0.38}" x2="180" y2="${height * 0.68}" stroke="#09120c" stroke-width="3"/>
      <polygon points="150,${height * 0.68} 180,${height * 0.48} 210,${height * 0.68}" fill="#09120c"/>

      <!-- O'ng chodir -->
      <polygon points="${width - 320},${height * 0.68} ${width - 200},${height * 0.42} ${width - 80},${height * 0.68}" fill="#1c2820" stroke="#09120c" stroke-width="3"/>
      <line x1="${width - 200}" y1="${height * 0.42}" x2="${width - 200}" y2="${height * 0.68}" stroke="#09120c" stroke-width="3"/>

      <!-- 3. KUZATUV MINORASI VA RADAR (WATCHTOWER & ROTATING RADAR) -->
      <g transform="translate(${width * 0.46}, ${height * 0.18})">
        <!-- Minoraning temir oyoqlari -->
        <line x1="10" y1="60" x2="-10" y2="${height * 0.5}" stroke="#090d16" stroke-width="5"/>
        <line x1="70" y1="60" x2="90" y2="${height * 0.5}" stroke="#090d16" stroke-width="5"/>
        <line x1="0" y1="${height * 0.3}" x2="80" y2="${height * 0.3}" stroke="#090d16" stroke-width="3"/>
        <line x1="-5" y1="${height * 0.42}" x2="85" y2="${height * 0.42}" stroke="#090d16" stroke-width="3"/>

        <!-- Kuzatuv kabinasi -->
        <rect x="0" y="20" width="80" height="40" rx="4" fill="#18181b" stroke="#090d16" stroke-width="2"/>
        <!-- Qizil aloqa antennasi diodi -->
        <line x1="40" y1="20" x2="40" y2="-5" stroke="#334155" stroke-width="3"/>
        <circle cx="40" cy="-5" r="3.5" fill="#ef4444">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1s" repeatCount="indefinite"/>
        </circle>

        <!-- AYLANUVCHI KATTA PROJEKTOR NURI (SWEEPING DUAL SEARCHLIGHTS — Micro-motion) -->
        <g>
          <polygon points="40,35 -260,${height * 0.68} 340,${height * 0.68}" fill="#fef08a" opacity="0.32"/>
          <animateTransform attributeName="transform" type="rotate" values="-26 40 35; 26 40 35; -26 40 35" dur="7s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- 4. HARBIY KORDON VA TIKONLI SIMLAR (PERIMETER BARBED WIRE) -->
      <rect x="0" y="${height * 0.68}" width="${width}" height="${height * 0.32}" fill="url(#${p}ground)"/>
      <line x1="0" y1="${height * 0.68}" x2="${width}" y2="${height * 0.68}" stroke="#3f3f46" stroke-width="4"/>

      <!-- Qum xaltalar to'sig'i (Sandbag Bunker) -->
      <g transform="translate(140, ${height * 0.65})">
        <rect x="0" y="10" width="40" height="16" rx="4" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>
        <rect x="35" y="10" width="40" height="16" rx="4" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>
        <rect x="70" y="10" width="40" height="16" rx="4" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>
        <rect x="18" y="-4" width="40" height="16" rx="4" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
        <rect x="53" y="-4" width="40" height="16" rx="4" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. KVANT ILMIY LABORATORIYASI (QUANTUM LAB — OLIM UCHUN)
//     Mos personaj: scientist (Olim / Tadqiqotchi)
//     Harakatli effektlar: Markaziy kvant plazma yadrosi tebranishi, aylanuvchi
//                           atom orbital halqalari, server diodlarining miltillashi,
//                           elektr chaqmoqlari va gologramma ma'lumot to'lqinlari.
// ─────────────────────────────────────────────────────────────────────────────
export function drawQuantumLabBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `qnt_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-quantum-lab">
      <defs>
        <!-- Laboratoriya fon gradienti -->
        <linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="50%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </linearGradient>

        <!-- Plazma shari radiusi -->
        <radialGradient id="${p}plasma" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
          <stop offset="35%" stop-color="#38bdf8" stop-opacity="0.9"/>
          <stop offset="70%" stop-color="#0284c7" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#0369a1" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Kvant laboratoriyasi orqa foni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.70}" fill="url(#${p}bg)"/>

      <!-- Geksagonal uglerod to'r naqshlari (Hex Grid) -->
      <g stroke="#0284c7" stroke-width="1" opacity="0.2">
        <line x1="0" y1="${height * 0.2}" x2="${width}" y2="${height * 0.2}"/>
        <line x1="0" y1="${height * 0.4}" x2="${width}" y2="${height * 0.4}"/>
        <line x1="0" y1="${height * 0.6}" x2="${width}" y2="${height * 0.6}"/>
      </g>

      <!-- 2. SUPERKOMPYUTER SERVERLARI (SUPERCOMPUTER TOWERS) -->
      <!-- Chap server ustunlari -->
      <g transform="translate(80, 60)">
        <rect x="0" y="0" width="130" height="${height * 0.58}" fill="#090d16" stroke="#0284c7" stroke-width="2"/>
        <line x1="0" y1="60" x2="130" y2="60" stroke="#1e293b" stroke-width="2"/>
        <line x1="0" y1="120" x2="130" y2="120" stroke="#1e293b" stroke-width="2"/>
        <line x1="0" y1="180" x2="130" y2="180" stroke="#1e293b" stroke-width="2"/>

        <!-- Miltillovchi diodlar paneli (Blinking Server LEDs — Micro-motion) -->
        <circle cx="20" cy="30" r="3.5" fill="#38bdf8"><animate attributeName="opacity" values="0.2;1;0.2" dur="0.7s" repeatCount="indefinite"/></circle>
        <circle cx="40" cy="30" r="3.5" fill="#4ade80"><animate attributeName="opacity" values="1;0.3;1" dur="1.1s" repeatCount="indefinite"/></circle>
        <circle cx="60" cy="30" r="3.5" fill="#facc15"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.4s" repeatCount="indefinite"/></circle>
        <circle cx="80" cy="30" r="3.5" fill="#38bdf8"><animate attributeName="opacity" values="1;0.2;1" dur="0.9s" repeatCount="indefinite"/></circle>

        <circle cx="20" cy="90" r="3.5" fill="#4ade80"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.3s" repeatCount="indefinite"/></circle>
        <circle cx="40" cy="90" r="3.5" fill="#38bdf8"><animate attributeName="opacity" values="1;0.2;1" dur="0.8s" repeatCount="indefinite"/></circle>
        <circle cx="60" cy="90" r="3.5" fill="#ef4444"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.6s" repeatCount="indefinite"/></circle>
      </g>

      <!-- O'ng server ustunlari -->
      <g transform="translate(${width - 210}, 60)">
        <rect x="0" y="0" width="130" height="${height * 0.58}" fill="#090d16" stroke="#0284c7" stroke-width="2"/>
        <line x1="0" y1="60" x2="130" y2="60" stroke="#1e293b" stroke-width="2"/>
        <line x1="0" y1="120" x2="130" y2="120" stroke="#1e293b" stroke-width="2"/>
        <!-- Diodlar -->
        <circle cx="20" cy="30" r="3.5" fill="#38bdf8"><animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite"/></circle>
        <circle cx="40" cy="30" r="3.5" fill="#4ade80"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite"/></circle>
        <circle cx="60" cy="30" r="3.5" fill="#38bdf8"><animate attributeName="opacity" values="0.4;1;0.4" dur="0.9s" repeatCount="indefinite"/></circle>
      </g>

      <!-- 3. MARKAZIY KVANT PLAZMA REAKTORI (CENTRAL QUANTUM CORE — Micro-motion) -->
      <g transform="translate(${width * 0.5}, ${height * 0.35})">
        <!-- Ustki va pastki magnit generatorlar -->
        <polygon points="-50,-100 50,-100 35,-65 -35,-65" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>
        <polygon points="-50,100 50,100 35,65 -35,65" fill="#1e293b" stroke="#0284c7" stroke-width="2"/>

        <!-- Magnit containment nurlanishi aulasi -->
        <circle cx="0" cy="0" r="130" fill="url(#${p}plasma)">
          <animate attributeName="r" values="120; 145; 120" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.75; 1; 0.75" dur="2s" repeatCount="indefinite"/>
        </circle>

        <!-- Aylanuvchi atom elektron orbital halqalari (Rotating Quantum Orbital Rings) -->
        <g stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.8">
          <ellipse cx="0" cy="0" rx="75" ry="24">
            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="5s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="0" cy="0" rx="75" ry="24">
            <animateTransform attributeName="transform" type="rotate" from="60 0 0" to="420 0 0" dur="6.5s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="0" cy="0" rx="75" ry="24">
            <animateTransform attributeName="transform" type="rotate" from="120 0 0" to="480 0 0" dur="8s" repeatCount="indefinite"/>
          </ellipse>
        </g>

        <!-- Kvant yadrosi (Pulsing Energy Core) -->
        <circle cx="0" cy="0" r="28" fill="#ffffff">
          <animate attributeName="r" values="24; 32; 24" dur="1.4s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 4. POLISHLANGAN KO'ZGUSIMON EPOKSID POL (HIGH-TECH LAB FLOOR) -->
      <rect x="0" y="${height * 0.70}" width="${width}" height="${height * 0.30}" fill="#0f172a"/>
      <line x1="0" y1="${height * 0.70}" x2="${width}" y2="${height * 0.70}" stroke="#0284c7" stroke-width="4"/>

      <!-- Plazma yadrosi polga akslanishi -->
      <ellipse cx="${width * 0.5}" cy="${height * 0.82}" rx="140" ry="22" fill="#0284c7" opacity="0.35">
        <animate attributeName="opacity" values="0.25; 0.5; 0.25" dur="2s" repeatCount="indefinite"/>
      </ellipse>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 11. TUNGI PANAROQ KO'CHA (STREET ALLEY — DAYDI & JOKER UCHUN)
//     Mos personajlar: daydi (Hobo / Busker), joker (Telba)
//     Harakatli effektlar: Bochkadagi ko'p qatlamli olov, 15+ uchqunlar,
//                           lyukdan ko'tariluvchi quyuq bug', miltillovchi neon,
//                           ko'cha chirog'i va panjarada dumini qimirlatgan mushuk.
// ─────────────────────────────────────────────────────────────────────────────
export function drawStreetAlleyBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `all_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-street-alley">
      <defs>
        <!-- Tungi shahar osmoni -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#050811"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#1e1b4b"/>
        </linearGradient>

        <!-- Qizil-jigarrang g'ishtli devor gradienti -->
        <linearGradient id="${p}brick" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2d1215"/>
          <stop offset="50%" stop-color="#451a1d"/>
          <stop offset="100%" stop-color="#1e0a0d"/>
        </linearGradient>

        <!-- Ho'l tosh ko'cha va akslanish -->
        <linearGradient id="${p}pavement" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#18181b"/>
          <stop offset="40%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#030712"/>
        </linearGradient>

        <!-- Chiroqning oltin nuri -->
        <radialGradient id="${p}lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.9"/>
          <stop offset="35%" stop-color="#f59e0b" stop-opacity="0.5"/>
          <stop offset="70%" stop-color="#d97706" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#78350f" stop-opacity="0"/>
        </radialGradient>

        <!-- Bochka olovi radiusi -->
        <radialGradient id="${p}fireAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.8"/>
          <stop offset="40%" stop-color="#ea580c" stop-opacity="0.45"/>
          <stop offset="80%" stop-color="#7c2d12" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Tungi osmon va uzoqdagi bino siluetlari -->
      <rect x="0" y="0" width="${width}" height="${height * 0.72}" fill="url(#${p}sky)"/>

      <!-- Uzoqdagi shahar binolari -->
      <g fill="#090d16">
        <polygon points="40,${height * 0.65} 40,${height * 0.28} 140,${height * 0.28} 140,${height * 0.65}"/>
        <polygon points="160,${height * 0.65} 160,${height * 0.18} 280,${height * 0.18} 280,${height * 0.65}"/>
        <polygon points="${width - 260},${height * 0.65} ${width - 260},${height * 0.22} ${width - 120},${height * 0.22} ${width - 120},${height * 0.65}"/>
      </g>

      <!-- Antenna qizil miltillovchi chiroqlari -->
      <line x1="220" y1="${height * 0.18}" x2="220" y2="${height * 0.10}" stroke="#475569" stroke-width="2"/>
      <circle cx="220" cy="${height * 0.10}" r="3" fill="#ef4444">
        <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite"/>
      </circle>

      <!-- 2. Qadimgi g'ishtli orqa devorlar -->
      <rect x="0" y="${height * 0.18}" width="${width}" height="${height * 0.52}" fill="url(#${p}brick)"/>

      <!-- G'isht qatorlari chiziqlari -->
      <g stroke="#180709" stroke-width="1.2" opacity="0.45">
        <line x1="0" y1="${height * 0.25}" x2="${width}" y2="${height * 0.25}"/>
        <line x1="0" y1="${height * 0.32}" x2="${width}" y2="${height * 0.32}"/>
        <line x1="0" y1="${height * 0.39}" x2="${width}" y2="${height * 0.39}"/>
        <line x1="0" y1="${height * 0.46}" x2="${width}" y2="${height * 0.46}"/>
        <line x1="0" y1="${height * 0.53}" x2="${width}" y2="${height * 0.53}"/>
        <line x1="0" y1="${height * 0.60}" x2="${width}" y2="${height * 0.60}"/>
        <line x1="0" y1="${height * 0.67}" x2="${width}" y2="${height * 0.67}"/>
      </g>

      <!-- Temir yong'in zinapoyasi (Fire Escape Stairs) -->
      <g stroke="#1e293b" stroke-width="3" fill="none">
        <line x1="80" y1="${height * 0.22}" x2="80" y2="${height * 0.68}"/>
        <line x1="180" y1="${height * 0.22}" x2="180" y2="${height * 0.68}"/>
        <line x1="80" y1="${height * 0.30}" x2="180" y2="${height * 0.30}"/>
        <line x1="80" y1="${height * 0.44}" x2="180" y2="${height * 0.44}"/>
        <line x1="80" y1="${height * 0.58}" x2="180" y2="${height * 0.58}"/>
        <!-- Nishab zinalar -->
        <line x1="180" y1="${height * 0.30}" x2="80" y2="${height * 0.44}"/>
        <line x1="80" y1="${height * 0.44}" x2="180" y2="${height * 0.58}"/>
      </g>

      <!-- Miltillovchi neon reklama "BAR 24H" -->
      <g transform="translate(${width - 240}, ${height * 0.26})">
        <rect x="-10" y="-8" width="130" height="42" rx="6" fill="#090d16" stroke="#ec4899" stroke-width="2">
          <animate attributeName="stroke-opacity" values="0.4; 1; 0.6; 1; 0.3; 1" dur="2.4s" repeatCount="indefinite"/>
        </rect>
        <text x="55" y="22" font-family="'Impact', sans-serif" font-size="22" fill="#f43f5e" text-anchor="middle" letter-spacing="2">
          ★ BAR ★
          <animate attributeName="fill" values="#f43f5e; #fb7185; #9f1239; #f43f5e" dur="2.4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.8; 1; 0.6; 1; 0.9" dur="2.4s" repeatCount="indefinite"/>
        </text>
      </g>

      <!-- 3. Devorga o'rnatilgan ko'cha chirog'i (Vintage Street Lamp) -->
      <g transform="translate(${width * 0.35}, ${height * 0.28})">
        <!-- Temir tutqich -->
        <path d="M 0,40 Q 20,10 40,25 L 40,55" fill="none" stroke="#334155" stroke-width="4"/>
        <polygon points="30,55 50,55 45,65 35,65" fill="#18181b"/>
        <!-- Fonar nuri -->
        <circle cx="40" cy="75" r="160" fill="url(#${p}lampGlow)">
          <animate attributeName="opacity" values="0.75; 1; 0.82; 0.98; 0.75" dur="1.8s" repeatCount="indefinite"/>
        </circle>
        <!-- Fonar shishasi va nuri -->
        <polygon points="32,65 48,65 44,80 36,80" fill="#fef08a"/>
      </g>

      <!-- 4. Ho'l asfalt va tosh qatlam -->
      <rect x="0" y="${height * 0.68}" width="${width}" height="${height * 0.32}" fill="url(#${p}pavement)"/>
      <line x1="0" y1="${height * 0.68}" x2="${width}" y2="${height * 0.68}" stroke="#27272a" stroke-width="4"/>

      <!-- Ko'lmaklar va neon akslanishlar -->
      <ellipse cx="${width * 0.7}" cy="${height * 0.82}" rx="120" ry="24" fill="#0f172a" stroke="#ec4899" stroke-width="1" opacity="0.65">
        <animate attributeName="opacity" values="0.5; 0.8; 0.5" dur="3s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="${width * 0.28}" cy="${height * 0.88}" rx="90" ry="18" fill="#0f172a" stroke="#f59e0b" stroke-width="1" opacity="0.6"/>

      <!-- 5. Bug'lanuvchi kanalizatsiya lyuki (Steaming Manhole — Micro-motion) -->
      <g transform="translate(${width * 0.72}, ${height * 0.84})">
        <ellipse cx="0" cy="0" rx="42" ry="14" fill="#27272a" stroke="#18181b" stroke-width="3"/>
        <ellipse cx="0" cy="0" rx="32" ry="10" fill="#090d16"/>
        <!-- Teshiklar -->
        <circle cx="-16" cy="0" r="2.5" fill="#3f3f46"/>
        <circle cx="0" cy="0" r="2.5" fill="#3f3f46"/>
        <circle cx="16" cy="0" r="2.5" fill="#3f3f46"/>

        <!-- Quyuq ko'tariluvchi bug' (Rising Animated Steam) -->
        <g opacity="0.55" fill="none" stroke="#e2e8f0" stroke-linecap="round">
          <path d="M-10,-5 Q-25,-40 0,-70 T-5,-110" stroke-width="14">
            <animate attributeName="d" values="
              M-10,-5 Q-25,-40 0,-70 T-5,-110;
              M-10,-5 Q-5,-45 -20,-75 T-15,-115;
              M-10,-5 Q-25,-40 0,-70 T-5,-110" dur="3.2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.6; 0.1; 0.6" dur="3.2s" repeatCount="indefinite"/>
          </path>
          <path d="M12,-5 Q28,-35 8,-65 T15,-105" stroke-width="12">
            <animate attributeName="d" values="
              M12,-5 Q28,-35 8,-65 T15,-105;
              M12,-5 Q10,-40 25,-70 T8,-110;
              M12,-5 Q28,-35 8,-65 T15,-105" dur="2.7s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7; 0.15; 0.7" dur="2.7s" repeatCount="indefinite"/>
          </path>
        </g>
      </g>

      <!-- 6. Panjara ustidagi qora mushuk silueti (Black Cat with animated tail) -->
      <g transform="translate(${width * 0.18}, ${height * 0.63})">
        <!-- Devor / yog'och quti -->
        <rect x="-30" y="20" width="70" height="40" fill="#18181b" stroke="#090d16" stroke-width="2"/>
        <!-- Mushuk tanasi -->
        <ellipse cx="5" cy="12" rx="14" ry="10" fill="#090d16"/>
        <!-- Bosh va quloqlar -->
        <circle cx="18" cy="4" r="8" fill="#090d16"/>
        <polygon points="14,0 18,-6 20,0" fill="#090d16"/>
        <polygon points="20,0 24,-6 26,0" fill="#090d16"/>
        <!-- Chaqnoq yashil ko'zlar -->
        <circle cx="19" cy="4" r="1.5" fill="#4ade80">
          <animate attributeName="opacity" values="1; 1; 0.1; 1; 1" dur="4s" repeatCount="indefinite"/>
        </circle>
        <!-- Tebranuvchi dum (Waving Cat Tail — Micro-motion) -->
        <path d="M -8,12 Q -22,10 -25,-4" fill="none" stroke="#090d16" stroke-width="3" stroke-linecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0 -8 12; 15 -8 12; -8 -8 12; 0 -8 12" dur="3.5s" repeatCount="indefinite"/>
        </path>
      </g>

      <!-- 7. METALL BOCHKA VA RAQSGA TUSHUVCHI OLOV (FIRE BARREL & EMBERS) -->
      <g transform="translate(${width * 0.52}, ${height * 0.60})">
        <!-- Olov nurlanishi aulasi -->
        <circle cx="45" cy="15" r="140" fill="url(#${p}fireAura)">
          <animate attributeName="r" values="130; 155; 135; 150; 130" dur="1.1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.75; 1; 0.85; 0.95; 0.75" dur="1.1s" repeatCount="indefinite"/>
        </circle>

        <!-- Metall bochka korpusi -->
        <rect x="10" y="40" width="70" height="95" rx="6" fill="#18181b" stroke="#090d16" stroke-width="3"/>
        <line x1="10" y1="65" x2="80" y2="65" stroke="#3f3f46" stroke-width="2"/>
        <line x1="10" y1="95" x2="80" y2="95" stroke="#3f3f46" stroke-width="2"/>
        <!-- Bochka teshiklaridan yonayotgan qizil cho'g' -->
        <circle cx="28" cy="80" r="3" fill="#ea580c"/>
        <circle cx="45" cy="80" r="3.5" fill="#f59e0b"/>
        <circle cx="62" cy="80" r="3" fill="#ea580c"/>

        <!-- Raqsga tushuvchi alanga tillari (Multi-layer Dancing Flames — Micro-motion) -->
        <g>
          <!-- Tashqi to'q to'q sariq alanga -->
          <path d="M20,42 Q5,-15 45,-45 Q85,-15 70,42 Z" fill="#c2410c"/>
          <!-- O'rta yorqin olov -->
          <path d="M26,42 Q15,0 45,-30 Q75,0 64,42 Z" fill="#ea580c"/>
          <!-- Ichki sariq olov yadrosi -->
          <path d="M34,42 Q28,10 45,-15 Q62,10 56,42 Z" fill="#facc15"/>
          <!-- Oq cho'g' markazi -->
          <path d="M40,42 Q36,22 45,5 Q54,22 50,42 Z" fill="#ffffff"/>
          <animateTransform attributeName="transform" type="scale" values="1 1; 1.08 1.25; 0.94 0.92; 1.05 1.15; 1 1" dur="0.85s" repeatCount="indefinite"/>
        </g>

        <!-- KO'TARILUVCHI 12 TA CHIRILLOVCHI UCHQUNLAR (RISING SPARK PARTICLES) -->
        <circle cx="42" cy="10" r="2.5" fill="#fef08a">
          <animate attributeName="cy" values="20; -90; 20" dur="1.3s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="42; 30; 42" dur="1.3s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0; 1" dur="1.3s" repeatCount="indefinite"/>
        </circle>
        <circle cx="48" cy="15" r="2" fill="#f97316">
          <animate attributeName="cy" values="25; -115; 25" dur="1.6s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="48; 62; 48" dur="1.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0; 1" dur="1.6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="36" cy="20" r="1.8" fill="#fef08a">
          <animate attributeName="cy" values="30; -80; 30" dur="1.1s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="36; 22; 36" dur="1.1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0; 1" dur="1.1s" repeatCount="indefinite"/>
        </circle>
        <circle cx="55" cy="18" r="2.2" fill="#fbbf24">
          <animate attributeName="cy" values="25; -100; 25" dur="1.5s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="55; 70; 55" dur="1.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0; 1" dur="1.5s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 12. PREZIDENT OVAL KABINETI (OVAL OFFICE — TRUMP UCHUN)
//     Mos personaj: trump (Prezident Donald Trump)
//     Harakatli effektlar: AQSH va Prezident bayroqlarining hilpirashi,
//                           deraza ortidagi oq bulutlar va sakura barglari,
//                           oliy tilla qandil billurlarining chaqnashi,
//                           Resolute stolidagi yashil bankir chirog'i.
// ─────────────────────────────────────────────────────────────────────────────
export function drawOvalOfficeBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `ovl_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-oval-office">
      <defs>
        <!-- Klassik neoklassik krem-sariq devor -->
        <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="60%" stop-color="#fef3c7"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>

        <!-- Oliyjanob moviy prezidentlik gilami -->
        <linearGradient id="${p}carpet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="60%" stop-color="#172554"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Qimmatbaho yog'och parket pol -->
        <linearGradient id="${p}parquet" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="50%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Quyoshli Vashington bog'i osmoni -->
        <linearGradient id="${p}gardenSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="60%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>

      <!-- 1. Oval kabinetining egri krem devorlari -->
      <rect x="0" y="0" width="${width}" height="${height * 0.70}" fill="url(#${p}wall)"/>

      <!-- Oltin tilla hoshiya kornizlar (Gold Crown Moldings) -->
      <rect x="0" y="0" width="${width}" height="18" fill="#d97706"/>
      <rect x="0" y="18" width="${width}" height="6" fill="#facc15"/>
      <line x1="0" y1="${height * 0.46}" x2="${width}" y2="${height * 0.46}" stroke="#d97706" stroke-width="3"/>
      <rect x="0" y="${height * 0.47}" width="${width}" height="${height * 0.23}" fill="#fae8b2" opacity="0.6"/>

      <!-- 2. UCHTA ULKAN PALLADIAN OYNALARI (THREE GRAND ARCHED WINDOWS) -->
      <!-- Markaziy katta oyna (South Lawn & Washington Monument manzarasi) -->
      <g transform="translate(${width * 0.5 - 130}, 40)">
        <!-- Deraza oynasi ichidagi osmon va tabiat -->
        <path d="M0,230 L0,80 Q130,0 260,80 L260,230 Z" fill="url(#${p}gardenSky)"/>
        <!-- Suzuvchi oq bulutlar (Micro-motion) -->
        <ellipse cx="70" cy="100" rx="45" ry="16" fill="#ffffff" opacity="0.85">
          <animateTransform attributeName="transform" type="translate" values="-30 0; 40 0; -30 0" dur="14s" repeatCount="indefinite"/>
        </ellipse>
        <ellipse cx="200" cy="125" rx="35" ry="12" fill="#ffffff" opacity="0.75">
          <animateTransform attributeName="transform" type="translate" values="30 0; -40 0; 30 0" dur="16s" repeatCount="indefinite"/>
        </ellipse>

        <!-- Yashil maysazor va Vashington monumenti -->
        <ellipse cx="130" cy="235" rx="150" ry="40" fill="#15803d"/>
        <!-- Vashington monumenti obeliski -->
        <polygon points="126,75 134,75 131,195 129,195" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.5"/>
        <polygon points="126,75 134,75 130,62" fill="#ffffff"/>

        <!-- Oq marmar deraza ramkasi va to'rlari -->
        <path d="M0,230 L0,80 Q130,0 260,80 L260,230 Z" fill="none" stroke="#ffffff" stroke-width="14"/>
        <line x1="130" y1="20" x2="130" y2="230" stroke="#ffffff" stroke-width="6"/>
        <line x1="0" y1="120" x2="260" y2="120" stroke="#ffffff" stroke-width="5"/>
        <line x1="0" y1="175" x2="260" y2="175" stroke="#ffffff" stroke-width="5"/>
      </g>

      <!-- Chap oyna -->
      <g transform="translate(${width * 0.12}, 55)">
        <path d="M0,210 L0,70 Q75,0 150,70 L150,210 Z" fill="url(#${p}gardenSky)"/>
        <ellipse cx="75" cy="215" rx="90" ry="30" fill="#16a34a"/>
        <path d="M0,210 L0,70 Q75,0 150,70 L150,210 Z" fill="none" stroke="#ffffff" stroke-width="10"/>
        <line x1="75" y1="20" x2="75" y2="210" stroke="#ffffff" stroke-width="4"/>
        <line x1="0" y1="110" x2="150" y2="110" stroke="#ffffff" stroke-width="4"/>
      </g>

      <!-- O'ng oyna -->
      <g transform="translate(${width - 270}, 55)">
        <path d="M0,210 L0,70 Q75,0 150,70 L150,210 Z" fill="url(#${p}gardenSky)"/>
        <ellipse cx="75" cy="215" rx="90" ry="30" fill="#16a34a"/>
        <path d="M0,210 L0,70 Q75,0 150,70 L150,210 Z" fill="none" stroke="#ffffff" stroke-width="10"/>
        <line x1="75" y1="20" x2="75" y2="210" stroke="#ffffff" stroke-width="4"/>
        <line x1="0" y1="110" x2="150" y2="110" stroke="#ffffff" stroke-width="4"/>
      </g>

      <!-- 3. AQSH VA PREZIDENT BAYROQLARI (MAJESTIC WAVING FLAGS — Micro-motion) -->
      <!-- Chap bayroq: AQSH yulduzli bayrog'i -->
      <g transform="translate(195, 75)">
        <!-- Oltin burgutli flagshtok ustuni -->
        <line x1="0" y1="-10" x2="0" y2="270" stroke="#d97706" stroke-width="5"/>
        <polygon points="-8,-10 8,-10 0,-24" fill="#fbbf24"/>
        <g>
          <!-- Hilpirash animatsiyasi -->
          <animateTransform attributeName="transform" type="skewY" values="-2; 2.5; -2" dur="3.8s" repeatCount="indefinite"/>
          <!-- Qizil-oq chiziqlar -->
          <rect x="0" y="0" width="115" height="75" fill="#dc2626"/>
          <rect x="0" y="11" width="115" height="11" fill="#ffffff"/>
          <rect x="0" y="33" width="115" height="11" fill="#ffffff"/>
          <rect x="0" y="55" width="115" height="11" fill="#ffffff"/>
          <!-- Ko'k kanton va yulduzlar -->
          <rect x="0" y="0" width="55" height="44" fill="#1e3a8a"/>
          <circle cx="15" cy="12" r="2.5" fill="#ffffff"/>
          <circle cx="38" cy="12" r="2.5" fill="#ffffff"/>
          <circle cx="26" cy="22" r="2.5" fill="#ffffff"/>
          <circle cx="15" cy="32" r="2.5" fill="#ffffff"/>
          <circle cx="38" cy="32" r="2.5" fill="#ffffff"/>
          <!-- Oltin popuklar -->
          <line x1="0" y1="75" x2="115" y2="75" stroke="#facc15" stroke-width="3" stroke-dasharray="3,2"/>
        </g>
      </g>

      <!-- O'ng bayroq: Moviy Prezident Gerbi bayrog'i -->
      <g transform="translate(${width - 240}, 75)">
        <line x1="0" y1="-10" x2="0" y2="270" stroke="#d97706" stroke-width="5"/>
        <polygon points="-8,-10 8,-10 0,-24" fill="#fbbf24"/>
        <g>
          <animateTransform attributeName="transform" type="skewY" values="2.5; -2; 2.5" dur="4.2s" repeatCount="indefinite"/>
          <rect x="0" y="0" width="115" height="75" fill="#1e3a8a"/>
          <!-- Oltin burgutli prezident muhri -->
          <circle cx="58" cy="38" r="22" fill="none" stroke="#fbbf24" stroke-width="2"/>
          <polygon points="58,26 62,34 70,34 64,39 66,47 58,42 50,47 52,39 46,34 54,34" fill="#fbbf24"/>
          <line x1="0" y1="75" x2="115" y2="75" stroke="#facc15" stroke-width="3" stroke-dasharray="3,2"/>
        </g>
      </g>

      <!-- 4. YOG'OCH PARKET VA MOVIY PREZIDENT GILAMI (PRESIDENTIAL CARPET) -->
      <rect x="0" y="${height * 0.70}" width="${width}" height="${height * 0.30}" fill="url(#${p}parquet)"/>
      <line x1="0" y1="${height * 0.70}" x2="${width}" y2="${height * 0.70}" stroke="#451a03" stroke-width="4"/>

      <!-- Ulkan moviy prezidentlik oval gilami -->
      <ellipse cx="${width * 0.5}" cy="${height * 0.86}" rx="${width * 0.44}" ry="${height * 0.16}" fill="url(#${p}carpet)" stroke="#fbbf24" stroke-width="5"/>
      <ellipse cx="${width * 0.5}" cy="${height * 0.86}" rx="${width * 0.41}" ry="${height * 0.14}" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="8,6"/>

      <!-- Gilamdagi oltin quyosh nurlari va 50 ta yulduz halqasi -->
      <circle cx="${width * 0.5}" cy="${height * 0.86}" r="38" fill="none" stroke="#fbbf24" stroke-width="2"/>
      <polygon points="${width * 0.5},${height * 0.86 - 18} ${width * 0.5 + 5},${height * 0.86 - 6} ${width * 0.5 + 18},${height * 0.86 - 6} ${width * 0.5 + 8},${height * 0.86 + 3} ${width * 0.5 + 12},${height * 0.86 + 15} ${width * 0.5},${height * 0.86 + 7} ${width * 0.5 - 12},${height * 0.86 + 15} ${width * 0.5 - 8},${height * 0.86 + 3} ${width * 0.5 - 18},${height * 0.86 - 6} ${width * 0.5 - 5},${height * 0.86 - 6}" fill="#fbbf24"/>

      <!-- 5. TILLA KRISTALL QANDIL (SHIMMERING CHANDELIER — Micro-motion) -->
      <g transform="translate(${width * 0.5}, 0)">
        <line x1="0" y1="0" x2="0" y2="35" stroke="#d97706" stroke-width="4"/>
        <ellipse cx="0" cy="35" rx="55" ry="12" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
        <!-- Shaffof yaltirovchi kristallar -->
        <g fill="#ffffff" opacity="0.85">
          <circle cx="-40" cy="46" r="3"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite"/></circle>
          <circle cx="-20" cy="52" r="3.5"><animate attributeName="opacity" values="1;0.3;1" dur="2.1s" repeatCount="indefinite"/></circle>
          <circle cx="0" cy="55" r="4"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite"/></circle>
          <circle cx="20" cy="52" r="3.5"><animate attributeName="opacity" values="1;0.4;1" dur="2.3s" repeatCount="indefinite"/></circle>
          <circle cx="40" cy="46" r="3"><animate attributeName="opacity" values="0.5;1;0.5" dur="1.7s" repeatCount="indefinite"/></circle>
        </g>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 13. QAROQCHILAR KEMASI VA TUNGI DENGIZ (PIRATE COVE — QAROQCHI UCHUN)
//     Mos personaj: pirate (Qaroqchi kapitan)
//     Harakatli effektlar: To'lin oy va yulduzlar, chayqaluvchi ko'p qatlamli to'lqinlar,
//                           3 machtali qaroqchilar galleon kemasi, hilpiragan "Jolly Roger"
//                           bosh suyagi bayrog'i, chayqaluvchi kema mis fonari va zambarak.
// ─────────────────────────────────────────────────────────────────────────────
export function drawPirateCoveBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `prt_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-pirate-cove">
      <defs>
        <!-- Tungi sirli Karib dengizi osmoni -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="45%" stop-color="#0f172a"/>
          <stop offset="80%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>

        <!-- To'lin oy nuri aulasi -->
        <radialGradient id="${p}moonAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="1"/>
          <stop offset="35%" stop-color="#fde047" stop-opacity="0.6"/>
          <stop offset="70%" stop-color="#38bdf8" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
        </radialGradient>

        <!-- Kemaning qadimiy eman palubasi -->
        <linearGradient id="${p}deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="50%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#291002"/>
        </linearGradient>

        <!-- Fonar iliq olovi radiusi -->
        <radialGradient id="${p}lantern" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="#f59e0b" stop-opacity="0.5"/>
          <stop offset="85%" stop-color="#ea580c" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Tungi dengiz osmoni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}sky)"/>

      <!-- Miltillovchi yulduzlar -->
      <g fill="#ffffff">
        <circle cx="80" cy="50" r="1.5"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.4s" repeatCount="indefinite"/></circle>
        <circle cx="220" cy="90" r="2"><animate attributeName="opacity" values="0.4;1;0.4" dur="3.1s" repeatCount="indefinite"/></circle>
        <circle cx="380" cy="40" r="1.8" fill="#fde047"><animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/></circle>
        <circle cx="520" cy="80" r="1.5"><animate attributeName="opacity" values="0.1;1;0.1" dur="2.8s" repeatCount="indefinite"/></circle>
        <circle cx="700" cy="55" r="2.2"><animate attributeName="opacity" values="0.5;1;0.5" dur="3.5s" repeatCount="indefinite"/></circle>
        <circle cx="880" cy="110" r="1.5"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite"/></circle>
      </g>

      <!-- 2. ULKAN TO'LIN OY VA YOG'DU (LUMINOUS FULL MOON) -->
      <g transform="translate(${width - 220}, 90)">
        <circle cx="0" cy="0" r="110" fill="url(#${p}moonAura)">
          <animate attributeName="opacity" values="0.85; 1; 0.85" dur="3.6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="48" fill="#fef08a" stroke="#fde047" stroke-width="2"/>
        <!-- Oy kraterlari dog'lari -->
        <ellipse cx="-12" cy="-14" rx="10" ry="7" fill="#fef9c3" opacity="0.6"/>
        <ellipse cx="14" cy="10" rx="12" ry="8" fill="#fef9c3" opacity="0.6"/>
        <ellipse cx="-10" cy="18" rx="8" ry="5" fill="#fef9c3" opacity="0.5"/>
      </g>

      <!-- Uzoqdagi sirli qora qoyalar (Skull Cove Cliffs) -->
      <polygon points="0,${height * 0.58} 120,${height * 0.42} 240,${height * 0.58}" fill="#090d16" opacity="0.8"/>
      <polygon points="${width - 320},${height * 0.58} ${width - 180},${height * 0.38} ${width},${height * 0.58}" fill="#090d16" opacity="0.85"/>

      <!-- 3. UZOQDAGI QAROQCHILAR GALLEON KEMASI (ANCHORED PIRATE GALLEON) -->
      <g transform="translate(${width * 0.28}, ${height * 0.44})">
        <!-- Kema korpusi -->
        <path d="M-70,25 Q0,45 80,25 L70,38 Q0,48 -60,40 Z" fill="#090d16"/>
        <!-- 3 ta machta ustunlari -->
        <line x1="-30" y1="25" x2="-30" y2="-45" stroke="#090d16" stroke-width="3"/>
        <line x1="10" y1="25" x2="10" y2="-65" stroke="#090d16" stroke-width="3.5"/>
        <line x1="50" y1="25" x2="50" y2="-40" stroke="#090d16" stroke-width="2.5"/>
        <!-- Qora yelkanlar (Furled Sails) -->
        <polygon points="-48,-35 -12,-35 -16,-20 -44,-20" fill="#18181b"/>
        <polygon points="-8,-55 28,-55 24,-35 -4,-35" fill="#18181b"/>
        <polygon points="-10,-30 30,-30 26,-10 -6,-10" fill="#18181b"/>
        <polygon points="36,-30 64,-30 60,-15 40,-15" fill="#18181b"/>
        <!-- HILPIRAYOTGAN QORA JOLLY ROGER BAYROG'I (Waving Skull Flag — Micro-motion) -->
        <g transform="translate(10, -65)">
          <polygon points="0,0 26,0 22,14 0,14" fill="#000000"/>
          <circle cx="10" cy="7" r="3" fill="#ffffff"/>
          <animateTransform attributeName="transform" type="skewY" values="-4; 5; -4" dur="2.4s" repeatCount="indefinite"/>
        </g>
        <!-- Kabina oynasidan taralayotgan sariq chiroq -->
        <circle cx="65" cy="30" r="3" fill="#facc15">
          <animate attributeName="opacity" values="0.4; 1; 0.4" dur="1.8s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 4. CHAYQALUVCHI TO'LQINLAR (MULTI-LAYER ROLLING OCEAN WAVES — Micro-motion) -->
      <!-- Orqa to'lqin qatlami -->
      <g opacity="0.6">
        <path d="M0,${height * 0.52} Q150,${height * 0.49} 300,${height * 0.52} T600,${height * 0.52} T900,${height * 0.52} T${width},${height * 0.52} L${width},${height * 0.68} L0,${height * 0.68} Z" fill="#0284c7">
          <animateTransform attributeName="transform" type="translate" values="-30 0; 30 0; -30 0" dur="6.5s" repeatCount="indefinite"/>
        </path>
      </g>
      <!-- Oldingi to'lqin qatlami -->
      <g opacity="0.85">
        <path d="M0,${height * 0.58} Q180,${height * 0.54} 360,${height * 0.58} T720,${height * 0.58} T${width},${height * 0.58} L${width},${height * 0.68} L0,${height * 0.68} Z" fill="#0369a1">
          <animateTransform attributeName="transform" type="translate" values="35 0; -35 0; 35 0" dur="5s" repeatCount="indefinite"/>
        </path>
      </g>
      <!-- Oy nuri suvdagi akslanishi (Moonlight Water Ripples) -->
      <g stroke="#fef08a" stroke-width="2.5" fill="none" opacity="0.65">
        <line x1="${width - 240}" y1="${height * 0.54}" x2="${width - 180}" y2="${height * 0.54}"/>
        <line x1="${width - 270}" y1="${height * 0.58}" x2="${width - 150}" y2="${height * 0.58}">
          <animate attributeName="opacity" values="0.3; 0.9; 0.3" dur="2s" repeatCount="indefinite"/>
        </line>
        <line x1="${width - 250}" y1="${height * 0.62}" x2="${width - 170}" y2="${height * 0.62}"/>
      </g>

      <!-- 5. KEMANING EMAN PALUBASI VA TO'SIQLARI (WEATHERED SHIP DECK) -->
      <rect x="0" y="${height * 0.68}" width="${width}" height="${height * 0.32}" fill="url(#${p}deck)"/>
      <line x1="0" y1="${height * 0.68}" x2="${width}" y2="${height * 0.68}" stroke="#291002" stroke-width="5"/>

      <!-- Yog'och taxtalar chiziqlari (Wooden Deck Planks) -->
      <g stroke="#291002" stroke-width="2.5" opacity="0.6">
        <line x1="0" y1="${height * 0.76}" x2="${width}" y2="${height * 0.76}"/>
        <line x1="0" y1="${height * 0.84}" x2="${width}" y2="${height * 0.84}"/>
        <line x1="0" y1="${height * 0.92}" x2="${width}" y2="${height * 0.92}"/>
      </g>

      <!-- 6. CHOR-ATROF: ZAMBARAK VA ARQON BO'LAKLARI (PIRATE CANNON & ROPES) -->
      <!-- Qora cho'yan zambarak (Iron Cannon) -->
      <g transform="translate(100, ${height * 0.66})">
        <!-- Zambarak aravasi (Yog'och karret) -->
        <polygon points="0,35 60,35 55,55 -5,55" fill="#451a03" stroke="#180709" stroke-width="2"/>
        <circle cx="10" cy="55" r="12" fill="#18181b" stroke="#78350f" stroke-width="3"/>
        <circle cx="45" cy="55" r="12" fill="#18181b" stroke="#78350f" stroke-width="3"/>
        <!-- Cho'yan stvol (Nishab qora to'p) -->
        <polygon points="-10,25 75,5 78,18 -8,38" fill="#18181b" stroke="#090d16" stroke-width="2"/>
        <ellipse cx="76" cy="11" rx="5" ry="7" fill="#000000"/>
      </g>

      <!-- 7. CHAYQALUVCHI DENGIZ MIS FONARI (SWINGING BRASS LANTERN — Micro-motion) -->
      <g transform="translate(${width - 140}, ${height * 0.58})">
        <!-- Vertikal yog'och ustun -->
        <rect x="25" y="0" width="16" height="${height * 0.4}" fill="#451a03" stroke="#291002" stroke-width="2"/>
        <!-- Gorizontal to'sin -->
        <rect x="-10" y="0" width="45" height="12" fill="#451a03"/>

        <!-- Osilgan va tebranuvchi fonar -->
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-12 5 8; 12 5 8; -12 5 8" dur="4.2s" repeatCount="indefinite"/>
          <!-- Zanjir -->
          <line x1="5" y1="8" x2="5" y2="35" stroke="#78350f" stroke-width="3"/>
          <!-- Fonar nuri aulasi -->
          <circle cx="5" cy="58" r="100" fill="url(#${p}lantern)">
            <animate attributeName="opacity" values="0.75; 1; 0.8; 0.95; 0.75" dur="1.4s" repeatCount="indefinite"/>
          </circle>
          <!-- Fonar qutisi (Brass frame) -->
          <polygon points="-8,35 18,35 14,68 -4,68" fill="#ca8a04" stroke="#78350f" stroke-width="2"/>
          <polygon points="-12,35 22,35 5,24" fill="#a16207"/>
          <!-- Fonar oynasidagi raqsga tushuvchi olov -->
          <ellipse cx="5" cy="54" rx="4" ry="9" fill="#ffffff">
            <animate attributeName="ry" values="7; 10; 6; 9; 7" dur="0.8s" repeatCount="indefinite"/>
          </ellipse>
        </g>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ─────────────────────────────────────────────────────────────────────────────
// 14. YANGILANGAN VA HARAKATLI BOSHQA FONLAR (ENHANCED MOTION BACKGROUNDS)
// ─────────────────────────────────────────────────────────────────────────────
export function drawGrassFieldBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `grs_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-grassfield">
      <defs>
        <!-- Miyazaki-inspired Daylight Sky Gradient -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7"/>
          <stop offset="35%" stop-color="#38bdf8"/>
          <stop offset="70%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>

        <!-- Golden Sun Radial Glow -->
        <radialGradient id="${p}sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="30%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="65%" stop-color="#f59e0b" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
        </radialGradient>

        <!-- God Rays Shimmer -->
        <linearGradient id="${p}godRay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/>
          <stop offset="60%" stop-color="#fde047" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
        </linearGradient>

        <!-- Rolling Green Hills Gradients -->
        <linearGradient id="${p}hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#86efac"/>
          <stop offset="100%" stop-color="#22c55e"/>
        </linearGradient>
        <linearGradient id="${p}hillMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#15803d"/>
        </linearGradient>
        <linearGradient id="${p}hillNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22c55e"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>
      </defs>

      <!-- 1. Jonli moviy va quyoshli osmon -->
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${p}sky)"/>

      <!-- 2. Radiant Quyosh va nur tolalari (Pulsing Sun & God Rays) -->
      <g transform="translate(${width * 0.82}, 95)">
        <circle cx="0" cy="0" r="120" fill="url(#${p}sunGlow)">
          <animate attributeName="r" values="115; 130; 115" dur="4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="46" fill="#fffbeb"/>
        <!-- Nur tolalari (God rays shimmering) -->
        <polygon points="-40,0 -420,380 -360,420 0,0" fill="url(#${p}godRay)" opacity="0.65">
          <animate attributeName="opacity" values="0.4; 0.75; 0.4" dur="5s" repeatCount="indefinite"/>
        </polygon>
        <polygon points="0,0 -260,520 -190,540 0,0" fill="url(#${p}godRay)" opacity="0.5">
          <animate attributeName="opacity" values="0.6; 0.35; 0.6" dur="6s" repeatCount="indefinite"/>
        </polygon>
      </g>

      <!-- 3. SUZUVCHI YENGIL OQ BULUTLAR (Drifting Cumulus Clouds — Micro-motion) -->
      <g opacity="0.88">
        <!-- Bulut 1 (Yuqori sekin suzuvchi) -->
        <g>
          <path d="M 0,0 Q 30,-28 65,-12 Q 105,-38 150,-15 Q 185,-30 215,-8 Q 245,15 220,35 Q 160,42 0,35 Z" fill="#ffffff" transform="translate(140, 75) scale(1.1)"/>
          <animateTransform attributeName="transform" type="translate" values="-60 0; 80 0; -60 0" dur="32s" repeatCount="indefinite"/>
        </g>
        <!-- Bulut 2 (O'rta oqim) -->
        <g opacity="0.92">
          <path d="M 0,0 Q 25,-22 55,-10 Q 90,-30 130,-12 Q 165,-25 190,-5 Q 210,14 185,28 Q 140,34 0,28 Z" fill="#ffffff" transform="translate(${width * 0.52}, 125) scale(0.9)"/>
          <animateTransform attributeName="transform" type="translate" values="40 0; -60 0; 40 0" dur="26s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- 4. Uzoq tog'lar va shamol tegirmoni (Distant Ridge & Animated Windmill) -->
      <path d="M 0,${height * 0.58} Q ${width * 0.25},${height * 0.5} ${width * 0.55},${height * 0.56} T ${width},${height * 0.52} L ${width},${height} L 0,${height} Z" fill="url(#${p}hillFar)"/>

      <!-- Shamol tegirmoni (Tepalik ustida) -->
      <g transform="translate(${width * 0.38}, ${height * 0.51}) scale(0.85)">
        <!-- Bino korpusi -->
        <polygon points="-16,0 16,0 12,-48 -12,-48" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
        <polygon points="-14,-48 14,-48 0,-62" fill="#b91c1c"/>
        <circle cx="0" cy="-35" r="3" fill="#334155"/>
        <!-- Aylanuvchi 4 ta parrak (Rotating Windmill Blades) -->
        <g transform="translate(0, -35)">
          <line x1="-38" y1="0" x2="38" y2="0" stroke="#78350f" stroke-width="3"/>
          <line x1="0" y1="-38" x2="0" y2="38" stroke="#78350f" stroke-width="3"/>
          <polygon points="-38,0 -22,-8 -22,0" fill="#fef08a" opacity="0.9"/>
          <polygon points="38,0 22,8 22,0" fill="#fef08a" opacity="0.9"/>
          <polygon points="0,-38 8,-22 0,-22" fill="#fef08a" opacity="0.9"/>
          <polygon points="0,38 -8,22 0,22" fill="#fef08a" opacity="0.9"/>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="7s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- 5. O'rta tepaliklar (Rolling Midground Hills) -->
      <path d="M 0,${height * 0.64} Q ${width * 0.35},${height * 0.56} ${width * 0.72},${height * 0.65} T ${width},${height * 0.61} L ${width},${height} L 0,${height} Z" fill="url(#${p}hillMid)"/>

      <!-- 6. Asosiy yashil maysazor pol (Foreground Lush Meadow) -->
      <path d="M 0,${height * 0.69} Q ${width * 0.28},${height * 0.65} ${width * 0.58},${height * 0.72} T ${width},${height * 0.68} L ${width},${height} L 0,${height} Z" fill="url(#${p}hillNear)"/>

      <!-- 7. MAYIN SHAMOLDA TEBRANUVCHI GULLAR VA MAYSA BOG'LARI (Swaying Wildflowers) -->
      <g stroke-linecap="round">
        <!-- Qizil lolalar & qizg'aldoqlar (Chap tomon) -->
        <g transform="translate(120, ${height * 0.74})">
          <g>
            <path d="M0,0 Q-3,-22 0,-36" stroke="#166534" stroke-width="3" fill="none"/>
            <circle cx="0" cy="-38" r="8" fill="#ef4444"/>
            <circle cx="0" cy="-38" r="3" fill="#facc15"/>
            <animateTransform attributeName="transform" type="rotate" values="-4 0 0; 4 0 0; -4 0 0" dur="3.6s" repeatCount="indefinite"/>
          </g>
          <g transform="translate(35, 10)">
            <path d="M0,0 Q4,-20 2,-32" stroke="#166534" stroke-width="2.5" fill="none"/>
            <circle cx="2" cy="-34" r="7" fill="#f59e0b"/>
            <circle cx="2" cy="-34" r="2.5" fill="#ffffff"/>
            <animateTransform attributeName="transform" type="rotate" values="3 0 0; -3 0 0; 3 0 0" dur="4.2s" repeatCount="indefinite"/>
          </g>
        </g>

        <!-- Sariq va oq moychechaklar (O'ng tomon) -->
        <g transform="translate(${width - 240}, ${height * 0.73})">
          <g>
            <path d="M0,0 Q-4,-24 -2,-40" stroke="#166534" stroke-width="3" fill="none"/>
            <circle cx="-2" cy="-42" r="8" fill="#ffffff"/>
            <circle cx="-2" cy="-42" r="4" fill="#eab308"/>
            <animateTransform attributeName="transform" type="rotate" values="-5 0 0; 3 0 0; -5 0 0" dur="3.8s" repeatCount="indefinite"/>
          </g>
          <g transform="translate(45, 6)">
            <path d="M0,0 Q3,-18 0,-30" stroke="#166534" stroke-width="2.5" fill="none"/>
            <circle cx="0" cy="-32" r="6.5" fill="#38bdf8"/>
            <circle cx="0" cy="-32" r="2.5" fill="#fef08a"/>
            <animateTransform attributeName="transform" type="rotate" values="4 0 0; -4 0 0; 4 0 0" dur="4.5s" repeatCount="indefinite"/>
          </g>
        </g>
      </g>

      <!-- 8. HAVODA SUZUVCHI YALTIRAGAN KAPALAKLAR VA YORUG' ZARRALAR (Fluttering Butterflies & Glow Specks) -->
      <g>
        <!-- Oltin kapalak 1 -->
        <g transform="translate(280, ${height * 0.68})">
          <circle cx="0" cy="0" r="12" fill="#fde047" opacity="0.35"/>
          <ellipse cx="-4" cy="-2" rx="6" ry="4" fill="#f59e0b"/>
          <ellipse cx="4" cy="-2" rx="6" ry="4" fill="#f59e0b"/>
          <circle cx="0" cy="0" r="2.5" fill="#78350f"/>
          <!-- Qanot qoqishi va suzishi (Flutter & Float animation) -->
          <animateTransform attributeName="transform" type="translate" values="0 0; 40 -25; 80 -10; 40 10; 0 0" dur="8s" repeatCount="indefinite"/>
        </g>

        <!-- Moviy kapalak 2 -->
        <g transform="translate(${width * 0.62}, ${height * 0.66})">
          <circle cx="0" cy="0" r="10" fill="#38bdf8" opacity="0.4"/>
          <ellipse cx="-4" cy="-2" rx="5" ry="3.5" fill="#0284c7"/>
          <ellipse cx="4" cy="-2" rx="5" ry="3.5" fill="#0284c7"/>
          <circle cx="0" cy="0" r="2" fill="#0f172a"/>
          <animateTransform attributeName="transform" type="translate" values="0 0; -35 -20; -70 5; -30 20; 0 0" dur="9.5s" repeatCount="indefinite"/>
        </g>

        <!-- Mayin maysazor yorug'lik changlari (Floating Sun Motes) -->
        <circle cx="420" cy="${height * 0.62}" r="3" fill="#fef08a" opacity="0.8">
          <animate attributeName="cy" values="${height * 0.62}; ${height * 0.58}; ${height * 0.62}" dur="3.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3; 0.9; 0.3" dur="3.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="780" cy="${height * 0.65}" r="2.5" fill="#ffffff" opacity="0.75">
          <animate attributeName="cy" values="${height * 0.65}; ${height * 0.60}; ${height * 0.65}" dur="4.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.2; 0.8; 0.2" dur="4.2s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

export function drawMountainsBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `mtn_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-mountains">
      <defs>
        <!-- Majestic Twilight Alpine Sky Gradient -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1021"/>
          <stop offset="35%" stop-color="#1e1b4b"/>
          <stop offset="65%" stop-color="#4c1d95"/>
          <stop offset="88%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#fb923c"/>
        </linearGradient>

        <!-- Oydinlik va yulduzlar shulasi -->
        <radialGradient id="${p}moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="40%" stop-color="#fde047" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
        </radialGradient>

        <!-- Tog' cho'qqisi qorlar gradienti -->
        <linearGradient id="${p}snowFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="${p}peakFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Muzli tog' ko'li gradienti (Reflective Lake) -->
        <linearGradient id="${p}lakeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="45%" stop-color="#0e7490"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </linearGradient>
      </defs>

      <!-- 1. Shom qorong'uligi osmoni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.72}" fill="url(#${p}sky)"/>

      <!-- 2. PORLOQ HILOL OY (Glowing Crescent Moon) -->
      <g transform="translate(${width * 0.8}, 85)">
        <circle cx="0" cy="0" r="65" fill="url(#${p}moonGlow)"/>
        <circle cx="0" cy="0" r="32" fill="#fef08a"/>
        <!-- Oy soyasi (Hilol yasash) -->
        <circle cx="10" cy="-6" r="28" fill="#1e1b4b"/>
      </g>

      <!-- 3. CHAQNOQ YULDUZLAR VA METEORIT (Twinkling Constellations & Shooting Star) -->
      <g>
        <circle cx="120" cy="45" r="2.2" fill="#ffffff"><animate attributeName="opacity" values="0.2; 1; 0.2" dur="2.8s" repeatCount="indefinite"/></circle>
        <circle cx="280" cy="65" r="1.8" fill="#fde047"><animate attributeName="opacity" values="0.3; 1; 0.3" dur="3.4s" repeatCount="indefinite"/></circle>
        <circle cx="440" cy="35" r="2.5" fill="#ffffff"><animate attributeName="opacity" values="0.1; 0.95; 0.1" dur="2.3s" repeatCount="indefinite"/></circle>
        <circle cx="560" cy="75" r="1.6" fill="#93c5fd"><animate attributeName="opacity" values="0.4; 1; 0.4" dur="4.1s" repeatCount="indefinite"/></circle>
        <circle cx="720" cy="50" r="2.0" fill="#fde047"><animate attributeName="opacity" values="0.25; 1; 0.25" dur="3.1s" repeatCount="indefinite"/></circle>
        <circle cx="980" cy="40" r="1.9" fill="#ffffff"><animate attributeName="opacity" values="0.35; 1; 0.35" dur="2.7s" repeatCount="indefinite"/></circle>
        <circle cx="1120" cy="70" r="2.3" fill="#fde047"><animate attributeName="opacity" values="0.15; 0.9; 0.15" dur="3.6s" repeatCount="indefinite"/></circle>

        <!-- UCHUVCHI YULDUZ / METEORIT (Shooting Star Meteor with trailing spark) -->
        <g opacity="0">
          <line x1="300" y1="20" x2="230" y2="70" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="230" cy="70" r="3" fill="#ffffff"/>
          <animate attributeName="opacity" values="0; 0; 1; 0; 0" dur="7s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="translate" values="-40 -20; 60 50; 60 50" dur="7s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- 4. UZOQDAGI PURPUR CHO'QQILAR (Tier 1: Distant Amethyst Ridges) -->
      <polygon points="0,${height * 0.68} 240,${height * 0.32} 480,${height * 0.68}" fill="#312e81" opacity="0.8"/>
      <polygon points="240,${height * 0.32} 205,${height * 0.39} 275,${height * 0.39}" fill="#c7d2fe"/>

      <polygon points="${width * 0.45},${height * 0.68} ${width * 0.72},${height * 0.28} ${width},${height * 0.68}" fill="#2e1065" opacity="0.85"/>
      <polygon points="${width * 0.72},${height * 0.28} ${width * 0.68},${height * 0.35} ${width * 0.76},${height * 0.35}" fill="#e0e7ff"/>

      <!-- 5. ASOSIY VAHJATLI QORLI CHO'QQILAR (Tier 2: Massive Glaciated Peaks) -->
      <!-- Chap katta cho'qqi -->
      <polygon points="60,${height * 0.7} 380,${height * 0.22} 700,${height * 0.7}" fill="url(#${p}peakFront)"/>
      <polygon points="380,${height * 0.22} 330,${height * 0.34} 430,${height * 0.34}" fill="url(#${p}snowFar)"/>
      <path d="M380,${height * 0.22} L360,${height * 0.42} L390,${height * 0.38} L375,${height * 0.5}" stroke="#bae6fd" stroke-width="3" fill="none"/>

      <!-- O'ng ulkan qoya cho'qqisi -->
      <polygon points="${width * 0.38},${height * 0.72} ${width * 0.65},${height * 0.18} ${width + 50},${height * 0.72}" fill="#0f172a"/>
      <polygon points="${width * 0.65},${height * 0.18} ${width * 0.59},${height * 0.31} ${width * 0.71},${height * 0.31}" fill="#f8fafc"/>
      <path d="M${width * 0.65},${height * 0.18} L${width * 0.63},${height * 0.38} L${width * 0.67},${height * 0.34} L${width * 0.64},${height * 0.48}" stroke="#e2e8f0" stroke-width="3.5" fill="none"/>

      <!-- 6. TOG' ORASIDAGI SUZUVCHI TUMAN QATLAMI (Drifting Valley Mist — Micro-motion) -->
      <g opacity="0.45">
        <path d="M0,${height * 0.55} Q${width * 0.25},${height * 0.52} ${width * 0.5},${height * 0.55} T${width},${height * 0.53} L${width},${height * 0.62} L0,${height * 0.62} Z" fill="#e0e7ff">
          <animateTransform attributeName="transform" type="translate" values="-30 0; 30 0; -30 0" dur="18s" repeatCount="indefinite"/>
        </path>
      </g>

      <!-- 7. OLDINGI QARA-ARCHALI QOYALAR (Pine Forest Silhouettes with Swaying Tips) -->
      <g fill="#090d16">
        <!-- Qoyali to'siq -->
        <polygon points="0,${height * 0.72} 280,${height * 0.62} 450,${height * 0.72} 0,${height * 0.72}"/>
        <polygon points="${width - 420},${height * 0.72} ${width - 200},${height * 0.6} ${width},${height * 0.66} ${width},${height * 0.72}"/>
        <!-- Archalar qatori (Chap) -->
        <polygon points="120,${height * 0.63} 105,${height * 0.67} 135,${height * 0.67}"/>
        <polygon points="120,${height * 0.61} 110,${height * 0.64} 130,${height * 0.64}"/>
        <polygon points="160,${height * 0.64} 145,${height * 0.69} 175,${height * 0.69}"/>
        <!-- Archalar qatori (O'ng) -->
        <polygon points="${width - 220},${height * 0.61} ${width - 235},${height * 0.66} ${width - 205},${height * 0.66}"/>
        <polygon points="${width - 180},${height * 0.63} ${width - 195},${height * 0.68} ${width - 165},${height * 0.68}"/>
      </g>

      <!-- 8. REFLEKSIV TOG' KO'LI VA TO'LQINLAR (Quiet Mountain Lake Surface) -->
      <rect x="0" y="${height * 0.71}" width="${width}" height="${height * 0.29}" fill="url(#${p}lakeGrad)"/>
      <line x1="0" y1="${height * 0.71}" x2="${width}" y2="${height * 0.71}" stroke="#0369a1" stroke-width="2"/>

      <!-- Oy aks etishi va suv chayqalishi (Moon Water Ripple Reflections) -->
      <g stroke="#fef08a" stroke-width="2" opacity="0.6" stroke-linecap="round">
        <line x1="${width * 0.78}" y1="${height * 0.75}" x2="${width * 0.82}" y2="${height * 0.75}">
          <animate attributeName="x1" values="${width * 0.78}; ${width * 0.76}; ${width * 0.78}" dur="2.4s" repeatCount="indefinite"/>
        </line>
        <line x1="${width * 0.77}" y1="${height * 0.79}" x2="${width * 0.83}" y2="${height * 0.79}">
          <animate attributeName="x2" values="${width * 0.83}; ${width * 0.85}; ${width * 0.83}" dur="3.1s" repeatCount="indefinite"/>
        </line>
        <line x1="${width * 0.75}" y1="${height * 0.84}" x2="${width * 0.85}" y2="${height * 0.84}"/>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

export function drawBattlefieldBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `btl_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-battlefield">
      <defs>
        <!-- Fiery Apocalyptic Storm Sky -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#180404"/>
          <stop offset="35%" stop-color="#450a0a"/>
          <stop offset="70%" stop-color="#991b1b"/>
          <stop offset="92%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>

        <!-- Magma Fissure Glow -->
        <linearGradient id="${p}magma" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>

        <!-- Brazier Fire Gradient -->
        <linearGradient id="${p}fire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#dc2626"/>
          <stop offset="40%" stop-color="#f97316"/>
          <stop offset="85%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
      </defs>

      <!-- 1. Olovli qizil-qora osmon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}sky)"/>

      <!-- 2. CHAQMOG'I CHAQISHI (Occasional Battlefield Lightning Flash — Micro-motion) -->
      <path d="M ${width * 0.62},0 L ${width * 0.64},90 L ${width * 0.61},110 L ${width * 0.66},210" stroke="#fef08a" stroke-width="3" fill="none" opacity="0">
        <animate attributeName="opacity" values="0; 0; 0.95; 0.2; 0.85; 0; 0" dur="6.5s" repeatCount="indefinite"/>
      </path>

      <!-- 3. KO'TARILAYOTGAN QORA JANG TUTUNLARI (Billowing Battle Smoke Clouds) -->
      <g opacity="0.6">
        <!-- Chap tutun oqimi -->
        <ellipse cx="260" cy="180" rx="190" ry="75" fill="#18181b">
          <animate attributeName="cy" values="180; 140; 180" dur="6s" repeatCount="indefinite"/>
          <animate attributeName="rx" values="190; 220; 190" dur="6s" repeatCount="indefinite"/>
        </ellipse>
        <!-- O'ng tutun oqimi -->
        <ellipse cx="860" cy="160" rx="240" ry="85" fill="#09090b">
          <animate attributeName="cy" values="160; 125; 160" dur="7.5s" repeatCount="indefinite"/>
          <animate attributeName="rx" values="240; 270; 240" dur="7.5s" repeatCount="indefinite"/>
        </ellipse>
      </g>

      <!-- 4. UZOQDAGI YONAYOTGAN QAL'A SILUETI (Burning Citadel on Horizon) -->
      <g fill="#1c1917" opacity="0.85">
        <polygon points="${width * 0.42},${height * 0.65} ${width * 0.45},${height * 0.46} ${width * 0.48},${height * 0.46} ${width * 0.49},${height * 0.42} ${width * 0.51},${height * 0.42} ${width * 0.52},${height * 0.46} ${width * 0.55},${height * 0.46} ${width * 0.58},${height * 0.65}"/>
        <!-- Minora ustidagi yong'in shulasi -->
        <circle cx="${width * 0.5}" cy="${height * 0.42}" r="14" fill="#f97316" opacity="0.6">
          <animate attributeName="opacity" values="0.4; 0.85; 0.4" dur="1.5s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 5. QALQIQ VA KUYGAN JANG MAYDONI POLI (Scorched Earth with Magma Cracks) -->
      <rect x="0" y="${height * 0.65}" width="${width}" height="${height * 0.35}" fill="#29160e"/>
      <path d="M0,${height * 0.65} Q${width * 0.25},${height * 0.61} ${width * 0.5},${height * 0.66} T${width},${height * 0.62} L${width},${height} L0,${height} Z" fill="#1c0f0a"/>

      <!-- Magma yoriqlari (Pulsating Volcanic Cracks) -->
      <path d="M 140,${height * 0.78} L 260,${height * 0.84} L 340,${height * 0.81} L 460,${height * 0.89} L 520,${height * 0.85}" stroke="url(#${p}magma)" stroke-width="3" fill="none" opacity="0.85">
        <animate attributeName="stroke-width" values="2.5; 4.5; 2.5" dur="2.4s" repeatCount="indefinite"/>
      </path>
      <path d="M ${width - 450},${height * 0.82} L ${width - 320},${height * 0.77} L ${width - 210},${height * 0.85} L ${width - 100},${height * 0.8}" stroke="url(#${p}magma)" stroke-width="3" fill="none" opacity="0.85">
        <animate attributeName="stroke-width" values="3; 5; 3" dur="2.8s" repeatCount="indefinite"/>
      </path>

      <!-- 6. HARBIY OLOVLI MASH'ALLAR / BRAZIERLAR (Blazing War Torches & Dancing Flames) -->
      <!-- Chap brazier -->
      <g transform="translate(180, ${height * 0.63})">
        <polygon points="-8,45 8,45 5,0 -5,0" fill="#451a03" stroke="#1c0a02" stroke-width="2"/>
        <path d="M-22,0 L22,0 L16,-18 L-16,-18 Z" fill="#292524" stroke="#78716c" stroke-width="2"/>
        <!-- Olov tillari (Dancing Flame) -->
        <g>
          <path d="M-14,-18 Q-20,-48 0,-65 Q20,-48 14,-18 Z" fill="url(#${p}fire)"/>
          <path d="M-8,-18 Q-12,-42 0,-52 Q12,-42 8,-18 Z" fill="#ffffff" opacity="0.9"/>
          <animateTransform attributeName="transform" type="scale" values="1 1; 0.9 1.15; 1 1" dur="0.8s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- O'ng brazier -->
      <g transform="translate(${width - 180}, ${height * 0.62})">
        <polygon points="-8,45 8,45 5,0 -5,0" fill="#451a03" stroke="#1c0a02" stroke-width="2"/>
        <path d="M-22,0 L22,0 L16,-18 L-16,-18 Z" fill="#292524" stroke="#78716c" stroke-width="2"/>
        <g>
          <path d="M-14,-18 Q-20,-48 0,-65 Q20,-48 14,-18 Z" fill="url(#${p}fire)"/>
          <path d="M-8,-18 Q-12,-42 0,-52 Q12,-42 8,-18 Z" fill="#ffffff" opacity="0.9"/>
          <animateTransform attributeName="transform" type="scale" values="1 1; 1.1 0.92; 1 1" dur="0.9s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- 7. YUQORIGA O'RLAYOTGAN OLOV UCHQUNLARI (Over 20 Rising Animated Sparks/Embers) -->
      <g fill="#fde047">
        <circle cx="170" cy="${height * 0.6}" r="3">
          <animate attributeName="cy" values="${height * 0.6}; ${height * 0.25}" dur="2.8s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="170; 150; 180; 160" dur="2.8s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0.2; 0" dur="2.8s" repeatCount="indefinite"/>
        </circle>
        <circle cx="190" cy="${height * 0.58}" r="2.2" fill="#f97316">
          <animate attributeName="cy" values="${height * 0.58}; ${height * 0.2}" dur="3.4s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="190; 215; 195; 220" dur="3.4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0.3; 0" dur="3.4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="${width - 175}" cy="${height * 0.6}" r="2.8">
          <animate attributeName="cy" values="${height * 0.6}; ${height * 0.22}" dur="3.1s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="${width - 175}; ${width - 150}; ${width - 185}" dur="3.1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0.2; 0" dur="3.1s" repeatCount="indefinite"/>
        </circle>
        <circle cx="${width - 190}" cy="${height * 0.57}" r="2" fill="#f97316">
          <animate attributeName="cy" values="${height * 0.57}; ${height * 0.18}" dur="3.8s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0.2; 0" dur="3.8s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 8. JANG RELIKVIYALARI (Shattered War Shield & Embedded Flaming Arrow) -->
      <!-- Yerga qadalgan qizil jangovar bayroq va nayza -->
      <g transform="translate(320, ${height * 0.72})">
        <line x1="0" y1="20" x2="-25" y2="-75" stroke="#78350f" stroke-width="4.5"/>
        <polygon points="-25,-75 -15,-65 -45,-55" fill="#dc2626"/>
        <animateTransform attributeName="transform" type="rotate" values="0 0 20; 2 0 20; 0 0 20" dur="2.5s" repeatCount="indefinite"/>
      </g>
      <!-- Botiq ritsar qalqoni -->
      <g transform="translate(${width * 0.68}, ${height * 0.82})">
        <ellipse cx="0" cy="0" rx="28" ry="16" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
        <line x1="-15" y1="0" x2="15" y2="0" stroke="#f59e0b" stroke-width="3"/>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

export function drawLaboratoryBg(ctx: DrawContext, width: number, height: number) {
  drawQuantumLabBg(ctx, width, height);
}

export function drawRoomBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `rom_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-room">
      <defs>
        <!-- Victorian Damask Wallpaper Gradient -->
        <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#451a03"/>
          <stop offset="65%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#29160e"/>
        </linearGradient>

        <!-- Polished Parquet Wood Floor -->
        <linearGradient id="${p}parquet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="40%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Kamin Olovi & Issiqlik nuri -->
        <radialGradient id="${p}hearthGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="40%" stop-color="#ea580c" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="${p}fire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#dc2626"/>
          <stop offset="45%" stop-color="#f97316"/>
          <stop offset="85%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>

        <!-- Ornate Rug Gradient -->
        <linearGradient id="${p}rug" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#881337"/>
          <stop offset="50%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>
      </defs>

      <!-- 1. Devor paneli va klassik fon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.72}" fill="url(#${p}wall)"/>
      <!-- Devor relyefli yog'och karnizi (Dado Rail) -->
      <rect x="0" y="${height * 0.44}" width="${width}" height="14" fill="#29160e" stroke="#1c0a02" stroke-width="1.5"/>
      <rect x="0" y="${height * 0.44 + 4}" width="${width}" height="3" fill="#ca8a04" opacity="0.65"/>

      <!-- 2. KATTA KAMARLI DERAZA (Yulduzli va qorli tun manzarasi) -->
      <g transform="translate(80, 50)">
        <!-- Oyna ortidagi tungi osmon -->
        <rect x="0" y="20" width="190" height="230" fill="#030712"/>
        <path d="M0,20 Q95,-25 190,20 Z" fill="#030712"/>
        <!-- To'lin oy va yulduzlar -->
        <circle cx="140" cy="55" r="24" fill="#fef08a" opacity="0.95"/>
        <circle cx="45" cy="60" r="2" fill="#ffffff"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite"/></circle>
        <circle cx="95" cy="85" r="2.5" fill="#fde047"><animate attributeName="opacity" values="0.2;1;0.2" dur="3.2s" repeatCount="indefinite"/></circle>
        <circle cx="160" cy="115" r="1.8" fill="#ffffff"><animate attributeName="opacity" values="0.4;1;0.4" dur="2.1s" repeatCount="indefinite"/></circle>
        <!-- Deraza ramkasi -->
        <rect x="0" y="20" width="190" height="230" fill="none" stroke="#29160e" stroke-width="10"/>
        <path d="M0,20 Q95,-25 190,20" fill="none" stroke="#29160e" stroke-width="10"/>
        <line x1="95" y1="0" x2="95" y2="250" stroke="#29160e" stroke-width="6"/>
        <line x1="0" y1="130" x2="190" y2="130" stroke="#29160e" stroke-width="6"/>
        <!-- Zangori baxmal parda -->
        <path d="M-15,10 Q35,80 15,250 L-15,250 Z" fill="#065f46" stroke="#022c22" stroke-width="2"/>
        <path d="M205,10 Q155,80 175,250 L205,250 Z" fill="#065f46" stroke="#022c22" stroke-width="2"/>
      </g>

      <!-- 3. KATTA KLASSIK KAMIN VA OLOV (Grand Fireplace with Roaring Animated Fire) -->
      <g transform="translate(${width * 0.45}, ${height * 0.28})">
        <!-- Kamin tosh portali -->
        <rect x="-140" y="0" width="280" height="315" rx="6" fill="#334155" stroke="#1e293b" stroke-width="3"/>
        <rect x="-160" y="-18" width="320" height="24" rx="4" fill="#1e293b" stroke="#ca8a04" stroke-width="2"/>
        <!-- Kamin ichki o'chog'i -->
        <path d="M-95,65 Q0,40 95,65 L95,315 L-95,315 Z" fill="#0a0502"/>
        <!-- Kamin ustidagi g'ishtlar -->
        <path d="M-85,85 H85 M-85,115 H85 M-85,145 H85" stroke="#475569" stroke-width="1.5" opacity="0.45"/>

        <!-- Kamin olovi issiqlik shulasi (Pulsing Fire Glow) -->
        <ellipse cx="0" cy="245" rx="130" ry="85" fill="url(#${p}hearthGlow)">
          <animate attributeName="rx" values="120; 145; 120" dur="0.9s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.7; 1; 0.7" dur="0.9s" repeatCount="indefinite"/>
        </ellipse>

        <!-- Yonayotgan qora yog'och o'tinlar -->
        <ellipse cx="0" cy="275" rx="55" ry="14" fill="#1c0a02" stroke="#451a03" stroke-width="2"/>
        <line x1="-45" y1="280" x2="45" y2="265" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>

        <!-- JONLI RAQS TUSHUVCHI KAMIN OLOVLARI (Multi-layered Dancing Fire) -->
        <g>
          <!-- Tashqi qizil-olov alanga -->
          <path d="M-42,275 Q-65,190 0,140 Q65,190 42,275 Z" fill="url(#${p}fire)"/>
          <!-- O'rta sariq olov -->
          <path d="M-28,275 Q-40,210 0,175 Q40,210 28,275 Z" fill="#fde047"/>
          <!-- Ichki oq yadro -->
          <path d="M-14,275 Q-18,235 0,210 Q18,235 14,275 Z" fill="#ffffff"/>
          <animateTransform attributeName="transform" type="scale" values="1 1; 0.94 1.12; 1.05 0.96; 1 1" dur="0.75s" repeatCount="indefinite"/>
        </g>

        <!-- Kamin uchqunlari (Sparks rising up the chimney) -->
        <circle cx="-15" cy="180" r="2.5" fill="#fde047">
          <animate attributeName="cy" values="180; 70" dur="1.8s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="-15; -30; -10" dur="1.8s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0.2; 0" dur="1.8s" repeatCount="indefinite"/>
        </circle>
        <circle cx="18" cy="170" r="2" fill="#f97316">
          <animate attributeName="cy" values="170; 60" dur="2.1s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1; 0.3; 0" dur="2.1s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 4. QADIMGI DEVOR SOATI VA TEBRANUVCHI MAYATNIK (Grandfather Clock with Swinging Pendulum) -->
      <g transform="translate(${width - 160}, 90)">
        <!-- Soat yog'och korpusi -->
        <rect x="-35" y="0" width="70" height="290" rx="6" fill="#3b1d08" stroke="#1c0a02" stroke-width="3"/>
        <polygon points="-40,0 40,0 0,-25" fill="#54250a" stroke="#ca8a04" stroke-width="1.5"/>
        <!-- Soat siferblati -->
        <circle cx="0" cy="45" r="28" fill="#fef3c7" stroke="#ca8a04" stroke-width="3"/>
        <circle cx="0" cy="45" r="2" fill="#000000"/>
        <line x1="0" y1="45" x2="12" y2="35" stroke="#000000" stroke-width="2"/>
        <line x1="0" y1="45" x2="-8" y2="45" stroke="#000000" stroke-width="2.5"/>
        <!-- Soat oynaviy eshigi va tebranuvchi jez mayatnik (Swinging Pendulum) -->
        <rect x="-22" y="90" width="44" height="180" rx="3" fill="#1c0a02" stroke="#78350f" stroke-width="2"/>
        <g transform="translate(0, 95)">
          <g>
            <line x1="0" y1="0" x2="0" y2="135" stroke="#facc15" stroke-width="3"/>
            <circle cx="0" cy="135" r="14" fill="#eab308" stroke="#ca8a04" stroke-width="2.5"/>
            <!-- Mayatnikning mayin chap-o'ng tebranishi (Pendulum Swing) -->
            <animateTransform attributeName="transform" type="rotate" values="-10 0 0; 10 0 0; -10 0 0" dur="2s" repeatCount="indefinite"/>
          </g>
        </g>
      </g>

      <!-- 5. POL VA HASARATLI PERS GILAMI (Polished Parquet Floor & Royal Persian Carpet) -->
      <rect x="0" y="${height * 0.72}" width="${width}" height="${height * 0.28}" fill="url(#${p}parquet)"/>
      <line x1="0" y1="${height * 0.72}" x2="${width}" y2="${height * 0.72}" stroke="#1c0a02" stroke-width="5"/>
      <!-- Parket chiziqlari -->
      <line x1="${width * 0.2}" y1="${height * 0.72}" x2="${width * 0.15}" y2="${height}" stroke="#451a03" stroke-width="2" opacity="0.65"/>
      <line x1="${width * 0.8}" y1="${height * 0.72}" x2="${width * 0.85}" y2="${height}" stroke="#451a03" stroke-width="2" opacity="0.65"/>

      <!-- Markazdagi hashamatli qizil naqshli gilam -->
      <ellipse cx="${width * 0.5}" cy="${height * 0.87}" rx="380" ry="75" fill="url(#${p}rug)" stroke="#ca8a04" stroke-width="4"/>
      <ellipse cx="${width * 0.5}" cy="${height * 0.87}" rx="330" ry="60" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="8 6"/>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ── 1. CHUQUR FAZO (DEEP SPACE & NEBULA — FAZOGIR & KIBORG UCHUN) ──
export function drawDeepSpaceBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `spc_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-deep-space">
      <defs>
        <!-- Ko'p rangli kosmik tumanlik (Cosmic Nebula) -->
        <radialGradient id="${p}nebula1" cx="65%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#9333ea" stop-opacity="0.75"/>
          <stop offset="40%" stop-color="#3b82f6" stop-opacity="0.45"/>
          <stop offset="75%" stop-color="#06b6d4" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${p}nebula2" cx="25%" cy="60%" r="45%">
          <stop offset="0%" stop-color="#ec4899" stop-opacity="0.5"/>
          <stop offset="50%" stop-color="#8b5cf6" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
        </radialGradient>

        <!-- Yer sayyorasi gradienti -->
        <linearGradient id="${p}earth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="35%" stop-color="#0284c7"/>
          <stop offset="70%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Saturn sayyorasi gradienti -->
        <linearGradient id="${p}saturn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
      </defs>

      <!-- 1. Fazo tubsiz qorong'uligi -->
      <rect x="0" y="0" width="${width}" height="${height}" fill="#020617"/>

      <!-- 2. Pulsatsiyalanuvchi rangdor tumanliklar (Pulsing Cosmic Nebulae) -->
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${p}nebula1)">
        <animate attributeName="opacity" values="0.75; 1; 0.75" dur="7s" repeatCount="indefinite"/>
      </rect>
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${p}nebula2)">
        <animate attributeName="opacity" values="0.6; 0.9; 0.6" dur="9s" repeatCount="indefinite"/>
      </rect>

      <!-- 3. CHAQNOQ YULDUZLAR VA METEORIT (Constellations & Comet) -->
      <g fill="#ffffff">
        <circle cx="90" cy="70" r="1.5"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.1s" repeatCount="indefinite"/></circle>
        <circle cx="210" cy="110" r="2.2" fill="#fde047"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" repeatCount="indefinite"/></circle>
        <circle cx="340" cy="50" r="1.8"><animate attributeName="opacity" values="0.1;0.9;0.1" dur="3.4s" repeatCount="indefinite"/></circle>
        <circle cx="510" cy="90" r="2.5" fill="#38bdf8"><animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite"/></circle>
        <circle cx="670" cy="60" r="1.5"><animate attributeName="opacity" values="0.2;1;0.2" dur="3.9s" repeatCount="indefinite"/></circle>
        <circle cx="850" cy="120" r="2" fill="#f472b6"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.7s" repeatCount="indefinite"/></circle>
        <circle cx="990" cy="40" r="1.8" fill="#fde047"><animate attributeName="opacity" values="0.1;1;0.1" dur="3.1s" repeatCount="indefinite"/></circle>
        <circle cx="1120" cy="95" r="2.2"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" repeatCount="indefinite"/></circle>

        <!-- Katta porlovchi to'rt qirrali yulduz (Cross Star) -->
        <g transform="translate(180, 160)" stroke="#ffffff" stroke-width="1.5">
          <line x1="-8" y1="0" x2="8" y2="0"/>
          <line x1="0" y1="-8" x2="0" y2="8"/>
          <circle cx="0" cy="0" r="3" fill="#ffffff"/>
          <animate attributeName="opacity" values="0.3; 1; 0.3" dur="2.6s" repeatCount="indefinite"/>
        </g>
      </g>

      <!-- UCHUVCHI KOSMIK METEORIT (Shooting Comet with blazing dust trail) -->
      <g opacity="0">
        <line x1="220" y1="30" x2="100" y2="120" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="100" y1="120" x2="40" y2="165" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
        <circle cx="40" cy="165" r="4.5" fill="#ffffff"/>
        <animate attributeName="opacity" values="0; 0; 1; 0; 0" dur="8s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="-50 -40; 80 60; 80 60" dur="8s" repeatCount="indefinite"/>
      </g>

      <!-- 4. UZOQDAGI XALQALI SATURN SAYYORASI (Ringed Planet Saturn) -->
      <g transform="translate(160, ${height * 0.28})">
        <!-- Sayyora shari -->
        <circle cx="0" cy="0" r="34" fill="url(#${p}saturn)"/>
        <!-- 3D qiya xalqalar (Tilted Rings) -->
        <ellipse cx="0" cy="0" rx="64" ry="14" fill="none" stroke="#fde047" stroke-width="6" opacity="0.8" transform="rotate(-22)"/>
        <ellipse cx="0" cy="0" rx="72" ry="16" fill="none" stroke="#f59e0b" stroke-width="2.5" opacity="0.6" transform="rotate(-22)"/>
      </g>

      <!-- 5. ULKAN MOVIY YER SAYYORASI VA ATMOSFERA (Majestic Glowing Earth) -->
      <g transform="translate(${width * 0.78}, ${height * 0.28})">
        <!-- Sayyora shari -->
        <circle cx="0" cy="0" r="95" fill="url(#${p}earth)"/>
        <!-- Atmosfera nurlanishi aulasi -->
        <circle cx="0" cy="0" r="99" fill="none" stroke="#38bdf8" stroke-width="4" opacity="0.75">
          <animate attributeName="opacity" values="0.5; 0.9; 0.5" dur="4.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="105" fill="none" stroke="#0ea5e9" stroke-width="2" opacity="0.35"/>

        <!-- Yashil qit'alar (Continents) -->
        <path d="M -35,-45 Q -15,-20 -25,15 Q -45,40 -60,15 Z" fill="#22c55e" opacity="0.65"/>
        <path d="M 15,-25 Q 40,-15 35,30 Q 15,50 8,15 Z" fill="#22c55e" opacity="0.65"/>
        <path d="M -15,50 Q 10,65 30,55 Q 10,75 -10,70 Z" fill="#15803d" opacity="0.6"/>

        <!-- Oq aylanuvchi bulut qatlamlari (Drifting Cloud Layers — Micro-motion) -->
        <g opacity="0.55">
          <path d="M -70,-15 Q -25,-35 45,-20 Q 15,0 -45,12 Z" fill="#ffffff">
            <animateTransform attributeName="transform" type="translate" values="-10 0; 10 0; -10 0" dur="14s" repeatCount="indefinite"/>
          </path>
        </g>
      </g>

      <!-- 6. ORBITADA SUZUVCHI KOSMIK STANSIYA / SPUTNIK (Orbiting Satellite — Micro-motion) -->
      <g transform="translate(${width * 0.42}, ${height * 0.18})">
        <animateTransform attributeName="transform" type="translate" values="0,0; 50,-15; 0,0" dur="16s" repeatCount="indefinite"/>
        <!-- Markaziy modul -->
        <rect x="-10" y="-8" width="20" height="16" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="3" fill="#38bdf8"/>
        <!-- Quyosh panellari (Moviy fotoelementlar) -->
        <line x1="-38" y1="0" x2="-10" y2="0" stroke="#334155" stroke-width="2"/>
        <rect x="-42" y="-12" width="16" height="24" rx="2" fill="#0284c7" stroke="#38bdf8" stroke-width="1"/>
        <line x1="10" y1="0" x2="38" y2="0" stroke="#334155" stroke-width="2"/>
        <rect x="26" y="-12" width="16" height="24" rx="2" fill="#0284c7" stroke="#38bdf8" stroke-width="1"/>
        <!-- Miltillovchi qizil diod -->
        <circle cx="0" cy="-8" r="2" fill="#ef4444">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="0.9s" repeatCount="indefinite"/>
        </circle>
      </g>

      <!-- 7. OY/KOSMIK MODUL RELEFI (MOON SURFACE WITH CRATERS) -->
      <ellipse cx="${width * 0.5}" cy="${height * 0.94}" rx="${width * 0.58}" ry="${height * 0.24}" fill="#1e293b" stroke="#334155" stroke-width="3"/>
      <!-- Kraterlar -->
      <ellipse cx="240" cy="${height * 0.88}" rx="55" ry="18" fill="#0f172a" stroke="#334155" stroke-width="2"/>
      <ellipse cx="760" cy="${height * 0.90}" rx="80" ry="26" fill="#0f172a" stroke="#334155" stroke-width="2"/>
      <ellipse cx="480" cy="${height * 0.95}" rx="38" ry="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ── 2. YOVVOYI G'ARB (WILD WEST CANYON — KOVBOY UCHUN) ─────────────
export function drawWildWestBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `ww_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-wild-west">
      <defs>
        <!-- Jazirama quyosh botishi osmoni -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b0764"/>
          <stop offset="30%" stop-color="#7c2d12"/>
          <stop offset="60%" stop-color="#c2410c"/>
          <stop offset="85%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>

        <!-- Kanyon qizil qoyalari gradienti -->
        <linearGradient id="${p}mesa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9a3412"/>
          <stop offset="50%" stop-color="#7c2d12"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Quyosh issiqlik shulasi -->
        <radialGradient id="${p}sunAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
          <stop offset="35%" stop-color="#fef08a" stop-opacity="0.9"/>
          <stop offset="70%" stop-color="#f97316" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Qizil-oltin shafaq osmoni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}sky)"/>

      <!-- 2. ULKAN CHO'L QUYOSHI VA ISSIQLIK TEBRANISHI (Pulsing Blazing Sun) -->
      <g transform="translate(${width * 0.65}, ${height * 0.40})">
        <circle cx="0" cy="0" r="110" fill="url(#${p}sunAura)">
          <animate attributeName="r" values="100; 120; 100" dur="3.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.8; 1; 0.8" dur="3.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="55" fill="#fef08a"/>
      </g>

      <!-- OSMONDA DOIRAVIY UCHUVCHI BURGUT SILUETI (Soaring Eagle — Micro-motion) -->
      <g transform="translate(${width * 0.35}, ${height * 0.20})">
        <animateTransform attributeName="transform" type="translate" values="0,0; 60,-20; 120,5; 50,20; 0,0" dur="11s" repeatCount="indefinite"/>
        <!-- Qanotlar va tana -->
        <path d="M-22,-4 Q-12,-12 0,0 Q12,-12 22,-4 Q10,4 0,2 Q-10,4 -22,-4 Z" fill="#291002"/>
        <circle cx="0" cy="-2" r="2.5" fill="#291002"/>
      </g>

      <!-- 3. GIGANT STRATIFIKATSIYALI QOYALAR (MONUMENT VALLEY MESAS) -->
      <!-- Uzoqdagi qizil qoyalar (Tier 1) -->
      <polygon points="0,${height * 0.68} 60,${height * 0.46} 220,${height * 0.46} 280,${height * 0.68}" fill="url(#${p}mesa)" opacity="0.65"/>
      <polygon points="360,${height * 0.68} 440,${height * 0.38} 680,${height * 0.38} 760,${height * 0.68}" fill="url(#${p}mesa)" opacity="0.75"/>
      <polygon points="${width - 320},${height * 0.68} ${width - 250},${height * 0.48} ${width - 90},${height * 0.48} ${width},${height * 0.68}" fill="url(#${p}mesa)" opacity="0.65"/>

      <!-- Qoya qatlamlari gorizontal chiziqlari (Rock strata) -->
      <line x1="440" y1="${height * 0.48}" x2="680" y2="${height * 0.48}" stroke="#451a03" stroke-width="2" opacity="0.6"/>
      <line x1="440" y1="${height * 0.58}" x2="680" y2="${height * 0.58}" stroke="#451a03" stroke-width="2" opacity="0.6"/>

      <!-- 4. QUMLI KANYON MAYDONI VA TO'G'ONLAR (CANYON DIRT TRAILS) -->
      <rect x="0" y="${height * 0.65}" width="${width}" height="${height * 0.35}" fill="#b45309"/>
      <rect x="0" y="${height * 0.74}" width="${width}" height="${height * 0.26}" fill="#78350f"/>

      <!-- 5. BAHAYBAT SAGUARO KAKTUSLARI (GIANT SAGUARO CACTI) -->
      <!-- Chap katta kaktus -->
      <g transform="translate(130, ${height * 0.45})" fill="#14532d" stroke="#052e16" stroke-width="2.5">
        <rect x="-10" y="0" width="20" height="150" rx="10"/>
        <!-- Chap shox -->
        <path d="M -10,55 L -36,55 L -36,20 L -22,20 L -22,42 L -10,42 Z"/>
        <!-- O'ng shox -->
        <path d="M 10,75 L 38,75 L 38,35 L 25,35 L 25,62 L 10,62 Z"/>
        <!-- Sariq gul -->
        <circle cx="-29" cy="18" r="4" fill="#facc15" stroke="none"/>
        <circle cx="31.5" cy="33" r="4" fill="#facc15" stroke="none"/>
      </g>

      <!-- O'ng kaktus -->
      <g transform="translate(${width - 130}, ${height * 0.48})" fill="#14532d" stroke="#052e16" stroke-width="2.5">
        <rect x="-8" y="0" width="16" height="130" rx="8"/>
        <path d="M 8,50 L 30,50 L 30,22 L 20,22 L 20,40 L 8,40 Z"/>
      </g>

      <!-- 6. QADIMGI YOG'OCH PEREVAL PANJARASI VA G'ILDIRAK (WAGON WHEEL & FENCE) -->
      <g transform="translate(260, ${height * 0.68})">
        <!-- Yog'och panjara to'sinlari -->
        <line x1="0" y1="15" x2="160" y2="15" stroke="#451a03" stroke-width="4"/>
        <line x1="0" y1="35" x2="160" y2="35" stroke="#451a03" stroke-width="4"/>
        <rect x="20" y="0" width="10" height="55" fill="#451a03"/>
        <rect x="130" y="0" width="10" height="55" fill="#451a03"/>

        <!-- Suyab qo'yilgan yog'och arava g'ildiragi (Wagon Wheel) -->
        <g transform="translate(75, 30)">
          <circle cx="0" cy="0" r="24" fill="none" stroke="#291002" stroke-width="4"/>
          <circle cx="0" cy="0" r="6" fill="#451a03" stroke="#291002" stroke-width="2"/>
          <!-- 6 ta spitsa chiziqlari -->
          <line x1="0" y1="-24" x2="0" y2="24" stroke="#291002" stroke-width="2.5"/>
          <line x1="-21" y1="-12" x2="21" y2="12" stroke="#291002" stroke-width="2.5"/>
          <line x1="-21" y1="12" x2="21" y2="-12" stroke="#291002" stroke-width="2.5"/>
        </g>
      </g>

      <!-- 7. DUMALAB YURUVCHI DASHT G'UMBAGI (BOUNCING TUMBLEWEED — Micro-motion) -->
      <g opacity="0.85">
        <g>
          <animateTransform attributeName="transform" type="translate" values="-100,${height * 0.86}; ${width + 100},${height * 0.86}" dur="9s" repeatCount="indefinite"/>
          <circle cx="0" cy="0" r="22" fill="none" stroke="#78350f" stroke-width="2.5" stroke-dasharray="6,4">
            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="0" r="14" fill="none" stroke="#9a3412" stroke-width="2" stroke-dasharray="4,4">
            <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
        </g>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ── 3. QADIMGI MISR PIRAMIDALARI (PYRAMIDS DESERT — MUMMY UCHUN) ───
export function drawPyramidDesertBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `pyr_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-pyramid-desert">
      <defs>
        <!-- Lapis lazuli sahro tungi osmoni -->
        <linearGradient id="${p}night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#02040d"/>
          <stop offset="40%" stop-color="#091429"/>
          <stop offset="75%" stop-color="#14213d"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Oltin piramida quyosh/oy yorug' tomoni -->
        <linearGradient id="${p}pyrLit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>

        <!-- Piramida qorong'i soya tomoni -->
        <linearGradient id="${p}pyrShadow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="60%" stop-color="#451a03"/>
          <stop offset="100%" stop-color="#1c0a02"/>
        </linearGradient>

        <!-- Ehrom cho'qqisi oltin nuri aulasi -->
        <radialGradient id="${p}apexGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
          <stop offset="35%" stop-color="#fde047" stop-opacity="0.8"/>
          <stop offset="70%" stop-color="#ca8a04" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Tungi sahro osmoni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.65}" fill="url(#${p}night)"/>

      <!-- Somon Yo'li galaktika tasmasi (Milky Way Ribbon) -->
      <ellipse cx="${width * 0.45}" cy="${height * 0.22}" rx="${width * 0.45}" ry="60" fill="#38bdf8" opacity="0.08" transform="rotate(-18 ${width * 0.45} ${height * 0.22})"/>

      <!-- 2. PORLOQ HILOL OY VA CHAQNOQ YULDUZLAR (Moon & Stars) -->
      <g transform="translate(${width * 0.82}, ${height * 0.18})">
        <circle cx="0" cy="0" r="50" fill="url(#${p}apexGlow)">
          <animate attributeName="opacity" values="0.75; 1; 0.75" dur="3s" repeatCount="indefinite"/>
        </circle>
        <circle cx="0" cy="0" r="30" fill="#fef08a"/>
        <circle cx="8" cy="-5" r="26" fill="#091429"/>
      </g>

      <g fill="#ffffff">
        <circle cx="120" cy="60" r="1.5"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.3s" repeatCount="indefinite"/></circle>
        <circle cx="280" cy="95" r="2.2" fill="#fde047"><animate attributeName="opacity" values="0.3;1;0.3" dur="3.1s" repeatCount="indefinite"/></circle>
        <circle cx="480" cy="45" r="1.8"><animate attributeName="opacity" values="0.1;1;0.1" dur="2.6s" repeatCount="indefinite"/></circle>
        <circle cx="670" cy="80" r="2" fill="#fef08a"><animate attributeName="opacity" values="0.4;1;0.4" dur="3.4s" repeatCount="indefinite"/></circle>
        <circle cx="980" cy="65" r="1.5"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.8s" repeatCount="indefinite"/></circle>
      </g>

      <!-- UCHUVCHI METEORIT CHIZIG'I (Shooting Star Meteor) -->
      <g opacity="0">
        <line x1="500" y1="20" x2="420" y2="80" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="420" cy="80" r="3" fill="#ffffff"/>
        <animate attributeName="opacity" values="0; 0; 1; 0; 0" dur="6.5s" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="translate" values="-40 -20; 60 50; 60 50" dur="6.5s" repeatCount="indefinite"/>
      </g>

      <!-- 3. BUYUK GIZA PIRAMIDASI (GREAT PYRAMID WITH MYSTICAL APEX) -->
      <!-- Katta markaziy ehrom -->
      <g transform="translate(${width * 0.45}, ${height * 0.22})">
        <!-- Oltin tomoni -->
        <polygon points="0,0 -190,270 0,270" fill="url(#${p}pyrLit)"/>
        <!-- Soya tushgan tomoni -->
        <polygon points="0,0 0,270 170,270" fill="url(#${p}pyrShadow)"/>

        <!-- Tosh qatlamlari pillapoyasi (Stepped limestone courses) -->
        <line x1="-40" y1="60" x2="35" y2="60" stroke="#ca8a04" stroke-width="1.5"/>
        <line x1="-90" y1="130" x2="80" y2="130" stroke="#ca8a04" stroke-width="1.5"/>
        <line x1="-140" y1="200" x2="125" y2="200" stroke="#ca8a04" stroke-width="1.5"/>

        <!-- PORLOQ ELEKTRUM OLTIN CHO'QQI (MYSTICAL GLOWING PYRAMIDION — Micro-motion) -->
        <polygon points="0,0 -24,35 22,35" fill="#ffffff">
          <animate attributeName="opacity" values="0.8; 1; 0.8" dur="2.2s" repeatCount="indefinite"/>
        </polygon>
        <circle cx="0" cy="18" r="45" fill="url(#${p}apexGlow)">
          <animate attributeName="r" values="40; 55; 40" dur="2.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.7; 1; 0.7" dur="2.2s" repeatCount="indefinite"/>
        </circle>
        <!-- Sirli vertikal osmonga nur (Mystic Vertical Light Beam) -->
        <polygon points="-6,0 6,0 16,-120 -16,-120" fill="#fde047" opacity="0.3">
          <animate attributeName="opacity" values="0.2; 0.5; 0.2" dur="2.2s" repeatCount="indefinite"/>
        </polygon>
      </g>

      <!-- Kichik ikkinchi piramida (Chapda) -->
      <g transform="translate(${width * 0.18}, ${height * 0.34})">
        <polygon points="0,0 -120,200 0,200" fill="url(#${p}pyrLit)"/>
        <polygon points="0,0 0,200 110,200" fill="url(#${p}pyrShadow)"/>
        <polygon points="0,0 -15,25 14,25" fill="#fef08a"/>
      </g>

      <!-- 4. BUYUK SFENKS HAYKALI SILUETI (THE GREAT SPHINX) -->
      <g transform="translate(${width * 0.74}, ${height * 0.48})" fill="#78350f">
        <!-- Tana va panjalar -->
        <ellipse cx="50" cy="45" rx="70" ry="32"/>
        <rect x="70" y="60" width="45" height="15" rx="6"/>
        <!-- Sfenks boshi va Nemes bosh kiyimi -->
        <circle cx="15" cy="15" r="20"/>
        <path d="M 2,10 L 28,10 L 36,40 L -6,40 Z"/>
        <!-- Firavn soqoli -->
        <rect x="13" y="32" width="6" height="14" fill="#451a03"/>
      </g>

      <!-- 5. SAHRO OLTIN QUM BARXANLARI (DESERT SAND DUNES) -->
      <path d="M 0,${height * 0.60} Q 250,${height * 0.56} 500,${height * 0.64} Q 800,${height * 0.58} ${width},${height * 0.62} L ${width},${height} L 0,${height} Z" fill="#d97706"/>
      <path d="M 0,${height * 0.72} Q 350,${height * 0.66} 750,${height * 0.76} L ${width},${height * 0.72} L ${width},${height} L 0,${height} Z" fill="#b45309"/>

      <!-- Mayin shamolda uchuvchi qum zarralari (Drifting Sand Motes — Micro-motion) -->
      <circle cx="320" cy="${height * 0.78}" r="2.5" fill="#fef08a" opacity="0.8">
        <animate attributeName="cx" values="320; 480; 320" dur="4.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.3; 0.9; 0.3" dur="4.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="680" cy="${height * 0.82}" r="2" fill="#fde047" opacity="0.8">
        <animate attributeName="cx" values="680; 840; 680" dur="5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.2; 0.8; 0.2" dur="5s" repeatCount="indefinite"/>
      </circle>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ── 4. YAPON DOJO IBODATXONASI (DOJO TEMPLE & SAKURA — NINJA & SAMURAI)
export function drawDojoTempleBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `dj_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-dojo-temple">
      <defs>
        <!-- Shafaq osmoni -->
        <linearGradient id="${p}sunset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4c0519"/>
          <stop offset="35%" stop-color="#9f1239"/>
          <stop offset="65%" stop-color="#e11d48"/>
          <stop offset="85%" stop-color="#fb7185"/>
          <stop offset="100%" stop-color="#fed7aa"/>
        </linearGradient>

        <!-- Yapon qizil fonar nuri -->
        <radialGradient id="${p}lantern" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="1"/>
          <stop offset="45%" stop-color="#f43f5e" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="#9f1239" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Shafaq osmoni -->
      <rect x="0" y="0" width="${width}" height="${height * 0.68}" fill="url(#${p}sunset)"/>

      <!-- 2. QIZIL YAPON QUYOSHI (Crimson Sun) -->
      <circle cx="${width * 0.5}" cy="${height * 0.36}" r="82" fill="#be123c" opacity="0.9"/>

      <!-- 3. FUDZI TOG'I VA QORLI CHO'QQI (MOUNT FUJI) -->
      <polygon points="${width * 0.22},${height * 0.68} ${width * 0.5},${height * 0.28} ${width * 0.78},${height * 0.68}" fill="#1e1b4b" opacity="0.65"/>
      <!-- Fudzi qorli cho'qqisi -->
      <polygon points="${width * 0.5},${height * 0.28} ${width * 0.43},${height * 0.38} ${width * 0.57},${height * 0.38}" fill="#ffffff" opacity="0.85"/>

      <!-- 4. QADIMGI PAGODA QASRI (TRADITIONAL JAPANESE PAGODA) -->
      <g transform="translate(110, ${height * 0.20})" fill="#0f172a">
        <!-- Pagoda nayzasi -->
        <line x1="0" y1="10" x2="0" y2="-20" stroke="#facc15" stroke-width="3"/>
        <circle cx="0" cy="-20" r="4" fill="#facc15"/>
        <!-- 3-qavat tomi (Egri yapon kornizi) -->
        <path d="M -45,30 Q 0,18 45,30 L 32,15 Q 0,8 -32,15 Z"/>
        <!-- 2-qavat tomi -->
        <path d="M -70,68 Q 0,55 70,68 L 52,48 Q 0,38 -52,48 Z"/>
        <!-- 1-qavat tomi -->
        <path d="M -95,115 Q 0,98 95,115 L 75,90 Q 0,78 -75,90 Z"/>
        <rect x="-40" y="115" width="80" height="95"/>
        <!-- Oltin deraza nuri -->
        <rect x="-18" y="130" width="36" height="40" fill="#fef08a" opacity="0.8"/>
        <line x1="0" y1="130" x2="0" y2="170" stroke="#0f172a" stroke-width="2"/>
        <line x1="-18" y1="150" x2="18" y2="150" stroke="#0f172a" stroke-width="2"/>
      </g>

      <!-- 5. QIZIL TORII DARVOZASI VA TEBRANUVCHI QOG'OZ FONARLAR (TORII GATE) -->
      <g transform="translate(${width - 240}, ${height * 0.35})" fill="#dc2626" stroke="#991b1b" stroke-width="2.5">
        <!-- Ustunlar -->
        <rect x="-45" y="30" width="14" height="170" rx="3"/>
        <rect x="35" y="30" width="14" height="170" rx="3"/>
        <!-- Qavariq ustki to'sin (Kasagi) -->
        <path d="M -75,30 Q 0,16 75,30 L 68,16 Q 0,2 -68,16 Z"/>
        <!-- O'rta to'sin (Nuki) -->
        <rect x="-58" y="58" width="120" height="12"/>

        <!-- OSILGAN VA MAYIN TEBRANUVCHI QIZIL YAPON FONARI (Swinging Paper Lantern — Micro-motion) -->
        <g transform="translate(0, 58)">
          <animateTransform attributeName="transform" type="rotate" values="-8 0 0; 8 0 0; -8 0 0" dur="3.8s" repeatCount="indefinite"/>
          <line x1="0" y1="0" x2="0" y2="20" stroke="#78350f" stroke-width="2"/>
          <!-- Fonar nuri -->
          <circle cx="0" cy="38" r="45" fill="url(#${p}lantern)">
            <animate attributeName="opacity" values="0.75; 1; 0.75" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <!-- Fonar korpusi -->
          <ellipse cx="0" cy="38" rx="14" ry="20" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
          <line x1="-12" y1="38" x2="12" y2="38" stroke="#fef08a" stroke-width="2"/>
        </g>
      </g>

      <!-- 6. DOJO VERANDASI VA TATAMI YUZASI (DOJO WOODEN FLOOR) -->
      <rect x="0" y="${height * 0.65}" width="${width}" height="${height * 0.35}" fill="#78350f"/>
      <rect x="0" y="${height * 0.72}" width="${width}" height="${height * 0.28}" fill="#451a03"/>
      <!-- Qizil dojo gilam yo'lagi -->
      <polygon points="${width * 0.34},${height * 0.65} ${width * 0.66},${height * 0.65} ${width * 0.76},${height} ${width * 0.24},${height}" fill="#991b1b"/>
      <polygon points="${width * 0.34},${height * 0.65} ${width * 0.66},${height * 0.65} ${width * 0.76},${height} ${width * 0.24},${height}" fill="none" stroke="#facc15" stroke-width="3"/>

      <!-- 7. HAVODA UCHUVCHI SAKURA BARGLARI (FLUTTERING CHERRY BLOSSOM PETALS — Micro-motion) -->
      <g fill="#f472b6" opacity="0.9">
        <path d="M 220,${height * 0.28} Q 228,${height * 0.28 - 9} 234,${height * 0.28} Q 228,${height * 0.28 + 9} 220,${height * 0.28} Z">
          <animateTransform attributeName="transform" type="translate" values="0,0; 90,130; 180,260" dur="5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0; 1; 0" dur="5s" repeatCount="indefinite"/>
        </path>
        <path d="M 380,${height * 0.22} Q 388,${height * 0.22 - 9} 394,${height * 0.22} Q 388,${height * 0.22 + 9} 380,${height * 0.22} Z">
          <animateTransform attributeName="transform" type="translate" values="0,0; 110,150; 220,300" dur="6.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0; 1; 0" dur="6.2s" repeatCount="indefinite"/>
        </path>
        <path d="M 640,${height * 0.25} Q 648,${height * 0.25 - 9} 654,${height * 0.25} Q 648,${height * 0.25 + 9} 640,${height * 0.25} Z">
          <animateTransform attributeName="transform" type="translate" values="0,0; 100,140; 200,280" dur="5.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0; 1; 0" dur="5.5s" repeatCount="indefinite"/>
        </path>
        <path d="M 820,${height * 0.32} Q 828,${height * 0.32 - 9} 834,${height * 0.32} Q 828,${height * 0.32 + 9} 820,${height * 0.32} Z">
          <animateTransform attributeName="transform" type="translate" values="0,0; 80,120; 160,240" dur="4.8s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0; 1; 0" dur="4.8s" repeatCount="indefinite"/>
        </path>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ── 5. SUVOSTI MARJON SAROYI (UNDERWATER CORAL PALACE — SEA KING UCHUN)
export function drawUnderwaterPalaceBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `uw_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-underwater-palace">
      <defs>
        <!-- Chuqur firuza okean tubi -->
        <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7"/>
          <stop offset="40%" stop-color="#0369a1"/>
          <stop offset="75%" stop-color="#075985"/>
          <stop offset="100%" stop-color="#082f49"/>
        </linearGradient>

        <!-- Meduza nurlanishi gradienti -->
        <radialGradient id="${p}jellyGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ec4899" stop-opacity="0.9"/>
          <stop offset="60%" stop-color="#a855f7" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#082f49" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- 1. Chuqur okean suvi -->
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${p}sea)"/>

      <!-- 2. SUV TUBIGA TUSHUVCHI QUYOSH NURLARI (ANIMATED SUNBEAMS / GOD RAYS) -->
      <g opacity="0.25" fill="#bae6fd">
        <polygon points="100,0 240,0 360,${height} 160,${height}">
          <animate attributeName="opacity" values="0.18; 0.32; 0.18" dur="4.5s" repeatCount="indefinite"/>
        </polygon>
        <polygon points="420,0 580,0 720,${height} 500,${height}">
          <animate attributeName="opacity" values="0.25; 0.40; 0.25" dur="3.8s" repeatCount="indefinite"/>
        </polygon>
        <polygon points="780,0 920,0 1100,${height} 880,${height}">
          <animate attributeName="opacity" values="0.20; 0.35; 0.20" dur="5s" repeatCount="indefinite"/>
        </polygon>
      </g>

      <!-- 3. ATLANTIDA SAROYI XAROBALARI VA MARMAR USTUNLAR (SUNKEN RUINS) -->
      <g fill="#0c4a6e" stroke="#0284c7" stroke-width="2.5" opacity="0.8">
        <!-- Chap fluted marmar ustun -->
        <rect x="140" y="${height * 0.26}" width="34" height="${height * 0.52}" rx="4"/>
        <polygon points="128,${height * 0.26} 186,${height * 0.26} 176,${height * 0.21} 138,${height * 0.21}"/>
        <!-- Ustundagi qadimiy yoriqlar -->
        <line x1="155" y1="${height * 0.4}" x2="162" y2="${height * 0.48}" stroke="#0369a1" stroke-width="2"/>

        <!-- O'ng marmar ustun -->
        <rect x="${width - 230}" y="${height * 0.22}" width="36" height="${height * 0.58}" rx="4"/>
        <polygon points="${width - 244},${height * 0.22} ${width - 180},${height * 0.22} ${width - 192},${height * 0.17} ${width - 232},${height * 0.17}"/>
      </g>

      <!-- 4. YORUG' MEDUZA (BIOLUMINESCENT JELLYFISH — Micro-motion) -->
      <g transform="translate(240, ${height * 0.45})">
        <animateTransform attributeName="transform" type="translate" values="0,0; 25,-40; 0,0" dur="6.5s" repeatCount="indefinite"/>
        <!-- Nurlanish -->
        <circle cx="0" cy="0" r="38" fill="url(#${p}jellyGlow)"/>
        <!-- Meduza gumbazi -->
        <path d="M-22,0 Q0,-26 22,0 Q0,4 -22,0 Z" fill="#f472b6" opacity="0.85"/>
        <!-- Tebranuvchi paypaslagichlar (Tentacles) -->
        <path d="M-14,0 Q-18,25 -10,50" stroke="#f472b6" stroke-width="2" fill="none" opacity="0.75"/>
        <path d="M-5,0 Q0,30 -4,55" stroke="#ec4899" stroke-width="2" fill="none" opacity="0.85"/>
        <path d="M5,0 Q0,30 4,55" stroke="#ec4899" stroke-width="2" fill="none" opacity="0.85"/>
        <path d="M14,0 Q18,25 10,50" stroke="#f472b6" stroke-width="2" fill="none" opacity="0.75"/>
      </g>

      <!-- 5. RANG-BARANG BIOLUMINESCENT MARJON BUTALARI (CORAL REEF) -->
      <g transform="translate(0, ${height * 0.68})">
        <!-- Qumli dengiz tubi -->
        <rect x="0" y="0" width="${width}" height="${height * 0.32}" fill="#0f172a"/>

        <!-- Pushti marjon daraxti -->
        <path d="M 60,0 Q 85,-70 115,0 Q 140,-95 170,0 Q 195,-60 220,0 Z" fill="#ec4899" opacity="0.85"/>
        <!-- Zangori dengiz anemonlari -->
        <path d="M ${width - 320},0 Q ${width - 290},-85 ${width - 260},0 Q ${width - 230},-110 ${width - 200},0 Q ${width - 170},-70 ${width - 140},0 Z" fill="#06b6d4" opacity="0.9"/>
      </g>

      <!-- 6. KO'TARILUVCHI KO'P SONLI PUFAKCHALAR (RISING AIR BUBBLES — Micro-motion) -->
      <g fill="none" stroke="#e0f2fe" stroke-width="1.8">
        <circle cx="190" cy="${height * 0.85}" r="9" opacity="0.65">
          <animate attributeName="cy" values="${height * 0.85}; -30" dur="4.2s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="190; 205; 190" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="360" cy="${height * 0.92}" r="14" opacity="0.55">
          <animate attributeName="cy" values="${height * 0.92}; -30" dur="5.2s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="360; 345; 360" dur="2.4s" repeatCount="indefinite"/>
        </circle>
        <circle cx="620" cy="${height * 0.78}" r="7" opacity="0.75">
          <animate attributeName="cy" values="${height * 0.78}; -30" dur="3.6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="840" cy="${height * 0.88}" r="11" opacity="0.6">
          <animate attributeName="cy" values="${height * 0.88}; -30" dur="4.6s" repeatCount="indefinite"/>
          <animate attributeName="cx" values="840; 855; 840" dur="2.1s" repeatCount="indefinite"/>
        </circle>
      </g>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

// ── 6. VIKING FYORDI (NORDIC VIKING FJORD — VIKING UCHUN) ─────────
export function drawVikingFjordBg(ctx: DrawContext, width: number, height: number) {
  const { svg } = ctx;
  const p = `vk_${Math.random().toString(36).substring(2, 6)}_`;

  const markup = `
    <g aria-label="bg-viking-fjord">
      <defs>
        <!-- Nordic qutb shafaq osmoni -->
        <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#030712"/>
          <stop offset="45%" stop-color="#0f172a"/>
          <stop offset="80%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Fyord chuqur suvlari -->
        <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="50%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>

        <!-- Qutb yog'dusi gradienti (Aurora Borealis) -->
        <linearGradient id="${p}aurora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#22c55e" stop-opacity="0"/>
          <stop offset="35%" stop-color="#4ade80" stop-opacity="0.45"/>
          <stop offset="70%" stop-color="#06b6d4" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- 1. Tungi Nordic osmon -->
      <rect x="0" y="0" width="${width}" height="${height * 0.62}" fill="url(#${p}sky)"/>

      <!-- 2. SHIMOL YOG'DUSI (AURORA BOREALIS — Micro-motion) -->
      <path d="M 0,${height * 0.22} Q ${width * 0.25},${height * 0.12} ${width * 0.5},${height * 0.20} T ${width},${height * 0.15} L ${width},${height * 0.35} L 0,${height * 0.35} Z" fill="url(#${p}aurora)">
        <animate attributeName="d" values="
          M 0,${height * 0.22} Q ${width * 0.25},${height * 0.12} ${width * 0.5},${height * 0.20} T ${width},${height * 0.15} L ${width},${height * 0.35} L 0,${height * 0.35} Z;
          M 0,${height * 0.18} Q ${width * 0.25},${height * 0.24} ${width * 0.5},${height * 0.15} T ${width},${height * 0.22} L ${width},${height * 0.35} L 0,${height * 0.35} Z;
          M 0,${height * 0.22} Q ${width * 0.25},${height * 0.12} ${width * 0.5},${height * 0.20} T ${width},${height * 0.15} L ${width},${height * 0.35} L 0,${height * 0.35} Z" dur="8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7; 1; 0.7" dur="6s" repeatCount="indefinite"/>
      </path>

      <!-- 3. QORLI SKANDINAVIYA CHO'QQILARI (SNOWY FJORD CRAGS) -->
      <polygon points="0,${height * 0.62} 190,${height * 0.20} 390,${height * 0.62}" fill="#1e293b"/>
      <polygon points="190,${height * 0.20} 150,${height * 0.32} 230,${height * 0.32}" fill="#f8fafc"/>

      <polygon points="${width - 460},${height * 0.62} ${width - 240},${height * 0.16} ${width},${height * 0.62}" fill="#0f172a"/>
      <polygon points="${width - 240},${height * 0.16} ${width - 280},${height * 0.28} ${width - 200},${height * 0.28}" fill="#f8fafc"/>

      <!-- 4. FYORD DENGIZ SUVLARI VA TO'LQINLAR -->
      <rect x="0" y="${height * 0.60}" width="${width}" height="${height * 0.40}" fill="url(#${p}sea)"/>

      <!-- 5. VIKING DRAKKAR KEMASI (MAJESTIC VIKING LONGSHIP) -->
      <g transform="translate(${width * 0.38}, ${height * 0.48})">
        <!-- Kema korpusi -->
        <path d="M -75,22 Q 0,45 75,22 Q 65,42 0,46 Q -65,42 -75,22 Z" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
        <!-- Ajdarho oltin tumshug'i (Dragon Prow) -->
        <path d="M 75,22 Q 95,5 88,-12 Q 78,-2 70,14 Z" fill="#ca8a04" stroke="#a16207" stroke-width="1.5"/>
        <!-- Ajdarho dumi (Dragon Stern) -->
        <path d="M -75,22 Q -90,8 -85,-5 Q -78,2 -70,15 Z" fill="#ca8a04"/>

        <!-- Machta va hilpiragan qizil-oq yo'l-yo'l yelkan (Waving Striped Sail — Micro-motion) -->
        <line x1="0" y1="22" x2="0" y2="-55" stroke="#451a03" stroke-width="3.5"/>
        <g>
          <animateTransform attributeName="transform" type="skewY" values="-3; 3; -3" dur="3.2s" repeatCount="indefinite"/>
          <polygon points="-35,-50 35,-50 30,5 -30,5" fill="#dc2626"/>
          <line x1="-18" y1="-50" x2="-15" y2="5" stroke="#f8fafc" stroke-width="6"/>
          <line x1="18" y1="-50" x2="15" y2="5" stroke="#f8fafc" stroke-width="6"/>
        </g>

        <!-- Dumaloq Viking jangovar qalqonlari qatori (Shields along gunwale) -->
        <circle cx="-45" cy="27" r="7" fill="#eab308" stroke="#78350f" stroke-width="1"/>
        <circle cx="-25" cy="29" r="7" fill="#0284c7" stroke="#78350f" stroke-width="1"/>
        <circle cx="-5" cy="30" r="7" fill="#dc2626" stroke="#78350f" stroke-width="1"/>
        <circle cx="15" cy="29" r="7" fill="#eab308" stroke="#78350f" stroke-width="1"/>
        <circle cx="35" cy="27" r="7" fill="#0284c7" stroke="#78350f" stroke-width="1"/>
      </g>

      <!-- 6. KO'PIRUVCHI TO'LQINLAR (ANIMATED FOAM WAVES — Micro-motion) -->
      <g stroke="#e2e8f0" stroke-width="2.5" fill="none" opacity="0.65">
        <path d="M 0,${height * 0.67} Q 150,${height * 0.64} 300,${height * 0.67} Q 450,${height * 0.70} 600,${height * 0.67}">
          <animate attributeName="d" values="
            M 0,${height * 0.67} Q 150,${height * 0.64} 300,${height * 0.67} Q 450,${height * 0.70} 600,${height * 0.67};
            M 0,${height * 0.69} Q 150,${height * 0.71} 300,${height * 0.67} Q 450,${height * 0.64} 600,${height * 0.69};
            M 0,${height * 0.67} Q 150,${height * 0.64} 300,${height * 0.67} Q 450,${height * 0.70} 600,${height * 0.67}" dur="4s" repeatCount="indefinite"/>
        </path>
      </g>

      <!-- 7. OLDINGI QOYALI SOHIL (ROCKY FOREGROUND) -->
      <polygon points="0,${height * 0.80} 260,${height * 0.74} 340,${height} 0,${height}" fill="#1e293b"/>
      <polygon points="${width - 340},${height} ${width - 250},${height * 0.76} ${width},${height * 0.74} ${width},${height}" fill="#1e293b"/>
    </g>
  `;

  appendSvgMarkup(svg, markup);
}

