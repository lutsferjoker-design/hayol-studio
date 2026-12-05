// ============================================================================
// VAHIMALI ZOMBI (UNDEAD ZOMBIE) — DAHSHATLI VA EKSKLYUZIV PERSONAJ
// Chirigan yashil teri, ochilib qolgan miya to'qimalari, qora choklar,
// asimmetrik qon tomirli ko'zlar, yirtilgan kiyimlar, ochiq qovurg'alar,
// sarg'aygan o'tkir tishlar va to'liq bog'langan baquvvat zombi qo'llari (biceps, bilak, kaft, tirnoqlar).
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export interface ZombieOffsets {
  [joint: string]: [number, number];
}

export const ZOMBIE_OFFSETS: ZombieOffsets = {
  torso: [0, 0],
  head: [4, -135],
  armL: [-24, -110],
  forearmL: [0, 70],
  armR: [24, -110],
  forearmR: [0, 70],
  legL: [-16, 0],
  shinL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
};

export const ZOMBIE_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Klassik zombi egri turishi (Hunched classic undead walker)
  stand: {
    hx: 0, hy: 0, torso: 10, head: -12, cape: 0,
    mouth: 4,
    armL: -55, forearmL: -35, wristL: 10,
    armR: -65, forearmR: -45, wristR: -10, pipe: 0,
    legL: 10, shinL: 14,
    legR: -12, shinR: 20,
  },
  // 2. Oldinga sudralib yurish (Shuffling drag walk)
  walk: {
    hx: 15, hy: 10, torso: 18, head: -16, cape: 0,
    mouth: 8,
    armL: -85, forearmL: -20, wristL: 20,
    armR: -35, forearmR: -65, wristR: -15, pipe: 0,
    legL: 38, shinL: 12,
    legR: -32, shinR: 50,
  },
  // 3. Changallash va qonli hujum (Vicious claw strike)
  attack: {
    hx: 25, hy: 15, torso: 24, head: -22, cape: 0,
    mouth: 28,
    armL: -105, forearmL: -12, wristL: 35,
    armR: -115, forearmR: -16, wristR: 35, pipe: 0,
    legL: 42, shinL: 20,
    legR: -38, shinR: 55,
  },
  // 4. "Goo'sht..." — Ikki qo'lni oldinga cho'zish (Reach for flesh)
  reach: {
    hx: 5, hy: 5, torso: 14, head: -10, cape: 0,
    mouth: 14,
    armL: -88, forearmL: -6, wristL: 18,
    armR: -86, forearmR: -8, wristR: 18, pipe: 0,
    legL: 8, shinL: 10,
    legR: -10, shinR: 14,
  },
  // 5. Zarba yeb orqaga chayqalish (Reeling back damage)
  scared: {
    hx: -20, hy: -10, torso: -22, head: 25, cape: 0,
    mouth: 30,
    armL: -15, forearmL: -85, wristL: -30,
    armR: 20, forearmR: -90, wristR: -35, pipe: 0,
    legL: -25, shinL: 25,
    legR: 28, shinR: 10,
  },
  // 6. Dahshatli bo'kirish va zaharli so'lak sochish (Roar & scream)
  roar: {
    hx: 0, hy: 0, torso: -12, head: 32, cape: 0,
    mouth: 35,
    armL: -120, forearmL: -40, wristL: 40,
    armR: -125, forearmR: -35, wristR: 40, pipe: 0,
    legL: 18, shinL: 15,
    legR: -18, shinR: 22,
  },
  // 7. Yerda sudralish (Creeping ground crawl)
  crawl: {
    hx: 10, hy: 40, torso: 48, head: -42, cape: 0,
    mouth: 16,
    armL: -75, forearmL: 45, wristL: 20,
    armR: -110, forearmR: 15, wristR: 30, pipe: 0,
    legL: 55, shinL: 60,
    legR: -50, shinR: 70,
  },
  // 8. Yiqilish / Halokat (Collapsed / Knocked out)
  fall: {
    hx: -10, hy: 50, torso: 62, head: 35, cape: 0,
    mouth: 22,
    armL: 45, forearmL: -60, wristL: -20,
    armR: 60, forearmR: -45, wristR: -20, pipe: 0,
    legL: -45, shinL: 75,
    legR: 50, shinR: 65,
  },
  // 9. Qabrdan qayta uyg'onish (Rising from the grave)
  rise: {
    hx: 0, hy: 25, torso: 32, head: -25, cape: 0,
    mouth: 18,
    armL: -60, forearmL: 30, wristL: 15,
    armR: -100, forearmR: -15, wristR: 25, pipe: 0,
    legL: 25, shinL: 45,
    legR: -20, shinR: 40,
  },
};

/**
 * Returns Zombie Master SVG Markup
 */
export function getZombieMarkup(idPrefix: string = 'z_'): string {
  return `
    <g id="${idPrefix}root" transform="translate(0, 0)">
      <defs>
        <!-- Chirigan yashil zombi terisi gradienti -->
        <linearGradient id="${idPrefix}zombieSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#739a48"/>
          <stop offset="50%" stop-color="#557534"/>
          <stop offset="100%" stop-color="#3c5324"/>
        </linearGradient>

        <!-- Yuz va quloq chirish gradiyenti -->
        <linearGradient id="${idPrefix}zombieRot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3f5426"/>
          <stop offset="60%" stop-color="#2c3c1b"/>
          <stop offset="100%" stop-color="#1b2410"/>
        </linearGradient>

        <!-- Ochilib qolgan miya to'qimasi gradienti (Exposed Brain) -->
        <radialGradient id="${idPrefix}zombieBrain" cx="0.4" cy="0.4" r="0.6">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="50%" stop-color="#db2777"/>
          <stop offset="100%" stop-color="#831843"/>
        </radialGradient>

        <!-- Yirtilgan iflos ko'ylak (Tattered Shirt) -->
        <linearGradient id="${idPrefix}zombieShirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="50%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>

        <!-- Yirtilgan shim (Tattered Pants) -->
        <linearGradient id="${idPrefix}zombiePants" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#523e32"/>
          <stop offset="60%" stop-color="#3a2a21"/>
          <stop offset="100%" stop-color="#231812"/>
        </linearGradient>

        <!-- Suyak rangi (Ivory Bone) -->
        <linearGradient id="${idPrefix}zombieBone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="60%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>

        <!-- Zaharli yashil so'lak / zardob (Toxic Slime) -->
        <linearGradient id="${idPrefix}toxicSlime" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a3e635"/>
          <stop offset="60%" stop-color="#65a30d"/>
          <stop offset="100%" stop-color="#365314"/>
        </linearGradient>
      </defs>

      <!-- 1. ORQA CHAP OYOQ (Left Leg: Tattered pants, rotting knee, boot) -->
      <g id="${idPrefix}legL" transform="translate(-16, 0)">
        <!-- Son qismi -->
        <path d="M-10,0 L12,0 L10,95 L-12,95 Z" fill="url(#${idPrefix}zombiePants)" stroke="#1a110b" stroke-width="2.5"/>
        <circle cx="0" cy="0" r="12" fill="#2c1e17"/>

        <!-- Boldir / tizza -->
        <g id="${idPrefix}shinL" transform="translate(0, 95)">
          <!-- Shimning yirtilgan tizza qismi va ochiq chirigan tizza suyagi -->
          <circle cx="0" cy="4" r="9" fill="url(#${idPrefix}zombieSkin)" stroke="#1b2410" stroke-width="2"/>
          <path d="M-6,2 Q0,-3 6,2" fill="none" stroke="#dc2626" stroke-width="1.5"/>

          <!-- Boldir matosi (arra tishlari bilan yirtilgan) -->
          <path d="M-10,12 L10,12 L8,75 L4,85 L0,74 L-4,86 L-8,75 Z" fill="url(#${idPrefix}zombiePants)" stroke="#1a110b" stroke-width="2"/>

          <!-- Yalang'och yashil zombi boldiri -->
          <path d="M-6,75 L6,75 L5,90 L-5,90 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1b2410" stroke-width="1.8"/>

          <!-- Yirtilgan eski etik (Tattered boot with open toe) -->
          <path d="M-12,85 L28,85 Q34,94 22,98 L-14,98 Z" fill="#1c1917" stroke="#09090b" stroke-width="2"/>
          <!-- Chiqib turgan yashil zombi barmog'i va qora tirnoq -->
          <ellipse cx="23" cy="91" rx="4" ry="3" fill="url(#${idPrefix}zombieSkin)" stroke="#1b2410" stroke-width="1"/>
          <path d="M25,89 Q28,91 26,93" fill="none" stroke="#020617" stroke-width="1.5"/>
        </g>
      </g>

      <!-- 2. OLD O'NG OYOQ (Right Leg: Torn knee exposing bone) -->
      <g id="${idPrefix}legR" transform="translate(16, 0)">
        <path d="M-11,0 L11,0 L13,95 L-9,95 Z" fill="url(#${idPrefix}zombiePants)" stroke="#1a110b" stroke-width="2.5"/>
        <circle cx="0" cy="0" r="12" fill="#2c1e17"/>

        <g id="${idPrefix}shinR" transform="translate(0, 95)">
          <!-- Ochiq qolgan oq tizza suyagi (Exposed knee joint) -->
          <circle cx="1" cy="4" r="8" fill="url(#${idPrefix}zombieBone)" stroke="#475569" stroke-width="2"/>
          <circle cx="1" cy="4" r="3" fill="#dc2626" opacity="0.6"/>

          <!-- Yirtilgan shim etagi -->
          <path d="M-9,14 L11,14 L10,76 L6,84 L2,75 L-2,84 L-7,76 Z" fill="url(#${idPrefix}zombiePants)" stroke="#1a110b" stroke-width="2"/>

          <!-- Etik -->
          <path d="M-11,84 L26,84 Q32,93 20,98 L-13,98 Z" fill="#262626" stroke="#0a0a0a" stroke-width="2"/>
          <!-- Qonli loy dog'i -->
          <path d="M5,86 Q14,83 18,92" stroke="#7f1d1d" stroke-width="2.5" fill="none"/>
        </g>
      </g>

      <!-- 3. TANA (Torso: Yirtilgan ko'ylak, ochilib qolgan qovurg'alar, qon va zombi terisi) -->
      <g id="${idPrefix}torso" transform="translate(0, 0)">
        <!-- 3a. CHAP QO'L (GAVDANING ORQASIDA BO'G'LANGAN) -->
        <g id="${idPrefix}armL" transform="translate(-24, -110)">
          <!-- Yelka bo'g'ini (Shoulder joint) -->
          <circle cx="0" cy="0" r="14" fill="#557534" stroke="#1a2512" stroke-width="2.5"/>

          <!-- Yirtilgan ko'ylak yengi -->
          <path d="M-14,-6 L14,-6 L12,28 L6,34 L0,26 L-6,34 L-12,26 Z" fill="url(#${idPrefix}zombieShirt)" stroke="#0f172a" stroke-width="2.5"/>

          <!-- Baquvvat yashil zombi yelkasi va mushaklari (Biceps / Upper Arm) -->
          <path d="M-12,18 Q-16,45 -11,72 L11,72 Q16,45 12,18 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2.5"/>
          <!-- Qon tomirlari va chandiqlar -->
          <path d="M-4,28 Q-1,45 3,64" fill="none" stroke="#22c55e" stroke-width="2" opacity="0.8"/>
          <circle cx="-2" cy="46" r="3" fill="#2d371e" opacity="0.7"/>
          <line x1="-8" y1="52" x2="2" y2="50" stroke="#09090b" stroke-width="1.8"/>

          <!-- Tirsak bo'g'ini va Bilak (Forearm & Elbow) -->
          <g id="${idPrefix}forearmL" transform="translate(0, 70)">
            <!-- Bony Elbow Joint (Tirsak suyagi) -->
            <circle cx="0" cy="0" r="12" fill="url(#${idPrefix}zombieBone)" stroke="#334155" stroke-width="2.5"/>
            <circle cx="0" cy="0" r="4" fill="#dc2626" opacity="0.6"/>

            <!-- To'liq yashil zombi bilagi (Forearm Body) -->
            <path d="M-10,-2 Q-14,34 -9,68 L9,68 Q14,34 10,-2 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2.5"/>

            <!-- Bilakdagi iflos chirigan bog'ich / bint (Tattered Bandage) -->
            <path d="M-12,20 L12,20 L11,40 L-11,40 Z" fill="#d1d5db" stroke="#6b7280" stroke-width="2"/>
            <line x1="-12" y1="26" x2="12" y2="30" stroke="#7f1d1d" stroke-width="2"/>
            <line x1="-11" y1="34" x2="11" y2="36" stroke="#7f1d1d" stroke-width="1.5"/>

            <!-- BUTUN KAFT VA TIRNOQLI BARMOQLAR (Full Hand & Claws) -->
            <g id="${idPrefix}wristL" transform="translate(0, 70)">
              <g transform="translate(0, -70)">
                <!-- Bilak va Kaft asosi (Palm Base) -->
                <path d="M-10,66 L10,66 L13,82 Q12,90 0,90 Q-12,90 -13,82 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2.5"/>

                <!-- 4 ta baquvvat zombi barmoqlari va o'tkir qora tirnoqlar -->
                <!-- Barmoq 1 (Ko'rsatkich) -->
                <path d="M-9,82 L-14,94 L-11,102" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="-14,101 -8,101 -11,109" fill="#020617"/>
                <!-- Barmoq 2 (O'rta) -->
                <path d="M-3,86 L-4,98 L0,107" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="-3,106 3,106 0,114" fill="#020617"/>
                <!-- Barmoq 3 (Nomsiz) -->
                <path d="M4,85 L6,97 L9,105" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="6,104 12,104 9,112" fill="#020617"/>
                <!-- Bosh barmoq (Thumb) -->
                <path d="M9,72 L18,80 L17,87" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="14,86 20,85 19,93" fill="#020617"/>
              </g>
            </g>
          </g>
        </g>

        <!-- Tananing asosi (Chirigan yashil qorin va ko'krak) -->
        <path d="M-34,-126 L34,-126 L26,14 L-26,14 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#223015" stroke-width="3" stroke-linejoin="round"/>

        <!-- Yirtilgan ko'ylak (Torn Shirt) -->
        <path d="M-36,-128 L36,-128 L28,-50 L12,-40 L24,10 L-22,12 L-10,-45 L-28,-50 Z" fill="url(#${idPrefix}zombieShirt)" stroke="#0f172a" stroke-width="2.5"/>

        <!-- Ko'ylakning yirtilgan arrasimon chetlari -->
        <path d="M-22,12 L-16,3 L-10,12 L-4,2 L2,11 L8,4 L16,10 L22,2 L28,-10" fill="none" stroke="#0f172a" stroke-width="2"/>

        <!-- OCHILIB QOLGAN QOVURG'ALAR (Exposed Rib Bones) -->
        <g id="${idPrefix}zombieRibs" transform="translate(-14, -80)">
          <!-- Ichki qoramtir go'sht o'yig'i -->
          <ellipse cx="6" cy="18" rx="16" ry="24" fill="#2d060c" stroke="#5c0a18" stroke-width="1.8"/>
          <!-- Qon tomchilari -->
          <circle cx="2" cy="12" r="2.5" fill="#dc2626"/>
          <circle cx="10" cy="28" r="2" fill="#991b1b"/>
          
          <!-- Qovurg'alar -->
          <path d="M-8,4 Q5,2 18,7" fill="none" stroke="url(#${idPrefix}zombieBone)" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M-10,16 Q6,14 20,20" fill="none" stroke="url(#${idPrefix}zombieBone)" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M-8,28 Q5,26 18,33" fill="none" stroke="url(#${idPrefix}zombieBone)" stroke-width="4.5" stroke-linecap="round"/>
        </g>

        <!-- Qorindagi qora jarrohlik choklari (Stitches on belly) -->
        <path d="M10,-45 L18,-15" fill="none" stroke="#1c1917" stroke-width="2"/>
        <line x1="8" y1="-40" x2="16" y2="-42" stroke="#0f172a" stroke-width="2"/>
        <line x1="10" y1="-30" x2="18" y2="-32" stroke="#0f172a" stroke-width="2"/>
        <line x1="12" y1="-20" x2="20" y2="-22" stroke="#0f172a" stroke-width="2"/>

        <!-- Yirtilgan kamar -->
        <rect x="-26" y="-6" width="52" height="14" rx="2" fill="#271c16" stroke="#120b08" stroke-width="2"/>
        <rect x="-8" y="-7" width="16" height="16" fill="none" stroke="#78350f" stroke-width="2"/>

        <!-- 4. BOSH VA DAHSHTLI YUZ (Head, Exposed Brain, Stitches, Eyes, Teeth, Drool) -->
        <g id="${idPrefix}head" transform="translate(4, -135)">
          <!-- Chirigan bo'yin (Rotting Neck) -->
          <polygon points="-12,0 -8,14 10,14 14,0" fill="url(#${idPrefix}zombieSkin)" stroke="#1e293b" stroke-width="2.5"/>
          <path d="M-4,4 Q2,9 6,3" fill="none" stroke="#7f1d1d" stroke-width="2"/>

          <!-- Siyrak orqa soch tolalari -->
          <path d="M-30,-25 Q-42,-10 -36,8 M-28,-40 Q-40,-30 -35,-15 M-25,-52 Q-38,-45 -34,-30" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>

          <!-- BOSH SUYAGI VA CHIRIGAN YUZ SHAKLI (Skull & Face) -->
          <path d="M-28,-45 Q-28,-68 0,-70 Q18,-70 26,-52 Q32,-45 32,-30 L30,-10 L34,0 L20,12 L8,14 Q-8,14 -18,8 L-28,-10 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="3" stroke-linejoin="round"/>

          <!-- OCHILIB QOLGAN MIYA TO'QIMASI (EXPOSED BRAIN) -->
          <g id="${idPrefix}zombieExposedBrain" transform="translate(8, -68)">
            <path d="M-12,8 Q-6,-8 10,-4 Q22,-2 18,14 Q8,20 -10,14 Z" fill="url(#${idPrefix}zombieBrain)" stroke="#4c0519" stroke-width="2.5"/>
            <!-- Miya burmalari -->
            <path d="M-8,4 Q-2,-2 4,4 Q8,-1 14,5 M-6,10 Q0,4 6,10 Q12,5 15,11 M-4,13 Q2,8 8,14" fill="none" stroke="#fbcfe8" stroke-width="2" stroke-linecap="round"/>
            <circle cx="16" cy="18" r="2" fill="#dc2626"/>
            <!-- Bosh suyagi tishli sinish chizig'i -->
            <path d="M-14,6 L-10,2 L-6,8 L-2,1 L3,6 L8,0 L14,5 L20,12 L15,16" fill="none" stroke="#fef08a" stroke-width="2.2"/>
          </g>

          <!-- BOSHIDAGI QORA CHOKLAR (Forehead Stitches) -->
          <path d="M-22,-48 Q-6,-58 12,-48" fill="none" stroke="#09090b" stroke-width="2.5"/>
          <line x1="-18" y1="-53" x2="-16" y2="-44" stroke="#09090b" stroke-width="2.5"/>
          <line x1="-8" y1="-57" x2="-7" y2="-47" stroke="#09090b" stroke-width="2.5"/>
          <line x1="2" y1="-56" x2="3" y2="-46" stroke="#09090b" stroke-width="2.5"/>

          <!-- Quloq -->
          <path d="M-28,-26 Q-36,-26 -34,-18 Q-32,-10 -26,-12" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2"/>
          <line x1="-34" y1="-22" x2="-29" y2="-20" stroke="#991b1b" stroke-width="2"/>

          <!-- ASIMMETRIK KO'ZLAR -->
          <!-- O'ng ko'z (Sariq, qon tomirli, bo'rtib chiqqan) -->
          <ellipse cx="14" cy="-28" rx="14" ry="12" fill="#20132b" opacity="0.6"/>
          <ellipse cx="14" cy="-29" rx="10" ry="9" fill="#fef08a" stroke="#450a0a" stroke-width="2"/>
          <path d="M5,-31 Q9,-29 11,-31 M6,-27 Q10,-28 12,-26 M23,-30 Q20,-29 17,-31 M22,-26 Q19,-27 16,-26" fill="none" stroke="#dc2626" stroke-width="1.2"/>
          <circle cx="14" cy="-29" r="3.2" fill="#030712"/>
          <circle cx="15" cy="-30.5" r="1" fill="#ffffff"/>

          <!-- Chap ko'z (Oqargan, ko'r tumanli ko'z) -->
          <ellipse cx="-12" cy="-28" rx="9" ry="8" fill="#1b1724" opacity="0.5"/>
          <ellipse cx="-12" cy="-29" rx="7" ry="6.5" fill="#94a3b8" stroke="#1f2937" stroke-width="1.8"/>
          <ellipse cx="-12" cy="-29" rx="3.5" ry="3.5" fill="#e2e8f0" opacity="0.8"/>
          <path d="M-18,-35 Q-12,-38 -6,-33" fill="none" stroke="#7f1d1d" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Burun teshiklari -->
          <polygon points="1,-18 5,-23 7,-17" fill="#09090b"/>
          <polygon points="9,-18 13,-23 15,-17" fill="#09090b"/>

          <!-- Chirish dog'lari -->
          <circle cx="-16" cy="-14" r="3" fill="#4d7c0f" opacity="0.5"/>
          <circle cx="-17" cy="-8" r="2" fill="#365314" opacity="0.6"/>

          <!-- OCHIQ OG'IZ BO'SHLIG'I VA YUQORI TISHLAR (Upper Mouth & Teeth) -->
          <ellipse cx="11" cy="0" rx="16" ry="12" fill="#180408" stroke="#3f0713" stroke-width="2"/>
          <polygon points="1,-6 4,1 7,-6" fill="#fef08a" stroke="#713f12" stroke-width="1"/>
          <polygon points="7,-7 10,2 13,-7" fill="#fef9c3" stroke="#854d0e" stroke-width="1"/>
          <polygon points="15,-6 18,1 21,-6" fill="#ca8a04" stroke="#713f12" stroke-width="1"/>

          <!-- OCHILUVCHI PASTKI JAG', TISHLAR VA YASHIL SO'LAK (Articulated Lower Jaw) -->
          <g id="${idPrefix}jaw" transform="translate(0, 0)">
            <path d="M-4,0 Q10,-2 26,0 Q24,14 12,16 Q-2,14 -4,0 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2"/>
            <!-- Pastki tishlar -->
            <polygon points="2,10 5,2 8,10" fill="#ca8a04" stroke="#713f12" stroke-width="1"/>
            <polygon points="10,12 13,3 16,12" fill="#fef08a" stroke="#854d0e" stroke-width="1"/>
            <polygon points="18,10 21,3 24,10" fill="#ca8a04" stroke="#713f12" stroke-width="1"/>

            <!-- Yashil so'lak (Toxic Slime Drool) -->
            <g id="${idPrefix}zombieDrool" transform="translate(6, 12)">
              <path d="M0,0 Q-2,10 1,18 Q3,24 2,30" fill="none" stroke="url(#${idPrefix}toxicSlime)" stroke-width="3" stroke-linecap="round"/>
              <circle cx="2" cy="33" r="2.8" fill="#84cc16"/>
              <path d="M12,0 Q14,8 13,15" fill="none" stroke="url(#${idPrefix}toxicSlime)" stroke-width="2" stroke-linecap="round"/>
              <circle cx="13" cy="18" r="1.8" fill="#84cc16"/>
            </g>
          </g>

          <path d="M-18,-6 Q-12,-10 -8,-3 Q-14,4 -18,-6 Z" fill="#2d060c" stroke="#5c0a18" stroke-width="1.5"/>
          <line x1="-14" y1="-8" x2="-12" y2="-1" stroke="#fef08a" stroke-width="2"/>
        </g>

        <!-- 3c. O'NG QO'L (GAVDANING OLDIDA BO'G'LANGAN) -->
        <g id="${idPrefix}armR" transform="translate(24, -110)">
          <!-- Yelka bo'g'ini -->
          <circle cx="0" cy="0" r="14" fill="#557534" stroke="#1a2512" stroke-width="2.5"/>

          <!-- Yirtilgan yeng qoldig'i -->
          <path d="M-13,-6 L13,-6 L10,20 L4,26 L0,18 L-4,26 L-11,20 Z" fill="url(#${idPrefix}zombieShirt)" stroke="#0f172a" stroke-width="2.5"/>

          <!-- Baquvvat yashil zombi yelkasi (Upper Arm) -->
          <path d="M-12,15 Q-16,42 -11,72 L11,72 Q16,42 12,15 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2.5"/>
          <!-- Yelkadagi ochiq qonli yara -->
          <ellipse cx="2" cy="28" rx="6" ry="10" fill="#7f1d1d" stroke="#450a0a" stroke-width="1.5"/>
          <circle cx="2" cy="28" r="3" fill="#dc2626"/>
          <path d="M-5,42 Q-2,55 3,66" fill="none" stroke="#22c55e" stroke-width="1.8" opacity="0.8"/>

          <!-- Tirsak bo'g'ini va Bilak (Forearm & Elbow) -->
          <g id="${idPrefix}forearmR" transform="translate(0, 70)">
            <!-- Bo'rtib chiqqan tirsak suyagi uchi -->
            <circle cx="0" cy="0" r="12" fill="url(#${idPrefix}zombieBone)" stroke="#334155" stroke-width="2.5"/>
            <circle cx="0" cy="0" r="4" fill="#dc2626" opacity="0.6"/>

            <!-- To'liq yashil zombi bilagi (Forearm Body) -->
            <path d="M-10,-2 Q-14,34 -9,68 L9,68 Q14,34 10,-2 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2.5"/>

            <!-- Ochiq qolgan bilak suyagi parchasi -->
            <path d="M-6,18 L-2,42 L0,18 Z" fill="url(#${idPrefix}zombieBone)" stroke="#475569" stroke-width="1.5"/>
            <path d="M-7,30 Q-2,36 3,31" stroke="#7f1d1d" stroke-width="2" fill="none"/>

            <!-- BUTUN KAFT VA TIRNOQLI BARMOQLAR (Full Hand & Claws) -->
            <g id="${idPrefix}wristR" transform="translate(0, 70)">
              <g transform="translate(0, -70)">
                <!-- Kaft asosi -->
                <path d="M-10,66 L10,66 L13,82 Q12,90 0,90 Q-12,90 -13,82 Z" fill="url(#${idPrefix}zombieSkin)" stroke="#1a2512" stroke-width="2.5"/>

                <!-- Barmoqlar va o'tkir qora tirnoqlar -->
                <!-- Barmoq 1 -->
                <path d="M-8,82 L-12,94 L-9,102" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="-12,101 -6,101 -9,109" fill="#020617"/>
                <!-- Barmoq 2 -->
                <path d="M-2,86 L-3,98 L1,107" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="-2,106 4,106 1,114" fill="#020617"/>
                <!-- Barmoq 3 -->
                <path d="M5,85 L7,97 L10,105" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="7,104 13,104 10,112" fill="#020617"/>
                <!-- Bosh barmoq -->
                <path d="M10,72 L19,80 L18,87" fill="none" stroke="#557534" stroke-width="5" stroke-linecap="round"/>
                <polygon points="15,86 21,85 20,93" fill="#020617"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

/**
 * Main drawZombieCharacter renderer function (100% Synchronous, Zero Jitter)
 */
export function drawZombieCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `zb_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const markup = getZombieMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'zombie',
    'class': 'rigged-zombie-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  // Synchronous DOM insertion — exactly like Sherlock and Warrior!
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  // Apply default or selected pose synchronously before paint!
  const poseName = config.pose && ZOMBIE_PRESET_POSES[config.pose] ? config.pose : 'stand';
  const basePose = ZOMBIE_PRESET_POSES[poseName] || ZOMBIE_PRESET_POSES.stand;
  const livePose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;

  applyZombiePoseToDom(containerGroup.node as unknown as SVGGElement, idPrefix, livePose);

  return containerGroup;
}

/**
 * Apply joint rotation to Zombie DOM nodes synchronously
 */
export function applyZombiePoseToDom(
  rootEl: SVGGElement,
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
    head.setAttribute('transform', `translate(4, -135) rotate(${pose.head || 0})`);
  }

  // Jag' ochilishi (Mouth opening & jaw drop with slime stretch)
  const jaw = findEl('jaw');
  if (jaw) {
    const m = Math.max(0, pose.mouth ?? 4);
    const dropY = m * 0.6;
    const rot = m * 0.35;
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
    wristL.setAttribute('transform', `translate(0, 70) rotate(${pose.wristL || 0})`);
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
    wristR.setAttribute('transform', `translate(0, 70) rotate(${pose.wristR || 0})`);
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
