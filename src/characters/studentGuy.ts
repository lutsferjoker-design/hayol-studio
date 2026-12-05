// ============================================================================
// TALABA YIGIT (STUDENT GUY — QISQA JIGARRANG SOCH, UNIVERSITET FUTBOLKASI)
// Illustrated FK Puppet Architecture
//
// Features:
// - Zamonaviy qisqa jigarrang soch (Short textured brown hair)
// - Universitet sportiv futbolkasi (University T-shirt with "HAYOL UNIV" logo)
// - Klassik ko'k jins shim (uzluksiz tizzalar)
// - Zamonaviy sport krossovkalari
// - Ochilib-yopiladigan jag' va og'iz (Lip-Sync)
// - Qo'lda sportiv suv idishi / ryukzak
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

const NS = 'http://www.w3.org/2000/svg';

export const PIVOTS = {
  root: [0, 0],
  legL: [-15, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [15, 0],
  shinR: [0, 95],
  footR: [0, 95],
  torso: [0, 0],
  armL: [-22, -112],
  forearmL: [0, 72],
  wristL: [0, 68],
  armR: [22, -112],
  forearmR: [0, 72],
  wristR: [0, 68],
  head: [0, -138],
  jaw: [0, 0],
} as const;

export type Joint = keyof typeof PIVOTS;
export type Channels = Record<Joint, number> & { rootX: number; rootY: number };
export type StudentGuyPose = Channels & { mouth: number };

const REST: StudentGuyPose = {
  root: 0, rootX: 0, rootY: 0,
  legL: 0, shinL: 0, footL: 0,
  legR: 0, shinR: 0, footR: 0,
  torso: 0,
  armL: 0, forearmL: 0, wristL: 0,
  armR: 0, forearmR: 0, wristR: 0,
  head: 0, jaw: 0,
  mouth: 2,
};

const preset = (patch: Partial<StudentGuyPose>): HeroPoseState =>
  ({ ...REST, ...patch } as unknown as HeroPoseState);

export const STUDENT_GUY_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: preset({
    head: 0, torso: 0,
    armL: 14, forearmL: -20, wristL: 10,
    armR: -16, forearmR: -22, wristR: -10,
    legL: 4, shinL: 2, footL: -3,
    legR: -4, shinR: 2, footR: 3,
    mouth: 2,
  }),
  wave: preset({
    head: 4, torso: -2,
    armL: 14, forearmL: -15, wristL: 10,
    armR: -135, forearmR: -45, wristR: 20,
    legL: 4, shinL: 2, legR: -4, shinR: 2,
    mouth: 8,
  }),
  study: preset({
    head: 14, torso: 8,
    armL: -65, forearmL: -50, wristL: 15,
    armR: -60, forearmR: -52, wristR: 15,
    legL: 5, shinL: 3, legR: -5, shinR: 3,
    mouth: 3,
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
    armL: -50, forearmL: -45, wristL: 15,
    armR: -45, forearmR: -45, wristR: 15,
    legL: -60, shinL: 80, footL: -10,
    legR: -40, shinR: 85, footR: -15,
    mouth: 7,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('StudentGuy idPrefix must start with a letter/underscore.');
  }
  return prefix;
}

export function getStudentGuyMarkup(idPrefix: string = 'sguy_'): string {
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

  const sneaker = (side: number) => `<g transform="scale(${side}, 1)">
    ${path('M-13 -6 L8 -6 Q12 -2 22 4 Q28 8 27 15 L-14 15 Q-16 6 -13 -6 Z', '#ffffff', 'stroke="#94a3b8" stroke-width="1.2"')}
    ${path('M-6 1 Q5 3 17 -1', 'none', 'stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"')}
    ${path('M-15 13 L28 13 L27 18 L-15 18 Z', '#1e293b', 'stroke="#0f172a" stroke-width="1"')}
    <line x1="-15" y1="15" x2="28" y2="15" stroke="#cbd5e1" stroke-width="0.8"/>
  </g>`;

  const leg = (s: 'L' | 'R') => joint(`leg${s}`, `
    ${path('M-14 -10 Q0 -16 14 -10 L12 45 L10 99 Q0 104 -10 99 L-13 45 Z', paint('jeans'), 'stroke="#1d4ed8" stroke-width="1.4"')}
    ${path('M-1 0 L-1 95', 'none', 'stroke="#93c5fd" stroke-width="1" opacity="0.6"')}
    <circle cx="0" cy="95" r="9.5" fill="${paint('jeans')}" stroke="#1d4ed8" stroke-width="1"/>
    ${joint(`shin${s}`, `
      ${path('M-9.5 -6 Q0 -10 9.5 -6 L8.5 50 L9.5 95 L-9.5 95 L-8.5 50 Z', paint('jeans'), 'stroke="#1d4ed8" stroke-width="1.3"')}
      ${path('M0 0 L0 90', 'none', 'stroke="#93c5fd" stroke-width="0.9" opacity="0.6"')}
      <circle cx="0" cy="95" r="7.5" fill="${paint('jeans')}" stroke="#1d4ed8" stroke-width="0.8"/>
      ${joint(`foot${s}`, sneaker(s === 'L' ? -1 : 1))}
    `)}
  `);

  // Sport suv idishi (Chap qo'l)
  const bottleProp = `<g transform="translate(0, 10)">
    <rect x="-6" y="-18" width="12" height="28" rx="3" fill="#0284c7" stroke="#0369a1" stroke-width="1"/>
    <rect x="-3" y="-22" width="6" height="4" rx="1" fill="#f8fafc"/>
    <line x1="-6" y1="-8" x2="6" y2="-8" stroke="#38bdf8" stroke-width="1"/>
  </g>`;

  // Daftar / Bloknot (O'ng qo'l)
  const bookProp = `<g transform="translate(0, 10)">
    <rect x="-10" y="-16" width="20" height="28" rx="2" fill="#e11d48" stroke="#be123c" stroke-width="1.2"/>
    <rect x="-8" y="-14" width="16" height="24" rx="1" fill="#f43f5e"/>
    <line x1="-10" y1="-4" x2="10" y2="-4" stroke="#ffffff" stroke-width="1.2"/>
  </g>`;

  // Yigitning futbolka yengi + ochiq qo'l mushaklari (Short T-shirt sleeve + bare arm)
  const arm = (s: 'L' | 'R') => joint(`arm${s}`, `
    <!-- Futbolka qisqa yengi -->
    ${path('M-11 -2 Q0 -10 11 -2 L12 28 L-12 28 Z', paint('tshirt'), 'stroke="#1e3a8a" stroke-width="1.4"')}
    <line x1="-12" y1="28" x2="12" y2="28" stroke="#f8fafc" stroke-width="1.2"/>
    <!-- Ochiq yelkadan tirsakkacha bo'lgan qo'l qismi (Bare arm) -->
    ${path('M-10 28 L10 28 L9 74 L-9 74 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1.2"')}
    ${joint(`forearm${s}`, `
      <!-- Bilak (Bare forearm) -->
      ${path('M-9 -4 L9 -4 L8 65 L-8 65 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1.2"')}
      <!-- Qora sport soati (Faqat chap qo'lda) -->
      ${s === 'L' ? '<rect x="-9" y="52" width="18" height="6" rx="1.5" fill="#0f172a"/>' : ''}
      ${joint(`wrist${s}`, `
        <!-- Erkakcha baquvvat kaft -->
        <ellipse cx="0" cy="8" rx="6.5" ry="7.5" fill="${paint('skin')}" stroke="#ea580c" stroke-width="1"/>
        ${s === 'L' ? bottleProp : bookProp}
      `)}
    `)}
  `);

  const eye = (side: number) => `<g transform="translate(${side * 9}, -30)">
    <ellipse cx="0" cy="0" rx="5.5" ry="6.2" fill="#ffffff" stroke="#334155" stroke-width="1.1"/>
    <ellipse cx="${side * 0.4}" cy="0.2" rx="3.8" ry="4.8" fill="#451a03"/>
    <ellipse cx="${side * 0.4}" cy="0.4" rx="2.4" ry="3.2" fill="#1c0a00"/>
    <circle cx="-1.4" cy="-2.2" r="1.5" fill="#ffffff"/>
    <!-- Dadil erkakcha qosh -->
    ${path('M-7 -4 Q0 -7 7 -4', 'none', 'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"')}
  </g>`;

  return joint('root', `
  <defs>
    <!-- Universitet futbolkasi (Navy Blue University Tee) -->
    ${linear('tshirt', ['#1e40af', '#1d4ed8', '#1e3a8a', '#172554'])}
    <!-- Klassik jins shim -->
    ${linear('jeans', ['#2563eb', '#3b82f6', '#1d4ed8'], 1, 0)}
    <!-- Qisqa jigarrang soch -->
    ${linear('hair', ['#78350f', '#522504', '#381702', '#240e02'], 0.3, 1)}
    <!-- Yigitning terisi -->
    ${linear('skin', ['#fff7ed', '#ffedd5', '#fed7aa'], 1, 0)}
  </defs>

  <!-- 1. OYOQLAR -->
  ${leg('L')}${leg('R')}

  <!-- 2. TORSO (UNIVERSITET FUTBOLKASI) -->
  ${joint('torso', `
    <!-- Futbolka asosi -->
    ${path('M-26 -118 Q0 -124 26 -118 L29 -102 L25 -45 L23 12 Q11 16 0 13 Q-11 16 -23 12 L-25 -45 L-29 -102 Z', paint('tshirt'), 'stroke="#1e3a8a" stroke-width="1.6"')}

    <!-- Kamar (Leather belt) -->
    ${path('M-23 2 L23 2 L22 13 L-22 13 Z', '#334155', 'stroke="#0f172a" stroke-width="1.2"')}
    <!-- Kamar to'qasi (Silver buckle) -->
    <rect x="-5" y="3" width="10" height="9" rx="1.5" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>

    <!-- Futbolka yoqasi (Crewneck) -->
    <ellipse cx="0" cy="-115" rx="13" ry="6" fill="#1e3a8a" stroke="#172554" stroke-width="1.5"/>

    <!-- UNIVERSITET LOGOSI (HAYOL UNIVERSITY) -->
    <g transform="translate(0, -78)">
      <rect x="-18" y="-14" width="36" height="22" rx="3" fill="#ffffff" opacity="0.15"/>
      <text x="0" y="-3" font-family="Arial, sans-serif" font-weight="900" font-size="9" fill="#f8fafc" text-anchor="middle" letter-spacing="1">HAYOL</text>
      <text x="0" y="6" font-family="Arial, sans-serif" font-weight="700" font-size="5" fill="#93c5fd" text-anchor="middle" letter-spacing="1">UNIVERSITY</text>
      <line x1="-14" y1="8" x2="14" y2="8" stroke="#f59e0b" stroke-width="1"/>
    </g>

    ${arm('L')}${arm('R')}

    <!-- 3. BOSH VA HARAKATLANUVCHI JAG' -->
    ${joint('head', `
      <!-- Bo'yin -->
      ${path('M-8 -8 L-8 18 Q0 24 8 18 L8 -8 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1.2"')}

      <!-- Yigit yuzi (Aniqroq iyak, chiroyli erkakcha qiyofa) -->
      ${path('M-20 -44 C-22 -62 0 -63 20 -44 C23 -24 19 -4 11 2 Q0 9 -11 2 C-19 -4 -23 -24 -20 -44 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1.5"')}

      <!-- Quloqlar -->
      <ellipse cx="-21" cy="-26" rx="3.5" ry="6" fill="${paint('skin')}" stroke="#ea580c" stroke-width="0.9"/>
      <ellipse cx="21" cy="-26" rx="3.5" ry="6" fill="${paint('skin')}" stroke="#ea580c" stroke-width="0.9"/>

      <!-- Qalin erkakcha qoshlar -->
      ${path('M-16 -42 Q-8 -47 -2 -44', 'none', 'stroke="#381702" stroke-width="2.6" stroke-linecap="round"')}
      ${path('M2 -44 Q8 -47 16 -42', 'none', 'stroke="#381702" stroke-width="2.6" stroke-linecap="round"')}

      ${eye(-1)}${eye(1)}

      <!-- Burun -->
      ${path('M0 -26 Q1.8 -21 0 -19', 'none', 'stroke="#ea580c" stroke-width="1.3" stroke-linecap="round"')}

      <!-- OG'IZ BO'SHLIG'I -->
      ${path('M-9 -12 Q0 -16 9 -12 L8 0 Q0 8 -8 0 Z', '#4c0519')}
      ${path('M-7 -11 Q0 -7 7 -11 L6 -6 Q0 -3 -6 -6 Z', '#ffffff')}
      ${path('M-5 1 Q0 -2 5 1 Q3 5 0 5 Q-3 5 -5 1 Z', '#fb7185')}
      ${path('M-9 -12 Q-5 -9 0 -10 Q5 -9 9 -12 Q5 -8 0 -8 Q-5 -8 -9 -12 Z', '#be123c')}

      <!-- JAG' -->
      ${joint('jaw', `
        ${path('M-12 -6 Q-10 4 -5 8 Q0 12 5 8 Q10 4 12 -6 L8 -2 Q0 5 -8 -2 Z', paint('skin'), 'stroke="#ea580c" stroke-width="1"')}
        ${path('M-6 -2 Q0 2 6 -2 L5 1 Q0 4 -5 1 Z', '#ffffff')}
        ${path('M-9 -6 Q0 0 9 -6 Q0 4 -9 -6 Z', '#be123c')}
        ${path('M-7 -6 Q0 -2 7 -6', 'none', 'stroke="#881337" stroke-width="1.1"')}
      `)}

      <!-- QISQA ZAMONAVIY JIGARRANG SOCH (SHORT TEXTURED HAIR) -->
      ${path('M-22 -35 C-25 -58 -10 -67 0 -67 C10 -67 25 -58 22 -35 C18 -48 12 -54 0 -54 C-12 -54 -18 -48 -22 -35 Z', paint('hair'), 'stroke="#240e02" stroke-width="1.5"')}
      <!-- Soch tepasidagi tekstura va mayda tolalari -->
      ${path('M-18 -55 L-12 -62 L-8 -56 L0 -64 L6 -57 L12 -62 L18 -54', 'none', 'stroke="#78350f" stroke-width="2.5" stroke-linecap="round"')}
      ${path('M-14 -46 Q-6 -42 0 -45 Q6 -42 14 -46', 'none', 'stroke="#522504" stroke-width="2.4" stroke-linecap="round"')}
      <!-- Yon chakkalardagi silliq soch (Taper fade) -->
      ${path('M-21 -34 L-20 -20 L-18 -26', 'none', 'stroke="#381702" stroke-width="1.8"')}
      ${path('M21 -34 L20 -20 L18 -26', 'none', 'stroke="#381702" stroke-width="1.8"')}
    `)}
  `)}
  `);
}

export function applyStudentGuyPose(
  element: SVGElement,
  poseOrPrefix: (Partial<HeroPoseState> & Record<string, any>) | string,
  prefixOrPose?: (Partial<HeroPoseState> & Record<string, any>) | string
): void {
  let p = 'sguy_';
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
      } else {
        const angle = pose[name] ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }
}

export const applyStudentGuyPoseToDom = applyStudentGuyPose;

export function drawStudentGuyCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `sguy_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getStudentGuyMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'studentGuy',
    'class': 'rigged-studentguy-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = (STUDENT_GUY_PRESET_POSES as any)[poseName] || STUDENT_GUY_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyStudentGuyPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}

