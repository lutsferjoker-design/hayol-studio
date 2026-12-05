// ============================================================================
// QARI BOBOY (WISE GRANDFATHER / OQSOQOL BOBO) — PRO RIGGED SKELETAL HERO
// O'zbekona samimiy, nuroniy qariya personaji:
// Qora Chust do'ppisi (oq bodom naqshli), nurli kulimsiragan ko'zlar,
// Yuzdagi samimiy ajinlar, ko'rkam oppoq soqol va mo'ylov,
// Zardo'zi naqshli qadimiy baxmal to'n (chapan), gulli ipak belbog' (qiyiqcha),
// O'ng qo'lda silliqlangan yong'oq yog'och hassa, chap qo'lda paxta gulli choy piyolasi,
// Yumshoq charmdan tikilgan an'anaviy mahsi-kovush.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface GrandpaPoseState extends HeroPoseState {
  cane?: number;
  piyola?: number;
}

export const GRANDPA_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. "Assalomu alaykum" — O'ng qo'li ko'kragida ehtiromli salom berish (Respectful Greeting)
  stand: {
    hx: 0, hy: 0, torso: 3, head: -2, cape: 0,
    armL: 15, forearmL: -25, wristL: 5,
    armR: -55, forearmR: -75, wristR: 20, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 4,
  },

  // 2. Fotiha va duo qilish (Blessing / Dua with open hands)
  duo: {
    hx: 0, hy: 2, torso: 6, head: 8, cape: 0,
    armL: -55, forearmL: -70, wristL: 20,
    armR: -55, forearmR: -70, wristR: -20, sword: -15,
    legL: 8, shinL: 6,
    legR: -8, shinR: 6,
    mouth: 8,
  },

  // 3. Hassaga tayanib viqorli qadam tashlash (Wise dignified walk with cane)
  walk: {
    hx: 8, hy: 0, torso: 8, head: -4, cape: 0,
    armL: 25, forearmL: -15, wristL: 0,
    armR: -48, forearmR: -35, wristR: 15, sword: 30,
    legL: -24, shinL: 14,
    legR: 24, shinR: 26,
    mouth: 3,
  },

  // 4. Piyoladan ko'k choy ichish (Sipping green tea from Uzbek porcelain bowl)
  tea: {
    hx: 0, hy: 0, torso: 4, head: 10, cape: 0,
    armL: -75, forearmL: -80, wristL: -25,
    armR: -35, forearmR: -30, wristR: 10, sword: 20,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 10,
  },

  // 5. Nabiralarga ertak / pand-nasihat aytib berish (Storytelling / Teaching)
  story: {
    hx: 4, hy: 0, torso: 5, head: -6, cape: 0,
    armL: -70, forearmL: -30, wristL: 35,
    armR: -40, forearmR: -45, wristR: 15, sword: 10,
    legL: 8, shinL: 5,
    legR: -8, shinR: 5,
    mouth: 16,
  },

  // 6. Soqol silab chuqur mulohaza yuritish (Stroking beard in contemplation)
  think: {
    hx: 0, hy: 0, torso: 2, head: 6, cape: 0,
    armL: 12, forearmL: -20, wristL: 0,
    armR: -65, forearmR: -85, wristR: -10, sword: 0,
    legL: 4, shinL: 4,
    legR: -4, shinR: 4,
    mouth: 2,
  },

  // 7. Chorpoyada dam olib o'tirish (Sitting on tapchan / relaxing)
  sit: {
    hx: 0, hy: 50, torso: 12, head: -6, cape: 0,
    armL: -30, forearmL: -45, wristL: 10,
    armR: -35, forearmR: -45, wristR: 15, sword: 25,
    legL: -60, shinL: 75,
    legR: -40, shinR: 80,
    mouth: 4,
  },

  // 8. Samimiy xushchaqchaq kulgi (Hearty warm grandfather laugh)
  laugh: {
    hx: 0, hy: -2, torso: -6, head: 16, cape: 0,
    armL: -45, forearmL: -50, wristL: 20,
    armR: -50, forearmR: -50, wristR: 20, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 22,
  },

  // 9. Mehr bilan qo'l silkitish (Friendly warm wave)
  wave: {
    hx: 0, hy: 0, torso: 0, head: 4, cape: 0,
    armL: 12, forearmL: -20, wristL: 0,
    armR: -125, forearmR: 35, wristR: -15, sword: -15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 6,
  },
};

export const GRANDPA_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 68],
  wristL: [0, 66],
  armR: [24, -110],
  forearmR: [0, 68],
  wristR: [0, 66],
  cane: [0, 15],
  legL: [-16, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
  footR: [0, 95],
} as const;

/**
 * Returns Qari Boboy Master SVG Markup
 */
export function getGrandpaMarkup(idPrefix: string = 'grpa_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Nuroniy issiq teri rangi (Warm Elderly Skin Gradient) -->
        <linearGradient id="${p}elderSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="35%" stop-color="#fed7aa"/>
          <stop offset="75%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#e07138"/>
        </linearGradient>

        <!-- Yuz soyasi (Subtle warm shadow) -->
        <linearGradient id="${p}skinShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fba16c"/>
          <stop offset="100%" stop-color="#c25325"/>
        </linearGradient>

        <!-- O'zbekona to'q ko'k baxmal chapan (Royal Navy Velvet Chapan) -->
        <linearGradient id="${p}chapanGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="45%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Zardo'zi oltin hoshiya naqshlari (Gold Embroidered Trim) -->
        <linearGradient id="${p}goldTrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>

        <!-- Gulli ipak belbog' / qiyiqcha (Colorful Silk Waist Scarf) -->
        <linearGradient id="${p}belbogGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#059669"/>
          <stop offset="50%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#e11d48"/>
        </linearGradient>

        <!-- Ichki oq yakta ko'ylak (Traditional Pure White Shirt) -->
        <linearGradient id="${p}shirtWhite" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>

        <!-- Silliqlangan yong'oq yog'och hassa (Polished Walnut Walking Cane) -->
        <linearGradient id="${p}caneWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a16207"/>
          <stop offset="35%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>

        <!-- Oq soqol va mo'ylov (Silky White Hair & Beard) -->
        <linearGradient id="${p}whiteBeard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#f8fafc"/>
          <stop offset="85%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>

        <!-- Qora Chust do'ppisi gradienti (Black Velvet Skullcap) -->
        <linearGradient id="${p}doppiGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="60%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Charm mahsi etik (Soft Leather Boots) -->
        <linearGradient id="${p}leatherBoot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3f3f46"/>
          <stop offset="50%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#18181b"/>
        </linearGradient>
      </defs>

      <!-- 1. ORQA CHAP OYOQ (Left Leg: Traditional loose trousers & soft leather mahsi boot) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <!-- Keng qulay ishton / shim (Dark trousers) -->
        <path d="M-11,0 L11,0 L9,95 L-11,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#0f172a"/>

        <!-- Boldir va Mahsi etik -->
        <g id="${p}shinL" transform="translate(0, 95)">
          <!-- Shim etagi -->
          <path d="M-10,0 L10,0 L9,72 L-9,72 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>

          <!-- Charm mahsi qo'nji (Leather boot shaft) -->
          <path d="M-7,68 L7,68 L8,90 L-8,90 Z" fill="url(#${p}leatherBoot)" stroke="#09090b" stroke-width="2"/>

          <!-- Mahsi va qora kalish (Boots & Galosh) -->
          <path d="M-11,88 L25,88 Q29,95 18,97 L-13,97 Z" fill="url(#${p}leatherBoot)" stroke="#09090b" stroke-width="2"/>
          <path d="M-10,95 L22,95 L18,98 L-12,98 Z" fill="#09090b"/>
          <!-- Charm yaltirashi -->
          <path d="M-4,89 L14,89" stroke="#71717a" stroke-width="1.2" fill="none"/>
        </g>
      </g>

      <!-- 2. OLD O'NG OYOQ (Right Leg: Trousers & Mahsi) -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L11,95 L-9,95 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#0f172a"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-9,0 L10,0 L9,72 L-9,72 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <path d="M-7,68 L7,68 L8,90 L-8,90 Z" fill="url(#${p}leatherBoot)" stroke="#09090b" stroke-width="2"/>

          <path d="M-11,88 L25,88 Q29,95 18,97 L-13,97 Z" fill="url(#${p}leatherBoot)" stroke="#09090b" stroke-width="2"/>
          <path d="M-10,95 L22,95 L18,98 L-12,98 Z" fill="#09090b"/>
          <path d="M-4,89 L14,89" stroke="#71717a" stroke-width="1.2" fill="none"/>
        </g>
      </g>

      <!-- 3. TANA (Torso: O'zbekona to'n/chapan, oq ko'ylak, zardo'zi yoqa va gulli belbog') -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA BO'G'LANGAN — CHOY PIYOLASI BILAN) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="14" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>

          <!-- Chapan yengi (Keng qulay baxmal yeng) -->
          <path d="M-13,-6 L13,-6 L12,68 L-12,68 Z" fill="url(#${p}chapanGrad)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Zardo'zi oltin yeng hoshiyasi -->
          <rect x="-12" y="60" width="24" height="8" rx="1" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="1"/>

          <!-- Tirsak bo'g'ini va Bilak -->
          <g id="${p}forearmL" transform="translate(0, 68)">
            <!-- Ichki oq ko'ylak manjeti (White cuff) -->
            <rect x="-9,-2" width="18" height="12" rx="1" fill="url(#${p}shirtWhite)" stroke="#cbd5e1" stroke-width="1.2"/>

            <!-- Boboyning qo'l bilagi -->
            <path d="M-8,8 Q-10,34 -7,66 L7,66 Q10,34 8,8 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

            <!-- CHAP KAFT VA PAXTA GULLI CHOY PIYOLASI -->
            <g id="${p}wristL" transform="translate(0, 66)">
              <!-- Kaft asosi -->
              <path d="M-8,0 L8,0 L10,14 Q8,20 0,20 Q-8,20 -10,14 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

              <!-- PAXTA GULLI CHOY PIYOLASI (Traditional Uzbek Blue & White Porcelain Piyola) -->
              <g id="${p}piyola" transform="translate(-1, 8)">
                <!-- Issiq choy bug'i (Subtle hot tea steam) -->
                <path d="M-4,-14 Q-7,-22 -3,-30" fill="none" stroke="#e2e8f0" stroke-width="1.4" opacity="0.7" stroke-linecap="round"/>
                <path d="M4,-12 Q1,-20 5,-28" fill="none" stroke="#e2e8f0" stroke-width="1.4" opacity="0.7" stroke-linecap="round"/>

                <!-- Piyola shakli -->
                <path d="M-14,-6 L14,-6 L10,12 L-10,12 Z" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
                <rect x="-6" y="12" width="12" height="3" rx="0.5" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"/>
                <!-- Ichidagi yangi damlangan ko'k choy -->
                <ellipse cx="0" cy="-6" rx="13" ry="3.5" fill="#65a30d" stroke="#3f6212" stroke-width="1"/>

                <!-- Paxta guli naqshi (Blue Paxta Motif) -->
                <ellipse cx="0" cy="3" rx="4" ry="5" fill="#2563eb"/>
                <circle cx="-6" cy="2" r="2.8" fill="#1d4ed8"/>
                <circle cx="6" cy="2" r="2.8" fill="#1d4ed8"/>
                <path d="M-12,-4 L12,-4" stroke="#1d4ed8" stroke-width="1.2"/>
              </g>

              <!-- Piyolani ehtiyotkor ushlagan barmoqlar -->
              <path d="M-8,6 Q-12,14 -4,18" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M-4,8 Q-6,17 2,19" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M4,7 Q2,16 8,18" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M7,2 Q13,6 9,13" fill="none" stroke="url(#${p}elderSkin)" stroke-width="3.5" stroke-linecap="round"/>
            </g>
          </g>
        </g>

        <!-- Tana asosi: Ichki oq yakta ko'ylak -->
        <path d="M-28,-124 L28,-124 L22,12 L-22,12 Z" fill="url(#${p}shirtWhite)" stroke="#cbd5e1" stroke-width="2"/>

        <!-- Go'zal baxmal Chapan (Royal Uzbek Velvet Robe with golden embroidery) -->
        <path d="M-34,-126 L34,-126 L28,14 L-28,14 Z" fill="url(#${p}chapanGrad)" stroke="#0f172a" stroke-width="2.5"/>

        <!-- Yoqa o'yig'idan ko'rinib turgan oq ko'ylak yoqasi -->
        <polygon points="-8,-126 8,-126 5,-85 -5,-85" fill="url(#${p}shirtWhite)" stroke="#cbd5e1" stroke-width="1.5"/>

        <!-- ZARDO'ZI OLTIN YOQA VA HOSHIYA (Gold Embroidered Collar Trim) -->
        <path d="M-8,-126 L-14,-60 L-8,-8 M8,-126 L14,-60 L8,-8" fill="none" stroke="url(#${p}goldTrim)" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M-6,-124 L-12,-60 L-6,-6 M6,-124 L12,-60 L6,-6" fill="none" stroke="#78350f" stroke-width="1.2"/>

        <!-- GULLI IPAK BELBOG' / QIYIQCHA (Traditional Silk Waistband Sash) -->
        <g id="${p}belbog" transform="translate(0, 0)">
          <!-- Belbog' asosiy matosi -->
          <rect x="-28" y="-6" width="56" height="18" rx="2" fill="url(#${p}belbogGrad)" stroke="#0f172a" stroke-width="2"/>
          <!-- Belbog'dagi rang-barang iroqi naqsh chiziqlari -->
          <line x1="-26" y1="-1" x2="26" y2="-1" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="5,3"/>
          <line x1="-26" y1="5" x2="26" y2="5" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4,2"/>
          <!-- Yon tomonga bog'langan qiyiqcha tuguni va tushib turgan uchi -->
          <path d="M12,4 Q18,2 20,8 Q20,16 14,14 Z" fill="#e11d48" stroke="#9f1239" stroke-width="1.5"/>
          <path d="M14,12 L19,42 L13,44 L9,14 Z" fill="url(#${p}belbogGrad)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Popuklar (Tassels) -->
          <line x1="10" y1="44" x2="10" y2="50" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="13" y1="44" x2="13" y2="51" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="16" y1="44" x2="16" y2="52" stroke="#fef08a" stroke-width="1.8"/>
          <line x1="19" y1="42" x2="19" y2="49" stroke="#fef08a" stroke-width="1.8"/>
        </g>

        <!-- Chapan etagidagi oltin hoshiya -->
        <line x1="-28" y1="12" x2="28" y2="12" stroke="url(#${p}goldTrim)" stroke-width="3"/>

        <!-- 4. BOSH VA NURONIY YUZ (Head, Do'ppi, Kind Eyes, White Beard & Mustache) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin (Warm neck with collar) -->
          <polygon points="-11,0 -8,15 8,15 11,0" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

          <!-- QULOQLAR (Ears) -->
          <!-- Chap quloq -->
          <path d="M-26,-28 Q-34,-28 -32,-18 Q-30,-8 -24,-10" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="2"/>
          <path d="M-28,-22 Q-30,-18 -26,-16" fill="none" stroke="#ea580c" stroke-width="1.5"/>
          <!-- O'ng quloq -->
          <path d="M26,-28 Q34,-28 32,-18 Q30,-8 24,-10" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="2"/>
          <path d="M28,-22 Q30,-18 26,-16" fill="none" stroke="#ea580c" stroke-width="1.5"/>

          <!-- NURONIY YUZ TUZILISHI (Warm Healthy Elderly Face) -->
          <path d="M-26,-40 Q-26,-64 0,-66 Q26,-64 26,-40 Q28,-18 22,6 Q16,18 0,18 Q-16,18 -22,6 Q-28,-18 -26,-40 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="2.2"/>

          <!-- Quloq orqasidagi oppoq soch tolalari (Wispy White Side Hair) -->
          <path d="M-26,-18 Q-32,-6 -27,6 M-24,-28 Q-31,-16 -26,-2" fill="none" stroke="url(#${p}whiteBeard)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M26,-18 Q32,-6 27,6 M24,-28 Q31,-16 26,-2" fill="none" stroke="url(#${p}whiteBeard)" stroke-width="2.5" stroke-linecap="round"/>

          <!-- PESHONADAGI SAMIMIY AJINLAR (Gentle Wisdom Forehead Wrinkles) -->
          <path d="M-18,-48 Q0,-53 18,-48" fill="none" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
          <path d="M-15,-42 Q0,-47 15,-42" fill="none" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
          <path d="M-13,-36 Q0,-40 13,-36" fill="none" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>

          <!-- OPPOM-OQ MAYIN QOSHLAR (Soft Bushy White Eyebrows) -->
          <path d="M-22,-32 Q-12,-38 -3,-33" fill="none" stroke="url(#${p}whiteBeard)" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M22,-32 Q12,-38 3,-33" fill="none" stroke="url(#${p}whiteBeard)" stroke-width="4.2" stroke-linecap="round"/>

          <!-- KO'ZLAR: SAMIMIY, NURLI VA KULIMSIRAGAN (Warm Kind Almond Eyes) -->
          <!-- Chap ko'z -->
          <ellipse cx="-11" cy="-24" rx="7" ry="5.5" fill="#ffffff" stroke="#c25325" stroke-width="1.4"/>
          <circle cx="-10.5" cy="-24" r="3.2" fill="#451a03"/>
          <circle cx="-10.5" cy="-24" r="1.6" fill="#09090b"/>
          <circle cx="-9.5" cy="-25.5" r="1" fill="#ffffff"/>
          <!-- Qovoq va ajinlar (Laugh lines) -->
          <path d="M-18,-24 Q-22,-22 -20,-20 M-17,-26 Q-22,-27 -19,-29" fill="none" stroke="#ea580c" stroke-width="1.2"/>
          <path d="M-18,-20 Q-11,-17 -4,-20" fill="none" stroke="#ea580c" stroke-width="1.2"/>

          <!-- O'ng ko'z -->
          <ellipse cx="11" cy="-24" rx="7" ry="5.5" fill="#ffffff" stroke="#c25325" stroke-width="1.4"/>
          <circle cx="10.5" cy="-24" r="3.2" fill="#451a03"/>
          <circle cx="10.5" cy="-24" r="1.6" fill="#09090b"/>
          <circle cx="11.5" cy="-25.5" r="1" fill="#ffffff"/>
          <!-- Qovoq va kulgi ajinlari -->
          <path d="M18,-24 Q22,-22 20,-20 M17,-26 Q22,-27 19,-29" fill="none" stroke="#ea580c" stroke-width="1.2"/>
          <path d="M4,-20 Q11,-17 18,-20" fill="none" stroke="#ea580c" stroke-width="1.2"/>

          <!-- Burun (Kind Noble Nose) -->
          <path d="M0,-32 L-2,-15 L4,-10 L-2,-8" fill="none" stroke="#c25325" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="-3" cy="-9" rx="2" ry="1.2" fill="#c25325" opacity="0.6"/>
          <ellipse cx="3" cy="-9" rx="2" ry="1.2" fill="#c25325" opacity="0.6"/>

          <!-- HARAKATLANUVCHI JAG', TABASSUM VA OPPAM-OQ SOQOL (Articulated Jaw, Smile & Beard) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Tabassumli lablar va samimiy og'iz (Warm Smiling Lips) -->
            <path d="M-9,-3 Q0,4 9,-3" fill="none" stroke="#be123c" stroke-width="2" stroke-linecap="round"/>
            <path d="M-8,-2 Q0,2 8,-2" fill="#ffffff" stroke="#be123c" stroke-width="0.8"/>

            <!-- Pastki jag' asosi -->
            <path d="M-12,-4 Q0,-2 12,-4 Q10,12 0,14 Q-10,12 -12,-4 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

            <!-- SIPO VA KO'RKAM OPPOM-OQ MO'YLOV (Full White Mustache) -->
            <g id="${p}mustache">
              <path d="M0,-8 Q-12,-6 -18,2 Q-10,7 -2,-3 Z" fill="url(#${p}whiteBeard)" stroke="#cbd5e1" stroke-width="1.2"/>
              <path d="M0,-8 Q12,-6 18,2 Q10,7 2,-3 Z" fill="url(#${p}whiteBeard)" stroke="#cbd5e1" stroke-width="1.2"/>
              <!-- Mo'ylov tolalari -->
              <path d="M-2,-6 Q-10,-2 -15,2 M2,-6 Q10,-2 15,2" fill="none" stroke="#ffffff" stroke-width="1.2"/>
            </g>

            <!-- KO'RKAM, YUMSHOQ, UZUN OQ SOQOL (Majestic Silky White Uzbek Beard cascading down) -->
            <g id="${p}beard">
              <!-- Asosiy soqol konturi -->
              <path d="M-16,2 Q-24,35 -16,68 Q-8,94 0,100 Q8,94 16,68 Q24,35 16,2 Q8,10 0,10 Q-8,10 -16,2 Z" fill="url(#${p}whiteBeard)" stroke="#cbd5e1" stroke-width="1.8"/>

              <!-- Mayin ipakdek soqol tolalari (Individual soft beard hair highlights) -->
              <path d="M-10,12 Q-16,45 -10,78" fill="none" stroke="#ffffff" stroke-width="1.8"/>
              <path d="M-5,14 Q-8,55 -2,90" fill="none" stroke="#ffffff" stroke-width="2"/>
              <path d="M3,14 Q6,55 1,90" fill="none" stroke="#ffffff" stroke-width="2"/>
              <path d="M10,12 Q16,45 10,78" fill="none" stroke="#ffffff" stroke-width="1.8"/>
              <path d="M0,16 Q-2,60 0,96" fill="none" stroke="#ffffff" stroke-width="2.2"/>
              <!-- Soqol uchidagi mayin to'lqin -->
              <path d="M-7,80 Q-3,94 0,98 M7,80 Q3,94 0,98" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
            </g>
          </g>

          <!-- AN'ANAVIY QORA CHUST DO'PPISI (Authentic Uzbek Chust Duppi with Bodom Motif) -->
          <g id="${p}doppi" transform="translate(0, -56)">
            <!-- Do'ppi asosi (Chust qirrali to'rtburchak shakli) -->
            <path d="M-26,4 Q-28,-22 0,-24 Q28,-22 26,4 Q18,6 0,6 Q-18,6 -26,4 Z" fill="url(#${p}doppiGrad)" stroke="#09090b" stroke-width="2"/>

            <!-- Do'ppining pastki qirrali qora jiyak hoshiyasi (Embroidered Lower Edge) -->
            <path d="M-26,4 Q0,6 26,4 L25,8 Q0,10 -25,8 Z" fill="#18181b" stroke="#3f3f46" stroke-width="1"/>
            <!-- Qirrali oq chok to'lqini (Zanjira choki) -->
            <path d="M-24,6 Q-18,4 -12,6 Q-6,4 0,6 Q6,4 12,6 Q18,4 24,6" fill="none" stroke="#ffffff" stroke-width="1.2"/>

            <!-- OQ BODOM NAQSHLARI (Classic White Bodom Almond / Kalampir Motifs) -->
            <!-- O'rta bodom naqshi -->
            <g transform="translate(0, -8)">
              <!-- Qalamur / bodom egri shakli -->
              <path d="M0,-10 Q5,-4 4,4 Q2,8 0,8 Q-2,8 -4,4 Q-5,-4 0,-10 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
              <!-- Bodom ichidagi tomircha naqsh -->
              <circle cx="0" cy="1" r="1.5" fill="#18181b"/>
              <path d="M0,-8 L0,-1" stroke="#18181b" stroke-width="0.8"/>
            </g>

            <!-- Chap bodom naqshi -->
            <g transform="translate(-14, -6) scale(0.8) rotate(-15)">
              <path d="M0,-10 Q5,-4 4,4 Q2,8 0,8 Q-2,8 -4,4 Q-5,-4 0,-10 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
              <circle cx="0" cy="1" r="1.5" fill="#18181b"/>
            </g>

            <!-- O'ng bodom naqshi -->
            <g transform="translate(14, -6) scale(0.8) rotate(15)">
              <path d="M0,-10 Q5,-4 4,4 Q2,8 0,8 Q-2,8 -4,4 Q-5,-4 0,-10 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
              <circle cx="0" cy="1" r="1.5" fill="#18181b"/>
            </g>
          </g>
        </g>

        <!-- 3c. O'NG QO'L VA HASSA (Right Arm & Carved Wooden Walking Cane) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="14" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>

          <!-- Chapan yengi -->
          <path d="M-13,-6 L13,-6 L12,68 L-12,68 Z" fill="url(#${p}chapanGrad)" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="-12" y="60" width="24" height="8" rx="1" fill="url(#${p}goldTrim)" stroke="#854d0e" stroke-width="1"/>

          <!-- Tirsak va Bilak -->
          <g id="${p}forearmR" transform="translate(0, 68)">
            <!-- Oq ko'ylak manjeti -->
            <rect x="-9,-2" width="18" height="12" rx="1" fill="url(#${p}shirtWhite)" stroke="#cbd5e1" stroke-width="1.2"/>

            <!-- Boboyning o'ng bilagi -->
            <path d="M-8,8 Q-10,34 -7,66 L7,66 Q10,34 8,8 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

            <!-- O'NG KAFT VA SILLIQLANGAN HASSA (Right Hand & Cane) -->
            <g id="${p}wristR" transform="translate(0, 66)">
              <path d="M-8,0 L8,0 L10,14 Q8,20 0,20 Q-8,20 -10,14 Z" fill="url(#${p}elderSkin)" stroke="#c25325" stroke-width="1.8"/>

              <!-- SILLIQLANGAN YOG'OCH HASSA (Polished Wooden Walking Cane) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <!-- Egri silliq dasta (Curved Cane Handle) -->
                <path d="M-6,-38 Q-18,-44 -22,-24 Q-20,-10 -6,-15" fill="none" stroke="url(#${p}caneWood)" stroke-width="8.5" stroke-linecap="round"/>
                <!-- Hassa ustki tilla halqasi (Brass ring) -->
                <rect x="-9" y="-20" width="10" height="4" rx="1" fill="url(#${p}goldTrim)" stroke="#78350f" stroke-width="0.8"/>
                <!-- Hassa asosi (Long smooth wooden shaft) -->
                <path d="M-5,-38 L5,145" fill="none" stroke="url(#${p}caneWood)" stroke-width="7.5" stroke-linecap="round"/>
                <!-- Pastki mis/rezina uchi (Brass bottom tip) -->
                <rect x="2" y="140" width="6" height="6" rx="1" fill="#eab308" stroke="#78350f" stroke-width="0.8"/>
              </g>

              <!-- Hassani mahkam tutgan nuroniy barmoqlar (Fingers wrapping handle) -->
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
 * Main drawGrandpaCharacter renderer function (100% Synchronous DOM)
 */
export function drawGrandpaCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `grpa_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = (config.scale || 1.0) * 1.0;
  const flip = config.flipX ? -1 : 1;
  const markup = getGrandpaMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'grandpa',
    'class': 'rigged-grandpa-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && GRANDPA_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = GRANDPA_PRESET_POSES[poseName] || GRANDPA_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applyGrandpaPose(containerGroup.node as unknown as SVGGElement, livePose, idPrefix);

  return containerGroup;
}

/**
 * Apply joint rotation to Qari Boboy DOM nodes synchronously
 */
export function applyGrandpaPose(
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

  // Jag' ochilishi va tabassum
  const jaw = findEl('jaw');
  if (jaw) {
    const m = Math.max(0, pose.mouth ?? 4);
    const dropY = m * 0.4;
    const rot = m * 0.25;
    jaw.setAttribute('transform', `translate(0, ${dropY}) rotate(${rot})`);
  }

  const armL = findEl('armL');
  if (armL) {
    armL.setAttribute('transform', `translate(-24, -110) rotate(${pose.armL || 0})`);
  }

  const forearmL = findEl('forearmL');
  if (forearmL) {
    forearmL.setAttribute('transform', `translate(0, 68) rotate(${pose.forearmL || 0})`);
  }

  const wristL = findEl('wristL');
  if (wristL) {
    wristL.setAttribute('transform', `translate(0, 66) rotate(${pose.wristL || 0})`);
  }

  const armR = findEl('armR');
  if (armR) {
    armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);
  }

  const forearmR = findEl('forearmR');
  if (forearmR) {
    forearmR.setAttribute('transform', `translate(0, 68) rotate(${pose.forearmR || 0})`);
  }

  const wristR = findEl('wristR');
  if (wristR) {
    wristR.setAttribute('transform', `translate(0, 66) rotate(${pose.wristR || 0})`);
  }

  const propR = findEl('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 15) rotate(${pose.sword || 0})`);
  }

  const legL = findEl('legL');
  if (legL) {
    legL.setAttribute('transform', `translate(-16, 0) rotate(${pose.legL || 0})`);
  }

  const shinL = findEl('shinL');
  if (shinL) {
    shinL.setAttribute('transform', `translate(0, 95) rotate(${pose.shinL || 0})`);
  }

  const legR = findEl('legR');
  if (legR) {
    legR.setAttribute('transform', `translate(16, 0) rotate(${pose.legR || 0})`);
  }

  const shinR = findEl('shinR');
  if (shinR) {
    shinR.setAttribute('transform', `translate(0, 95) rotate(${pose.shinR || 0})`);
  }
}
