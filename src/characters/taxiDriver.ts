// ============================================================================
// TAKSI HAYDOVCHISI (TAXI DRIVER / CABBIE) — RIGGED CHARACTER
// Zamonaviy shahar taksi haydovchisi:
// Klassik haydovchi kepkasi (Cabbie flat cap) shashka naqshi bilan,
// Sariq & qora taksi detallari, zamonaviy charm/bomber kurtka va haydovchi beydjigi,
// Avtomobil ruli (Steering Wheel) va qahva stakani / pult kaliti (Car Key Fob).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface TaxiDriverPoseState extends HeroPoseState {
  wheel?: number;
  coffee?: number;
}

export const TAXI_DRIVER_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Rulda ketayotgan / Haydash (Driving with Steering Wheel)
  drive: {
    hx: 0, hy: 15, torso: 12, head: -6, cape: 0,
    armL: -55, forearmL: -35,
    armR: -65, forearmR: -30, sword: 20,
    legL: -30, shinL: 55,
    legR: -10, shinR: 45,
    mouth: 3,
  },

  // 2. Mijoz chaqirish ("Toshkent! Chilonzor! Aka, qayerga?")
  call_passenger: {
    hx: 10, hy: -5, torso: -6, head: 6, cape: 0,
    armL: -125, forearmL: -30,
    armR: -30, forearmR: -40, sword: 60,
    legL: 15, shinL: 8,
    legR: -12, shinR: 8,
    mouth: 16,
  },

  // 3. Mashina yonida xotirjam turish (Standing beside cab)
  stand: {
    hx: 0, hy: 0, torso: -2, head: 2, cape: 0,
    armL: 25, forearmL: -35,
    armR: -25, forearmR: -40, sword: 45,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 4,
  },

  // 4. Qahva / Issiq choy ichish (Coffee Break)
  drink_coffee: {
    hx: 0, hy: 0, torso: 4, head: -12, cape: 0,
    armL: -80, forearmL: -80,
    armR: 20, forearmR: -35, sword: 30,
    legL: 8, shinL: 5,
    legR: -8, shinR: 5,
    mouth: 8,
  },

  // 5. Soatga qarash ("Vaqt tig'iz, shoshyapmiz!")
  check_watch: {
    hx: 0, hy: 0, torso: 12, head: 18, cape: 0,
    armL: -55, forearmL: -95,
    armR: 15, forearmR: -25, sword: 40,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 5,
  },

  // 6. Mashina tomon yurish (Walking to cab)
  walk: {
    hx: 15, hy: 0, torso: 6, head: -2, cape: 0,
    armL: 35, forearmL: 15,
    armR: -45, forearmR: -30, sword: 50,
    legL: -28, shinL: 15,
    legR: 28, shinR: 32,
    mouth: 4,
  },
};

export const TAXI_DRIVER_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 70],
  wristL: [0, 70],
  propL: [0, 15],
  armR: [24, -110],
  forearmR: [0, 70],
  wristR: [0, 70],
  propR: [0, 15],
  legL: [-16, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
  footR: [0, 95],
} as const;

export function getTaxiDriverMarkup(idPrefix: string = 'taxi_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Taksi Sariq Gradienti (Iconic Amber Gold) -->
        <linearGradient id="${p}taxiYellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="35%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>

        <!-- Bomber / Charm kurtka gradienti -->
        <linearGradient id="${p}taxiJacket" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="45%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <linearGradient id="${p}taxiJacketLeather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#451a03"/>
          <stop offset="50%" stop-color="#291203"/>
          <stop offset="100%" stop-color="#120701"/>
        </linearGradient>

        <!-- Teri rangi -->
        <linearGradient id="${p}taxiSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="60%" stop-color="#fdba74"/>
          <stop offset="100%" stop-color="#fb923c"/>
        </linearGradient>

        <!-- Rul po'lati va xromi (Steering Wheel Chrome & Leather) -->
        <linearGradient id="${p}wheelLeather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3f3f46"/>
          <stop offset="50%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <linearGradient id="${p}chromeSpoke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>

        <!-- Ko'zoynak linzalari (Aviator tint) -->
        <linearGradient id="${p}sunglassLens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.9"/>
          <stop offset="40%" stop-color="#0284c7" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.98"/>
        </linearGradient>

        <!-- Qahva stakani va qopqog'i -->
        <linearGradient id="${p}coffeeCup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Qulay jinsi/bryuk va haydovchi mokasinalari) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L10,95 L-10,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>
        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Tizza qismi choklari -->
          <path d="M-7,25 Q0,30 7,25" fill="none" stroke="#334155" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="10" fill="#0f172a"/>
          
          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Haydovchi poyabzali (Leather driving shoe with white sole) -->
            <path d="M-11,-4 L12,-4 L25,12 L22,17 L-12,17 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.5"/>
            <rect x="-12" y="14" width="36" height="4" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L10,95 L-10,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>
        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-10,0 L10,0 L8,95 L-8,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M-7,25 Q0,30 7,25" fill="none" stroke="#334155" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="10" fill="#0f172a"/>
          
          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-4 L12,-4 L25,12 L22,17 L-12,17 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.5"/>
            <rect x="-12" y="14" width="36" height="4" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA (BOMBER KURTKA, TAKSI BEZAKLARI VA BO'G'INLAR) -->
      <g id="${p}torso" transform="translate(0, 0)">
        
        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA: Issiq kofe yoki pult-kalit) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="12" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Sariq chiziqli yeng bezagi -->
          <line x1="-10" y1="20" x2="10" y2="20" stroke="url(#${p}taxiYellow)" stroke-width="2.5"/>
          
          <!-- Chap tirsak -->
          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Qora qaytarma manjet -->
            <rect x="-9.5" y="52" width="19" height="8" rx="2" fill="#0f172a"/>
            <!-- Qo'l soati (Driver's wristwatch) -->
            <rect x="-10.5" y="44" width="21" height="5" rx="1.5" fill="#d97706"/>
            <circle cx="0" cy="46.5" r="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1"/>
            
            <!-- Chap kaft -->
            <g id="${p}wristL" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}taxiSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}taxiSkin)"/>
              
              <!-- PROP: Qahva stakani (Takeaway Hot Coffee with yellow Taxi sleeve) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- Stakan korpusi -->
                <path d="M-9,-4 L9,-4 L7,24 L-7,24 Z" fill="url(#${p}coffeeCup)" stroke="#cbd5e1" stroke-width="1"/>
                <!-- Sariq taksi karton ushlagichi (Checker heat sleeve) -->
                <path d="M-8.2,3 L8.2,3 L7.4,17 L-7.4,17 Z" fill="url(#${p}taxiYellow)"/>
                <!-- Kichik shashka naqshi -->
                <rect x="-7" y="7" width="3.5" height="3" fill="#0f172a"/>
                <rect x="0" y="7" width="3.5" height="3" fill="#0f172a"/>
                <rect x="-3.5" y="10" width="3.5" height="3" fill="#0f172a"/>
                <rect x="3.5" y="10" width="3.5" height="3" fill="#0f172a"/>
                <!-- Qora ichish qopqog'i -->
                <rect x="-10" y="-8" width="20" height="5" rx="2" fill="#0f172a"/>
                <!-- Issiq bug' to'lqini -->
                <path d="M-2,-10 Q-5,-16 -1,-22" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>
                <path d="M3,-11 Q6,-17 2,-24" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA: ZAMONAVIY BOMBER KURTKA VA TAKSI HAYDOVCHI BEYDJIGI -->
        <path d="M-28,-124 L28,-124 L25,12 L-25,12 Z" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="2"/>
        
        <!-- Ko'krakdagi oq/sariq futbolka & zamok -->
        <polygon points="-10,-124 10,-124 0,-70" fill="#f8fafc"/>
        <line x1="0" y1="-70" x2="0" y2="10" stroke="#f59e0b" stroke-width="2"/>
        <rect x="-1.5" y="-68" width="3" height="6" rx="1" fill="#e2e8f0"/>

        <!-- TAKSI SHASHKA NAQSHI (Chest Checkerboard Stripe) -->
        <g transform="translate(-25, -60)">
          <!-- Sariq lenta asosi -->
          <rect x="0" y="0" width="50" height="12" fill="url(#${p}taxiYellow)"/>
          <!-- Qora shashkalar -->
          <rect x="2" y="0" width="6" height="6" fill="#0f172a"/>
          <rect x="14" y="0" width="6" height="6" fill="#0f172a"/>
          <rect x="26" y="0" width="6" height="6" fill="#0f172a"/>
          <rect x="38" y="0" width="6" height="6" fill="#0f172a"/>
          <rect x="8" y="6" width="6" height="6" fill="#0f172a"/>
          <rect x="20" y="6" width="6" height="6" fill="#0f172a"/>
          <rect x="32" y="6" width="6" height="6" fill="#0f172a"/>
          <rect x="44" y="6" width="6" height="6" fill="#0f172a"/>
        </g>

        <!-- Cho'ntakdagi Taksi Haydovchisi guvohnomasi (Driver ID Badge with Lanyard) -->
        <g transform="translate(10, -92)">
          <!-- Tasma -->
          <path d="M0,-24 L3,0" stroke="#f59e0b" stroke-width="1.8"/>
          <!-- Beydjik kartasi -->
          <rect x="-2" y="0" width="13" height="17" rx="1.5" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>
          <!-- Kichik surat va matn simulyatsiyasi -->
          <rect x="0" y="2" width="5" height="6" fill="#0284c7"/>
          <line x1="6" y1="3" x2="9" y2="3" stroke="#64748b" stroke-width="0.8"/>
          <line x1="6" y1="6" x2="9" y2="6" stroke="#64748b" stroke-width="0.8"/>
          <rect x="0" y="10" width="9" height="2" fill="#eab308"/>
        </g>

        <!-- Kurtka yoqasi (Ribbed Bomber Collar) -->
        <path d="M-18,-124 Q0,-115 18,-124" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        
        <!-- Kamar va oltin qisqich (Belt & Buckle) -->
        <rect x="-26" y="4" width="52" height="10" rx="1.5" fill="#1c1917"/>
        <rect x="-6" y="2" width="12" height="14" rx="2" fill="url(#${p}taxiYellow)" stroke="#b45309" stroke-width="1.2"/>
        <rect x="-3" y="5" width="6" height="8" rx="1" fill="#1c1917"/>

        <!-- 3c. BOSH, HAYDOVCHI KEPKASI VA KO'ZOYNAK -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-9" y="-12" width="18" height="15" fill="url(#${p}taxiSkin)"/>
          
          <!-- Haydovchi yuzi -->
          <ellipse cx="0" cy="-35" rx="22" ry="24" fill="url(#${p}taxiSkin)" stroke="#ea580c" stroke-width="0.8"/>
          
          <!-- Quloqlar -->
          <ellipse cx="-22" cy="-34" rx="4.5" ry="6.5" fill="url(#${p}taxiSkin)"/>
          <ellipse cx="22" cy="-34" rx="4.5" ry="6.5" fill="url(#${p}taxiSkin)"/>

          <!-- Sochlar va baqenbard (Sideburns) -->
          <path d="M-22,-44 L-19,-30 L-22,-28 Z" fill="#292524"/>
          <path d="M22,-44 L19,-30 L22,-28 Z" fill="#292524"/>

          <!-- Qalin haydovcha mo'ylov (Classic Driver Mustache) -->
          <path d="M0,-24 C-3,-24 -9,-28 -15,-23 C-18,-20 -15,-16 -12,-18 C-8,-20 -3,-18 0,-21 C3,-18 8,-20 12,-18 C15,-16 18,-20 15,-23 C9,-28 3,-24 0,-24 Z" fill="#292524" stroke="#1c1917" stroke-width="0.8"/>

          <!-- Burun -->
          <path d="M0,-35 L-2,-27 L3,-27" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>

          <!-- AVIATOR KO'ZOYNAK (STYLISH POLARIZED SUNGLASSES) -->
          <g id="${p}glasses" transform="translate(0, -38)">
            <!-- Oltin hoshiyasi / ko'prikcha -->
            <path d="M-18,-6 L18,-6" stroke="#f59e0b" stroke-width="1.8"/>
            <path d="M-4,-4 Q0,-2 4,-4" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
            <!-- Chap linza -->
            <path d="M-18,-6 C-18,-6 -6,-6 -6,-6 C-6,3 -10,8 -14,8 C-18,8 -18,2 -18,-6 Z" fill="url(#${p}sunglassLens)" stroke="#d97706" stroke-width="1.4"/>
            <path d="M-15,-3 L-9,3" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
            <!-- O'ng linza -->
            <path d="M6,-6 C6,-6 18,-6 18,-6 C18,2 18,8 14,8 C10,8 6,3 6,-6 Z" fill="url(#${p}sunglassLens)" stroke="#d97706" stroke-width="1.4"/>
            <path d="M9,-3 L15,3" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
          </g>

          <!-- Og'iz va samimiy tabassum (Jaw & Speech) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-7,-16 Q0,-10 7,-16 Q0,-6 -7,-16 Z" fill="#881337"/>
            <line x1="-5" y1="-15" x2="5" y2="-15" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
          </g>

          <!-- KLASSIK HAYDOVCHI KEPKASI (CABBIE / FLAT CAP) -->
          <g id="${p}hat" transform="translate(0, -50)">
            <!-- Kepka asosiy gumbazi -->
            <path d="M-26,-2 C-28,-22 28,-22 26,-2 L24,6 L-24,6 Z" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="2"/>
            
            <!-- Shashkali lenta gardishi -->
            <rect x="-24" y="0" width="48" height="6" fill="url(#${p}taxiYellow)"/>
            <rect x="-23" y="0" width="5" height="6" fill="#0f172a"/>
            <rect x="-13" y="0" width="5" height="6" fill="#0f172a"/>
            <rect x="-3" y="0" width="5" height="6" fill="#0f172a"/>
            <rect x="7" y="0" width="5" height="6" fill="#0f172a"/>
            <rect x="17" y="0" width="5" height="6" fill="#0f172a"/>

            <!-- Kepka old soyaboni (Visor) -->
            <path d="M-22,6 C-14,14 14,14 22,6 L26,9 C16,19 -16,19 -26,9 Z" fill="#0f172a" stroke="#000000" stroke-width="1.2"/>
            
            <!-- Kepka ustidagi tugma -->
            <ellipse cx="0" cy="-21" rx="4" ry="2" fill="#0f172a"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: Avtomobil ruli ushlagan) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="12" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-11,0 L11,0 L9,70 L-9,70 Z" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="-10" y1="20" x2="10" y2="20" stroke="url(#${p}taxiYellow)" stroke-width="2.5"/>
          
          <!-- O'ng tirsak -->
          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M-9,0 L9,0 L8,55 L-8,55 Z" fill="url(#${p}taxiJacket)" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="-9.5" y="52" width="19" height="8" rx="2" fill="#0f172a"/>
            
            <!-- O'ng kaft -->
            <g id="${p}wristR" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}taxiSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}taxiSkin)"/>
              
              <!-- PROP: MASHINA KALITI VA PULTI (CAR REMOTE KEY FOB & KEYCHAIN) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Kalit halqasi (Key ring) -->
                <circle cx="0" cy="0" r="7" fill="none" stroke="url(#${p}chromeSpoke)" stroke-width="2.2"/>
                <circle cx="0" cy="0" r="5" fill="none" stroke="#334155" stroke-width="0.8"/>
                
                <!-- 1. Metall kalit (Car key blade with teeth) -->
                <g transform="translate(0, 5)">
                  <!-- Kalit boshi -->
                  <rect x="-4" y="0" width="8" height="9" rx="2" fill="#18181b" stroke="#09090b" stroke-width="0.8"/>
                  <!-- Kalit temir pichoq qismi (Key blade) -->
                  <rect x="-2" y="8" width="4" height="26" fill="url(#${p}chromeSpoke)" stroke="#334155" stroke-width="0.8"/>
                  <!-- Kalit tishlari (Teeth cutouts) -->
                  <rect x="0.8" y="14" width="2" height="3" fill="#334155"/>
                  <rect x="0.8" y="21" width="2.5" height="3" fill="#334155"/>
                  <rect x="0.8" y="27" width="1.8" height="3" fill="#334155"/>
                  <!-- O'rta ariqcha (Groove) -->
                  <line x1="0" y1="9" x2="0" y2="32" stroke="#475569" stroke-width="0.8"/>
                </g>

                <!-- 2. Avtomobil pulti (Car alarm remote key fob) -->
                <g transform="translate(9, 6) rotate(18)">
                  <!-- Halqa ulanmasi -->
                  <rect x="-1" y="-5" width="2" height="5" fill="#94a3b8"/>
                  <!-- Pult korpusi (Black matte remote casing) -->
                  <rect x="-6" y="0" width="12" height="24" rx="4" fill="#0f172a" stroke="#1e293b" stroke-width="1.2"/>
                  <!-- Sariq hoshiyali yon chiziq -->
                  <line x1="-5.5" y1="3" x2="-5.5" y2="21" stroke="#f59e0b" stroke-width="0.8"/>
                  <line x1="5.5" y1="3" x2="5.5" y2="21" stroke="#f59e0b" stroke-width="0.8"/>
                  <!-- Pult tugmalari (Lock, Unlock, Trunk) -->
                  <circle cx="0" cy="5" r="2.2" fill="#334155" stroke="#64748b" stroke-width="0.6"/>
                  <circle cx="0" cy="11" r="2.2" fill="#334155" stroke="#64748b" stroke-width="0.6"/>
                  <rect x="-2.2" y="16" width="4.4" height="2.5" rx="1" fill="#334155"/>
                  <!-- Qizil indikator LED -->
                  <circle cx="0" cy="21" r="0.9" fill="#ef4444"/>
                </g>

                <!-- 3. Sariq charm taxi brelogi (Yellow Taxi keychain tag) -->
                <g transform="translate(-8, 7) rotate(-16)">
                  <!-- Tasma -->
                  <rect x="-4" y="0" width="8" height="20" rx="2" fill="url(#${p}taxiYellow)" stroke="#b45309" stroke-width="0.8"/>
                  <!-- Shashka nuqtalari -->
                  <rect x="-3" y="3" width="2.5" height="2.5" fill="#0f172a"/>
                  <rect x="0.5" y="3" width="2.5" height="2.5" fill="#0f172a"/>
                  <rect x="-1.2" y="5.5" width="2.5" height="2.5" fill="#0f172a"/>
                  <rect x="-3" y="8" width="2.5" height="2.5" fill="#0f172a"/>
                  <rect x="0.5" y="8" width="2.5" height="2.5" fill="#0f172a"/>
                  <!-- "TAXI" / Metall qisqich -->
                  <rect x="-3" y="13" width="6" height="5" rx="1" fill="#18181b"/>
                  <circle cx="0" cy="15.5" r="1.2" fill="#facc15"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyTaxiDriverPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'taxi_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${idPrefix}${id}`);

  const root = find('root');
  if (root && (pose.hx !== undefined || pose.hy !== undefined)) {
    root.setAttribute('transform', `translate(${pose.hx || 0}, ${pose.hy || 0})`);
  }

  const torso = find('torso');
  if (torso) {
    torso.setAttribute('transform', `translate(0, 0) rotate(${pose.torso || 0})`);
  }

  const head = find('head');
  if (head) {
    head.setAttribute('transform', `translate(0, -135) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(25, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const armL = find('armL');
  if (armL) armL.setAttribute('transform', `translate(-24, -110) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-16, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(16, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
}

export function drawTaxiDriverCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `taxi_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getTaxiDriverMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'taxi_driver',
    'class': 'rigged-taxi-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'drive';
  const basePose = TAXI_DRIVER_PRESET_POSES[poseName] || TAXI_DRIVER_PRESET_POSES.drive;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyTaxiDriverPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
