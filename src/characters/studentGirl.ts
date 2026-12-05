// ============================================================================
// TALABA QIZ (UNIVERSITY STUDENT GIRL — ILLUSTRATED MASTERPIECE)
// Inspired by the illustrated FK puppet architecture of Joker & Rigged Characters.
// SVG units, hips at (0,0), +Y down.
//
// Features:
// - Anatomik og'iz va jag' (Lip-sync bilan pastga tushadi, tish va til ochiladi)
// - Haqiqiy orqa uzun soch (gavda orqasida to'kilgan, yelkadan pastga)
// - Nozik qizbola yuz: nafis bo'yin, chaqnoq ko'zlar, uzun kipriklar, qizg'ish yonoqlar
// - Pushti oversize hoodie (keng, cho'ntakli, oq tasmali, bo'shliqsiz ulanish)
// - Ko'm-ko'k jins shim (uzluksiz tizzalar, to'liq son va boldir)
// - Oq platformali zamonaviy krossovkalar
// - Noutbuk va pushti kofe stakani
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

const NS = 'http://www.w3.org/2000/svg';

export const PIVOTS = {
  root: [0, 0],
  hairBack: [0, -138],
  legL: [-14, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [14, 0],
  shinR: [0, 95],
  footR: [0, 95],
  torso: [0, 0],
  armL: [-20, -112],
  forearmL: [0, 72],
  wristL: [0, 68],
  armR: [20, -112],
  forearmR: [0, 72],
  wristR: [0, 68],
  head: [0, -138],
  jaw: [0, 0],
} as const;

export type Joint = keyof typeof PIVOTS;
export type Channels = Record<Joint, number> & { rootX: number; rootY: number };
export type StudentGirlPose = Channels & { mouth: number; laptop: boolean; coffee: boolean };

const REST: StudentGirlPose = {
  root: 0, rootX: 0, rootY: 0,
  hairBack: 0,
  legL: 0, shinL: 0, footL: 0,
  legR: 0, shinR: 0, footR: 0,
  torso: 0,
  armL: 0, forearmL: 0, wristL: 0,
  armR: 0, forearmR: 0, wristR: 0,
  head: 0, jaw: 0,
  mouth: 2, laptop: true, coffee: true,
};

const preset = (patch: Partial<StudentGirlPose>): HeroPoseState =>
  ({ ...REST, ...patch } as unknown as HeroPoseState);

export const STUDENT_GIRL_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: preset({
    head: 0, torso: 0,
    armL: 14, forearmL: -22, wristL: 10,
    armR: -16, forearmR: -24, wristR: -10,
    legL: 4, shinL: 2, footL: -3,
    legR: -4, shinR: 2, footR: 3,
    mouth: 2,
  }),
  wave: preset({
    head: 4, torso: -3,
    armL: 14, forearmL: -18, wristL: 10,
    armR: -130, forearmR: -48, wristR: 20,
    legL: 4, shinL: 2, legR: -4, shinR: 2,
    mouth: 8,
  }),
  study: preset({
    head: 14, torso: 8,
    armL: -68, forearmL: -52, wristL: 15,
    armR: -62, forearmR: -54, wristR: 15,
    legL: 5, shinL: 3, legR: -5, shinR: 3,
    mouth: 3,
  }),
  coffee: preset({
    head: -4, torso: 2,
    armL: 16, forearmL: -20, wristL: 10,
    armR: -95, forearmR: -80, wristR: 25,
    legL: 4, shinL: 2, legR: -4, shinR: 2,
    mouth: 6,
  }),
  walk: preset({
    rootX: 6, head: -2, torso: 5,
    armL: 24, forearmL: 14, wristL: 0,
    armR: -26, forearmR: -15, wristR: 10,
    legL: -24, shinL: 14, footL: 10,
    legR: 24, shinR: 22, footR: -8,
    mouth: 4,
  }),
  think: preset({
    head: -8, torso: 4,
    armL: 16, forearmL: -24, wristL: 10,
    armR: -95, forearmR: -105, wristR: 40,
    legL: 5, shinL: 3, legR: -5, shinR: 3,
    mouth: 2,
  }),
  sit: preset({
    rootY: 46, head: -2, torso: 8,
    armL: -55, forearmL: -45, wristL: 15,
    armR: -50, forearmR: -45, wristR: 15,
    legL: -60, shinL: 80, footL: -10,
    legR: -40, shinR: 85, footR: -15,
    mouth: 7,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('StudentGirl idPrefix must start with a letter/underscore and contain only valid characters.');
  }
  return prefix;
}

export function getStudentGirlMarkup(idPrefix: string = 'sg_'): string {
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

  // Poyabzal: Zamonaviy oq-pushti platforma krossovka
  const sneaker = (side: number) => `<g transform="scale(${side}, 1)">
    <!-- Asosiy krossovka tanasi -->
    ${path('M-13 -6 L8 -6 Q12 -2 22 4 Q28 8 27 15 L-14 15 Q-16 6 -13 -6 Z', '#ffffff', 'stroke="#cbd5e1" stroke-width="1.2"')}
    <!-- Pushti dizayn chizig'i -->
    ${path('M-6 1 Q5 3 17 -1', 'none', 'stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"')}
    <!-- Qalin platforma taglik (Sole) -->
    ${path('M-15 13 L28 13 L27 18 L-15 18 Z', '#f1f5f9', 'stroke="#94a3b8" stroke-width="1"')}
    <line x1="-15" y1="15" x2="28" y2="15" stroke="#cbd5e1" stroke-width="0.8"/>
    <!-- Bog'ichlar (Shoelaces) -->
    ${path('M-2 -3 L4 1 M2 -3 L8 1', 'none', 'stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"')}
  </g>`;

  // Oyoq (Son + Tizza + Boldir + Krossovka) — TO'LIQ UZLUKSIZ BOG'LANISH
  const leg = (s: 'L' | 'R') => joint(`leg${s}`, `
    <!-- Son (Thigh) — y=-10 dan 99 gacha to'liq qamrab oladi -->
    ${path('M-14 -10 Q0 -16 14 -10 L12 45 L10 99 Q0 104 -10 99 L-13 45 Z', paint('jeans'), 'stroke="#1d4ed8" stroke-width="1.4"')}
    <!-- Jins vertikal yorug'lik chizig'i -->
    ${path('M-1 0 L-1 95', 'none', 'stroke="#93c5fd" stroke-width="1" opacity="0.6"')}
    <!-- Tizza bo'g'ini qoplamasi (Hech qanday teshik/bo'shliq bo'lmaydi) -->
    <circle cx="0" cy="95" r="9.5" fill="${paint('jeans')}" stroke="#1d4ed8" stroke-width="1"/>
    ${joint(`shin${s}`, `
      <!-- Boldir (Shin) — pivot 95 da, y=-6 dan 95 gacha to'liq -->
      ${path('M-9.5 -6 Q0 -10 9.5 -6 L8.5 50 L9.5 95 L-9.5 95 L-8.5 50 Z', paint('jeans'), 'stroke="#1d4ed8" stroke-width="1.3"')}
      ${path('M0 0 L0 90', 'none', 'stroke="#93c5fd" stroke-width="0.9" opacity="0.6"')}
      <!-- To'piq -->
      <circle cx="0" cy="95" r="7.5" fill="${paint('jeans')}" stroke="#1d4ed8" stroke-width="0.8"/>
      ${joint(`foot${s}`, sneaker(s === 'L' ? -1 : 1))}
    `)}
  `);

  // Noutbuk (Chap qo'l uchun)
  const laptopProp = `<g transform="translate(0, 10)">
    <!-- Ekran qopqog'i -->
    ${path('M-18 -22 L18 -22 L16 3 L-16 3 Z', paint('silver'), 'stroke="#334155" stroke-width="1.3"')}
    <!-- Ekran oynasi -->
    <rect x="-15" y="-19" width="30" height="19" rx="1.5" fill="#0f172a"/>
    <!-- Ekrandagi rangli kod chiziqlari -->
    <rect x="-12" y="-16" width="20" height="2.5" rx="1" fill="#38bdf8"/>
    <rect x="-12" y="-11" width="14" height="2" rx="1" fill="#f472b6" opacity="0.85"/>
    <rect x="-12" y="-7" width="17" height="2" rx="1" fill="#a78bfa" opacity="0.85"/>
    <!-- Klaviatura paneli -->
    ${path('M-17 3 L17 3 L20 16 L-20 16 Z', '#475569', 'stroke="#1e293b" stroke-width="1.2"')}
    <rect x="-13" y="6" width="26" height="5" rx="1" fill="#1e293b"/>
    <rect x="-5" y="12" width="10" height="3" rx="0.8" fill="#334155"/>
  </g>`;

  // Kofe stakani (O'ng qo'l uchun)
  const coffeeProp = `<g transform="translate(0, 10)">
    <!-- Stakan qopqog'i -->
    ${path('M-9 -16 L9 -16 L8 -12 L-8 -12 Z', '#ffffff', 'stroke="#94a3b8" stroke-width="1"')}
    <rect x="-3" y="-19" width="6" height="4" rx="1" fill="#e2e8f0"/>
    <!-- Stakan korpusi -->
    ${path('M-8 -12 L8 -12 L6 20 L-6 20 Z', paint('pinkCup'), 'stroke="#be185d" stroke-width="1.3"')}
    <!-- Qog'oz ushlagich (Sleeve) -->
    ${path('M-7.5 -3 L7.5 -3 L6.8 11 L-6.8 11 Z', '#fdf2f8', 'stroke="#f472b6" stroke-width="1"')}
    <!-- Qizil yurakcha -->
    ${path('M-2.5 3 C-2.5 1 -1 0 0 2 C1 0 2.5 1 2.5 3 C2.5 5 0 7 0 7 C0 7 -2.5 5 -2.5 3 Z', '#db2777')}
  </g>`;

  // Qo'llar (Hoodie sleeve + manjet + qo'l kafti + prop)
  const arm = (s: 'L' | 'R') => joint(`arm${s}`, `
    <!-- Yelka qismi (Hoodie yengi) -->
    ${path('M-11 -2 Q0 -10 11 -2 L12 40 L10 74 L-10 74 L-12 40 Z', paint('hoodie'), 'stroke="#be185d" stroke-width="1.4"')}
    <!-- Yelka burmasi -->
    ${path('M-8 0 Q0 -6 8 0', 'none', 'stroke="#fbcfe8" stroke-width="1.2" opacity="0.8"')}
    ${joint(`forearm${s}`, `
      <!-- Bilak (Forearm) -->
      ${path('M-10 -4 Q0 -8 10 -4 L9 35 L8 65 L-8 65 L-9 35 Z', paint('hoodie'), 'stroke="#be185d" stroke-width="1.3"')}
      <!-- Qalin elastik manjet -->
      <rect x="-9.5" y="58" width="19" height="10" rx="3" fill="#ec4899" stroke="#be185d" stroke-width="1.2"/>
      <line x1="-8" y1="63" x2="8" y2="63" stroke="#fbcfe8" stroke-width="0.8"/>
      ${joint(`wrist${s}`, `
        <!-- Nozik qizbola kafti -->
        <ellipse cx="0" cy="8" rx="6" ry="7" fill="${paint('skin')}" stroke="#ea580c" stroke-width="1"/>
        ${s === 'L' ? laptopProp : coffeeProp}
      `)}
    `)}
  `);

  // Ko'zlar (Nafis, chaqnoq yirik anime ko'z)
  const eye = (side: number) => `<g transform="translate(${side * 9}, -30)">
    <!-- Oq sklera -->
    <ellipse cx="0" cy="0" rx="5.8" ry="6.8" fill="#ffffff" stroke="#334155" stroke-width="1.1"/>
    <!-- Moviy ko'z qorachig'i -->
    <ellipse cx="${side * 0.4}" cy="0.2" rx="4" ry="5.2" fill="${paint('eyeBlue')}"/>
    <ellipse cx="${side * 0.4}" cy="0.4" rx="2.8" ry="3.8" fill="#082f49"/>
    <!-- Chaqnoq nurlar -->
    <circle cx="-1.6" cy="-2.4" r="1.7" fill="#ffffff"/>
    <circle cx="2" cy="1.6" r="0.9" fill="#ffffff"/>
    <!-- Qalin qora yuqori kiprik -->
    ${path('M-7 -4.5 Q0 -8.5 7 -4.5', 'none', 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
    <!-- Yon kipriklar -->
    <line x1="${side * 6}" y1="-4" x2="${side * 8}" y2="-7" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="${side * 4}" y1="-6" x2="${side * 5.5}" y2="-9" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>
  </g>`;

  return joint('root', `
  <defs>
    <!-- Pushti kofta (Soft Pink Hoodie) gradienti -->
    ${linear('hoodie', ['#fdf2f8', '#fbcfe8', '#f472b6', '#db2777'])}
    <!-- Ko'm-ko'k jins (Blue Denim) gradienti -->
    ${linear('jeans', ['#1d4ed8', '#2563eb', '#3b82f6', '#1e40af'], 1, 0)}
    <!-- Ipakdek och oltin soch gradienti -->
    ${linear('hair', ['#fef9c3', '#fde047', '#eab308', '#ca8a04'], 0.3, 1)}
    ${linear('hairShadow', ['#eab308', '#ca8a04', '#a16207', '#78350f'], 0.3, 1)}
    <!-- Qiz bola mayin yuzi (Fair Soft Rosy Skin) -->
    ${linear('skin', ['#fff7ed', '#ffedd5', '#fed7aa'], 1, 0)}
    <!-- Ko'z moviyligi -->
    ${linear('eyeBlue', ['#38bdf8', '#0284c7', '#0369a1'])}
    <!-- Noutbuk kumush rangi -->
    ${linear('silver', ['#f8fafc', '#cbd5e1', '#64748b'])}
    <!-- Kofe stakani pushti -->
    ${linear('pinkCup', ['#fdf2f8', '#f472b6', '#be185d'])}
  </defs>

  <!-- ══════════════════════════════════════════════════════════════
       1. ORQA UZUN SOCH (HAIRBACK — BUTUNLAY GAVDA VA BO'YIN ORQASIDA)
       Pivot [0, -138] da, y=0 dan boshlab pastga (+Y) 160px tushadi!
       Hech qachon yuqoriga uchmaydi va iyak ostiga soqol bo'lmaydi!
       ══════════════════════════════════════════════════════════════ -->
  ${joint('hairBack', `
    <!-- Orqa chuqur soya qatlami -->
    ${path('M-24 -40 C-44 10 -46 60 -38 110 C-32 145 -20 165 -12 170 C-8 155 -14 125 -20 85 C-25 45 -22 5 -14 -30 Z', paint('hairShadow'), 'stroke="#92400e" stroke-width="1"')}
    ${path('M24 -40 C44 10 46 60 38 110 C32 145 20 165 12 170 C8 155 14 125 20 85 C25 45 22 5 14 -30 Z', paint('hairShadow'), 'stroke="#92400e" stroke-width="1"')}
    <!-- Markaziy asosiy qalin soch to'lqini -->
    ${path('M-30 -35 C-36 30 -30 95 -18 145 C-10 162 0 165 10 162 C20 145 26 95 30 35 C26 -35 18 -55 0 -58 C-18 -55 -26 -35 -30 -35 Z', paint('hair'), 'stroke="#b45309" stroke-width="1.2"')}
    <!-- Soch tolalari va jilvasi (Highlights) -->
    ${path('M-18 20 C-24 70 -20 120 -10 150', 'none', 'stroke="#fef08a" stroke-width="1.5" opacity="0.6" stroke-linecap="round"')}
    ${path('M18 20 C24 70 20 120 10 150', 'none', 'stroke="#fef08a" stroke-width="1.5" opacity="0.6" stroke-linecap="round"')}
    ${path('M0 10 C-2 65 0 120 2 155', 'none', 'stroke="#fef08a" stroke-width="1.8" opacity="0.5" stroke-linecap="round"')}
  `)}

  <!-- ══════════════════════════════════════════════════════════════
       2. OYOQLAR (TO'LIQ BIRLASHTIRILGAN, BO'SHLIQLARSIZ)
       ══════════════════════════════════════════════════════════════ -->
  ${leg('L')}${leg('R')}

  <!-- ══════════════════════════════════════════════════════════════
       3. TORSO (PUSHTI HOODIE — OYOQLARNING TEPASINI QOPLAYDI)
       ══════════════════════════════════════════════════════════════ -->
  ${joint('torso', `
    <!-- Asosiy kofta tanasi — pastki chegarasi y=12 da, shuning uchun jins bilan 0 uzilish! -->
    ${path('M-24 -118 Q0 -125 24 -118 L28 -105 L24 -45 L22 12 Q11 18 0 14 Q-11 18 -22 12 L-24 -45 L-28 -105 Z', paint('hoodie'), 'stroke="#be185d" stroke-width="1.6"')}
    <!-- Kofta quyi etagi (Elastic waistband) -->
    ${path('M-22 2 L22 2 L21 13 L-21 13 Z', '#ec4899', 'stroke="#be185d" stroke-width="1.2"')}
    <line x1="-18" y1="7" x2="18" y2="7" stroke="#db2777" stroke-width="0.8"/>

    <!-- Kangaroo old cho'ntagi -->
    ${path('M-15 -52 Q0 -56 15 -52 L12 -20 L-12 -20 Z', '#f472b6', 'stroke="#db2777" stroke-width="1.4" opacity="0.85"')}
    ${path('M-13 -20 L13 -20', 'none', 'stroke="#be185d" stroke-width="1"')}

    <!-- Kapyushon yoqasi (Draped hood around neck) -->
    ${path('M-21 -118 Q0 -104 21 -118 Q14 -94 0 -92 Q-14 -94 -21 -118 Z', '#fbcfe8', 'stroke="#db2777" stroke-width="1.4"')}

    <!-- Oq kapyushon iplari (White hood drawstrings) -->
    <path d="M-6 -96 L-7 -58" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="-8.5" y="-58" width="3" height="5" rx="1" fill="#cbd5e1"/>
    <path d="M6 -96 L7 -62" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="5.5" y="-62" width="3" height="5" rx="1" fill="#cbd5e1"/>

    <!-- Qo'llar (Torso ichida o'rnatilgan) -->
    ${arm('L')}${arm('R')}

    <!-- ══════════════════════════════════════════════════════════════
         4. BOSH VA HARAKATLANUVCHI JAG' (HEAD & JAW)
         ══════════════════════════════════════════════════════════════ -->
    ${joint('head', `
      <!-- Nozik bo'yin (Clean neck — hech qanday soqolsiz, toza teri) -->
      ${path('M-7 -8 L-7 18 Q0 24 7 18 L7 -8 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1.1"')}

      <!-- Nafis, chiroyli oval yuz -->
      ${path('M-20 -44 C-22 -62 0 -63 20 -44 C24 -24 20 -4 12 1 Q0 8 -12 1 C-20 -4 -24 -24 -20 -44 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1.5"')}

      <!-- Quloqlar va yoqimli marvarid sirg'alar -->
      <ellipse cx="-21" cy="-26" rx="3" ry="5.5" fill="${paint('skin')}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="-21" cy="-20" r="2.2" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>

      <ellipse cx="21" cy="-26" rx="3" ry="5.5" fill="${paint('skin')}" stroke="#ea580c" stroke-width="0.9"/>
      <circle cx="21" cy="-20" r="2.2" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>

      <!-- Nozik qoshlar -->
      ${path('M-15 -41 Q-8 -46 -2 -42', 'none', 'stroke="#92400e" stroke-width="1.8" stroke-linecap="round"')}
      ${path('M2 -42 Q8 -46 15 -41', 'none', 'stroke="#92400e" stroke-width="1.8" stroke-linecap="round"')}

      <!-- Katta, porloq ko'zlar -->
      ${eye(-1)}${eye(1)}

      <!-- Mayin pushti yonoqlar (Rosy blush) -->
      <ellipse cx="-14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>
      <ellipse cx="14" cy="-22" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.38"/>

      <!-- Jajji yoqimli burun -->
      ${path('M0 -25 Q1.2 -21 0 -19', 'none', 'stroke="#ea580c" stroke-width="1.2" stroke-linecap="round"')}

      <!-- STATSIONAR OG'IZ BO'SHLIG'I (Yuqori lab ostidagi bo'shliq, tish va til) -->
      <!-- Qorong'i ochiladigan og'iz bo'shlig'i -->
      ${path('M-9 -12 Q0 -16 9 -12 L8 0 Q0 8 -8 0 Z', '#4c0519')}
      <!-- Yuqori oppoq tishlar -->
      ${path('M-7 -11 Q0 -7 7 -11 L6 -6 Q0 -3 -6 -6 Z', '#ffffff')}
      <!-- Qizg'ish tilcha -->
      ${path('M-5 1 Q0 -2 5 1 Q3 5 0 5 Q-3 5 -5 1 Z', '#fb7185')}
      <!-- Yuqori lab (Stationary) -->
      ${path('M-9 -12 Q-5 -9 0 -10 Q5 -9 9 -12 Q5 -8 0 -8 Q-5 -8 -9 -12 Z', '#f43f5e')}

      <!-- ════════════════════════════════════════════════════════
           HARAKATLANUVCHI JAG' (JAW) — LIP-SYNC SHU YERDA ISHLAYDI!
           Gapirganda yoki mouth o'zgarganda pastga siljiydi!
           ════════════════════════════════════════════════════════ -->
      ${joint('jaw', `
        <!-- Pastki iyak (Chin — toza terida, hech qanday soqolsiz!) -->
        ${path('M-12 -6 Q-10 4 -5 8 Q0 12 5 8 Q10 4 12 -6 L8 -2 Q0 5 -8 -2 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1"')}
        <!-- Pastki oppoq tishlar (og'iz katta ochilganda ko'rinadi) -->
        ${path('M-6 -2 Q0 2 6 -2 L5 1 Q0 4 -5 1 Z', '#ffffff')}
        <!-- Pastki nafis lab -->
        ${path('M-9 -6 Q0 0 9 -6 Q0 4 -9 -6 Z', '#f43f5e')}
        <!-- Lab markaziy chizig'i -->
        ${path('M-7 -6 Q0 -2 7 -6', 'none', 'stroke="#be185d" stroke-width="1.1"')}
      `)}

      <!-- ── OLD SOCH VA KOKILLAR (FRONT HAIR — YUZNI GO'ZAL O'RAYDI) ── -->
      <!-- Peshona usti asosiy sochi -->
      ${path('M-22 -35 C-26 -58 -10 -67 0 -67 C10 -67 26 -58 22 -35 C18 -46 10 -52 0 -51 C-10 -52 -18 -46 -22 -35 Z', paint('hair'), 'stroke="#b45309" stroke-width="1.5"')}
      <!-- Peshona yaltirashi -->
      ${path('M-12 -58 C-4 -62 4 -62 12 -58 C6 -60 -6 -60 -12 -58 Z', '#ffffff', 'opacity="0.6"')}
      <!-- Nozik peshona kokillari (Cute wispy bangs) -->
      ${path('M-13 -48 Q-6 -40 0 -45 Q6 -40 13 -48', 'none', 'stroke="#fde047" stroke-width="2.2" stroke-linecap="round"')}

      <!-- Chap tomondagi nozik soch tolasi (Faqat yonoq chekkasida, yelkaga tushadi!) -->
      ${path('M-21 -34 C-25 -15 -23 5 -20 22 C-18 26 -19 12 -19 -15', paint('hair'), 'stroke="#b45309" stroke-width="1"')}

      <!-- O'ng tomondagi nozik soch tolasi -->
      ${path('M21 -34 C25 -15 23 5 20 22 C18 26 19 12 19 -15', paint('hair'), 'stroke="#b45309" stroke-width="1"')}
    `)}
  `)}
  `);
}

export function applyStudentGirlPose(
  element: SVGElement,
  poseOrPrefix: (Partial<HeroPoseState> & Record<string, any>) | string,
  prefixOrPose?: (Partial<HeroPoseState> & Record<string, any>) | string
): void {
  let p = 'sg_';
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

  // Exact joint transforms based on PIVOTS
  for (const [name, [px, py]] of Object.entries(PIVOTS)) {
    if (name === 'root') continue;
    let el = element.querySelector(`#${activeP}${name}`) as SVGGraphicsElement | null;
    if (!el) {
      el = element.querySelector(`[id$="${name}"]`) as SVGGraphicsElement | null;
    }
    if (el) {
      if (name === 'jaw') {
        const rawMouth = pose.mouth ?? (pose.jaw !== undefined ? pose.jaw / 2 : 2);
        const dropY = Math.min(10, Math.max(0, (rawMouth - 2) * 0.8));
        const rotJaw = Math.min(6, Math.max(0, (rawMouth - 2) * 0.4));
        el.setAttribute('transform', `translate(${px}, ${py + dropY}) rotate(${rotJaw})`);
      } else if (name === 'hairBack') {
        const headRot = pose.head ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${headRot * 0.6})`);
      } else {
        const angle = pose[name] ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }
}

export const applyStudentGirlPoseToDom = applyStudentGirlPose;

export function drawStudentGirlCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `sg_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getStudentGirlMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'studentGirl',
    'class': 'rigged-studentgirl-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = (STUDENT_GIRL_PRESET_POSES as any)[poseName] || STUDENT_GIRL_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyStudentGirlPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}
