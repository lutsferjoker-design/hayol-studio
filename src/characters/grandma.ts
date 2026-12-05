// ============================================================================
// QARI KAMPIR (BELOVED GRANDMOTHER / BUVIJON / MOMOJON) — PRO RIGGED SKELETAL HERO
// O'zbekona mehribon, samimiy nuroniy buvijon personaji:
// Boshida chiroyli oppoq shoyi ro'mol (yuzi ochiq, nurli va tabassumli),
// Yuzida samimiy donolik ajinlari, tilla gardishli ko'zoynak,
// Nur to'la mehrli ko'zlar, quloqda tilla ziraklar,
// Bo'yinda feruza va marjon munchoq,
// Zardo'zi naqshli to'q qizil baxmal nimcha, keng milliy ipak ko'ylak,
// O'ng qo'lda silliqlangan yog'och hassa (walking cane), chap qo'lda oq dastro'mol,
// Naqshli baxmal kovush va ehtiromli sokin qadamlar.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface GrandmaPoseState extends HeroPoseState {
  cane?: number;
  handkerchief?: number;
}

export const GRANDMA_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. "Xush kelibsiz, bolam!" — Hassaga tayanib, dastro'mol tutib ehtiromli kutib olish
  stand: {
    hx: 0, hy: 0, torso: 4, head: -2, cape: 0,
    armL: 18, forearmL: -30, wristL: 12,
    armR: -50, forearmR: -65, wristR: 15, sword: 15,
    legL: 5, shinL: 3,
    legR: -5, shinR: 3,
    mouth: 5,
  },

  // 2. Nabiralar haqqiga mehrli duo va fotiha qilish (Blessing / Dua)
  duo: {
    hx: 0, hy: 2, torso: 6, head: 6, cape: 0,
    armL: -55, forearmL: -75, wristL: 20,
    armR: -55, forearmR: -75, wristR: -20, sword: -12,
    legL: 7, shinL: 5,
    legR: -7, shinR: 5,
    mouth: 8,
  },

  // 3. Hassaga suyanib viqorli, sokin qadam tashlash (Dignified walk with cane)
  walk: {
    hx: 6, hy: 0, torso: 7, head: -3, cape: 0,
    armL: 24, forearmL: -15, wristL: 0,
    armR: -46, forearmR: -32, wristR: 15, sword: 28,
    legL: -22, shinL: 12,
    legR: 22, shinR: 24,
    mouth: 4,
  },

  // 4. Hassaga mustahkam suyanib dam olish (Leaning firmly on cane)
  cane: {
    hx: 2, hy: 0, torso: 8, head: 4, cape: 0,
    armL: -25, forearmL: -45, wristL: 15,
    armR: -55, forearmR: -70, wristR: 20, sword: 18,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 3,
  },

  // 5. Nabiralarga ertak va pand-nasihat aytish (Storytelling & Wisdom)
  story: {
    hx: 4, hy: 0, torso: 5, head: -5, cape: 0,
    armL: -65, forearmL: -35, wristL: 30,
    armR: -45, forearmR: -55, wristR: 15, sword: 12,
    legL: 7, shinL: 5,
    legR: -7, shinR: 5,
    mouth: 15,
  },

  // 6. Ko'rpachada orom olib o'tirish (Sitting peacefully on tapchan / kurpacha)
  sit: {
    hx: 0, hy: 48, torso: 10, head: -4, cape: 0,
    armL: -30, forearmL: -40, wristL: 10,
    armR: -35, forearmR: -45, wristR: 15, sword: 22,
    legL: -55, shinL: 75,
    legR: -35, shinR: 80,
    mouth: 4,
  },

  // 7. Samimiy buvijon tabassumi va kulgisi (Warm loving chuckle)
  laugh: {
    hx: 0, hy: -2, torso: -3, head: 12, cape: 0,
    armL: -40, forearmL: -45, wristL: 15,
    armR: -48, forearmR: -50, wristR: 15, sword: 14,
    legL: 5, shinL: 3,
    legR: -5, shinR: 3,
    mouth: 22,
  },

  // 8. "Jonim bolam" deb bag'riga bosish / quchoqlash (Grandmother Embrace)
  hug: {
    hx: 0, hy: 0, torso: 5, head: 2, cape: 0,
    armL: -75, forearmL: -45, wristL: 30,
    armR: -75, forearmR: -45, wristR: -30, sword: 0,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 10,
  },

  // 9. Piyoladan xushbo'y ko'k choy ichish (Sipping tea)
  tea: {
    hx: 0, hy: 0, torso: 4, head: 8, cape: 0,
    armL: -75, forearmL: -85, wristL: -25,
    armR: -35, forearmR: -40, wristR: 12, sword: 18,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 6,
  },
};

export const GRANDMA_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-22, -108],
  forearmL: [0, 66],
  wristL: [0, 64],
  armR: [22, -108],
  forearmR: [0, 66],
  wristR: [0, 64],
  cane: [0, 15],
  legL: [-15, 0],
  shinL: [0, 92],
  footL: [0, 92],
  legR: [15, 0],
  shinR: [0, 92],
  footR: [0, 92],
} as const;

/**
 * Returns Qari Kampir (Buvijon) Master SVG Markup
 */
export function getGrandmaMarkup(idPrefix: string = 'gma_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Nuroniy buvijon issiq teri rangi (Warm Elder Skin Gradient) -->
        <linearGradient id="${p}elderSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff5ed"/>
          <stop offset="30%" stop-color="#fed7aa"/>
          <stop offset="75%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#d95f24"/>
        </linearGradient>

        <!-- Yuz soyasi (Subtle warm shadow) -->
        <linearGradient id="${p}skinShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#c25325"/>
        </linearGradient>

        <!-- Yuz qizarishi va mehrli yonoqlar (Rosy Cheeks) -->
        <radialGradient id="${p}rosyCheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#f43f5e" stop-opacity="0"/>
        </radialGradient>

        <!-- An'anaviy shoyi ko'ylak (Rich Ruby Garnet Silk Dress) -->
        <linearGradient id="${p}dressGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9f1239"/>
          <stop offset="35%" stop-color="#be123c"/>
          <stop offset="70%" stop-color="#881337"/>
          <stop offset="100%" stop-color="#4c0519"/>
        </linearGradient>

        <!-- To'q qizil baxmal nimcha (Rich Royal Burgundy Velvet Vest) -->
        <linearGradient id="${p}vestGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#700c25"/>
          <stop offset="50%" stop-color="#450516"/>
          <stop offset="100%" stop-color="#1f020a"/>
        </linearGradient>

        <!-- Zardo'zi oltin hoshiya naqshlari (Gold Embroidery Trim) -->
        <linearGradient id="${p}goldTrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#eab308"/>
          <stop offset="80%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Oq shoyi ro'mol gradienti (Pure White Silk Scarf) -->
        <linearGradient id="${p}scarfGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#f8fafc"/>
          <stop offset="85%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>

        <!-- Silliqlangan yong'oq yog'och hassa (Polished Walnut Wood Cane) -->
        <linearGradient id="${p}caneWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="40%" stop-color="#b45309"/>
          <stop offset="75%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Kumushrang mayin sochlar (Soft Silver Hair) -->
        <linearGradient id="${p}silverHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>

        <!-- Baxmal kovush gradienti (Embroidered Velvet Slippers) -->
        <linearGradient id="${p}slippersGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#881337"/>
          <stop offset="50%" stop-color="#4c0519"/>
          <stop offset="100%" stop-color="#18181b"/>
        </linearGradient>
      </defs>

      <!-- 1. ORQA CHAP OYOQ (Left Leg: Lozim pants & velvet slipper) -->
      <g id="${p}legL" transform="translate(-15, 0)">
        <!-- Keng qulay lozim (Comfortable loose silk trousers) -->
        <path d="M-9,0 L9,0 L8,92 L-9,92 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="9" fill="#cbd5e1"/>

        <!-- Boldir va Naqshli kovush -->
        <g id="${p}shinL" transform="translate(0, 92)">
          <path d="M-8,0 L8,0 L7,68 L-7,68 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
          <!-- Lozim etagidagi zardo'zi jiyak -->
          <rect x="-8" y="62" width="16" height="5" rx="1" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="0.8"/>

          <!-- Nafis oyoq to'pig'i -->
          <path d="M-5,65 L5,65 L4,86 L-4,86 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.5"/>

          <!-- Baxmal naqshli kovush (Traditional Velvet Slipper with upturned tip) -->
          <path d="M-9,84 L22,84 Q27,88 24,93 Q18,95 10,95 L-11,95 Z" fill="url(#${p}slippersGrad)" stroke="#4c0519" stroke-width="1.6"/>
          <path d="M-8,92 L22,92 L18,95 L-10,95 Z" fill="#18181b"/>
          <!-- Tilla zardo'zi gul naqshi -->
          <circle cx="6" cy="88" r="2.2" fill="url(#${p}goldTrim)"/>
          <path d="M9,87 Q13,88 11,91" fill="none" stroke="#fef08a" stroke-width="1"/>
        </g>
      </g>

      <!-- 2. OLD O'NG OYOQ (Right Leg: Lozim & Slipper) -->
      <g id="${p}legR" transform="translate(15, 0)">
        <path d="M-9,0 L9,0 L9,92 L-8,92 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="9" fill="#cbd5e1"/>

        <g id="${p}shinR" transform="translate(0, 92)">
          <path d="M-7,0 L8,0 L7,68 L-7,68 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
          <rect x="-7" y="62" width="15" height="5" rx="1" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="0.8"/>

          <path d="M-4,65 L5,65 L4,86 L-4,86 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.5"/>

          <path d="M-9,84 L22,84 Q27,88 24,93 Q18,95 10,95 L-11,95 Z" fill="url(#${p}slippersGrad)" stroke="#4c0519" stroke-width="1.6"/>
          <path d="M-8,92 L22,92 L18,95 L-10,95 Z" fill="#18181b"/>
          <circle cx="6" cy="88" r="2.2" fill="url(#${p}goldTrim)"/>
          <path d="M9,87 Q13,88 11,91" fill="none" stroke="#fef08a" stroke-width="1"/>
        </g>
      </g>

      <!-- 3. TANA (Torso: Keng shoyi ko'ylak, uzun etak, to'q qizil baxmal nimcha va marjon) -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA BO'G'LANGAN — OQ DASTRO'MOL BILAN) -->
        <g id="${p}armL" transform="translate(-22, -108)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="13" fill="#881337" stroke="#4c0519" stroke-width="2"/>

          <!-- Shoyi ko'ylak keng yengi (Flowing Silk Dress Sleeve) -->
          <path d="M-12,-6 L12,-6 L11,66 L-11,66 Z" fill="url(#${p}dressGrad)" stroke="#4c0519" stroke-width="2"/>
          <rect x="-11" y="58" width="22" height="8" rx="1" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="1"/>

          <!-- Tirsak bo'g'ini va Bilak -->
          <g id="${p}forearmL" transform="translate(0, 66)">
            <!-- Qo'l bilagi -->
            <path d="M-7,0 Q-9,32 -6,64 L6,64 Q9,32 7,0 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>
            <!-- Kumush bilaguzuk (Silver Traditional Bracelet) -->
            <rect x="-8" y="44" width="16" height="5" rx="1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>

            <!-- CHAP KAFT VA OQ SHOYI DASTRO'MOL (Hand & Embroidered Silk Handkerchief) -->
            <g id="${p}wristL" transform="translate(0, 64)">
              <!-- Kaft asosi -->
              <path d="M-7,0 L7,0 L9,14 Q7,18 0,18 Q-7,18 -9,14 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

              <!-- OQ SHOYI DASTRO'MOL (Embroidered Silk Handkerchief / Ro'molcha) -->
              <g id="${p}handkerchief" transform="translate(-2, 10)">
                <!-- Ro'molcha matosi (Soft silk handkerchief hanging down) -->
                <path d="M-2,2 Q-12,16 -14,32 Q-4,38 4,30 Q12,18 2,2 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
                <path d="M-10,26 Q-3,32 2,24" fill="none" stroke="#f43f5e" stroke-width="1.2"/>
                <!-- Qizil gul naqshi (Embroidered Rose) -->
                <circle cx="-5" cy="24" r="2.4" fill="#ef4444"/>
                <path d="M-7,27 Q-5,30 -2,28" fill="none" stroke="#15803d" stroke-width="1.2"/>
                <!-- Oltin chekka popuklar (Silk Fringes) -->
                <path d="M-14,32 L-16,37 M-9,34 L-10,39 M-4,36 L-4,41 M2,33 L3,38" stroke="url(#${p}goldTrim)" stroke-width="1.2" stroke-linecap="round"/>
              </g>

              <!-- Dastro'molni mehr bilan tutgan barmoqlar -->
              <path d="M-7,6 Q-10,13 -3,17" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M-3,7 Q-5,15 2,18" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M3,6 Q1,15 7,17" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M6,2 Q12,5 8,12" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.2" stroke-linecap="round"/>
            </g>
          </g>
        </g>

        <!-- KENG MILLIY KO'YLAKNING UZUN ETAK QISMI (Full Long Flowing Traditional Dress) -->
        <!-- Ko'ylak gavdadan to oyoq to'pig'igacha tushadi -->
        <path d="M-28,-122 L28,-122 Q34,-40 36,20 Q38,55 35,76 L-35,76 Q-38,55 -36,20 Q-34,-40 -28,-122 Z" fill="url(#${p}dressGrad)" stroke="#4c0519" stroke-width="2.2"/>

        <!-- Ko'ylakdagi mayin mato buklamalari (Soft Drape Folds) -->
        <path d="M-18,-60 Q-22,10 -24,74" fill="none" stroke="#4c0519" stroke-width="1.4" opacity="0.6"/>
        <path d="M0,-50 Q-2,15 0,74" fill="none" stroke="#4c0519" stroke-width="1.4" opacity="0.6"/>
        <path d="M18,-60 Q22,10 24,74" fill="none" stroke="#4c0519" stroke-width="1.4" opacity="0.6"/>

        <!-- Ko'ylak etagidagi boy zardo'zi hoshiya (Bottom Gold Embroidered Border) -->
        <path d="M-35,74 L35,74 L34,78 L-34,78 Z" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="1"/>
        <path d="M-33,71 Q0,69 33,71" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.8"/>

        <!-- TO'Q QIZIL BAXMAL NIMCHA / JILET (Curved Tailored Royal Velvet Vest) -->
        <path d="M-30,-124 L30,-124 Q28,-50 25,10 Q20,24 0,24 Q-20,24 -25,10 Q-28,-50 -30,-124 Z" fill="url(#${p}vestGrad)" stroke="#2e020d" stroke-width="2.4"/>

        <!-- Nimchaning o'rtadagi ochiq V-yoqasi -->
        <polygon points="-12,-124 12,-124 6,-55 -6,-55" fill="url(#${p}dressGrad)"/>

        <!-- Nimcha chetidagi zardo'zi oltin hoshiyalar va islimiy naqshlar -->
        <path d="M-12,-124 L-15,-50 L-6,18 M12,-124 L15,-50 L6,18" fill="none" stroke="url(#${p}goldTrim)" stroke-width="3.2"/>
        <path d="M-24,10 Q0,24 24,10" fill="none" stroke="url(#${p}goldTrim)" stroke-width="2.8"/>

        <!-- Islimiy tilla bodom naqshlari (Gold Floral Embroidery on Vest) -->
        <circle cx="-16" cy="-20" r="3" fill="url(#${p}goldTrim)"/>
        <path d="M-16,-26 Q-12,-20 -16,-14 Q-20,-20 -16,-26 Z" fill="url(#${p}goldTrim)"/>
        <circle cx="16" cy="-20" r="3" fill="url(#${p}goldTrim)"/>
        <path d="M16,-26 Q20,-20 16,-14 Q12,-20 16,-26 Z" fill="url(#${p}goldTrim)"/>

        <!-- BO'YINDAGI MARJON / MUNCHOQ (Traditional Coral & Turquoise Necklace) -->
        <g id="${p}necklace" transform="translate(0, -96)">
          <path d="M-11,-6 Q0,6 11,-6" fill="none" stroke="#eab308" stroke-width="1.2"/>
          <circle cx="-9" cy="-4" r="2.2" fill="#ef4444"/>
          <circle cx="-5" cy="-1" r="2.5" fill="#06b6d4"/>
          <circle cx="-1.5" cy="2" r="2.6" fill="#ef4444"/>
          <circle cx="1.5" cy="2" r="2.6" fill="#ef4444"/>
          <circle cx="5" cy="-1" r="2.5" fill="#06b6d4"/>
          <circle cx="9" cy="-4" r="2.2" fill="#ef4444"/>
          <!-- Oltin medalyon/tumorcha -->
          <polygon points="-3,5 3,5 0,11" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="0.8"/>
        </g>

        <!-- 4. BOSH VA MEHRIBON NURONIY YUZ (Head, Pure White Scarf, Kind Eyes, Glasses, Wrinkles) -->
        <g id="${p}head" transform="translate(0, -135)">

          <!-- 4a. RO'MOLNING ORQA QISMI (Scarf Back: Drawn behind head and neck) -->
          <g id="${p}scarfBack">
            <!-- Orqadagi keng oq shoyi qoplama -->
            <path d="M-30,-22 Q-34,-66 0,-68 Q34,-66 30,-22 Q28,26 22,62 Q0,68 -22,62 Q-28,26 -30,-22 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.6"/>
            <!-- Yelkalarga tushgan buklamalar -->
            <path d="M-28,10 Q-36,38 -25,72 Q-16,84 -8,74 Q-18,44 -20,16 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.2"/>
            <path d="M28,10 Q36,38 25,72 Q16,84 8,74 Q18,44 20,16 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.2"/>
          </g>

          <!-- 4b. BO'YIN (Neck) -->
          <polygon points="-10,-6 -8,18 8,18 10,-6" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.6"/>

          <!-- 4c. QULOQLAR VA TILLA ZIRAKLAR (Ears & Gold Hoop Earrings) -->
          <ellipse cx="-23" cy="-14" rx="4.5" ry="7" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.6"/>
          <circle cx="-25" cy="-8" r="4" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.8"/>
          <circle cx="-25" cy="-3" r="2" fill="#ef4444"/>

          <ellipse cx="23" cy="-14" rx="4.5" ry="7" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.6"/>
          <circle cx="25" cy="-8" r="4" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.8"/>
          <circle cx="25" cy="-3" r="2" fill="#ef4444"/>

          <!-- 4d. NURONIY YUZ ASOSI (Warm Elderly Face Base — 100% VISIBLE!) -->
          <path d="M-22,-36 Q-22,-58 0,-60 Q22,-58 22,-36 Q23,-14 18,10 Q12,20 0,20 Q-12,20 -18,10 Q-23,-14 -22,-36 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

          <!-- 4e. OQARGON MAYIN SOCHLAR (Soft Parted Silver Hair on Forehead) -->
          <path d="M-20,-34 Q-12,-44 0,-40 Q12,-44 20,-34 Q10,-40 0,-38 Q-10,-40 -20,-34 Z" fill="url(#${p}silverHair)" stroke="#cbd5e1" stroke-width="1"/>

          <!-- 4f. DONOLIK VA MEHR AJINLARI (Gentle Wisdom Wrinkles) -->
          <path d="M-13,-44 Q0,-47 13,-44" fill="none" stroke="#ea580c" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>
          <path d="M-10,-40 Q0,-43 10,-40" fill="none" stroke="#ea580c" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>

          <!-- 4g. MEHRLI QIZARGON YONOQLAR (Warm Rosy Cheeks) -->
          <ellipse cx="-13" cy="-12" rx="6.5" ry="4.5" fill="url(#${p}rosyCheek)"/>
          <ellipse cx="13" cy="-12" rx="6.5" ry="4.5" fill="url(#${p}rosyCheek)"/>

          <!-- 4h. QOSHLAR (Soft Silver Eyebrows) -->
          <path d="M-18,-27 Q-10,-32 -3,-27" fill="none" stroke="url(#${p}silverHair)" stroke-width="3" stroke-linecap="round"/>
          <path d="M18,-27 Q10,-32 3,-27" fill="none" stroke="url(#${p}silverHair)" stroke-width="3" stroke-linecap="round"/>

          <!-- 4i. KULIMSIRAGAN MEHRLI KO'ZLAR (Loving Kind Eyes) -->
          <!-- Chap ko'z -->
          <ellipse cx="-9.5" cy="-20" rx="5.8" ry="4.5" fill="#ffffff" stroke="#c25325" stroke-width="1.3"/>
          <circle cx="-9" cy="-20" r="2.8" fill="#451a03"/>
          <circle cx="-9" cy="-20" r="1.4" fill="#09090b"/>
          <circle cx="-8" cy="-21.2" r="1" fill="#ffffff"/>
          <!-- Ko'z atrofidagi tabassum ajinlari -->
          <path d="M-15,-20 Q-19,-18 -17,-16 M-15,-22 Q-19,-23 -17,-25" fill="none" stroke="#ea580c" stroke-width="1.1"/>

          <!-- O'ng ko'z -->
          <ellipse cx="9.5" cy="-20" rx="5.8" ry="4.5" fill="#ffffff" stroke="#c25325" stroke-width="1.3"/>
          <circle cx="9" cy="-20" r="2.8" fill="#451a03"/>
          <circle cx="9" cy="-20" r="1.4" fill="#09090b"/>
          <circle cx="10" cy="-21.2" r="1" fill="#ffffff"/>
          <!-- Ko'z atrofidagi tabassum ajinlari -->
          <path d="M15,-20 Q19,-18 17,-16 M15,-22 Q19,-23 17,-25" fill="none" stroke="#ea580c" stroke-width="1.1"/>

          <!-- 4j. TILLA GARDISHLI KO'ZOYNAK (Wire-rimmed Reading Glasses) -->
          <!-- Chap gardish -->
          <circle cx="-9.5" cy="-20" r="7.2" fill="rgba(255,255,255,0.18)" stroke="url(#${p}goldTrim)" stroke-width="1.4"/>
          <path d="M-13,-23 Q-11,-25 -8,-25" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.85"/>
          <!-- O'ng gardish -->
          <circle cx="9.5" cy="-20" r="7.2" fill="rgba(255,255,255,0.18)" stroke="url(#${p}goldTrim)" stroke-width="1.4"/>
          <path d="M6,-23 Q8,-25 11,-25" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.85"/>
          <!-- Ko'zoynak ko'prigi (Bridge over nose) -->
          <path d="M-2.5,-21 Q0,-24 2.5,-21" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.5"/>
          <!-- Quloqqa boruvchi bandlar -->
          <path d="M-16.7,-20 L-22,-16" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.2"/>
          <path d="M16.7,-20 L22,-16" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.2"/>

          <!-- 4k. BURUN (Soft Kind Nose) -->
          <path d="M0,-24 L-2,-12 L3,-8 L-2,-7" fill="none" stroke="#c25325" stroke-width="1.8" stroke-linejoin="round"/>
          <ellipse cx="-2.5" cy="-7.5" rx="1.6" ry="1" fill="#c25325" opacity="0.55"/>
          <ellipse cx="2.5" cy="-7.5" rx="1.6" ry="1" fill="#c25325" opacity="0.55"/>

          <!-- 4l. HARAKATLANUVCHI JAG' VA SAMIMIY TABASSUM (Articulated Jaw & Loving Smile) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Buvijonning shirin tabassumi (Gentle Grandmother Smile) -->
            <path d="M-7.5,-2 Q0,4.5 7.5,-2" fill="none" stroke="#be123c" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M-6.5,-1 Q0,2 6.5,-1" fill="#ffffff" stroke="#be123c" stroke-width="0.8"/>
            <circle cx="-8" cy="-2" r="0.9" fill="#be123c"/>
            <circle cx="8" cy="-2" r="0.9" fill="#be123c"/>

            <!-- Yuz iyak qismi -->
            <path d="M-9,-3 Q0,-1 9,-3 Q7,12 0,14 Q-7,12 -9,-3 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.6"/>
            <!-- Iyagidagi samimiy xol -->
            <circle cx="3.5" cy="5" r="0.9" fill="#78350f"/>
          </g>

          <!-- 4m. RO'MOLNING OLDINGI HOSHIYASI (Scarf Front Frame — LEAVES FACE COMPLETELY OPEN!) -->
          <g id="${p}scarfFront">
            <!-- Peshona ustidagi ro'mol qirrasi (Above eyebrows, never covering face) -->
            <path d="M-24,-30 Q-26,-52 0,-54 Q26,-52 24,-30 Q22,-44 0,-46 Q-22,-44 -24,-30 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.2"/>

            <!-- Chakkalar va yuz atrofini o'ragan nafis hoshiya (Framing cheeks gracefully) -->
            <path d="M-24,-30 Q-23,-6 -17,14 Q-14,24 0,26 Q14,24 17,14 Q23,-6 24,-30 Q27,-5 21,18 Q16,30 0,32 Q-16,30 -21,18 Q-27,-5 -24,-30 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.2"/>

            <!-- Ro'mol chetidagi nozik qizil va oltin gulli jiyak (Embroidered Scarf Border) -->
            <path d="M-23,-31 Q-25,-51 0,-53 Q25,-51 23,-31 Q22,-4 -16,24 Q-22,-4 -23,-31" fill="none" stroke="url(#${p}goldTrim)" stroke-width="1.4"/>
            <path d="M-22,-33 Q0,-49 22,-33" fill="none" stroke="#f43f5e" stroke-width="1.6"/>

            <!-- Iyak ostidagi bog'langan nafis tugun (Tied Knot Under Chin) -->
            <ellipse cx="0" cy="28" rx="6" ry="4.5" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.3"/>
            <circle cx="0" cy="28" r="2.2" fill="#ef4444"/>
            <!-- Pastga tushgan ro'mol uchlari (Scarf Tails) -->
            <path d="M-4,31 Q-8,44 -6,56 Q-2,54 -1,32 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.2"/>
            <path d="M4,31 Q8,44 6,56 Q2,54 1,32 Z" fill="url(#${p}scarfGrad)" stroke="#cbd5e1" stroke-width="1.2"/>
          </g>
        </g>

        <!-- 3c. O'NG QO'L VA HASSA (Right Arm & Carved Wooden Walking Cane) -->
        <g id="${p}armR" transform="translate(22, -108)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="13" fill="#881337" stroke="#4c0519" stroke-width="2"/>

          <!-- Keng ipak yeng (Dress Sleeve) -->
          <path d="M-12,-6 L12,-6 L11,66 L-11,66 Z" fill="url(#${p}dressGrad)" stroke="#4c0519" stroke-width="2"/>
          <rect x="-11" y="58" width="22" height="8" rx="1" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="1"/>

          <!-- Tirsak va Bilak -->
          <g id="${p}forearmR" transform="translate(0, 66)">
            <!-- Bilak tanasi -->
            <path d="M-7,0 Q-9,32 -6,64 L6,64 Q9,32 7,0 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>
            <rect x="-8" y="44" width="16" height="5" rx="1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>

            <!-- O'NG KAFT VA SILLIQLANGAN YOG'OCH HASSA (Right Hand & Cane) -->
            <g id="${p}wristR" transform="translate(0, 64)">
              <path d="M-7,0 L7,0 L9,14 Q7,18 0,18 Q-7,18 -9,14 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

              <!-- SILLIQLANGAN YOG'OCH HASSA (Polished Wooden Walking Cane) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <!-- Egri silliq dasta (Curved Cane Handle) -->
                <path d="M-6,-40 Q-18,-46 -22,-26 Q-20,-12 -6,-16" fill="none" stroke="url(#${p}caneWood)" stroke-width="8.5" stroke-linecap="round"/>
                <!-- Hassa ustki tilla halqasi (Brass Ring) -->
                <rect x="-9" y="-22" width="10" height="4.5" rx="1" fill="url(#${p}goldTrim)" stroke="#78350f" stroke-width="0.8"/>
                <!-- Hassa asosi (Long smooth wooden shaft reaching down to floor) -->
                <path d="M-5,-40 L5,145" fill="none" stroke="url(#${p}caneWood)" stroke-width="7.5" stroke-linecap="round"/>
                <!-- Bezakli o'ymakor oltin halqalar (Brass Carved Bands) -->
                <line x1="-3" y1="0" x2="3" y2="0" stroke="#fef08a" stroke-width="1.8"/>
                <line x1="-2" y1="40" x2="4" y2="40" stroke="#fef08a" stroke-width="1.5"/>
                <!-- Pastki mis/rezina uchi (Brass Tip) -->
                <rect x="2" y="140" width="6" height="6" rx="1" fill="#eab308" stroke="#78350f" stroke-width="0.8"/>
              </g>

              <!-- Hassani mehr bilan tutgan nuroniy barmoqlar -->
              <path d="M-8,6 Q-12,14 -4,20" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.8" stroke-linecap="round"/>
              <path d="M-3,8 Q-6,17 2,22" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.8" stroke-linecap="round"/>
              <path d="M3,7 Q1,16 8,21" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.8" stroke-linecap="round"/>
              <path d="M7,2 Q14,6 10,15" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.8" stroke-linecap="round"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

/**
 * Main drawGrandmaCharacter renderer function (100% Synchronous DOM)
 */
export function drawGrandmaCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `gma_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = (config.scale || 1.0) * 0.98;
  const flip = config.flipX ? -1 : 1;
  const markup = getGrandmaMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'grandma',
    'class': 'rigged-grandma-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && GRANDMA_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = GRANDMA_PRESET_POSES[poseName] || GRANDMA_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applyGrandmaPose(containerGroup.node as unknown as SVGGElement, livePose, idPrefix);

  return containerGroup;
}

/**
 * Apply joint rotation to Qari Kampir DOM nodes synchronously
 */
export function applyGrandmaPose(
  rootEl: SVGGElement | SVGElement,
  pose: HeroPoseState,
  idPrefix: string
) {
  const findEl = (joint: string) => rootEl.querySelector(`#${idPrefix}${joint}`) as SVGGElement | null;

  const torso = findEl('torso');
  if (torso) {
    torso.setAttribute('transform', `translate(0, 0) rotate(${pose.torso || 0})`);
  }

  const head = findEl('head');
  if (head) {
    head.setAttribute('transform', `translate(0, -135) rotate(${pose.head || 0})`);
  }

  // Jag' ochilishi va mehrli tabassum
  const jaw = findEl('jaw');
  if (jaw) {
    const m = Math.max(0, pose.mouth ?? 4);
    const dropY = m * 0.38;
    const rot = m * 0.22;
    jaw.setAttribute('transform', `translate(0, ${dropY}) rotate(${rot})`);
  }

  const armL = findEl('armL');
  if (armL) {
    armL.setAttribute('transform', `translate(-22, -108) rotate(${pose.armL || 0})`);
  }

  const forearmL = findEl('forearmL');
  if (forearmL) {
    forearmL.setAttribute('transform', `translate(0, 66) rotate(${pose.forearmL || 0})`);
  }

  const wristL = findEl('wristL');
  if (wristL) {
    wristL.setAttribute('transform', `translate(0, 64) rotate(${pose.wristL || 0})`);
  }

  const armR = findEl('armR');
  if (armR) {
    armR.setAttribute('transform', `translate(22, -108) rotate(${pose.armR || 0})`);
  }

  const forearmR = findEl('forearmR');
  if (forearmR) {
    forearmR.setAttribute('transform', `translate(0, 66) rotate(${pose.forearmR || 0})`);
  }

  const wristR = findEl('wristR');
  if (wristR) {
    wristR.setAttribute('transform', `translate(0, 64) rotate(${pose.wristR || 0})`);
  }

  // Yog'och hassa burchagi (Walking Cane)
  const propR = findEl('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 15) rotate(${pose.sword || 0})`);
  }

  const legL = findEl('legL');
  if (legL) {
    legL.setAttribute('transform', `translate(-15, 0) rotate(${pose.legL || 0})`);
  }

  const shinL = findEl('shinL');
  if (shinL) {
    shinL.setAttribute('transform', `translate(0, 92) rotate(${pose.shinL || 0})`);
  }

  const legR = findEl('legR');
  if (legR) {
    legR.setAttribute('transform', `translate(15, 0) rotate(${pose.legR || 0})`);
  }

  const shinR = findEl('shinR');
  if (shinR) {
    shinR.setAttribute('transform', `translate(0, 92) rotate(${pose.shinR || 0})`);
  }
}
