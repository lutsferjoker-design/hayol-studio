// ============================================================================
// POLIKSIYA XODIMI (UNIFORMED POLICE OFFICER / PATRUL) — RIGGED SKELETAL RIG
// Claude-5 universalCharacter.ts namunasiga to'liq asoslangan modulli arxitektura:
//  • Standartlashtirilgan bo'g'in iyerarxiyasi va burilish nuqtalari (RIG_PIVOTS)
//  • Rasmiy politsiya xizmat formasi (Navy blue patrol uniform) va pogonlar
//  • 8 burchakli nishonli politsiya furajkasi (Peaked service cap with star badge)
//  • Ko'krakdagi sayqallangan oltin nishon (Gold Police Shield Badge) & Nameplate
//  • Taktik xizmat kamari (Duty Belt): ratsiya g'ilofi, kishan qutisi, to'qa
//  • Ko'krakdagi xizmat bodikamerasi (Body camera with red status LED)
//  • O'ng qo'lda: Taktik politsiya dubinkasi (Tactical Nightstick / Baton)
//  • Chap qo'lda: Po'lat politsiya kishanlari (Steel Handcuffs with chain)
//  • Og'iz/jag' artikulyatsiyasi (jaw) gapirish animatsiyalari uchun
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface PoliceOfficerPoseState extends HeroPoseState {
  baton?: number;
  cuffs?: number;
}

export const POLICE_OFFICER_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Patrulda tik turish (Disciplined Attention Patrol Stance)
  stand: {
    hx: 0, hy: 0, torso: 1, head: 0, cape: 0,
    armL: 18, forearmL: -25,
    armR: -18, forearmR: -30, sword: 25,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 0,
  },

  // 2. "To'xtang! Politsiya!" (Halt / Stop Signal with outstretched hand & baton ready)
  stop: {
    hx: -5, hy: 0, torso: -6, head: 4, cape: 0,
    armL: -85, forearmL: -10, // Chap qo'l kaft bilan oldinga cho'zilgan
    armR: -45, forearmR: -40, sword: 65, // O'ng qo'lda dubinka shay
    legL: -16, shinL: 10,
    legR: 14, shinR: 8,
    mouth: 14,
  },

  // 3. Qo'lga olish / Kishan solish (Presenting Handcuffs / Cuffing Suspect)
  cuff: {
    hx: 5, hy: 0, torso: 10, head: 6, cape: 0,
    armL: -75, forearmL: -45, // Kishanlar oldinga uzatilgan
    armR: -25, forearmR: -65, sword: 35, // Dubinka yonda
    legL: 12, shinL: 8,
    legR: -12, shinR: 8,
    mouth: 6,
  },

  // 4. Ratsiyada markazga xabar berish ("Markaz, 10-4! Vaziyat nazorat ostida")
  radio: {
    hx: 0, hy: 0, torso: -2, head: -8, cape: 0,
    armL: -115, forearmL: -95, // Chap qo'l yelkada mikrofonda
    armR: 15, forearmR: -25, sword: 20,
    legL: 4, shinL: 2,
    legR: -4, shinR: 2,
    mouth: 9,
  },

  // 5. Politsiya xizmat salomi (Police Formal Salute)
  salute: {
    hx: 0, hy: 0, torso: -3, head: 2, cape: 0,
    armL: 12, forearmL: -15,
    armR: -130, forearmR: -115, sword: 0, // Qo'l furajka soyaboniga tegib turibdi
    legL: 3, shinL: 2,
    legR: -3, shinR: 2,
    mouth: 2,
  },

  // 6. Hududni nazorat qilib yurish (Patrolling Walk Stride)
  patrol: {
    hx: 15, hy: 0, torso: 6, head: -2, cape: 0,
    armL: 28, forearmL: 15,
    armR: -38, forearmR: -25, sword: 35,
    legL: -25, shinL: 15,
    legR: 25, shinR: 28,
    mouth: 1,
  },

  // 7. Qat'iy so'roq qilish / Hujjat tekshirish ("Hujjatlaringizni taqdim eting!")
  interrogate: {
    hx: 0, hy: 0, torso: -5, head: 6, cape: 0,
    armL: -50, forearmL: -55,
    armR: -35, forearmR: -45, sword: 45,
    legL: 8, shinL: 6,
    legR: -14, shinR: 8,
    mouth: 15,
  },
};

export const POLICE_OFFICER_OFFSETS = {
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

export function getPoliceOfficerMarkup(idPrefix: string = 'police_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Politsiya formasi to'q ko'k gradienti (Midnight Law Enforcement Navy) -->
        <linearGradient id="${p}uniformNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="50%" stop-color="#172554"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Furajka soyaboni va charm to'q qora gradienti (Patent Leather Shine) -->
        <linearGradient id="${p}patentLeather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3f3f46"/>
          <stop offset="40%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Sayqallangan oltin nishon gradienti (Official Gold Shield Badge) -->
        <linearGradient id="${p}goldBadge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="30%" stop-color="#f59e0b"/>
          <stop offset="70%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>

        <!-- Zanglamas po'lat kishanlar gradienti (Chrome Steel Handcuffs) -->
        <linearGradient id="${p}chromeSteel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="30%" stop-color="#e2e8f0"/>
          <stop offset="70%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>

        <!-- Taktik rezina dubinka gradienti (Tactical Police Baton) -->
        <linearGradient id="${p}batonGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="50%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Taktik xizmat kamari (Heavy Duty Tactical Nylon/Leather) -->
        <linearGradient id="${p}dutyBelt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="60%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>

        <!-- Ofitser teri rangi (Disciplined, fresh officer complexion) -->
        <linearGradient id="${p}officerSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffedd5"/>
          <stop offset="50%" stop-color="#fed7aa"/>
          <stop offset="100%" stop-color="#fba76a"/>
        </linearGradient>
      </defs>

      <!-- 1. CHAP OYOQ (Forma shimi va taktik patrul etiklari) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <!-- Son qismi: To'q ko'k forma matosi -->
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.8"/>
        <!-- Yon chok / qora aksent tasmasi (Side seam piping) -->
        <line x1="-8" y1="4" x2="-7" y2="92" stroke="#090d16" stroke-width="1.8"/>
        <!-- Tizza qopqog'i -->
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>

        <g id="${p}shinL" transform="translate(0, 95)">
          <!-- Boldir qismi -->
          <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.8"/>
          <line x1="-7" y1="4" x2="-6" y2="85" stroke="#090d16" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="11" fill="#0f172a"/>

          <g id="${p}footL" transform="translate(0, 95)">
            <!-- Politsiya taktik botinkasi (Polished black tactical combat boot) -->
            <path d="M-12,-8 L11,-8 L26,10 L24,18 L-13,18 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <!-- Qalin protektorli taglik (Rugged tread sole) -->
            <rect x="-14" y="14" width="40" height="4.5" rx="1.5" fill="#18181b"/>
            <!-- Botinka iplari (Laces) -->
            <line x1="2" y1="-4" x2="10" y2="-4" stroke="#52525b" stroke-width="1.2"/>
            <line x1="4" y1="0" x2="12" y2="0" stroke="#52525b" stroke-width="1.2"/>
            <line x1="6" y1="4" x2="14" y2="4" stroke="#52525b" stroke-width="1.2"/>
            <!-- Burundagi yaltirash (Toe cap shine) -->
            <path d="M14,6 Q21,8 22,12" stroke="#71717a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-13,0 L13,0 L11,95 L-11,95 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.8"/>
        <line x1="8" y1="4" x2="7" y2="92" stroke="#090d16" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="13" fill="#0f172a"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <path d="M-11,0 L11,0 L9,95 L-9,95 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.8"/>
          <line x1="7" y1="4" x2="6" y2="85" stroke="#090d16" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="11" fill="#0f172a"/>

          <g id="${p}footR" transform="translate(0, 95)">
            <path d="M-12,-8 L11,-8 L26,10 L24,18 L-13,18 Z" fill="#09090b" stroke="#27272a" stroke-width="1.5"/>
            <rect x="-14" y="14" width="40" height="4.5" rx="1.5" fill="#18181b"/>
            <line x1="2" y1="-4" x2="10" y2="-4" stroke="#52525b" stroke-width="1.2"/>
            <line x1="4" y1="0" x2="12" y2="0" stroke="#52525b" stroke-width="1.2"/>
            <line x1="6" y1="4" x2="14" y2="4" stroke="#52525b" stroke-width="1.2"/>
            <path d="M14,6 Q21,8 22,12" stroke="#71717a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: FORMA KO'YLAGI, POGONLAR, OLTIN NISHON, TAKTIK KAMAR VA BODIKAMERA -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (PO'LAT KISHANLAR BILAN) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="13" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.5"/>
          <!-- Forma yengi -->
          <path d="M-12,0 L12,0 L10,70 L-10,70 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.5"/>

          <!-- Politsiya shevroni (Police Emblem Shoulder Patch) -->
          <g transform="translate(-8, 22)">
            <path d="M0,0 L12,0 L12,12 Q6,17 0,12 Z" fill="#1e3a8a" stroke="#f59e0b" stroke-width="1"/>
            <text x="6" y="6" font-size="3.5" font-family="sans-serif" font-weight="900" fill="#fef08a" text-anchor="middle">POLICE</text>
            <polygon points="6,7 7,9 9,9 7.5,10.5 8,12.5 6,11.5 4,12.5 4.5,10.5 3,9 5,9" fill="#f59e0b"/>
          </g>

          <g id="${p}forearmL" transform="translate(0, 70)">
            <!-- Tirsak -->
            <circle cx="0" cy="0" r="10" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.2"/>
            <!-- Quyi yeng / bilak -->
            <path d="M-10,0 L10,0 L8.5,58 L-8.5,58 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.5"/>
            <!-- Forma manjeti -->
            <rect x="-9.5" y="52" width="19" height="8" rx="2" fill="#0f172a" stroke="#1e293b" stroke-width="1"/>
            <!-- Taktik soat (Black Tactical Duty Watch) -->
            <rect x="-10.5" y="44" width="21" height="6" rx="1.5" fill="#09090b"/>
            <rect x="-4.5" y="43" width="9" height="8" rx="2" fill="#18181b" stroke="#38bdf8" stroke-width="0.8"/>
            <circle cx="0" cy="47" r="1" fill="#38bdf8"/>

            <g id="${p}wristL" transform="translate(0, 70)">
              <!-- Kaft -->
              <circle cx="0" cy="0" r="7" fill="url(#${p}officerSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}officerSkin)"/>

              <!-- PROP: SAYQALLANGAN PO'LAT KISHANLAR (CHROME STEEL HANDCUFFS) -->
              <g id="${p}propL" transform="translate(0, 10)">
                <!-- 1-halqa (Yuqori kishan) -->
                <circle cx="-1" cy="6" r="11" fill="none" stroke="url(#${p}chromeSteel)" stroke-width="3"/>
                <circle cx="-1" cy="6" r="7.5" fill="none" stroke="#334155" stroke-width="0.8"/>
                <!-- Tishli mexanizm bloki (Ratchet lock case) -->
                <rect x="5" y="1" width="6" height="10" rx="1.5" fill="#475569" stroke="#1e293b" stroke-width="0.8"/>
                <circle cx="8" cy="6" r="1.2" fill="#0f172a"/> <!-- Kalit teshigi -->

                <!-- Zanjir halqalari (Connecting Chain Links) -->
                <ellipse cx="-1" cy="20" rx="3.5" ry="5.5" fill="none" stroke="url(#${p}chromeSteel)" stroke-width="2.2"/>
                <ellipse cx="-1" cy="28" rx="3" ry="5" fill="none" stroke="url(#${p}chromeSteel)" stroke-width="2.2"/>

                <!-- 2-halqa (Pastki osilgan kishan) -->
                <circle cx="-1" cy="42" r="11" fill="none" stroke="url(#${p}chromeSteel)" stroke-width="3"/>
                <circle cx="-1" cy="42" r="7.5" fill="none" stroke="#334155" stroke-width="0.8"/>
                <rect x="-11" y="37" width="6" height="10" rx="1.5" fill="#475569" stroke="#1e293b" stroke-width="0.8"/>
                <circle cx="-8" cy="42" r="1.2" fill="#0f172a"/>

                <!-- Metall yaltirash aksenti -->
                <path d="M-8,1 Q-1,-3 6,1" stroke="#ffffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
                <path d="M-8,37 Q-1,33 6,37" stroke="#ffffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </g>

        <!-- 3b. ASOSIY GAVDA (TORSO SILUETI) -->
        <g id="${p}torsoBody">
          <!-- Forma ko'ylagi foni -->
          <path d="M-28,-115 L28,-115 L22,-5 L-22,-5 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.8"/>

          <!-- Ko'ylak yoqasi (Crisp police uniform collar) -->
          <polygon points="-16,-115 -7,-92 0,-110 7,-92 16,-115" fill="#172554" stroke="#090d16" stroke-width="1.5"/>
          <line x1="0" y1="-110" x2="0" y2="-5" stroke="#090d16" stroke-width="1.5"/>

          <!-- Chap va o'ng ko'krak cho'ntaklari (Pleated uniform pockets with buttons) -->
          <!-- Chap cho'ntak (Nishon ostida) -->
          <g transform="translate(-18, -82)">
            <rect x="0" y="0" width="14" height="18" rx="1.5" fill="#172554" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M0,0 L7,4 L14,0 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="1"/>
            <circle cx="7" cy="6" r="1.4" fill="#cbd5e1"/>
            <!-- Qalam (Pocket pen) -->
            <line x1="12" y1="-4" x2="12" y2="2" stroke="#e2e8f0" stroke-width="1.2"/>
          </g>

          <!-- O'ng cho'ntak (Nameplate ostida) -->
          <g transform="translate(4, -82)">
            <rect x="0" y="0" width="14" height="18" rx="1.5" fill="#172554" stroke="#0f172a" stroke-width="1.2"/>
            <path d="M0,0 L7,4 L14,0 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="1"/>
            <circle cx="7" cy="6" r="1.4" fill="#cbd5e1"/>
          </g>

          <!-- RASMIY OLTIN NISHON (OFFICIAL GOLD SHIELD BADGE ON LEFT CHEST) -->
          <g transform="translate(-15, -96)">
            <!-- Qalqon shaklidagi nishon konturi -->
            <path d="M0,0 L12,0 L12,10 Q6,16 0,10 Z" fill="url(#${p}goldBadge)" stroke="#b45309" stroke-width="1.2"/>
            <!-- Ichki qirralar -->
            <path d="M1.5,1.5 L10.5,1.5 L10.5,9 Q6,14 1.5,9 Z" fill="none" stroke="#fef08a" stroke-width="0.6"/>
            <!-- 7-burchakli politsiya yulduzi -->
            <polygon points="6,3 7.2,5.5 10,5.8 8,7.8 8.5,10.5 6,9.2 3.5,10.5 4,7.8 2,5.8 4.8,5.5" fill="#fef08a" stroke="#b45309" stroke-width="0.4"/>
            <circle cx="6" cy="7.2" r="1.2" fill="#1e3a8a"/>
          </g>

          <!-- ISMNOMA / NAMEPLATE (RIGHT CHEST) -->
          <g transform="translate(5, -93)">
            <rect x="0" y="0" width="13" height="4.5" rx="0.8" fill="#09090b" stroke="#f59e0b" stroke-width="0.8"/>
            <text x="6.5" y="3.4" font-size="2.6" font-family="sans-serif" font-weight="900" fill="#fef08a" text-anchor="middle">OFFICER</text>
          </g>

          <!-- AXON BODY-CAM (KO'KRAKDAGI XIZMAT BODIKAMERASI) -->
          <g transform="translate(-3.5, -74)">
            <rect x="0" y="0" width="7" height="10" rx="1.5" fill="#18181b" stroke="#09090b" stroke-width="1"/>
            <!-- Kamera linzasi -->
            <circle cx="3.5" cy="3.8" r="2.2" fill="#09090b" stroke="#38bdf8" stroke-width="0.6"/>
            <circle cx="3.5" cy="3.8" r="1" fill="#0284c7"/>
            <!-- Qizil holat indikatori (Yoniq/yozmoqda - Recording LED) -->
            <circle cx="5.2" cy="7.5" r="0.8" fill="#ef4444"/>
          </g>

          <!-- Forma tugmalari (Polished silver uniform buttons) -->
          <circle cx="0" cy="-55" r="1.6" fill="#e2e8f0" stroke="#475569" stroke-width="0.6"/>
          <circle cx="0" cy="-38" r="1.6" fill="#e2e8f0" stroke="#475569" stroke-width="0.6"/>
          <circle cx="0" cy="-22" r="1.6" fill="#e2e8f0" stroke="#475569" stroke-width="0.6"/>

          <!-- YELKA POGONLARI (SHOULDER EPAULETS WITH GOLD SNAP BUTTONS) -->
          <path d="M-28,-115 L-15,-113 L-13,-108 L-26,-107 Z" fill="#0f172a" stroke="#090d16" stroke-width="1.2"/>
          <circle cx="-16" cy="-110" r="1.4" fill="#f59e0b"/>
          <path d="M28,-115 L15,-113 L13,-108 L26,-107 Z" fill="#0f172a" stroke="#090d16" stroke-width="1.2"/>
          <circle cx="16" cy="-110" r="1.4" fill="#f59e0b"/>

          <!-- TAKTIK XIZMAT KAMARI (DUTY UTILITY BELT) -->
          <g transform="translate(0, -6)">
            <!-- Kamar asosi -->
            <rect x="-24" y="-12" width="48" height="13" rx="2" fill="url(#${p}dutyBelt)" stroke="#09090b" stroke-width="1.5"/>
            <!-- Katta sayqallangan po'lat to'qa (Duty Buckle) -->
            <rect x="-6.5" y="-13" width="13" height="15" rx="2.5" fill="url(#${p}chromeSteel)" stroke="#334155" stroke-width="1.2"/>
            <rect x="-3" y="-9.5" width="6" height="8" rx="1.5" fill="#09090b"/>
            <!-- O'ng tomonda: Ratsiya g'ilofi va antenna (Radio Holster) -->
            <rect x="13" y="-17" width="8" height="16" rx="2" fill="#09090b" stroke="#27272a" stroke-width="1"/>
            <line x1="19" y1="-17" x2="20" y2="-32" stroke="#18181b" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="15" cy="-13" r="1.2" fill="#22c55e"/> <!-- Yashil quvvat chirog'i -->
            <!-- Chap tomonda: Qo'shimcha o'qdon va kishan g'ilofi -->
            <rect x="-22" y="-15" width="8" height="15" rx="2" fill="#09090b" stroke="#27272a" stroke-width="1"/>
            <rect x="-12" y="-14" width="4" height="14" rx="1" fill="#18181b" stroke="#27272a" stroke-width="0.8"/>
          </g>
        </g>

        <!-- 3c. BOSH VA POLIKSIYA FURAJKASI (HEAD & PEAKED SERVICE CAP) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin -->
          <rect x="-7" y="0" width="14" height="20" fill="url(#${p}officerSkin)" stroke="#9a3412" stroke-width="0.8"/>

          <!-- Yuz asosi (Head silhouette) -->
          <path d="M-18,-24 C-18,-42 18,-42 18,-24 C18,-6 14,8 0,10 C-14,8 -18,-6 -18,-24 Z" fill="url(#${p}officerSkin)" stroke="#c2410c" stroke-width="1.2"/>

          <!-- Quloqlar va ratsiya quloqchini (Ears & Comms Earpiece) -->
          <circle cx="-18" cy="-12" r="4.5" fill="url(#${p}officerSkin)" stroke="#c2410c" stroke-width="0.8"/>
          <circle cx="18" cy="-12" r="4.5" fill="url(#${p}officerSkin)" stroke="#c2410c" stroke-width="0.8"/>
          <!-- Quloqchin simi (Acoustic radio coiled wire to collar) -->
          <circle cx="-17" cy="-12" r="2.2" fill="#f8fafc" stroke="#64748b" stroke-width="0.6"/>
          <path d="M-17,-10 Q-15,4 -8,18" stroke="#f8fafc" stroke-width="0.9" fill="none"/>

          <!-- Qoshlar (Disciplined, confident officer brows) -->
          <path d="M-13,-18 Q-8,-23 -3,-19" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <path d="M3,-19 Q8,-23 13,-18" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round" fill="none"/>

          <!-- Ko'zlar (Sharp, observant eyes) -->
          <ellipse cx="-8" cy="-12" rx="4" ry="3" fill="#ffffff" stroke="#1c1917" stroke-width="1"/>
          <circle cx="-7.5" cy="-12" r="2" fill="#1e3a8a"/>
          <circle cx="-7" cy="-13" r="0.8" fill="#ffffff"/>

          <ellipse cx="8" cy="-12" rx="4" ry="3" fill="#ffffff" stroke="#1c1917" stroke-width="1"/>
          <circle cx="8.5" cy="-12" r="2" fill="#1e3a8a"/>
          <circle cx="9" cy="-13" r="0.8" fill="#ffffff"/>

          <!-- Burun -->
          <path d="M0,-16 L2,-6 L-2,-4" stroke="#c2410c" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- LIP-SYNC / JAG' (MOVABLE JAW FOR SPEECH) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Og'iz chizig'i -->
            <path d="M-6,2 Q0,6 6,2" stroke="#9a3412" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path d="M-4,3 Q0,6 4,3" fill="#881337"/>
            <rect x="-2" y="2" width="4" height="1.8" rx="0.5" fill="#ffffff"/>
            <!-- Qat'iy iyak (Strong officer chin) -->
            <path d="M-3,7 Q0,9 3,7" stroke="#c2410c" stroke-width="1" fill="none" stroke-linecap="round"/>
          </g>

          <!-- POLIKSIYA FURAJKASI (PEAKED SERVICE CAP / POLICE HAT) -->
          <g id="${p}hat" transform="translate(0, -22)">
            <!-- Furajkaning keng tepa qismi (Navy Blue Crown) -->
            <path d="M-26,-18 L26,-18 L29,-3 C29,4 20,6 0,6 C-20,6 -29,4 -29,-3 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.8"/>
            <!-- Oq/oltin jiyak (Crown trim piping) -->
            <path d="M-26,-18 Q0,-22 26,-18" stroke="#fbbf24" stroke-width="1.5" fill="none"/>

            <!-- Furajka bandi (Patent leather cap band) -->
            <path d="M-24,-4 L24,-4 L22,4 L-22,4 Z" fill="#09090b" stroke="#18181b" stroke-width="1.2"/>
            <!-- Oltin o'rilgan tasma (Braided gold chin strap) -->
            <path d="M-22,0 Q0,4 22,0" stroke="#f59e0b" stroke-width="2" fill="none" stroke-dasharray="3,1"/>
            <!-- Yon tomondagi oltin tugmachalar -->
            <circle cx="-21" cy="0" r="2.2" fill="#fbbf24" stroke="#b45309" stroke-width="0.8"/>
            <circle cx="21" cy="0" r="2.2" fill="#fbbf24" stroke="#b45309" stroke-width="0.8"/>

            <!-- QORA SAYQALLANGAN SOYABON (PATENT LEATHER VISOR WITH SPECULAR HIGHLIGHT) -->
            <path d="M-22,4 C-22,4 -16,15 0,15 C16,15 22,4 22,4 C14,8 0,9 -22,4 Z" fill="url(#${p}patentLeather)" stroke="#09090b" stroke-width="1.5"/>
            <!-- Visor yaltirash chizig'i -->
            <path d="M-15,8 Q0,13 15,8" stroke="#ffffff" stroke-width="1.2" fill="none" opacity="0.75" stroke-linecap="round"/>

            <!-- FURAJKA MARKAZIDAGI OLTIN POLIKSIYA NISHONI (CAP STAR BADGE) -->
            <g transform="translate(0, -9)">
              <!-- 8 burchakli nishon yulduzi -->
              <polygon points="0,-10 2.5,-3 9.5,-3 4,1 6,8 0,4 -6,8 -4,1 -9.5,-3 -2.5,-3" fill="url(#${p}goldBadge)" stroke="#b45309" stroke-width="0.8"/>
              <circle cx="0" cy="0" r="3.2" fill="#1e3a8a" stroke="#fbbf24" stroke-width="0.8"/>
              <text x="0" y="1.2" font-size="3" font-family="sans-serif" font-weight="900" fill="#fef08a" text-anchor="middle">★</text>
            </g>
          </g>
        </g>

        <!-- 3d. O'NG QO'L (GAVDANING OLDIDA: TAKTIK POLIKSIYA DUBINKASI BILAN) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="13" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.5"/>
          <path d="M-12,0 L12,0 L10,70 L-10,70 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.5"/>

          <!-- O'ng yelkadagi shevron (Right arm chevron patch) -->
          <g transform="translate(-4, 22)">
            <path d="M0,0 L12,0 L12,12 Q6,17 0,12 Z" fill="#1e3a8a" stroke="#f59e0b" stroke-width="1"/>
            <text x="6" y="6" font-size="3.5" font-family="sans-serif" font-weight="900" fill="#fef08a" text-anchor="middle">POLICE</text>
            <polygon points="6,7 7,9 9,9 7.5,10.5 8,12.5 6,11.5 4,12.5 4.5,10.5 3,9 5,9" fill="#f59e0b"/>
          </g>

          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="10" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.2"/>
            <path d="M-10,0 L10,0 L8.5,58 L-8.5,58 Z" fill="url(#${p}uniformNavy)" stroke="#090d16" stroke-width="1.5"/>
            <rect x="-9.5" y="52" width="19" height="8" rx="2" fill="#0f172a" stroke="#1e293b" stroke-width="1"/>

            <g id="${p}wristR" transform="translate(0, 70)">
              <!-- Kaft -->
              <circle cx="0" cy="0" r="7" fill="url(#${p}officerSkin)"/>
              <rect x="-5" y="-2" width="10" height="15" rx="5" fill="url(#${p}officerSkin)"/>

              <!-- PROP: TAKTIK POLIKSIYA DUBINKASI (TACTICAL POLICE BATON / NIGHTSTICK) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Qalin ushlagich (Textured grip handle) -->
                <rect x="-4.5" y="-12" width="9" height="26" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1.2"/>
                <!-- Tutqichdagi tishli rezina bo'rtiqlar (Grip ridges) -->
                <line x1="-4" y1="-8" x2="4" y2="-8" stroke="#3f3f46" stroke-width="1"/>
                <line x1="-4" y1="-4" x2="4" y2="-4" stroke="#3f3f46" stroke-width="1"/>
                <line x1="-4" y1="0" x2="4" y2="0" stroke="#3f3f46" stroke-width="1"/>
                <line x1="-4" y1="4" x2="4" y2="4" stroke="#3f3f46" stroke-width="1"/>
                <line x1="-4" y1="8" x2="4" y2="8" stroke="#3f3f46" stroke-width="1"/>

                <!-- Yon tutqich / Tonfa per (Side-handle peg) -->
                <rect x="3.5" y="-6" width="16" height="6.5" rx="2" fill="#18181b" stroke="#09090b" stroke-width="1"/>
                <circle cx="19.5" cy="-2.7" r="4.5" fill="#09090b"/>

                <!-- Dubinka asosiy cho'ziq qismi (Baton shaft) -->
                <path d="M-3.5,14 L3.5,14 L2.5,75 L-2.5,75 Z" fill="url(#${p}batonGrad)" stroke="#09090b" stroke-width="1.2"/>
                <!-- Kuchaytirilgan uch qismi (Weighted rounded baton tip) -->
                <circle cx="0" cy="76" r="4" fill="#09090b" stroke="#27272a" stroke-width="1"/>
                <!-- Tasmacha halqasi (Lanyard ring at pommel) -->
                <circle cx="0" cy="-14" r="3.5" fill="none" stroke="#71717a" stroke-width="1.5"/>

                <!-- Yorug'lik aksenti (Specular reflection on baton shaft) -->
                <line x1="-1.5" y1="16" x2="-1" y2="72" stroke="#52525b" stroke-width="1" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </g>

      </g>
    </g>
  `;
}

export function applyPoliceOfficerPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'police_'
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

export function drawPoliceOfficerCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `police_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getPoliceOfficerMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'police_officer',
    'class': 'rigged-police-officer-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = POLICE_OFFICER_PRESET_POSES[poseName] || POLICE_OFFICER_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyPoliceOfficerPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
