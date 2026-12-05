// ============================================================================
// IKKI UY SHERIGI (ROOMMATES — QO'RQQAN TALABA QIZLAR)
// Illustrated FK Puppet Architecture (Joker-grade joint system)
//
// Xususiyatlari:
// - 2 ta talaba uy sherigi (qizlar) bitta personaj kartasida (Duo)
// - 1-qiz (chapda): Shinam lavanda xudi, kulrang pijama shimi, quyoncha shippaklar, messy bun
// - 2-qiz (o'ngda): Yalpiz sviter, pushti chiziqli pijama, yaltiroq ekranli smartfon (911 SOS), uzun qora sochlar
// - 100% toza anime yuzi: mutlaqo soqolsiz, qo'shaloq iyaksiz, go'zal chaqnoq ko'zlar
// - Harakatlanuvchi mustaqil jag'lar (Lip-Sync og'iz ochilib-yopilishi va titroq)
// - 0 uzilishli bo'g'inlar (son, tizza, to'piq va torso uzluksiz tutashgan)
// - 6 ta jonli poza: scared, listen, hide, whisper, call, stand
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

const NS = 'http://www.w3.org/2000/svg';

// Ikkala sherik uchun umumiy bo'g'in koordinatalari (qulay masofa: x = -50 va +50)
export const PIVOTS = {
  root: [0, 0],
  // 1-qiz bo'g'inlari (Chapda, x: -50 da joylashgan)
  g1_root: [-50, 0],
  g1_hairBack: [0, -135],
  g1_legL: [-13, 0],
  g1_shinL: [0, 95],
  g1_footL: [0, 95],
  g1_legR: [13, 0],
  g1_shinR: [0, 95],
  g1_footR: [0, 95],
  g1_torso: [0, 0],
  g1_armL: [-19, -110],
  g1_forearmL: [0, 72],
  g1_wristL: [0, 68],
  g1_armR: [19, -110],
  g1_forearmR: [0, 72],
  g1_wristR: [0, 68],
  g1_head: [0, -135],
  g1_jaw: [0, 0],

  // 2-qiz bo'g'inlari (O'ngda, x: 50 da joylashgan)
  g2_root: [50, 0],
  g2_hairBack: [0, -135],
  g2_legL: [-13, 0],
  g2_shinL: [0, 95],
  g2_footL: [0, 95],
  g2_legR: [13, 0],
  g2_shinR: [0, 95],
  g2_footR: [0, 95],
  g2_torso: [0, 0],
  g2_armL: [-19, -110],
  g2_forearmL: [0, 72],
  g2_wristL: [0, 68],
  g2_armR: [19, -110],
  g2_forearmR: [0, 72],
  g2_wristR: [0, 68],
  g2_head: [0, -135],
  g2_jaw: [0, 0],
} as const;

export type Joint = keyof typeof PIVOTS;
export type Channels = Record<Joint, number> & { rootX: number; rootY: number };
export type RoommatesPose = Channels & { mouth: number };

const REST: RoommatesPose = {
  root: 0, rootX: 0, rootY: 0,
  g1_root: 0, g1_hairBack: 0,
  g1_legL: 0, g1_shinL: 0, g1_footL: 0,
  g1_legR: 0, g1_shinR: 0, g1_footR: 0,
  g1_torso: 0,
  g1_armL: 0, g1_forearmL: 0, g1_wristL: 0,
  g1_armR: 0, g1_forearmR: 0, g1_wristR: 0,
  g1_head: 0, g1_jaw: 0,

  g2_root: 0, g2_hairBack: 0,
  g2_legL: 0, g2_shinL: 0, g2_footL: 0,
  g2_legR: 0, g2_shinR: 0, g2_footR: 0,
  g2_torso: 0,
  g2_armL: 0, g2_forearmL: 0, g2_wristL: 0,
  g2_armR: 0, g2_forearmR: 0, g2_wristR: 0,
  g2_head: 0, g2_jaw: 0,
  mouth: 2,
};

const preset = (patch: Partial<RoommatesPose>): HeroPoseState =>
  ({ ...REST, ...patch } as unknown as HeroPoseState);

export const ROOMMATES_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Qo'rqqan (Scared — Asosiy poza: qo'rquvdan bir-biriga suyanib, telefonni qisib ushlab dildiragan)
  scared: preset({
    rootY: 6,
    g1_torso: 8, g1_head: 5,
    g1_armL: 14, g1_forearmL: -22, g1_wristL: 8,
    g1_armR: 15, g1_forearmR: -50, g1_wristR: 15, // sherigining yelkasidan ushlab turgan
    g1_legL: 5, g1_shinL: 8, g1_footL: -4,
    g1_legR: -3, g1_shinR: 6, g1_footR: 3,

    g2_torso: -7, g2_head: -6,
    g2_armL: 15, g2_forearmL: -65, g2_wristL: 20, // sherigini quchoqlagan
    g2_armR: 16, g2_forearmR: 85, g2_wristR: -10, // smartfonni xavotirda ko'kragiga bosgan
    g2_legL: 3, g2_shinL: 6, g2_footL: -3,
    g2_legR: -6, g2_shinR: 10, g2_footR: 4,
    mouth: 3.5,
  }),

  // 2. Quloq solish (Listen — yuqoridagi qadam tovushlariga quloq solish)
  listen: preset({
    rootY: 2,
    g1_torso: -3, g1_head: -14, // boshini yuqoriga cho'zib eshitish
    g1_armL: 10, g1_forearmL: -15, g1_wristL: 0,
    g1_armR: 12, g1_forearmR: -120, g1_wristR: 35, // barmog'i labda (jim!)
    g1_legL: 3, g1_shinL: 2, g1_legR: -3, g1_shinR: 2,

    g2_torso: 3, g2_head: -12,
    g2_armL: 10, g2_forearmL: -45, g2_wristL: 15,
    g2_armR: -20, g2_forearmR: -75, g2_wristR: 15, // telefoni qo'lida
    g2_legL: 2, g2_shinL: 3, g2_legR: -4, g2_shinR: 3,
    mouth: 2.5,
  }),

  // 3. Yashirinish (Hide — pastga cho'nqayib yashirinish)
  hide: preset({
    rootY: 36,
    g1_torso: 12, g1_head: 8,
    g1_armL: -30, g1_forearmL: -45, g1_wristL: 15,
    g1_armR: -25, g1_forearmR: -50, g1_wristR: 15,
    g1_legL: -45, g1_shinL: 70, g1_footL: -10,
    g1_legR: -30, g1_shinR: 75, g1_footR: -15,

    g2_torso: -10, g2_head: 6,
    g2_armL: -25, g2_forearmL: -50, g2_wristL: 15,
    g2_armR: -30, g2_forearmR: -45, g2_wristR: 15,
    g2_legL: -35, g2_shinL: 72, g2_footL: -12,
    g2_legR: -50, g2_shinR: 75, g2_footR: -10,
    mouth: 2,
  }),

  // 4. Pichirlashish (Whisper — past ovozda maslahatlashish)
  whisper: preset({
    rootY: 4,
    g1_torso: 8, g1_head: 6,
    g1_armL: 12, g1_forearmL: -12, g1_wristL: 5,
    g1_armR: 15, g1_forearmR: -35, g1_wristR: 10,
    g1_legL: 4, g1_shinL: 2, g1_legR: -4, g1_shinR: 2,

    g2_torso: -8, g2_head: -10,
    g2_armL: 25, g2_forearmL: -85, g2_wristL: 25, // quloqqa pichirlash
    g2_armR: -10, g2_forearmR: -30, g2_wristR: 0,
    g2_legL: 3, g2_shinL: 3, g2_legR: -5, g2_shinR: 3,
    mouth: 3.2,
  }),

  // 5. Yordam chaqirish (Call — 911 ga qo'ng'iroq qilish)
  call: preset({
    rootY: 2,
    g1_torso: 5, g1_head: 3,
    g1_armL: 12, g1_forearmL: -15, g1_wristL: 5,
    g1_armR: 15, g1_forearmR: -45, g1_wristR: 15,
    g1_legL: 4, g1_shinL: 2, g1_legR: -4, g1_shinR: 2,

    g2_torso: -4, g2_head: -8,
    g2_armL: 10, g2_forearmL: -35, g2_wristL: 15,
    g2_armR: -35, g2_forearmR: -115, g2_wristR: 35, // telefonni quloqqa qo'ygan
    g2_legL: 4, g2_shinL: 3, g2_legR: -4, g2_shinR: 3,
    mouth: 4.5,
  }),

  // 6. Tik turish (Stand — tinch uy holati)
  stand: preset({
    g1_torso: 2, g1_head: 1,
    g1_armL: 10, g1_forearmL: -15, g1_wristL: 5,
    g1_armR: -10, g1_forearmR: -15, g1_wristR: 0,
    g1_legL: 3, g1_shinL: 2, g1_footL: -2,
    g1_legR: -3, g1_shinR: 2, g1_footR: 2,

    g2_torso: -2, g2_head: -1,
    g2_armL: -10, g2_forearmL: -15, g2_wristL: 0,
    g2_armR: 10, g2_forearmR: -15, g2_wristR: -5,
    g2_legL: 3, g2_shinL: 2, g2_footL: -2,
    g2_legR: -3, g2_shinR: 2, g2_footR: 2,
    mouth: 2,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('Roommates idPrefix must start with a letter/underscore.');
  }
  return prefix;
}

export function getRoommatesMarkup(idPrefix: string = 'rm_'): string {
  const p = safePrefix(idPrefix);

  const paint = (name: string) => `url(#${p}${name})`;
  const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const linear = (name: string, colors: string[], x2 = 1, y2 = 1) =>
    `<linearGradient id="${p}${name}" x1="0" y1="0" x2="${x2}" y2="${y2}">${colors
      .map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;

  const joint = (name: Joint, body: string) => {
    const [x, y] = PIVOTS[name];
    return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
  };

  // Yumshoq uy shippaklari (Fluffy indoor slippers)
  const slipper = (side: number, color1: string, color2: string, earColor: string) => `<g transform="scale(${side}, 1)">
    <!-- Shippak asosi -->
    ${path('M-13 -4 L8 -4 Q13 -1 22 5 Q28 10 26 16 L-14 16 Q-16 8 -13 -4 Z', color1, `stroke="${color2}" stroke-width="1"`)}
    <!-- Yumshoq quyoncha burni -->
    <circle cx="16" cy="8" r="4.2" fill="#ffffff" stroke="${color2}" stroke-width="0.8"/>
    <circle cx="17.5" cy="8" r="1.5" fill="#f43f5e"/>
    <!-- Quloqchalar -->
    <ellipse cx="12" cy="0" rx="3.2" ry="5.5" fill="#ffffff" stroke="${color2}" stroke-width="0.8" transform="rotate(-15 12 0)"/>
    <ellipse cx="12" cy="0" rx="1.6" ry="3.5" fill="${earColor}" transform="rotate(-15 12 0)"/>
    <!-- Taglik -->
    ${path('M-15 14 L27 14 L26 18 L-15 18 Z', '#f8fafc', 'stroke="#cbd5e1" stroke-width="0.8"')}
  </g>`;

  // Oyoq (Son + Tizza + Boldir + Shippak) — 0 uzilish!
  const leg = (girl: 'g1' | 'g2', s: 'L' | 'R', pantsPaint: string, strokeCol: string, slipC1: string, slipC2: string, earC: string) =>
    joint(`${girl}_leg${s}` as Joint, `
      <!-- Son (Thigh) -->
      ${path('M-13 -10 Q0 -16 13 -10 L11 45 L9 99 Q0 104 -9 99 L-12 45 Z', pantsPaint, `stroke="${strokeCol}" stroke-width="1.2"`)}
      <!-- Pijama nozik chizig'i -->
      ${path('M-1 0 L-1 95', 'none', 'stroke="#ffffff" stroke-width="0.7" opacity="0.4"')}
      <!-- Tizza bo'g'ini qoplamasi (Hech qanday bo'shliq bo'lmaydi) -->
      <circle cx="0" cy="95" r="9" fill="${pantsPaint}" stroke="${strokeCol}" stroke-width="0.9"/>
      ${joint(`${girl}_shin${s}` as Joint, `
        <!-- Boldir (Shin) -->
        ${path('M-9 -6 Q0 -10 9 -6 L8 50 L9 95 L-9 95 L-8 50 Z', pantsPaint, `stroke="${strokeCol}" stroke-width="1.1"`)}
        <!-- To'piq -->
        <circle cx="0" cy="95" r="7" fill="${pantsPaint}" stroke="${strokeCol}" stroke-width="0.7"/>
        ${joint(`${girl}_foot${s}` as Joint, slipper(s === 'L' ? -1 : 1, slipC1, slipC2, earC))}
      `)}
    `);

  // Smartfon (Qo'rquvda 911 / SOS chaqiruvi)
  const phoneProp = `<g transform="translate(0, 10)">
    <rect x="-9" y="-17" width="18" height="30" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
    <rect x="-7.5" y="-15" width="15" height="26" rx="2" fill="#0284c7"/>
    <!-- Ekrandagi qizil SOS/911 belgisi -->
    <rect x="-6" y="-12" width="12" height="4.5" rx="1.2" fill="#ef4444"/>
    <text x="0" y="-8.5" font-family="Arial, sans-serif" font-size="3.2" font-weight="900" fill="#ffffff" text-anchor="middle">911</text>
    <line x1="-5" y1="-4" x2="3" y2="-4" stroke="#ffffff" stroke-width="1.2" opacity="0.9"/>
    <line x1="-5" y1="-1" x2="1" y2="-1" stroke="#ffffff" stroke-width="1" opacity="0.8"/>
    <!-- Yaltiroq ekran nuri -->
    <circle cx="0" cy="-2" r="13" fill="#38bdf8" opacity="0.25"/>
  </g>`;

  // Erkin qo'l kafti
  const handEmpty = ``;

  // Qo'llar (Keng uy kiyimi yengi + bilak + nozik qiz kafti)
  const arm = (girl: 'g1' | 'g2', s: 'L' | 'R', sleevePaint: string, strokeCol: string, propSvg: string) =>
    joint(`${girl}_arm${s}` as Joint, `
      <!-- Yelka yengi -->
      ${path('M-11 -2 Q0 -10 11 -2 L12 40 L10 74 L-10 74 L-12 40 Z', sleevePaint, `stroke="${strokeCol}" stroke-width="1.3"`)}
      ${joint(`${girl}_forearm${s}` as Joint, `
        <!-- Bilak -->
        ${path('M-10 -4 Q0 -8 10 -4 L9 35 L8 65 L-8 65 L-9 35 Z', sleevePaint, `stroke="${strokeCol}" stroke-width="1.2"`)}
        <!-- Yumshoq manjet -->
        <rect x="-9" y="58" width="18" height="9" rx="2.5" fill="#ffffff" stroke="${strokeCol}" stroke-width="0.8" opacity="0.35"/>
        ${joint(`${girl}_wrist${s}` as Joint, `
          <!-- Nozik qizbola kafti -->
          <ellipse cx="0" cy="7" rx="5" ry="6" fill="${paint('skin')}" stroke="#f4a261" stroke-width="0.9"/>
          ${propSvg}
        `)}
      `)}
    `);

  // Katta chaqnoq qo'rqqan ko'zlar
  const scaredEye = (side: number, eyeColPaint: string) => `<g transform="translate(${side * 8.5}, -30)">
    <!-- Oq sklera -->
    <ellipse cx="0" cy="0" rx="5.8" ry="6.6" fill="#ffffff" stroke="#334155" stroke-width="1"/>
    <!-- Rangli ko'z qorachig'i -->
    <ellipse cx="${side * 0.3}" cy="0.2" rx="4" ry="5.2" fill="${eyeColPaint}"/>
    <ellipse cx="${side * 0.3}" cy="0.4" rx="2.4" ry="3.4" fill="#0f172a"/>
    <!-- Chaqnoq nurlar -->
    <circle cx="-1.6" cy="-2.2" r="1.7" fill="#ffffff"/>
    <circle cx="2" cy="1.6" r="0.8" fill="#ffffff"/>
    <!-- Qora yuqori kiprik -->
    ${path('M-6.5 -4.5 Q0 -8.5 6.5 -4.5', 'none', 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
    <!-- Yon kipriklar -->
    <line x1="${side * 5.5}" y1="-4" x2="${side * 7.5}" y2="-6.5" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>
  </g>`;

  return joint('root', `
  <defs>
    <!-- Qiz bola mayin terisi (Fair Soft Skin) -->
    ${linear('skin', ['#fff7ed', '#ffedd5', '#fed7aa'], 1, 0)}

    <!-- 1-qiz: Shinam lavanda xudi (Lavender Cozy Hoodie) -->
    ${linear('g1_hoodie', ['#faf5ff', '#e9d5ff', '#d8b4fe', '#a855f7'])}
    <!-- 1-qiz: Kulrang katakli qulay pijama shimi -->
    ${linear('g1_pajama', ['#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8'], 1, 0)}
    <!-- 1-qiz: Och jigarrang/oltin sochlar (Messy bun) -->
    ${linear('g1_hair', ['#fef3c7', '#f59e0b', '#d97706', '#92400e'], 0.3, 1)}
    ${linear('g1_eye', ['#38bdf8', '#0284c7', '#0369a1'])}

    <!-- 2-qiz: Yalpiz-yashil shinam sviter (Mint Green Cozy Knit) -->
    ${linear('g2_sweater', ['#f0fdf4', '#dcfce7', '#a7f3d0', '#34d399'])}
    <!-- 2-qiz: Pushti nozik pijama shimi (Baby Pink Striped Pajamas) -->
    ${linear('g2_pajama', ['#fdf2f8', '#fce7f3', '#fbcfe8', '#f472b6'], 1, 0)}
    <!-- 2-qiz: To'q ipak sochlar (Long Sleep Waves) -->
    ${linear('g2_hair', ['#44403c', '#292524', '#1c1917', '#0c0a09'], 0.3, 1)}
    ${linear('g2_eye', ['#10b981', '#059669', '#047857'])}
  </defs>

  <!-- ════════════════════════════════════════════════════════════════
       1-SHERIK (CHAPDAGI TALABA QIZ: LAVANDA XUDI, MESSY BUN)
       ════════════════════════════════════════════════════════════════ -->
  ${joint('g1_root', `
    <!-- Oyoqlar (0 uzilish) -->
    ${leg('g1', 'L', paint('g1_pajama'), '#94a3b8', '#f8fafc', '#cbd5e1', '#f472b6')}
    ${leg('g1', 'R', paint('g1_pajama'), '#94a3b8', '#f8fafc', '#cbd5e1', '#f472b6')}

    <!-- Torso (Oversize lavanda xudi) -->
    ${joint('g1_torso', `
      <!-- Orqa soch (HairBack — bo'yin orqasidagi yumshoq tutashuv) -->
      ${joint('g1_hairBack', `
        ${path('M-10 -15 C-12 5 -8 18 0 20 C8 18 12 5 10 -15 Z', paint('g1_hair'), 'stroke="#92400e" stroke-width="1"')}
      `)}

      <!-- Xudi tanasi: y=12 gacha tushib pijama bilan to'liq tutashadi -->
      ${path('M-24 -116 Q0 -124 24 -116 L28 -102 L25 -45 L22 12 Q11 16 0 13 Q-11 16 -22 12 L-25 -45 L-28 -102 Z', paint('g1_hoodie'), 'stroke="#9333ea" stroke-width="1.4"')}
      <!-- Quyi elastik etak -->
      ${path('M-22 2 L22 2 L21 13 L-21 13 Z', '#d8b4fe', 'stroke="#9333ea" stroke-width="1"')}
      <!-- Kangaroo old cho'ntagi -->
      ${path('M-15 -52 Q0 -56 15 -52 L12 -20 L-12 -20 Z', '#e9d5ff', 'stroke="#9333ea" stroke-width="1" opacity="0.85"')}
      <!-- Kapyushon yoqasi -->
      ${path('M-20 -116 Q0 -102 20 -116 Q13 -94 0 -92 Q-13 -94 -20 -116 Z', '#faf5ff', 'stroke="#9333ea" stroke-width="1.2"')}
      <!-- Oq iplar -->
      <path d="M-6 -95 L-7 -60 M6 -95 L7 -64" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>

      <!-- Qo'llar (Torso ichida) -->
      ${arm('g1', 'L', paint('g1_hoodie'), '#9333ea', handEmpty)}
      ${arm('g1', 'R', paint('g1_hoodie'), '#9333ea', handEmpty)}

      <!-- Bosh va qo'rqqan toza anime yuz -->
      ${joint('g1_head', `
        <!-- Nozik bo'yin (Clean neck) -->
        ${path('M-7 -8 L-7 18 Q0 24 7 18 L7 -8 Z', paint('skin'), 'stroke="#f4a261" stroke-width="0.9"')}

        <!-- TO'LIQ GO'ZAL ANIME YUZ OVALI (Seamless Face) -->
        ${path('M-19 -46 C-21 -62 0 -63 19 -46 C22 -26 19 -4 11 4 Q0 10 -11 4 C-19 -4 -22 -26 -19 -46 Z', paint('skin'), 'stroke="#f4a261" stroke-width="1.1"')}

        <!-- Quloqlar va sirg'alar -->
        <ellipse cx="-20" cy="-26" rx="2.8" ry="5.2" fill="${paint('skin')}" stroke="#f4a261" stroke-width="0.8"/>
        <circle cx="-20" cy="-21" r="1.8" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6"/>
        <ellipse cx="20" cy="-26" rx="2.8" ry="5.2" fill="${paint('skin')}" stroke="#f4a261" stroke-width="0.8"/>
        <circle cx="20" cy="-21" r="1.8" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6"/>

        <!-- Qo'rquvdan chimirilgan qoshlar -->
        ${path('M-14 -42 Q-8 -47 -2 -42', 'none', 'stroke="#92400e" stroke-width="1.8" stroke-linecap="round"')}
        ${path('M2 -42 Q8 -47 14 -42', 'none', 'stroke="#92400e" stroke-width="1.8" stroke-linecap="round"')}

        <!-- Katta qo'rqqan moviy ko'zlar -->
        ${scaredEye(-1, paint('g1_eye'))}
        ${scaredEye(1, paint('g1_eye'))}

        <!-- Mayin pushti yonoqlar -->
        <ellipse cx="-13" cy="-21" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.4"/>
        <ellipse cx="13" cy="-21" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.4"/>

        <!-- Xavotir terlashi -->
        <path d="M16 -37 Q18 -34 16 -31 Q14 -34 16 -37 Z" fill="#38bdf8" opacity="0.8"/>

        <!-- Kichik yoqimli burun -->
        ${path('M0 -25 Q1 -21 0 -19', 'none', 'stroke="#f4a261" stroke-width="1.1" stroke-linecap="round"')}

        <!-- STATSIONAR OG'IZ BO'SHLIG'I (Tish va til) -->
        ${path('M-7 -6 Q0 -10 7 -6 L6 3 Q0 8 -6 3 Z', '#4c0519')}
        ${path('M-5 -5 Q0 -3 5 -5 L4 -1 Q0 1 -4 -1 Z', '#ffffff')}
        ${path('M-3 2 Q0 0 3 2 Q2 4 0 4 Q-2 4 -3 2 Z', '#fb7185')}
        <!-- Yuqori lab -->
        ${path('M-7 -6 Q-3.5 -4 0 -5 Q3.5 -4 7 -6 Q3.5 -3 0 -3 Q-3.5 -3 -7 -6 Z', '#f43f5e')}

        <!-- HARAKATLANUVCHI JAG' (PASTKI LAB VA IYAK — LIP SYNC, 0 SEAM!) -->
        ${joint('g1_jaw', `
          <!-- Yagona toza iyak terisi (tepada chiziqsiz, faqat pastki kontur chiziladi) -->
          ${path('M-13 -6 Q-10 2 -5 6 Q0 10 5 6 Q10 2 13 -6 L8 -1 Q0 4 -8 -1 Z', paint('skin'))}
          <!-- Pastki iyak konturi -->
          ${path('M-11 3 Q-7 7 0 9 Q7 7 11 3', 'none', 'stroke="#f4a261" stroke-width="1" stroke-linecap="round"')}
          <!-- Pastki tishlar -->
          ${path('M-4 -1 Q0 1 4 -1 L3 1 Q0 3 -3 1 Z', '#ffffff')}
          <!-- Pastki lab -->
          ${path('M-6 -3 Q0 0 6 -3 Q0 3 -6 -3 Z', '#f43f5e')}
        `)}

        <!-- OLD SOCH (Messy Bun) -->
        <!-- Tepada shinam to'dalangan soch tuguni -->
        <circle cx="0" cy="-68" r="13" fill="${paint('g1_hair')}" stroke="#92400e" stroke-width="1.3"/>
        <path d="M-5 -75 Q0 -80 7 -73 Q10 -65 5 -60" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
        <!-- Soch rezinkasi (Scrunchie) -->
        <ellipse cx="0" cy="-57" rx="10" ry="3.8" fill="#c084fc" stroke="#9333ea" stroke-width="1"/>

        <!-- Peshona kokillari (Yuzni chiroyli ochib turadi, iyakka tushmaydi!) -->
        ${path('M-19 -35 C-23 -54 -10 -61 0 -61 C10 -61 23 -54 19 -35 C15 -44 10 -49 0 -48 C-10 -49 -15 -44 -19 -35 Z', paint('g1_hair'), 'stroke="#92400e" stroke-width="1.3"')}
        <!-- Chakkalardagi qisqa tola (faqat quloq yonida) -->
        ${path('M-19 -32 Q-22 -20 -19 -10', 'none', 'stroke="#92400e" stroke-width="1.4" stroke-linecap="round"')}
        ${path('M19 -32 Q22 -20 19 -10', 'none', 'stroke="#92400e" stroke-width="1.4" stroke-linecap="round"')}
      `)}
    `)}
  `)}

  <!-- ════════════════════════════════════════════════════════════════
       2-SHERIK (O'NGDAGI TALABA QIZ: YALPIZ SVITER, SMARTFON, UZUN SOCH)
       ════════════════════════════════════════════════════════════════ -->
  ${joint('g2_root', `
    <!-- Oyoqlar (0 uzilish) -->
    ${leg('g2', 'L', paint('g2_pajama'), '#f472b6', '#fdf2f8', '#fbcfe8', '#34d399')}
    ${leg('g2', 'R', paint('g2_pajama'), '#f472b6', '#fdf2f8', '#fbcfe8', '#34d399')}

    <!-- Torso (Yalpiz-yashil uy sviteri) -->
    ${joint('g2_torso', `
      <!-- Orqa soch (HairBack — uzun ipak sochlar) -->
      ${joint('g2_hairBack', `
        ${path('M-20 -35 C-30 10 -28 55 -20 90 C-14 110 -6 120 0 122 C6 120 14 110 20 90 C28 55 30 10 20 -35 Z', paint('g2_hair'), 'stroke="#1c1917" stroke-width="1.2"')}
      `)}

      ${path('M-24 -116 Q0 -124 24 -116 L28 -102 L25 -45 L22 12 Q11 16 0 13 Q-11 16 -22 12 L-25 -45 L-28 -102 Z', paint('g2_sweater'), 'stroke="#059669" stroke-width="1.4"')}
      <!-- Sviter quyi etagi -->
      ${path('M-22 2 L22 2 L21 13 L-21 13 Z', '#6ee7b7', 'stroke="#059669" stroke-width="1"')}
      <!-- Sviter yoqasi -->
      <ellipse cx="0" cy="-115" rx="13" ry="5.5" fill="#a7f3d0" stroke="#059669" stroke-width="1.2"/>

      <!-- Qo'llar (O'ng qo'lida smartfon) -->
      ${arm('g2', 'L', paint('g2_sweater'), '#059669', handEmpty)}
      ${arm('g2', 'R', paint('g2_sweater'), '#059669', phoneProp)}

      <!-- Bosh va yuz -->
      ${joint('g2_head', `
        ${path('M-7 -8 L-7 18 Q0 24 7 18 L7 -8 Z', paint('skin'), 'stroke="#f4a261" stroke-width="0.9"')}

        <!-- TO'LIQ GO'ZAL ANIME YUZ OVALI (Seamless Face) -->
        ${path('M-19 -46 C-21 -62 0 -63 19 -46 C22 -26 19 -4 11 4 Q0 10 -11 4 C-19 -4 -22 -26 -19 -46 Z', paint('skin'), 'stroke="#f4a261" stroke-width="1.1"')}

        <ellipse cx="-20" cy="-26" rx="2.8" ry="5.2" fill="${paint('skin')}" stroke="#f4a261" stroke-width="0.8"/>
        <ellipse cx="20" cy="-26" rx="2.8" ry="5.2" fill="${paint('skin')}" stroke="#f4a261" stroke-width="0.8"/>

        <!-- Qo'rquvdan chimirilgan qoshlar -->
        ${path('M-14 -42 Q-8 -47 -2 -42', 'none', 'stroke="#1c1917" stroke-width="1.8" stroke-linecap="round"')}
        ${path('M2 -42 Q8 -47 14 -42', 'none', 'stroke="#1c1917" stroke-width="1.8" stroke-linecap="round"')}

        ${scaredEye(-1, paint('g2_eye'))}
        ${scaredEye(1, paint('g2_eye'))}

        <ellipse cx="-13" cy="-21" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.4"/>
        <ellipse cx="13" cy="-21" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.4"/>

        <!-- Burun -->
        ${path('M0 -25 Q1 -21 0 -19', 'none', 'stroke="#f4a261" stroke-width="1.1" stroke-linecap="round"')}

        <!-- STATSIONAR OG'IZ BO'SHLIG'I -->
        ${path('M-7 -6 Q0 -10 7 -6 L6 3 Q0 8 -6 3 Z', '#4c0519')}
        ${path('M-5 -5 Q0 -3 5 -5 L4 -1 Q0 1 -4 -1 Z', '#ffffff')}
        ${path('M-3 2 Q0 0 3 2 Q2 4 0 4 Q-2 4 -3 2 Z', '#fb7185')}
        ${path('M-7 -6 Q-3.5 -4 0 -5 Q3.5 -4 7 -6 Q3.5 -3 0 -3 Q-3.5 -3 -7 -6 Z', '#f43f5e')}

        <!-- HARAKATLANUVCHI JAG' (0 SEAM!) -->
        ${joint('g2_jaw', `
          ${path('M-13 -6 Q-10 2 -5 6 Q0 10 5 6 Q10 2 13 -6 L8 -1 Q0 4 -8 -1 Z', paint('skin'))}
          ${path('M-11 3 Q-7 7 0 9 Q7 7 11 3', 'none', 'stroke="#f4a261" stroke-width="1" stroke-linecap="round"')}
          ${path('M-4 -1 Q0 1 4 -1 L3 1 Q0 3 -3 1 Z', '#ffffff')}
          ${path('M-6 -3 Q0 0 6 -3 Q0 3 -6 -3 Z', '#f43f5e')}
        `)}

        <!-- OLD SOCH (Uzun to'kilgan go'zal sochlar, iyakka tushmaydi!) -->
        ${path('M-19 -35 C-23 -54 -10 -61 0 -61 C10 -61 23 -54 19 -35 C15 -44 10 -49 0 -48 C-10 -49 -15 -44 -19 -35 Z', paint('g2_hair'), 'stroke="#1c1917" stroke-width="1.3"')}
        <!-- Qizil soch qisqichi (Hairpin) -->
        <rect x="11" y="-45" width="6" height="2.5" rx="1" fill="#f43f5e" transform="rotate(22 11 -45)"/>
      `)}
    `)}
  `)}
  `);
}

export function applyRoommatesPose(
  element: SVGElement,
  poseOrPrefix: (Partial<HeroPoseState> & Record<string, any>) | string,
  prefixOrPose?: (Partial<HeroPoseState> & Record<string, any>) | string
): void {
  let p = 'rm_';
  let pose: Partial<HeroPoseState> & Record<string, any> = {};

  if (typeof poseOrPrefix === 'string') {
    p = poseOrPrefix;
    pose = (prefixOrPose as any) || {};
  } else {
    pose = poseOrPrefix || {};
    if (typeof prefixOrPose === 'string') {
      p = prefixOrPose;
    }
  }

  let activeP = p;
  let rootEl = element.querySelector(`#${activeP}root`) as SVGGraphicsElement | null;
  if (!rootEl) {
    const anyRoot = element.querySelector(`[id$="root"]`);
    if (anyRoot && anyRoot.id) {
      activeP = anyRoot.id.replace(/root$/, '');
      rootEl = anyRoot as SVGGraphicsElement;
    }
  }

  if (rootEl) {
    const rx = pose.rootX ?? pose.hx ?? 0;
    const ry = pose.rootY ?? pose.hy ?? 0;
    const rot = pose.root ?? pose.rootRot ?? 0;
    rootEl.setAttribute('transform', `translate(${rx}, ${ry}) rotate(${rot})`);
  }

  // Bo'g'inlarni moslashtirish
  for (const [name, [px, py]] of Object.entries(PIVOTS)) {
    if (name === 'root') continue;
    let el = element.querySelector(`#${activeP}${name}`) as SVGGraphicsElement | null;
    if (!el) {
      el = element.querySelector(`[id$="${name}"]`) as SVGGraphicsElement | null;
    }
    if (el) {
      if (name.endsWith('jaw')) {
        const rawMouth = pose.mouth ?? 2;
        const dropY = Math.min(8, Math.max(0, (rawMouth - 2) * 0.7));
        const rotJaw = Math.min(5, Math.max(0, (rawMouth - 2) * 0.35));
        el.setAttribute('transform', `translate(${px}, ${py + dropY}) rotate(${rotJaw})`);
      } else if (name.endsWith('hairBack')) {
        const girl = name.startsWith('g1') ? 'g1' : 'g2';
        const headRot = pose[`${girl}_head`] ?? pose.head ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${headRot * 0.5})`);
      } else {
        let angle = pose[name];
        if (angle === undefined) {
          const generic = name.replace(/^g[12]_/, '');
          angle = pose[generic] ?? 0;
        }
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }
}

export const applyRoommatesPoseToDom = applyRoommatesPose;

export function drawRoommatesCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `rm_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getRoommatesMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'roommates',
    'class': 'rigged-roommates-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'scared';
  const basePose = (ROOMMATES_PRESET_POSES as any)[poseName] || ROOMMATES_PRESET_POSES.scared;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyRoommatesPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}
