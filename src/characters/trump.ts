// ============================================================================
// PREZIDENT DONALD TRUMP (PRESIDENT DONALD TRUMP) — RIGGED SKELETAL RIG
// Claude-5 universalCharacter.ts namunasiga asoslangan zamonaviy modulli arxitektura:
//  • Mashhur oltinrang pompadur soch turmagi (Iconic golden swoop hair)
//  • To'q ko'k rangli rasmiy prezidentlik kostyumi (Navy Presidential Suit)
//  • Mashhur uzun qizil ipak galstuk (Signature Extra-Long Red Silk Tie)
//  • Chap yoqadagi AQSH bayrog'i nishoni (American Flag Lapel Pin)
//  • Oltin manjet tugmachalari (Gold presidential cufflinks)
//  • Chap qo'lda: Imzolangan Prezident Farmoni (Signed Executive Order Folder)
//  • O'ng qo'lda: Oltin prezidentlik qalami (Gold Executive Signing Pen)
//  • Lip-sync va nutqlar uchun harakatlanuvchi ifodali jag' (Movable Jaw)
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface TrumpPoseState extends HeroPoseState {
  pen?: number;
  order?: number;
}

export const TRUMP_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Minbarda nutq so'zlash ("Believe me! It's tremendous!")
  speech: {
    hx: 0, hy: 0, torso: 0, head: 0, cape: 0,
    armL: -45, forearmL: -55,
    armR: -45, forearmR: -55, sword: 30,
    legL: 5, shinL: 3,
    legR: -5, shinR: 3,
    mouth: 14,
  },

  // 2. Mashhur bosh barmoq ishorasi (Iconic Thumbs Up 👍)
  thumbs_up: {
    hx: 0, hy: 0, torso: 2, head: -2, cape: 0,
    armL: 16, forearmL: -25,
    armR: -75, forearmR: -35, sword: 75,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 4,
  },

  // 3. Imzolangan farmonni kameraga ko'rsatish (Displaying Signed Executive Order)
  sign_order: {
    hx: 0, hy: 0, torso: 4, head: 2, cape: 0,
    armL: -75, forearmL: -50,
    armR: -40, forearmR: -70, sword: 45,
    legL: 8, shinL: 4,
    legR: -8, shinR: 4,
    mouth: 8,
  },

  // 4. Qat'iy musht ko'tarish (Defiant Fist Pump / "Fight!")
  fist_pump: {
    hx: -5, hy: 0, torso: -6, head: 6, cape: 0,
    armL: 20, forearmL: -25,
    armR: -155, forearmR: -40, sword: 0,
    legL: -12, shinL: 8,
    legR: 14, shinR: 6,
    mouth: 18,
  },

  // 5. Mashhur miting raqsi (Signature Rally Dance / YMCA Pumping)
  dance: {
    hx: 8, hy: -4, torso: 10, head: -6, cape: 0,
    armL: -35, forearmL: -90,
    armR: -35, forearmR: -90, sword: 15,
    legL: 14, shinL: 10,
    legR: -10, shinR: 12,
    mouth: 6,
  },

  // 6. Xalqqa va tarafdorlarga salom berish (Presidential Crowd Wave)
  wave: {
    hx: 0, hy: 0, torso: -2, head: 4, cape: 0,
    armL: 12, forearmL: -15,
    armR: -120, forearmR: -25, sword: 10,
    legL: 4, shinL: 2,
    legR: -4, shinR: 2,
    mouth: 5,
  },

  // 7. Qat'iy prezident qadami (Confident Presidential Walk)
  walk: {
    hx: 15, hy: 0, torso: 5, head: -2, cape: 0,
    armL: 26, forearmL: 12,
    armR: -30, forearmR: -20, sword: 25,
    legL: -22, shinL: 14,
    legR: 22, shinR: 24,
    mouth: 2,
  },
};

export const TRUMP_OFFSETS = {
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

export function getTrumpMarkup(idPrefix: string = 'trump_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Kostyum to'q ko'k / qora gradienti (Navy Presidential Suit) -->
        <linearGradient id="${p}suitNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="50%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>

        <!-- Mashhur yorqin qizil ipak galstuk (Signature Long Red Silk Tie) -->
        <linearGradient id="${p}redTieGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="25%" stop-color="#ef4444"/>
          <stop offset="70%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>

        <!-- Mashhur tillarang soch gradienti (Golden Pompadour Swoop) -->
        <linearGradient id="${p}goldHairGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="30%" stop-color="#facc15"/>
          <stop offset="70%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>

        <!-- Oltin manjet va qalam metalli (Presidential Gold Shine) -->
        <linearGradient id="${p}goldPenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="40%" stop-color="#fbbf24"/>
          <stop offset="80%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Teri rangi (Quyoshda qoraygan / Tanned Complexion) -->
        <linearGradient id="${p}trumpSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="40%" stop-color="#fed7aa"/>
          <stop offset="80%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>

        <!-- Prezident farmoni papkasi (Executive Order Leather Dossier) -->
        <linearGradient id="${p}orderFolder" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="60%" stop-color="#172554"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Dazmollangan kostyum shimi va sayqallangan qora tufli) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.8"/>
        <!-- Dazmol chizig'i (Pressed trouser crease) -->
        <line x1="0" y1="8" x2="0" y2="90" stroke="#334155" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.8"/>
          <line x1="0" y1="8" x2="0" y2="85" stroke="#334155" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="11" fill="#0f172a"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Sayqallangan qora charm oksford tufli (Polished black oxford shoe) -->
            <path d="M-12,-6 L11,-6 L26,10 L23,17 L-13,17 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-13" y="14" width="39" height="4" rx="1.5" fill="#18181b"/>
            <!-- Tufli uchidagi nur yaltirashi (Toe shine) -->
            <path d="M12,4 Q18,6 20,10" stroke="#71717a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.8"/>
        <line x1="0" y1="8" x2="0" y2="90" stroke="#334155" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.8"/>
          <line x1="0" y1="8" x2="0" y2="85" stroke="#334155" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="11" fill="#0f172a"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-12,-6 L11,-6 L26,10 L23,17 L-13,17 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-13" y="14" width="39" height="4" rx="1.5" fill="#18181b"/>
            <path d="M12,4 Q18,6 20,10" stroke="#71717a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: PREZIDENT KOSTYUMI, OQ KO'YLAK, UZUN QIZIL GALSTUK VA AQSH NISHONI -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA: PREZIDENT FARMONI PAPKASI) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.5"/>
          <path d="M-12,0 L12,0 L10,70 L-10,70 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.5"/>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="10" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.2"/>
            <path d="M-10,0 L10,0 L8.5,58 L-8.5,58 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.5"/>
            <!-- Oq ko'ylak manjeti (White dress shirt cuff) -->
            <rect x="-9" y="52" width="18" height="6" rx="1" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <!-- Oltin manjet tugmasi (Gold cufflink) -->
            <circle cx="5" cy="55" r="1.6" fill="url(#${p}goldPenGrad)"/>

            <g id="${p}wristL" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}trumpSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}trumpSkin)"/>

              <!-- PROP: IMZOLANGAN PREZIDENT FARMONI (SIGNED EXECUTIVE ORDER FOLDER) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- Ko'k charm muqovali papka -->
                <rect x="-16" y="-6" width="32" height="42" rx="2" fill="url(#${p}orderFolder)" stroke="#1e3a8a" stroke-width="1.2"/>
                <!-- Oq farmon varag'i (Executive Order document) -->
                <rect x="-13" y="-2" width="26" height="34" rx="1" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
                <!-- AQSH Prezident Oltin Muhri (Gold Presidential Seal) -->
                <circle cx="0" cy="6" r="4.5" fill="none" stroke="url(#${p}goldPenGrad)" stroke-width="0.9"/>
                <polygon points="0,3.5 1,5.5 3,5.5 1.5,7 2,9 0,8 -2,9 -1.5,7 -3,5.5 -1,5.5" fill="url(#${p}goldPenGrad)"/>
                <!-- "EXECUTIVE ORDER" sarlavhasi -->
                <line x1="-9" y1="13" x2="9" y2="13" stroke="#0f172a" stroke-width="1.2"/>
                <line x1="-9" y1="17" x2="6" y2="17" stroke="#475569" stroke-width="0.8"/>
                <line x1="-9" y1="20" x2="9" y2="20" stroke="#64748b" stroke-width="0.8"/>
                <!-- Qora qalin marker bilan qo'yilgan mashhur imzo (Signature) -->
                <path d="M-8,26 L-5,23 L-3,27 L0,22 L3,27 L6,23 L9,26" stroke="#000000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. ASOSIY GAVDA: KOSTYUM, OQ KO'YLAK, UZUN QIZIL GALSTUK VA AQSH BAYROG'I NISHONI -->
        <g id="${p}torsoBody">
          <!-- Kostyum orqa/yon qatlami -->
          <path d="M-28,-115 L28,-115 L23,-3 L-23,-3 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.8"/>

          <!-- Oq ko'ylak V-shakli (Crisp white shirt) -->
          <polygon points="-13,-115 13,-115 7,-30 -7,-30" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>

          <!-- Kostyum yoqalari (Sharp suit lapels) -->
          <!-- Chap yoqa -->
          <path d="M-28,-115 L-10,-115 L-6,-50 L-18,-60 L-26,-115 Z" fill="#0f172a" stroke="#020617" stroke-width="1.5"/>
          <!-- O'ng yoqa -->
          <path d="M28,-115 L10,-115 L6,-50 L18,-60 L26,-115 Z" fill="#0f172a" stroke="#020617" stroke-width="1.5"/>

          <!-- Ko'ylak yoqasi (Crisp dress shirt collar tips) -->
          <polygon points="-12,-115 -4,-98 0,-106" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <polygon points="12,-115 4,-98 0,-106" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>

          <!-- AQSH BAYROG'I LAPEL PIN NISHONI (AMERICAN FLAG LAPEL PIN ON LEFT CHEST) -->
          <g transform="translate(-16, -88)">
            <rect x="0" y="0" width="8" height="5.5" rx="0.8" fill="#ffffff" stroke="url(#${p}goldPenGrad)" stroke-width="0.8"/>
            <!-- Qizil va oq chiziqlar -->
            <rect x="0" y="0" width="8" height="1" fill="#ef4444"/>
            <rect x="0" y="2" width="8" height="1" fill="#ef4444"/>
            <rect x="0" y="4" width="8" height="1.5" fill="#ef4444"/>
            <!-- Ko'k kanton va yulduzlar maydoni -->
            <rect x="0" y="0" width="3.5" height="3" fill="#1e3a8a"/>
            <circle cx="1.7" cy="1.5" r="0.6" fill="#ffffff"/>
          </g>

          <!-- KO'KRAK CHO'NTAGI VA OQ RO'MOLCHA (POCKET SQUARE) -->
          <line x1="8" y1="-75" x2="18" y2="-75" stroke="#020617" stroke-width="1.5"/>
          <polygon points="10,-75 12,-79 16,-75" fill="#ffffff"/>

          <!-- MASHHUR UZUN QIZIL GALSTUK (SIGNATURE EXTRA-LONG RED TIE) -->
          <g id="${p}tie">
            <!-- Galstuk tuguni -->
            <polygon points="-4,-105 4,-105 3,-95 -3,-95" fill="url(#${p}redTieGrad)" stroke="#7f1d1d" stroke-width="0.8"/>
            <!-- Galstukning asosiy uzun qismi (Kamar tagiga qadar cho'zilgan) -->
            <path d="M-3,-95 L3,-95 L5.5,12 L0,20 L-5.5,12 Z" fill="url(#${p}redTieGrad)" stroke="#7f1d1d" stroke-width="1"/>
            <!-- Ipak mato yaltirashi (Silk highlight crease) -->
            <path d="M-1,-93 L-1,14" stroke="#fca5a5" stroke-width="0.9" fill="none" opacity="0.65"/>
          </g>

          <!-- Kostyum tugmalari (Polished buttons) -->
          <circle cx="0" cy="-45" r="1.6" fill="#020617" stroke="#334155" stroke-width="0.6"/>
          <circle cx="0" cy="-25" r="1.6" fill="#020617" stroke="#334155" stroke-width="0.6"/>

          <!-- Qora charm kamar va oltin to'qa (Belt with Gold Buckle) -->
          <rect x="-22" y="-12" width="44" height="12" rx="2" fill="#09090b" stroke="#000000" stroke-width="1.2"/>
          <rect x="-5.5" y="-13" width="11" height="14" rx="2" fill="none" stroke="url(#${p}goldPenGrad)" stroke-width="1.2"/>
        </g>

        <!-- 3c. BOSH: OLTI RANG POMPADUR SOCH, QUYOSHDA QORAYGAN YUZ VA JAG' -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-8" y="0" width="16" height="20" fill="url(#${p}trumpSkin)" stroke="#c2410c" stroke-width="0.8"/>

          <!-- Yuz konturi -->
          <path d="M-19,-24 C-19,-40 19,-40 19,-24 C19,-6 15,8 0,11 C-15,8 -19,-6 -19,-24 Z" fill="url(#${p}trumpSkin)" stroke="#c2410c" stroke-width="1.2"/>

          <!-- Quloqlar -->
          <circle cx="-19" cy="-14" r="4.5" fill="url(#${p}trumpSkin)" stroke="#c2410c" stroke-width="0.8"/>
          <circle cx="19" cy="-14" r="4.5" fill="url(#${p}trumpSkin)" stroke="#c2410c" stroke-width="0.8"/>

          <!-- Ko'z atrofidagi xos ochroq rang (Signature lighter eye circles) -->
          <ellipse cx="-8" cy="-14" rx="6" ry="4" fill="#ffedd5" opacity="0.6"/>
          <ellipse cx="8" cy="-14" rx="6" ry="4" fill="#ffedd5" opacity="0.6"/>

          <!-- Qoshlar (Expressive, signature tilted blonde/tan brows) -->
          <path d="M-14,-20 Q-8,-26 -2,-21" stroke="#eab308" stroke-width="3" stroke-linecap="round" fill="none"/>
          <path d="M2,-21 Q8,-26 14,-20" stroke="#eab308" stroke-width="3" stroke-linecap="round" fill="none"/>

          <!-- Ko'zlar (Sharp, focused eyes) -->
          <ellipse cx="-8" cy="-14" rx="3.8" ry="2.6" fill="#ffffff" stroke="#1c1917" stroke-width="0.9"/>
          <circle cx="-7.5" cy="-14" r="1.8" fill="#0284c7"/>
          <circle cx="-7" cy="-15" r="0.7" fill="#ffffff"/>

          <ellipse cx="8" cy="-14" rx="3.8" ry="2.6" fill="#ffffff" stroke="#1c1917" stroke-width="0.9"/>
          <circle cx="8.5" cy="-14" r="1.8" fill="#0284c7"/>
          <circle cx="9" cy="-15" r="0.7" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M0,-18 L2.5,-6 L-2.5,-4" stroke="#c2410c" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- LIP-SYNC / JAG' (MOVABLE JAW FOR SPEECHES & ORATORY) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Mashhur ochiq gapirish og'zi / nutq lablari -->
            <path d="M-7,3 Q0,8 7,3" stroke="#9a3412" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M-5,4 Q0,8 5,4" fill="#881337"/>
            <rect x="-3" y="3" width="6" height="2" rx="0.5" fill="#ffffff"/>
            <!-- Qat'iy iyak chizig'i -->
            <path d="M-4,8 Q0,10.5 4,8" stroke="#c2410c" stroke-width="1" fill="none" stroke-linecap="round"/>
          </g>

          <!-- MASHHUR OLTIN SOCH TURMAGI (SIGNATURE GOLDEN SWOOP POMPADOUR) -->
          <g id="${p}hair" transform="translate(0, -22)">
            <!-- Sochning orqa va yon qatlamlari -->
            <path d="M-23,-6 Q-26,-26 0,-28 Q26,-26 23,-6 C25,2 22,10 20,12 C18,7 18,-6 14,-14 C0,-18 -14,-14 -18,-6 C-22,7 -20,12 -23,-6 Z" fill="url(#${p}goldHairGrad)" stroke="#b45309" stroke-width="1"/>

            <!-- Sochning mashhur oldinga va yonga qarab qayrilgan qismi (The Famous Swoop) -->
            <path d="M-25,-10 C-22,-32 8,-36 24,-24 C28,-20 28,-10 24,-4 C16,-12 4,-18 -8,-16 C-16,-14 -22,-6 -25,-10 Z" fill="url(#${p}goldHairGrad)" stroke="#ca8a04" stroke-width="1.2"/>

            <!-- Oldingi soch tolalari va hajm (Hair volume & fringe strands) -->
            <path d="M-21,-14 Q-4,-24 18,-14" stroke="#fef08a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <path d="M-18,-8 Q-2,-18 14,-8" stroke="#fef08a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M-15,-2 Q-1,-12 10,-3" stroke="#fde047" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: OLTIN PREZIDENTLIK QALAMI / BOSH BARMOQ) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <circle cx="0" cy="0" r="13" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.5"/>
          <path d="M-12,0 L12,0 L10,70 L-10,70 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.5"/>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="10" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.2"/>
            <path d="M-10,0 L10,0 L8.5,58 L-8.5,58 Z" fill="url(#${p}suitNavy)" stroke="#020617" stroke-width="1.5"/>
            <!-- Oq ko'ylak manjeti -->
            <rect x="-9" y="52" width="18" height="6" rx="1" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
            <circle cx="-5" cy="55" r="1.6" fill="url(#${p}goldPenGrad)"/>

            <g id="${p}wristR" transform="translate(0, 70)">
              <circle cx="0" cy="0" r="7" fill="url(#${p}trumpSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}trumpSkin)"/>

              <!-- PROP: OLTIN PREZIDENTLIK QALAMI VA BOSH BARMOQ (GOLD SIGNING PEN & THUMBS UP) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Oltin prezidentlik ruchkasi (Presidential Gold Signature Pen) -->
                <path d="M-2.5,-16 L2.5,-16 L1.8,24 L-1.8,24 Z" fill="url(#${p}goldPenGrad)" stroke="#78350f" stroke-width="0.8"/>
                <!-- Ruchka uchi va qopqog'i -->
                <polygon points="-1.8,24 1.8,24 0,30" fill="#09090b"/>
                <rect x="-3" y="-12" width="6" height="5" rx="1" fill="url(#${p}goldPenGrad)" stroke="#78350f" stroke-width="0.6"/>
                <line x1="2.5" y1="-12" x2="2.5" y2="-2" stroke="#78350f" stroke-width="1.2"/>

                <!-- Bosh barmoq ifodasi (Thumbs up thumb) -->
                <path d="M3,0 Q7,-6 10,-3 Q12,2 8,5 Z" fill="url(#${p}trumpSkin)" stroke="#c2410c" stroke-width="0.8"/>
              </g>
            </g>
          </g>
        </g>

      </g>
    </g>
  `;
}

export function applyTrumpPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'trump_'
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

export function drawTrumpCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `trump_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getTrumpMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'trump',
    'class': 'rigged-trump-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'speech';
  const basePose = TRUMP_PRESET_POSES[poseName] || TRUMP_PRESET_POSES.speech;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyTrumpPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
