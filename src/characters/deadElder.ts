// ============================================================================
// MURDA QARI BOBOY (DECEASED ELDER / CORPSE GRANDPA) — RIGGED SKELETAL CHARACTER
// Dahshatli va ta'sirchan qari murda personaj:
// Oqargan-ko'kimtir chirigan murda terisi, chuqur ajinlar, peshonada jigar dog'lari,
// Ko'zlari oqargan xira/ko'r tumanli murda ko'zlari, osilgan qotib qolgan jag',
// Siyrak oq sochlar, ko'kragiga tushgan uzun to'zg'igan oppoq soqol va mo'ylov,
// Yirtilgan eski dafn kafani / qadimiy to'n (chapan), ochiq qovurg'alar va ko'krakdagi murda choklari,
// Ingichka suyakdor ozg'in qari qo'llar, uzun qotgan tirnoqlar, yog'och egri hassa.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface DeadElderPoseState extends HeroPoseState {
  cane?: number;
}

export const DEAD_ELDER_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Qotib qolgan egri turish (Stiff hunched undead stand)
  stand: {
    hx: 0, hy: 2, torso: 12, head: -10, cape: 0,
    armL: 18, forearmL: -35, wristL: 12,
    armR: -40, forearmR: -30, wristR: 15, sword: 20,
    legL: 8, shinL: 6,
    legR: -8, shinR: 10,
    mouth: 6,
  },

  // 2. Yerda / Tobutda yotgan jonsiz murda (Dead corpse lying flat / Rigor mortis)
  dead: {
    hx: 0, hy: 110, torso: 88, head: -5, cape: 0,
    armL: 82, forearmL: -10, wristL: 0,
    armR: 82, forearmR: -10, wristR: 0, sword: 0,
    legL: -2, shinL: 2,
    legR: -2, shinR: 2,
    mouth: 10,
  },

  // 3. Tobutda qo'llari ko'kragida xoch qilingan dafn holati (Burial repose - Hands crossed over chest)
  coffin_rest: {
    hx: 0, hy: 80, torso: 85, head: 0, cape: 0,
    armL: 20, forearmL: -115, wristL: -30,
    armR: 20, forearmR: -115, wristR: 30, sword: 0,
    legL: 0, shinL: 0,
    legR: 0, shinR: 0,
    mouth: 0,
  },

  // 4. Qabrdan / Tobutdan sekin bosh ko'tarib uyg'onish (Rising from the grave / coffin)
  rise: {
    hx: 0, hy: 45, torso: 42, head: -28, cape: 0,
    armL: -55, forearmL: -25, wristL: 25,
    armR: -65, forearmR: -20, wristR: 30, sword: 15,
    legL: 25, shinL: 40,
    legR: -15, shinR: 35,
    mouth: 18,
  },

  // 5. Sudralib, og'ir qadam tashlash (Limping shuffling drag walk)
  walk: {
    hx: 12, hy: 5, torso: 18, head: -14, cape: 0,
    armL: 32, forearmL: 15, wristL: 10,
    armR: -50, forearmR: -25, wristR: 20, sword: 35,
    legL: -28, shinL: 14,
    legR: 26, shinR: 42,
    mouth: 8,
  },

  // 6. Titroq suyakli qo'llarni cho'zish (Reaching out withered bony hands)
  reach: {
    hx: 10, hy: 4, torso: 15, head: -12, cape: 0,
    armL: -85, forearmL: -10, wristL: 25,
    armR: -90, forearmR: -12, wristR: 25, sword: 20,
    legL: 10, shinL: 8,
    legR: -12, shinR: 14,
    mouth: 14,
  },

  // 7. Dahshatli arvohona nola / qarg'ish (Spectral scream / curse)
  curse: {
    hx: 0, hy: -4, torso: -14, head: 24, cape: 0,
    armL: -120, forearmL: -35, wristL: 45,
    armR: -125, forearmR: -30, wristR: 45, sword: 65,
    legL: 16, shinL: 12,
    legR: -16, shinR: 18,
    mouth: 32,
  },

  // 8. Jonsiz qulash (Collapsing corpse)
  collapse: {
    hx: -8, hy: 55, torso: 65, head: 32, cape: 0,
    armL: 45, forearmL: -55, wristL: -20,
    armR: 55, forearmR: -45, wristR: -20, sword: -15,
    legL: -45, shinL: 70,
    legR: 45, shinR: 60,
    mouth: 20,
  },

  // 9. Qadimgi hassaga suyanish (Leaning on ancient gnarled cane)
  lean_cane: {
    hx: 4, hy: 0, torso: 10, head: -8, cape: 0,
    armL: 15, forearmL: -25, wristL: 10,
    armR: -48, forearmR: -42, wristR: 18, sword: 18,
    legL: 6, shinL: 5,
    legR: -6, shinR: 8,
    mouth: 4,
  },
};

export const DEAD_ELDER_OFFSETS = {
  torso: [0, 0],
  head: [0, -135],
  jaw: [0, 0],
  armL: [-24, -110],
  forearmL: [0, 70],
  wristL: [0, 68],
  armR: [24, -110],
  forearmR: [0, 70],
  wristR: [0, 68],
  cane: [0, 15],
  legL: [-16, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
  footR: [0, 95],
} as const;

/**
 * Returns Dead Elder (Murda Boboy) Master SVG Markup
 */
export function getDeadElderMarkup(idPrefix: string = 'delder_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Murdaning muzdek oqargan-ko'kimtir terisi (Cold Corpse Skin Gradient) -->
        <linearGradient id="${p}corpseSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0"/>
          <stop offset="35%" stop-color="#cbd5e1"/>
          <stop offset="70%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>

        <!-- Ko'karish va chirish soyasi (Post-mortem Lividity / Cyanotic Shadow) -->
        <linearGradient id="${p}corpseShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Eski sarg'aygan dafn kafani / mato (Aged Burial Shroud Linen) -->
        <linearGradient id="${p}shroudGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="40%" stop-color="#e2e8f0"/>
          <stop offset="75%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>

        <!-- Eskirgan to'q rangli to'n / chapan (Antique Faded Robe) -->
        <linearGradient id="${p}robeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>

        <!-- Ochiq qovurg'a va suyak rangi (Ivory Skeletal Bone) -->
        <linearGradient id="${p}boneGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>

        <!-- Keksa oppoq soqol va siyrak sochlar (Aged Wispy White Hair) -->
        <linearGradient id="${p}beardGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#f8fafc"/>
          <stop offset="85%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>

        <!-- Qadimgi egri yog'och hassa (Antique Gnarled Wooden Cane) -->
        <linearGradient id="${p}caneWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#78350f"/>
          <stop offset="40%" stop-color="#582405"/>
          <stop offset="100%" stop-color="#2c1103"/>
        </linearGradient>

        <!-- Tumanli murda nuri (Eerie Spectral Mist Aura) -->
        <radialGradient id="${p}spectralAura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.25"/>
          <stop offset="60%" stop-color="#0284c7" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- QABR AURA TUMANI (Faint Spectral Mist at Base) -->
      <ellipse cx="0" cy="180" rx="90" ry="25" fill="url(#${p}spectralAura)"/>

      <!-- 1. ORQA CHAP OYOQ (Left Leg: Tattered shroud pants, gaunt bony ankle & foot) -->
      <g id="${p}legL" transform="translate(-16, 0)">
        <!-- Son qismi (Thigh in faded shroud pants) -->
        <path d="M-10,0 L11,0 L9,95 L-11,95 Z" fill="url(#${p}shroudGrad)" stroke="#475569" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#334155"/>

        <!-- Boldir / tizza bo'g'ini -->
        <g id="${p}shinL" transform="translate(0, 95)">
          <!-- Bo'rtib chiqqan tizza suyagi (Bony Patella) -->
          <circle cx="0" cy="4" r="8" fill="url(#${p}boneGrad)" stroke="#64748b" stroke-width="1.8"/>

          <!-- Yirtilgan shim etagi (Torn hem) -->
          <path d="M-10,12 L10,12 L8,70 L4,78 L0,68 L-4,80 L-9,70 Z" fill="url(#${p}shroudGrad)" stroke="#475569" stroke-width="2"/>

          <!-- Qari murdaning ozg'in suyagi va to'piq bo'g'ini -->
          <path d="M-6,70 L6,70 L5,92 L-5,92 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="1.8"/>
          <!-- To'piq suyagi do'ngligi (Ankle malleolus) -->
          <circle cx="-5" cy="88" r="3.5" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1"/>

          <!-- Jonsiz ozg'in qari oyoq kafti (Emaciated Dead Foot & Toes) -->
          <path d="M-10,90 L26,90 Q30,96 18,98 L-12,98 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>
          <!-- Oyoq barmoqlari va qotgan tirnoqlar -->
          <circle cx="24" cy="94" r="2.8" fill="url(#${p}corpseSkin)" stroke="#475569" stroke-width="1"/>
          <line x1="24" y1="92" x2="26" y2="92" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="18" cy="94" r="2.5" fill="url(#${p}corpseSkin)" stroke="#475569" stroke-width="1"/>
          <!-- Pay va tomir chiziqlari (Extensor tendons) -->
          <line x1="-2" y1="88" x2="16" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,1"/>
        </g>
      </g>

      <!-- 2. OLD O'NG OYOQ (Right Leg: Weathered burial shroud, bony skeleton knee) -->
      <g id="${p}legR" transform="translate(16, 0)">
        <path d="M-11,0 L10,0 L11,95 L-9,95 Z" fill="url(#${p}shroudGrad)" stroke="#475569" stroke-width="2"/>
        <circle cx="0" cy="0" r="11" fill="#334155"/>

        <g id="${p}shinR" transform="translate(0, 95)">
          <!-- Bo'rtib chiqqan tizza suyagi -->
          <circle cx="1" cy="4" r="8" fill="url(#${p}boneGrad)" stroke="#64748b" stroke-width="1.8"/>

          <!-- Yirtilgan shim etagi -->
          <path d="M-9,12 L10,12 L9,72 L5,80 L0,70 L-3,81 L-8,72 Z" fill="url(#${p}shroudGrad)" stroke="#475569" stroke-width="2"/>

          <!-- Ozg'in boldir va to'piq -->
          <path d="M-5,72 L5,72 L4,92 L-4,92 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="1.8"/>
          <circle cx="4" cy="88" r="3.5" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1"/>

          <!-- O'ng oyoq kafti va qotgan tirnoqlar -->
          <path d="M-10,90 L26,90 Q30,96 18,98 L-12,98 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>
          <circle cx="24" cy="94" r="2.8" fill="url(#${p}corpseSkin)" stroke="#475569" stroke-width="1"/>
          <line x1="24" y1="92" x2="26" y2="92" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="18" cy="94" r="2.5" fill="url(#${p}corpseSkin)" stroke="#475569" stroke-width="1"/>
          <line x1="-2" y1="88" x2="16" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,1"/>
        </g>
      </g>

      <!-- 3. TANA (Torso: Bukur qariya qaddi, eski chapan, kafan, ochiq qovurg'alar va murda choklari) -->
      <g id="${p}torso" transform="translate(0, 0)">

        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA BO'G'LANGAN) -->
        <g id="${p}armL" transform="translate(-24, -110)">
          <!-- Yelka bo'g'ini (Shoulder joint) -->
          <circle cx="0" cy="0" r="12" fill="#475569" stroke="#1e293b" stroke-width="2"/>

          <!-- Yirtilgan keng yeng (Torn flowing shroud sleeve) -->
          <path d="M-13,-6 L13,-6 L11,32 L4,40 L-2,30 L-8,38 L-12,30 Z" fill="url(#${p}robeGrad)" stroke="#0f172a" stroke-width="2"/>

          <!-- Ingichka ozg'in qari murda yelkasi (Emaciated Upper Arm) -->
          <path d="M-9,22 Q-12,46 -8,70 L8,70 Q12,46 9,22 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>
          <!-- Ko'kargan tomir izi -->
          <path d="M-2,28 Q1,46 -1,62" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/>

          <!-- Tirsak bo'g'ini va Bilak (Forearm & Bony Elbow) -->
          <g id="${p}forearmL" transform="translate(0, 70)">
            <!-- Bony Elbow Joint (Tirsak suyagi uchi) -->
            <circle cx="0" cy="0" r="9" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.8"/>

            <!-- Murda bilagi -->
            <path d="M-8,-2 Q-11,32 -7,68 L7,68 Q11,32 8,-2 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>

            <!-- Eski chirigan kafan bog'ichi (Torn Shroud Bandage) -->
            <path d="M-9,18 L9,18 L8,32 L-8,32 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
            <line x1="-9" y1="24" x2="9" y2="26" stroke="#475569" stroke-width="1.5"/>

            <!-- BUTUN SUYAKDOR KAFT VA TIRNOQLI BARMOQLAR (Withered Hand & Long Nails) -->
            <g id="${p}wristL" transform="translate(0, 68)">
              <!-- Kaft asosi -->
              <path d="M-8,0 L8,0 L10,14 Q8,20 0,20 Q-8,20 -10,14 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>

              <!-- Qari egri barmoqlar (Arthritic Crooked Fingers) -->
              <!-- Barmoq 1 -->
              <path d="M-7,12 L-11,22 L-9,30" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <polygon points="-11,29 -7,29 -9,36" fill="#1e293b"/>
              <!-- Barmoq 2 -->
              <path d="M-2,14 L-3,25 L0,34" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <polygon points="-2,33 2,33 0,40" fill="#1e293b"/>
              <!-- Barmoq 3 -->
              <path d="M3,13 L5,24 L7,31" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <polygon points="5,30 9,30 7,37" fill="#1e293b"/>
              <!-- Bosh barmoq -->
              <path d="M7,6 L14,13 L13,19" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="3.5" stroke-linecap="round"/>
              <polygon points="11,18 15,17 14,24" fill="#1e293b"/>
            </g>
          </g>
        </g>

        <!-- Tana asosi: Eskirgan qadimiy to'n (chapan) va kafan matosi -->
        <path d="M-30,-124 L30,-124 L24,14 L-24,14 Z" fill="url(#${p}shroudGrad)" stroke="#334155" stroke-width="2.5"/>

        <!-- Ustki to'n (Open Dark Antique Chapan) -->
        <path d="M-34,-126 L-10,-126 L-14,-30 L-26,14 L-34,10 Z" fill="url(#${p}robeGrad)" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M34,-126 L10,-126 L14,-30 L26,14 L34,10 Z" fill="url(#${p}robeGrad)" stroke="#0f172a" stroke-width="2.2"/>

        <!-- OCHIQ KO'KRAK VA BO'RTIB CHIQORGAN QOVURG'ALAR (Sunken Chest & Exposed Ribs) -->
        <g id="${p}chest" transform="translate(0, -95)">
          <!-- Bo'yin osti chuqurchasi va o'mrov suyaklari (Clavicles) -->
          <path d="M-18,-15 Q-8,-10 0,-14 Q8,-10 18,-15" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="0" cy="-14" rx="4" ry="2.5" fill="#1e293b" opacity="0.6"/>

          <!-- Qovurg'a sohasidagi chuqur qoramtir soya -->
          <ellipse cx="0" cy="18" rx="16" ry="26" fill="#1e293b" opacity="0.5"/>

          <!-- Ko'krak qafasi qovurg'alari (Ribs) -->
          <path d="M-14,2 Q0,-1 14,2" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-16,12 Q0,9 16,12" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-14,22 Q0,19 14,22" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-11,32 Q0,29 11,32" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3" stroke-linecap="round"/>

          <!-- Ko'krakdagi qora murda/autopsiya choklari (Mortuary Chest Stitches) -->
          <line x1="0" y1="-8" x2="0" y2="46" stroke="#09090b" stroke-width="2"/>
          <line x1="-5" y1="0" x2="5" y2="-2" stroke="#09090b" stroke-width="1.8"/>
          <line x1="-6" y1="10" x2="6" y2="8" stroke="#09090b" stroke-width="1.8"/>
          <line x1="-5" y1="20" x2="5" y2="18" stroke="#09090b" stroke-width="1.8"/>
          <line x1="-5" y1="30" x2="5" y2="28" stroke="#09090b" stroke-width="1.8"/>
          <line x1="-4" y1="40" x2="4" y2="38" stroke="#09090b" stroke-width="1.8"/>
        </g>

        <!-- Beldagi chirigan chilvir / arqon belbog' (Frayed Rope Cord Belt) -->
        <path d="M-26,-6 L26,-6 L24,8 L-24,8 Z" fill="#57534e" stroke="#292524" stroke-width="2"/>
        <line x1="-24" y1="1" x2="24" y2="1" stroke="#a8a29e" stroke-width="1.8" stroke-dasharray="4,2"/>
        <!-- Tushib turgan arqon uchi -->
        <path d="M-4,8 Q-8,22 -5,35" fill="none" stroke="#57534e" stroke-width="3" stroke-linecap="round"/>

        <!-- 4. BOSH VA DAHSHTLI QARI MURDA YUZI (Head, Wrinkles, Dead Eyes, Long White Beard) -->
        <g id="${p}head" transform="translate(0, -135)">
          <!-- Bo'yin (Gaunt wrinkled neck with prominent throat bone) -->
          <polygon points="-10,0 -7,16 9,16 12,0" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>
          <line x1="0" y1="2" x2="1" y2="14" stroke="#64748b" stroke-width="2"/>

          <!-- Orqa siyrak oq sochlar (Wispy Back Hair) -->
          <path d="M-26,-20 Q-38,-6 -32,12 M-24,-35 Q-36,-20 -30,-4 M-20,-48 Q-32,-35 -28,-18" fill="none" stroke="url(#${p}beardGrad)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M26,-20 Q38,-6 32,12 M24,-35 Q36,-20 30,-4 M20,-48 Q32,-35 28,-18" fill="none" stroke="url(#${p}beardGrad)" stroke-width="2.5" stroke-linecap="round"/>

          <!-- BOSH SUYAGI VA KEKSA YUZ FORMATIONI (Skull & Sunken Forehead) -->
          <path d="M-26,-42 Q-26,-66 0,-68 Q24,-66 26,-42 Q30,-20 25,6 Q18,18 0,18 Q-18,18 -25,6 Q-30,-20 -26,-42 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2.5"/>

          <!-- Peshonadagi jigar dog'lari (Liver / Age spots on cranium) -->
          <circle cx="-10" cy="-56" r="2.2" fill="#64748b" opacity="0.6"/>
          <circle cx="-4" cy="-60" r="1.6" fill="#64748b" opacity="0.6"/>
          <circle cx="8" cy="-54" r="2.8" fill="#64748b" opacity="0.6"/>
          <circle cx="14" cy="-58" r="1.8" fill="#64748b" opacity="0.5"/>

          <!-- Peshonadagi chuqur ajinlar (Deep Forehead Wrinkles) -->
          <path d="M-18,-50 Q0,-56 18,-50" fill="none" stroke="#475569" stroke-width="1.8"/>
          <path d="M-16,-43 Q0,-49 16,-43" fill="none" stroke="#475569" stroke-width="1.8"/>
          <path d="M-14,-37 Q0,-42 14,-37" fill="none" stroke="#475569" stroke-width="1.8"/>

          <!-- Qosh suyagi va o'rtadagi chuqur ajin (Furrowed brow) -->
          <path d="M-20,-32 Q-10,-36 -2,-31" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <path d="M20,-32 Q10,-36 2,-31" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="-1" y1="-38" x2="-1" y2="-30" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="2" y1="-37" x2="2" y2="-29" stroke="#1e293b" stroke-width="1.8"/>

          <!-- Qari siyrak oppoq qoshlar (White bushy straggly eyebrows) -->
          <path d="M-22,-33 Q-11,-39 -3,-33" fill="none" stroke="url(#${p}beardGrad)" stroke-width="3" stroke-linecap="round"/>
          <path d="M22,-33 Q11,-39 3,-33" fill="none" stroke="url(#${p}beardGrad)" stroke-width="3" stroke-linecap="round"/>

          <!-- Cho'kib ketgan ko'z kosalari (Sunken Eye Sockets) -->
          <ellipse cx="-11" cy="-24" rx="9" ry="8" fill="#1e293b" opacity="0.7"/>
          <ellipse cx="11" cy="-24" rx="9" ry="8" fill="#1e293b" opacity="0.7"/>

          <!-- KO'ZLAR: OQARIB KETGAN XIRA MURDA KO'ZLARI (Dead Glassy Milky Eyes) -->
          <!-- Chap ko'z -->
          <ellipse cx="-11" cy="-24" rx="6.5" ry="5.5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <ellipse cx="-11" cy="-24" rx="3.5" ry="3.5" fill="#94a3b8" opacity="0.7"/>
          <circle cx="-11" cy="-24" r="1.8" fill="#cbd5e1"/>
          <!-- Qizarib qotgan mayda tomirchalar -->
          <path d="M-17,-25 Q-14,-24 -12,-26 M-7,-25 Q-9,-24 -10,-22" fill="none" stroke="#991b1b" stroke-width="0.8" opacity="0.7"/>

          <!-- O'ng ko'z -->
          <ellipse cx="11" cy="-24" rx="6.5" ry="5.5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <ellipse cx="11" cy="-24" rx="3.5" ry="3.5" fill="#94a3b8" opacity="0.7"/>
          <circle cx="11" cy="-24" r="1.8" fill="#cbd5e1"/>
          <path d="M5,-25 Q8,-24 10,-26 M17,-25 Q15,-24 13,-22" fill="none" stroke="#991b1b" stroke-width="0.8" opacity="0.7"/>

          <!-- Osilib qolgan ko'z qovoqlari va ko'kargan doiralar (Dark under-eye bags) -->
          <path d="M-18,-20 Q-11,-16 -4,-20" fill="none" stroke="#334155" stroke-width="1.8"/>
          <path d="M4,-20 Q11,-16 18,-20" fill="none" stroke="#334155" stroke-width="1.8"/>

          <!-- Cho'kkan yonoq suyaklari (Zygomatic Cheekbones) -->
          <path d="M-22,-14 Q-16,-6 -20,2" fill="none" stroke="#475569" stroke-width="2"/>
          <path d="M22,-14 Q16,-6 20,2" fill="none" stroke="#475569" stroke-width="2"/>

          <!-- Ingichka egri burun va qora burun teshiklari (Hooked Thin Aged Nose) -->
          <path d="M0,-32 L-2,-14 L3,-10 L-2,-8" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="-4,-10 -1,-13 0,-9" fill="#0f172a"/>
          <polygon points="1,-9 2,-13 5,-10" fill="#0f172a"/>

          <!-- OCHILUVCHI PASTKI JAG', SARG'AYGAN TISHLAR VA UZUN SOQOL (Articulated Jaw & Beard) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <!-- Qoramtir og'iz bo'shlig'i (Oral Cavity) -->
            <ellipse cx="0" cy="-1" rx="9" ry="6" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/>
            <!-- Qolgan sarg'aygan siyrak 2 ta tish (A few yellowed decayed teeth) -->
            <rect x="-4" y="-5" width="2.5" height="4" rx="0.5" fill="#fef08a" stroke="#713f12" stroke-width="0.8"/>
            <rect x="2" y="-5" width="2.2" height="3.5" rx="0.5" fill="#fef9c3" stroke="#854d0e" stroke-width="0.8"/>

            <!-- Pastki jag' suyagi -->
            <path d="M-12,-4 Q0,-2 12,-4 Q10,12 0,14 Q-10,12 -12,-4 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>
            <rect x="-1" y="2" width="2.5" height="3.5" rx="0.5" fill="#ca8a04" stroke="#713f12" stroke-width="0.8"/>

            <!-- Siyrak oppoq osilgan mo'ylov (Drooping White Mustache) -->
            <path d="M-1,-7 Q-12,-4 -18,2 Q-10,6 -2,-3" fill="url(#${p}beardGrad)" stroke="#cbd5e1" stroke-width="1.2"/>
            <path d="M1,-7 Q12,-4 18,2 Q10,6 2,-3" fill="url(#${p}beardGrad)" stroke="#cbd5e1" stroke-width="1.2"/>

            <!-- UZUN TO'ZG'IGAN OPPOQ QARI SOQOL (Long flowing weathered white beard cascading over chest) -->
            <g id="${p}beard">
              <!-- Asosiy soqol tanasi -->
              <path d="M-16,4 Q-22,35 -14,65 Q-8,88 0,95 Q8,88 14,65 Q22,35 16,4 Q8,10 0,10 Q-8,10 -16,4 Z" fill="url(#${p}beardGrad)" stroke="#94a3b8" stroke-width="1.8"/>

              <!-- To'zg'igan soqol tolalari va chiziqlari (Individual wispy hair strands) -->
              <path d="M-10,14 Q-14,45 -8,78" fill="none" stroke="#ffffff" stroke-width="1.5"/>
              <path d="M-4,16 Q-6,52 0,86" fill="none" stroke="#ffffff" stroke-width="1.8"/>
              <path d="M3,16 Q5,52 1,84" fill="none" stroke="#ffffff" stroke-width="1.8"/>
              <path d="M10,14 Q14,45 8,78" fill="none" stroke="#ffffff" stroke-width="1.5"/>

              <!-- Soqol uchidagi ajralgan tolalari -->
              <path d="M-8,78 Q-5,92 -2,98 M0,86 Q2,94 1,102 M8,78 Q5,92 3,98" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
            </g>
          </g>
        </g>

        <!-- 3c. O'NG QO'L VA HASSA (Right Arm & Ancient Gnarled Cane) -->
        <g id="${p}armR" transform="translate(24, -110)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="12" fill="#475569" stroke="#1e293b" stroke-width="2"/>

          <!-- Yirtilgan yeng -->
          <path d="M-13,-6 L13,-6 L12,28 L6,36 L0,28 L-6,36 L-11,28 Z" fill="url(#${p}robeGrad)" stroke="#0f172a" stroke-width="2"/>

          <!-- Ozg'in qari yelka suyagi va terisi -->
          <path d="M-9,20 Q-12,46 -8,70 L8,70 Q12,46 9,20 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>
          <path d="M0,26 Q-3,44 1,60" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/>

          <!-- Tirsak va Bilak -->
          <g id="${p}forearmR" transform="translate(0, 70)">
            <circle cx="0" cy="0" r="9" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.8"/>

            <!-- Bilak tanasi -->
            <path d="M-8,-2 Q-11,32 -7,68 L7,68 Q11,32 8,-2 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>

            <!-- Chirigan kafan matosi bog'ichi -->
            <path d="M-9,16 L9,16 L8,30 L-8,30 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>

            <!-- O'NG KAFT VA EGRI HASSA (Right Hand & Gnarled Cane) -->
            <g id="${p}wristR" transform="translate(0, 68)">
              <!-- Kaft asosi -->
              <path d="M-8,0 L8,0 L10,14 Q8,20 0,20 Q-8,20 -10,14 Z" fill="url(#${p}corpseSkin)" stroke="#334155" stroke-width="2"/>

              <!-- Qadimgi egri yog'och hassa (Gnarled Wooden Cane) -->
              <g id="${p}propR" transform="translate(0, 15)">
                <!-- Hassa dagi egri ilmoq boshi (Curved Cane Handle) -->
                <path d="M-4,-40 Q-18,-45 -22,-25 Q-20,-10 -6,-15" fill="none" stroke="url(#${p}caneWood)" stroke-width="8" stroke-linecap="round"/>
                <!-- Hassa asosi (Long rustic walking stick) -->
                <path d="M-4,-40 L6,140" fill="none" stroke="url(#${p}caneWood)" stroke-width="7" stroke-linecap="round"/>
                <!-- Yog'och yoriqlari va tugunlari -->
                <circle cx="-1" cy="0" r="3.5" fill="#2c1103"/>
                <line x1="0" y1="30" x2="2" y2="70" stroke="#1c0d02" stroke-width="1.5"/>
                <circle cx="3" cy="80" r="3" fill="#2c1103"/>
                <line x1="4" y1="95" x2="5" y2="130" stroke="#1c0d02" stroke-width="1.5"/>
              </g>

              <!-- Hassani changallab ushlagan suyakdor barmoqlar (Gripping bony fingers) -->
              <path d="M-8,8 Q-12,16 -4,22" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="4" stroke-linecap="round"/>
              <polygon points="-7,21 -3,21 -5,27" fill="#1e293b"/>
              <path d="M-3,10 Q-6,18 2,24" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="4" stroke-linecap="round"/>
              <polygon points="-1,23 3,23 1,29" fill="#1e293b"/>
              <path d="M3,9 Q1,18 8,23" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="4" stroke-linecap="round"/>
              <polygon points="5,22 9,22 7,28" fill="#1e293b"/>
              <path d="M7,4 Q14,8 10,16" fill="none" stroke="url(#${p}corpseSkin)" stroke-width="4" stroke-linecap="round"/>
              <polygon points="8,15 12,14 11,20" fill="#1e293b"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

/**
 * Main drawDeadElderCharacter renderer function (100% Synchronous DOM)
 */
export function drawDeadElderCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `delder_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = (config.scale || 1.0) * 0.96;
  const flip = config.flipX ? -1 : 1;
  const markup = getDeadElderMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'dead_elder',
    'class': 'rigged-dead-elder-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose && DEAD_ELDER_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = DEAD_ELDER_PRESET_POSES[poseName] || DEAD_ELDER_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applyDeadElderPoseToDom(containerGroup.node as unknown as SVGGElement, idPrefix, livePose);

  return containerGroup;
}

/**
 * Apply joint rotation to Dead Elder DOM nodes synchronously
 */
export function applyDeadElderPoseToDom(
  rootEl: SVGGElement | SVGElement,
  idPrefix: string,
  pose: HeroPoseState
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

  // Jag' ochilishi va osilishi (Drooping slack jaw)
  const jaw = findEl('jaw');
  if (jaw) {
    const m = Math.max(0, pose.mouth ?? 6);
    const dropY = m * 0.45;
    const rot = m * 0.3;
    jaw.setAttribute('transform', `translate(0, ${dropY}) rotate(${rot})`);
  }

  const armL = findEl('armL');
  if (armL) {
    armL.setAttribute('transform', `translate(-24, -110) rotate(${pose.armL || 0})`);
  }

  const forearmL = findEl('forearmL');
  if (forearmL) {
    forearmL.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmL || 0})`);
  }

  const wristL = findEl('wristL');
  if (wristL) {
    wristL.setAttribute('transform', `translate(0, 68) rotate(${pose.wristL || 0})`);
  }

  const armR = findEl('armR');
  if (armR) {
    armR.setAttribute('transform', `translate(24, -110) rotate(${pose.armR || 0})`);
  }

  const forearmR = findEl('forearmR');
  if (forearmR) {
    forearmR.setAttribute('transform', `translate(0, 70) rotate(${pose.forearmR || 0})`);
  }

  const wristR = findEl('wristR');
  if (wristR) {
    wristR.setAttribute('transform', `translate(0, 68) rotate(${pose.wristR || 0})`);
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
