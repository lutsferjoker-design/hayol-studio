// ============================================================================
// DAYDI (STREET WANDERER / HOBO / VAGRANT) — RIGGED SKELETAL CHARACTER
// Shahar ko'chalarida yashaydigan darbadar personaj:
// Yamoqli uzun plash/palto, quloqchinli trikotaj shapka (Beanie),
// Qalin to'qilgan sharf, barmoqlari ochiq jun qo'lqop (Fingerless gloves),
// Yog'och hassa va qizil tugun (Walking Staff with Bindle Bundle),
// Tangalar solinadigan qalay krujka (Tin cup) va keksaroq samimiy soqol.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface DaydiPoseState extends HeroPoseState {
  staff?: number;
  cup?: number;
}

export const DAYDI_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Hassaga tayanib turish (Leaning on walking staff)
  stand: {
    hx: 0, hy: 0, torso: 4, head: -2, cape: 0,
    armL: 20, forearmL: -30,
    armR: -45, forearmR: -35, sword: 15,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 3,
  },

  // 2. Yordam so'rash / Qo'l cho'zish (Reaching out with tin cup)
  ask: {
    hx: 5, hy: 0, torso: 8, head: -6, cape: 0,
    armL: -75, forearmL: -30,
    armR: -25, forearmR: -45, sword: 25,
    legL: 12, shinL: 8,
    legR: -10, shinR: 8,
    mouth: 8,
  },

  // 3. Ko'chada hassa bilan og'ir qadam tashlash (Walking the street)
  walk: {
    hx: 15, hy: 0, torso: 10, head: -4, cape: 0,
    armL: 30, forearmL: 10,
    armR: -55, forearmR: -25, sword: 35,
    legL: -26, shinL: 16,
    legR: 26, shinR: 30,
    mouth: 4,
  },

  // 4. Sovuqda qo'llarni isitish (Warming cold hands)
  warm_hands: {
    hx: 0, hy: 5, torso: 12, head: 12, cape: 0,
    armL: -50, forearmL: -85,
    armR: -50, forearmR: -85, sword: 0,
    legL: 10, shinL: 15,
    legR: -10, shinR: 15,
    mouth: 14,
  },

  // 5. Yo'l chetida o'tirish (Sitting by the sidewalk)
  sit: {
    hx: 0, hy: 55, torso: 18, head: -10, cape: 0,
    armL: -35, forearmL: -45,
    armR: -30, forearmR: -40, sword: 30,
    legL: -65, shinL: 75,
    legR: -45, shinR: 85,
    mouth: 3,
  },

  // 6. Charchab hassaga suyanish (Weary rest)
  rest: {
    hx: 0, hy: 0, torso: -4, head: 8, cape: 0,
    armL: 15, forearmL: -20,
    armR: -60, forearmR: -40, sword: 10,
    legL: 5, shinL: 4,
    legR: -5, shinR: 4,
    mouth: 4,
  },
};

export const DAYDI_OFFSETS = {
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

export function getDaydiMarkup(idPrefix: string = 'daydi_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Palto va yamoqlar gradienti (Weathered Coat Fabric) -->
        <linearGradient id="${p}coatGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#57534e"/>
          <stop offset="45%" stop-color="#44403c"/>
          <stop offset="100%" stop-color="#292524"/>
        </linearGradient>

        <!-- To'qilgan sharf (Knitted Scarf) -->
        <linearGradient id="${p}scarfGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#c2410c"/>
          <stop offset="50%" stop-color="#9a3412"/>
          <stop offset="100%" stop-color="#7c2d12"/>
        </linearGradient>

        <!-- Sviter chiziqlari (Striped Inner Sweater) -->
        <linearGradient id="${p}sweaterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#78716c"/>
          <stop offset="50%" stop-color="#57534e"/>
          <stop offset="100%" stop-color="#292524"/>
        </linearGradient>

        <!-- Yog'och hassa (Carved Rustic Wood Staff) -->
        <linearGradient id="${p}woodStaff" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#854d0e"/>
          <stop offset="40%" stop-color="#713f12"/>
          <stop offset="100%" stop-color="#422006"/>
        </linearGradient>

        <!-- Teri rangi (Quyosh va shamolda toblangan) -->
        <linearGradient id="${p}weatheredSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.3"/>
          <stop offset="20%" stop-color="#fed7aa"/>
          <stop offset="60%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>

        <!-- Qalay krujka (Weathered Tin Cup) -->
        <linearGradient id="${p}tinCup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="40%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Qizil tugun (Red Bindle Bandana) -->
        <radialGradient id="${p}bindleGrad" cx="0.4" cy="0.4" r="0.6">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="60%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </radialGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Yamoqli keng shim va eskirgan botinka) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>
        <!-- Tizzadagi yamoq -->
        <rect x="-8" y="25" width="16" height="18" rx="2" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <line x1="-7" y1="23" x2="-7" y2="27" stroke="#e2e8f0" stroke-width="0.8"/>
        <line x1="7" y1="23" x2="7" y2="27" stroke="#e2e8f0" stroke-width="0.8"/>
        <circle cx="0" cy="0" r="13" fill="#1e293b"/>
        
        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>
          <!-- Shimidagi yirtiq va burmalar -->
          <line x1="-5" y1="40" x2="4" y2="44" stroke="#1e293b" stroke-width="1.5"/>
          <line x1="-6" y1="70" x2="3" y2="74" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="10" fill="#1e293b"/>
          
          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Eskirgan charm botinka (Worn leather boot) -->
            <path d="M-11,-4 L12,-4 L26,12 L22,17 L-12,17 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.5"/>
            <!-- Teshik va bog'ichlar -->
            <rect x="-12" y="14" width="37" height="4" rx="1.5" fill="#1c0b02"/>
            <line x1="4" y1="-2" x2="7" y2="8" stroke="#ca8a04" stroke-width="1.2"/>
            <line x1="1" y1="3" x2="10" y2="3" stroke="#ca8a04" stroke-width="1.2"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>
        <!-- Boshqacha yamoq -->
        <rect x="-7" y="45" width="14" height="15" rx="2" fill="#57534e" stroke="#292524" stroke-width="1"/>
        <circle cx="0" cy="0" r="13" fill="#1e293b"/>
        
        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="10" fill="#1e293b"/>
          
          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-11,-4 L12,-4 L26,12 L22,17 L-12,17 Z" fill="#451a03" stroke="#1c0b02" stroke-width="1.5"/>
            <rect x="-12" y="14" width="37" height="4" rx="1.5" fill="#1c0b02"/>
            <line x1="4" y1="-2" x2="7" y2="8" stroke="#ca8a04" stroke-width="1.2"/>
            <line x1="1" y1="3" x2="10" y2="3" stroke="#ca8a04" stroke-width="1.2"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: ESKIRGAN YAMOQLI PALTO, SHARF VA SVITER -->
      <g id="${p}torso" transform="translate(0, 0)">
        
        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA: Qalay krujka ushlagan) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="13" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.5"/>
          <path d="M-12,0 L12,0 L10,70 L-10,70 Z" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.5"/>
          <!-- Tirsak ustidagi yamoq -->
          <ellipse cx="0" cy="45" rx="7" ry="11" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
          
          <!-- Chap tirsak -->
          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.2"/>
            <path d="M-10,0 L10,0 L9,55 L-9,55 Z" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.5"/>
            
            <!-- Barmoqlari ochiq jun qo'lqop (Fingerless glove) -->
            <rect x="-10.5" y="48" width="21" height="14" rx="3" fill="#1c1917" stroke="#44403c" stroke-width="1"/>
            
            <!-- Chap kaft va ochiq barmoqlar -->
            <g id="${p}wristL" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}weatheredSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}weatheredSkin)"/>
              
              <!-- PROP: TANGALAR SOLINADIGAN QALAY KRUJKA (TIN CUP WITH COINS) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- Krujka qulog'i -->
                <path d="M-9,2 Q-17,11 -9,20" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Krujka korpusi -->
                <rect x="-9" y="0" width="18" height="24" rx="3" fill="url(#${p}tinCup)" stroke="#1e293b" stroke-width="1.2"/>
                <line x1="-9" y1="5" x2="9" y2="5" stroke="#cbd5e1" stroke-width="0.8"/>
                <line x1="-9" y1="19" x2="9" y2="19" stroke="#334155" stroke-width="0.8"/>
                <!-- Ichidagi bir-ikki tangalar akslanishi (Coins inside) -->
                <ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#1e293b"/>
                <circle cx="-3" cy="0" r="2.2" fill="#f59e0b"/>
                <circle cx="2" cy="-0.5" r="2" fill="#e2e8f0"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. GAVDA: ESKIRGAN UZUN PALTO VA ICHKI SVITER -->
        <!-- Palto orqa etagi -->
        <path d="M-30,-124 L30,-124 L34,35 L-34,35 Z" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="2"/>
        <!-- Etakning yirtiq pastki qirrasi -->
        <path d="M-34,35 L-24,31 L-14,36 L-4,32 L6,35 L16,30 L26,35 L34,35" stroke="#1c1917" stroke-width="1.5" fill="none"/>

        <!-- Ichki to'qilgan sviter (Striped sweater) -->
        <polygon points="-14,-124 14,-124 8,-20 -8,-20" fill="url(#${p}sweaterGrad)"/>
        <!-- Sviter gorizontal chiziqlari -->
        <line x1="-12" y1="-105" x2="12" y2="-105" stroke="#d97706" stroke-width="2.2"/>
        <line x1="-10" y1="-85" x2="10" y2="-85" stroke="#d97706" stroke-width="2.2"/>
        <line x1="-9" y1="-65" x2="9" y2="-65" stroke="#d97706" stroke-width="2.2"/>
        <line x1="-8" y1="-45" x2="8" y2="-45" stroke="#d97706" stroke-width="2.2"/>

        <!-- Palto old qaytarmasi (Coat Lapels & Buttons) -->
        <path d="M-28,-124 L-8,-30 L-26,30 Z" fill="#44403c" stroke="#1c1917" stroke-width="1.2"/>
        <path d="M28,-124 L8,-30 L26,30 Z" fill="#44403c" stroke="#1c1917" stroke-width="1.2"/>
        <!-- Har xil kattalikdagi aralash tugmalar -->
        <circle cx="2" cy="-45" r="3.2" fill="#78350f" stroke="#451a03" stroke-width="0.8"/>
        <circle cx="2" cy="-20" r="2.5" fill="#0f172a" stroke="#000000" stroke-width="0.8"/>
        <circle cx="2" cy="5" r="3.5" fill="#ca8a04" stroke="#713f12" stroke-width="0.8"/>

        <!-- Paltodagi katta to'rtburchak yamoq (Patch) -->
        <g transform="translate(-24, -15)">
          <rect x="0" y="0" width="16" height="18" rx="1.5" fill="#713f12" stroke="#451a03" stroke-width="0.8"/>
          <!-- Choklar (Stitches) -->
          <line x1="2" y1="2" x2="5" y2="2" stroke="#e2e8f0" stroke-width="0.8"/>
          <line x1="11" y1="2" x2="14" y2="2" stroke="#e2e8f0" stroke-width="0.8"/>
          <line x1="2" y1="16" x2="5" y2="16" stroke="#e2e8f0" stroke-width="0.8"/>
          <line x1="11" y1="16" x2="14" y2="16" stroke="#e2e8f0" stroke-width="0.8"/>
        </g>

        <!-- Qalin o'ralgan sharf (Warm Knitted Scarf) -->
        <g transform="translate(0, -125)">
          <ellipse cx="0" cy="2" rx="20" ry="10" fill="url(#${p}scarfGrad)" stroke="#7c2d12" stroke-width="1.5"/>
          <path d="M-6,6 L-4,35 L4,35 L6,6 Z" fill="url(#${p}scarfGrad)" stroke="#7c2d12" stroke-width="1.2"/>
          <!-- Sharf uchi shokilalari (Fringes) -->
          <line x1="-3" y1="35" x2="-3" y2="42" stroke="#9a3412" stroke-width="1.5"/>
          <line x1="0" y1="35" x2="0" y2="42" stroke="#9a3412" stroke-width="1.5"/>
          <line x1="3" y1="35" x2="3" y2="42" stroke="#9a3412" stroke-width="1.5"/>
        </g>

        <!-- Arqon bilan bog'langan kamar (Rope Belt) -->
        <rect x="-29" y="10" width="58" height="6" rx="2" fill="#ca8a04" stroke="#713f12" stroke-width="1"/>
        <line x1="-28" y1="13" x2="28" y2="13" stroke="#713f12" stroke-width="1" stroke-dasharray="3 2"/>

        <!-- 3c. BOSH, TRIKOTAJ SHAPKA (BEANIE) VA SOQOL -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-9" y="-12" width="18" height="15" fill="url(#${p}weatheredSkin)"/>
          
          <!-- Daydi yuzi -->
          <ellipse cx="0" cy="-35" rx="22" ry="24" fill="url(#${p}weatheredSkin)" stroke="#c2410c" stroke-width="0.8"/>
          
          <!-- Quloqlar -->
          <ellipse cx="-22" cy="-34" rx="4.5" ry="6.5" fill="url(#${p}weatheredSkin)"/>
          <ellipse cx="22" cy="-34" rx="4.5" ry="6.5" fill="url(#${p}weatheredSkin)"/>

          <!-- Peshanadagi leykoplastir (Band-aid on brow) -->
          <rect x="5" y="-50" width="10" height="4.5" rx="1.5" transform="rotate(22 5 -50)" fill="#fde047" stroke="#ca8a04" stroke-width="0.6"/>

          <!-- Yuz ajinlari va ko'z atrofi -->
          <path d="M-12,-43 Q-5,-45 0,-43 Q5,-45 12,-43" fill="none" stroke="#9a3412" stroke-width="0.8" opacity="0.6"/>
          <path d="M-15,-38 L-4,-37" stroke="#44403c" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M4,-37 L15,-38" stroke="#44403c" stroke-width="2.6" stroke-linecap="round"/>
          
          <!-- Samimiy, mungli ko'zlar (Kind, soulful eyes) -->
          <circle cx="-9" cy="-34" r="2.4" fill="#0f172a"/><circle cx="-8.2" cy="-34.8" r="0.8" fill="#ffffff"/>
          <circle cx="9" cy="-34" r="2.4" fill="#0f172a"/><circle cx="9.8" cy="-34.8" r="0.8" fill="#ffffff"/>
          <path d="M-13,-32 Q-9,-29 -5,-32" fill="none" stroke="#9a3412" stroke-width="0.8"/>
          <path d="M5,-32 Q9,-29 13,-32" fill="none" stroke="#9a3412" stroke-width="0.8"/>

          <!-- Burun (Biroz qizargan shamol tekkan burun) -->
          <path d="M0,-35 L-2,-26 L3,-26" fill="none" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/>
          <circle cx="0.5" cy="-26" r="3.5" fill="#f87171" opacity="0.55"/>

          <!-- QALIN OQ-KULRANG SOQOL VA MO'YLOV (BUSHY BEARD & MUSTACHE) -->
          <!-- Soqol asosi -->
          <path d="M-20,-28 C-22,-14 -18,15 0,16 C18,15 22,-14 20,-28 C16,-20 10,-24 0,-24 C-10,-24 -16,-20 -20,-28 Z" fill="#78716c" stroke="#44403c" stroke-width="1.2"/>
          <path d="M-14,-10 C-10,8 0,12 0,12 C0,12 10,8 14,-10" fill="none" stroke="#d6d3d1" stroke-width="1.5" stroke-dasharray="6 3"/>
          
          <!-- Qalin mo'ylov -->
          <path d="M0,-23 C-5,-23 -12,-26 -16,-20 C-14,-16 -6,-17 0,-20 C6,-17 14,-16 16,-20 C12,-26 5,-23 0,-23 Z" fill="#57534e" stroke="#292524" stroke-width="1"/>

          <!-- Harakatlanuvchi og'iz (Jaw & Speech) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-6,-18 Q0,-12 6,-18" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/>
          </g>

          <!-- QULOQCHINLI TRIKOTAJ SHAPKA (BEANIE WITH PATCH) -->
          <g id="${p}hat" transform="translate(0, -48)">
            <!-- Soch tutamlari (Scruffy hair sticking out) -->
            <path d="M-24,3 L-28,14 L-22,11 Z" fill="#57534e"/>
            <path d="M24,3 L28,14 L22,11 Z" fill="#57534e"/>
            
            <!-- Shapka gumbazi -->
            <path d="M-24,3 C-26,-26 26,-26 24,3 L22,9 L-22,9 Z" fill="#292524" stroke="#1c1917" stroke-width="1.8"/>
            <!-- Qaytarma hoshiya (Folded cuff) -->
            <rect x="-24" y="3" width="48" height="8" rx="2" fill="#44403c" stroke="#1c1917" stroke-width="1"/>
            <line x1="-22" y1="7" x2="22" y2="7" stroke="#57534e" stroke-width="1" stroke-dasharray="4 2"/>
            
            <!-- Shapka ustidagi yamoq (Cloth patch on beanie) -->
            <rect x="-10" y="-14" width="9" height="9" rx="1" fill="#b45309" stroke="#78350f" stroke-width="0.8"/>
            <line x1="-9" y1="-10" x2="-2" y2="-10" stroke="#fef08a" stroke-width="0.8"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: Yog'och hassa va tugun ushlagan) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka -->
          <circle cx="0" cy="0" r="13" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.5"/>
          <path d="M-12,0 L12,0 L10,70 L-10,70 Z" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.5"/>
          
          <!-- O'ng tirsak -->
          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.2"/>
            <path d="M-10,0 L10,0 L9,55 L-9,55 Z" fill="url(#${p}coatGrad)" stroke="#1c1917" stroke-width="1.5"/>
            <!-- Barmoqlari ochiq qo'lqop -->
            <rect x="-10.5" y="48" width="21" height="14" rx="3" fill="#1c1917" stroke="#44403c" stroke-width="1"/>
            
            <!-- O'ng kaft -->
            <g id="${p}wristR" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}weatheredSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}weatheredSkin)"/>
              
              <!-- PROP: YOG'OCH HASSA VA SAYOHATCHI TUGUNI (WOODEN WALKING STAFF & BINDLE) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Uzun yog'och hassa (Rustic wooden staff) -->
                <path d="M-3,-50 Q0,20 -3,90 L2,90 Q5,20 2,-50 Z" fill="url(#${p}woodStaff)" stroke="#271504" stroke-width="1.2"/>
                <!-- Yog'och bo'g'inlari / tugunlari -->
                <ellipse cx="0" cy="-25" rx="4" ry="2" fill="#451a03"/>
                <ellipse cx="-0.5" cy="15" rx="3.5" ry="1.8" fill="#451a03"/>
                <ellipse cx="0" cy="55" rx="3.5" ry="1.8" fill="#451a03"/>

                <!-- Hassaga bog'langan qizil sayohatchi tuguni (Red Bindle Sack) -->
                <g transform="translate(8, -42) rotate(15)">
                  <!-- Bog'langan arqon / tugun -->
                  <circle cx="-5" cy="0" r="4.5" fill="#ca8a04"/>
                  <!-- Sharsimon tugun xaltasi (Cloth sack) -->
                  <ellipse cx="14" cy="5" rx="16" ry="14" fill="url(#${p}bindleGrad)" stroke="#7f1d1d" stroke-width="1.5"/>
                  <!-- Xaltadagi nuqtalar / oq xollar -->
                  <circle cx="8" cy="2" r="1.5" fill="#ffffff" opacity="0.8"/>
                  <circle cx="15" cy="0" r="1.5" fill="#ffffff" opacity="0.8"/>
                  <circle cx="21" cy="4" r="1.5" fill="#ffffff" opacity="0.8"/>
                  <circle cx="12" cy="9" r="1.5" fill="#ffffff" opacity="0.8"/>
                  <circle cx="18" cy="10" r="1.5" fill="#ffffff" opacity="0.8"/>
                  <!-- Tugun quloqlari -->
                  <path d="M-5,-2 Q-8,-9 -3,-12 Q-2,-6 -4,0 Z" fill="url(#${p}bindleGrad)"/>
                  <path d="M-5,1 Q-10,5 -12,1 Q-8,0 -4,2 Z" fill="url(#${p}bindleGrad)"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applyDaydiPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'daydi_'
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

export function drawDaydiCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `daydi_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getDaydiMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'daydi',
    'class': 'rigged-daydi-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = DAYDI_PRESET_POSES[poseName] || DAYDI_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyDaydiPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
