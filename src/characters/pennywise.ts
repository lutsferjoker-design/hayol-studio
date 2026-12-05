import type { CharacterConfig, DrawContext } from '../core/types';
import type { HeroPoseState } from './sampleRiggedCharacter';

/**
 * PENNYWISE (IT — Dancing Clown / Bill Skarsgård Masterpiece)
 * Hand-authored 2D vector rigged SVG character module.
 * 16-joint FK hierarchy: hips origin, positive Y down, degree angles.
 * Features:
 * - Vintage Victorian pleated silver-grey silk clown suit with crimson accents
 * - Tiered Elizabethan ruffled lace collar and lace cuffs
 * - 4 textured puffy red pom-poms on the bodice
 * - High cracked porcelain clown cranium with fiery orange winged hair
 * - Piercing sulfur-yellow eyes and iconic blood-red greasepaint streaks
 * - Floating glossy red balloon prop on string with dynamic visibility
 * - Dynamic anatomical jaw drop and rotation with menacing predator teeth
 * - 6 signature poses: stand, balloon, dance, beckon, laugh, bow
 */
const NS = 'http://www.w3.org/2000/svg';

export const PIVOTS = {
  root: [0, 0],
  cape: [-12, -115],
  legL: [-16, 0],
  shinL: [0, 95],
  footL: [0, 95],
  legR: [16, 0],
  shinR: [0, 95],
  footR: [0, 95],
  torso: [0, 0],
  armL: [-20, -112],
  forearmL: [0, 75],
  armR: [22, -112],
  forearmR: [0, 75],
  sword: [0, 64],
  head: [0, -138],
  jaw: [0, 0],
} as const;

export type Joint = keyof typeof PIVOTS;

export type PennywisePose = Record<Joint, number> & {
  rootX: number;
  rootY: number;
  balloonVisible: boolean;
};

const REST: PennywisePose = {
  root: 0, rootX: 0, rootY: 0, cape: 0, torso: 0,
  legL: 0, shinL: 0, footL: 0, legR: 0, shinR: 0, footR: 0,
  armL: 0, forearmL: 0, armR: 0, forearmR: 0, sword: 0, head: 0, jaw: 0,
  balloonVisible: false,
};

const preset = (patch: Partial<PennywisePose>): PennywisePose => ({ ...REST, ...patch });

export const PENNYWISE_PRESET_POSES: Record<string, PennywisePose> = {
  stand: preset({
    head: 5, armL: 12, armR: -12, forearmL: -5, forearmR: 5, legL: 4, legR: -4,
  }),
  balloon: preset({
    head: -8, armL: 11, armR: -33, forearmR: -107, sword: 140, balloonVisible: true, legL: 4, legR: -4,
  }),
  dance: preset({
    root: -7, torso: 6, head: -12, cape: 9, armL: 97, forearmL: -32, armR: -101, forearmR: 28,
    legL: 23, shinL: -29, footL: 9, legR: -27, shinR: 49, footR: -20, jaw: 8,
  }),
  beckon: preset({
    head: 12, armL: 17, armR: -65, forearmR: -90, torso: -5, legL: 5, legR: -8, jaw: 3, balloonVisible: true, sword: 90,
  }),
  laugh: preset({
    torso: -5, head: -13, armL: 50, forearmL: -35, armR: -50, forearmR: 35, legL: 10, legR: -10, jaw: 28,
  }),
  bow: preset({
    root: 12, torso: 23, head: 20, cape: -14, armL: 63, forearmL: -103, armR: -100, forearmR: -17,
    legL: -8, shinL: 10, legR: -16, shinR: 8,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('Use an idPrefix starting with a letter or underscore, followed by letters, digits, _, . or -.');
  }
  return prefix;
}

export function getPennywiseMarkup(idPrefix: string = 'pen_'): string {
  const p = safePrefix(idPrefix);
  const fill = (name: string) => `url(#${p}${name})`;
  const path = (d: string, color: string, attr = '') => `<path d="${d}" fill="${color}" ${attr}/>`;
  const joint = (name: Joint, body: string) =>
    `<g id="${p}${name}" transform="translate(${PIVOTS[name][0]}, ${PIVOTS[name][1]}) rotate(0)">${body}</g>`;
  const linear = (name: string, colors: string[]) =>
    `<linearGradient id="${p}${name}" x1="0%" y1="10%" x2="100%" y2="65%">${colors
      .map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;

  const pom = (x: number, y: number, r: number) => `<g transform="translate(${x},${y})">
    <circle r="${r}" fill="${fill('red')}" stroke="#571c26" stroke-width=".65"/>
    ${Array.from({ length: 18 }, (_, i) => {
      const a = (i * Math.PI) / 9;
      return path(
        `M${Math.cos(a) * r * 0.35} ${Math.sin(a) * r * 0.35} Q${Math.cos(a + 0.3) * r * 0.7} ${
          Math.sin(a + 0.3) * r * 0.7
        } ${Math.cos(a) * r * 1.05} ${Math.sin(a) * r * 1.05}`,
        'none',
        `stroke="${i % 2 ? '#e5754d' : '#621c24'}" stroke-width=".65"`
      );
    }).join('')}
    <circle cx="-1.5" cy="-1.8" r="${r * 0.23}" fill="#e3714b" opacity=".5"/>
  </g>`;

  // Individual ruffled lace cuff
  const cuff = (y: number, w: number) =>
    `<g transform="translate(0,${y})">${Array.from({ length: 9 }, (_, i) => {
      const x = -w + (i * w) / 4;
      return path(
        `M${x * 0.6} 0 L${x - 3} 10 Q${x} 13 ${x + 3} 10 L${(x + 3) * 0.6} 0Z`,
        fill('ivory'),
        'stroke="#777970" stroke-width=".5"'
      );
    }).join('')}<path d="M-${w * 0.6} 0 H${w * 0.6}" stroke="#9a352b" stroke-width="2"/></g>`;

  const shoe = (side: number) => `<g transform="scale(${side},1)">
    ${path('M-11-9 L10-9 L13 0 Q26 0 34 9 Q40 14 35 19 L-13 19 Q-17 12-11-9Z', fill('shoe'), 'stroke="#282b29" stroke-width="1.1"')}
    ${path('M-14 17 Q8 23 37 16 L37 22 Q11 26-14 22Z', '#282a28')}
    ${path('M-13 22 H-2 V26 H-13Z', '#414039')}
    ${path('M10 1 Q9 11 17 18 M-10-5 Q0-8 9-4 M-7 0 L6 3 M6 0 L-7 3 M-6 5 L7 8 M7 5 L-6 8', 'none', 'stroke="#b9ae92" stroke-width=".8"')}
    ${path('M20 15 L29 17 M-9 13 L-6 15', 'none', 'stroke="#dbcfac" stroke-width=".8" opacity=".55"')}
    ${pom(23, 8, 5.6)}
  </g>`;

  const leg = (side: 'L' | 'R') => joint(`leg${side}`, `
    ${path('M-16-10 Q-27 13-23 40 Q-24 62-15 70 L-12 98 Q0 103 12 98 L14 70 Q24 61 23 37 Q24 9 15-10Z', fill('silver'), 'stroke="#424e4c" stroke-width="1.2"')}
    ${path('M-12 1 L-18 42 L-10 63 L-6 8 L-2 56 L4 63 L8 2 L14 51 L18 28 L14-3Z', fill('pleat'))}
    ${path('M-20 51 L-13 66 L-4 67 M3 64 L13 68 L19 52 M-11 78 L8 81 M-10 87 L10 89', 'none', 'stroke="#ded9c7" stroke-width="1"')}
    ${joint(`shin${side}`, `
      ${path('M-12-5 Q0-10 12-5 L10 44 L9 89 L-9 89 L-11 44Z', fill('silver'), 'stroke="#424e4c" stroke-width="1"')}
      ${Array.from({ length: 8 }, (_, i) =>
        path(
          `M-10 ${i * 10 + 2} Q0 ${i * 10 + 10} 10 ${i * 10 + 4} L5 ${i * 10 + 10} L-8 ${i * 10 + 7}Z`,
          fill('pleat'),
          'stroke="#858d82" stroke-width=".45"'
        )
      ).join('')}
      ${joint(`foot${side}`, shoe(side === 'L' ? -1 : 1))}
      ${cuff(78, 16)}
    `)}
  `);

  const fingers = `<g>
    ${path('M-6 63 Q0 60 6 64 L8 73 L15 82 Q16 85 13 85 L7 79 L9 91 Q8 94 6 92 L3 80 L4 94 Q2 98 0 94 L-1 81 L-3 93 Q-5 96-6 92 L-5 79 L-8 88 Q-11 90-11 86 L-8 72Z', fill('ivory'), 'stroke="#68746e" stroke-width=".9"')}
    ${path('M-5 69 L4 72 M-3 76 L3 77 M-6 81 L-4 82 M1 84 L3 84', 'none', 'stroke="#9ca59a" stroke-width=".65"')}
  </g>`;

  const balloon = joint('sword', `<g data-pennywise-balloon="true" visibility="hidden">
    ${path('M0 12 C23-24-11-42 8-69 S-9-104 1-129', 'none', 'stroke="#d6cbb3" stroke-width=".9"')}
    <ellipse cx="0" cy="-166" rx="27" ry="35" fill="${fill('balloon')}" stroke="#6e1a29" stroke-width="1"/>
    ${path('M0-131 L-4-126 L4-126Z', '#a52230')}
    ${path('M-16-180 Q-13-190-5-191', 'none', 'stroke="#ffd1ad" stroke-width="3.5" stroke-linecap="round" opacity=".65"')}
  </g>`);

  const arm = (side: 'L' | 'R') => joint(`arm${side}`, `
    ${path('M-12-7 Q0-16 13-6 Q26 9 24 29 Q22 39 14 42 L11 76 L-11 76 L-14 42 Q-27 33-24 14Z', fill('silver'), 'stroke="#46534e" stroke-width="1.2"')}
    ${path('M-11-4 L-20 19 L-14 34 L-5-5 L-8 30 L-1 40 L4-7 L13 28 L17 34 L17 5 L23 24 L15 40 L10 38 L8 69 L1 72 L1 45 L-8 39 L-12 18Z', fill('pleat'))}
    ${path('M-15 41 Q0 46 15 41', 'none', 'stroke="#963f33" stroke-width="2"')}
    ${path('M-10 52 L9 55 M-10 62 L9 65 M-8 71 L8 72', 'none', 'stroke="#d1ccba" stroke-width="1"')}
    ${joint(`forearm${side}`, `
      ${path('M-11-6 Q0-10 11-6 L9 20 L7 59 L-7 59 L-10 20Z', fill('silver'), 'stroke="#46534e" stroke-width="1"')}
      ${cuff(54, 13)}
      ${fingers}
      ${side === 'R' ? balloon : ''}
    `)}
  `);

  const eye = (side: -1 | 1) => `
    <g transform="translate(${side * 11}, -25)">
      <ellipse cx="0" cy="0" rx="6.5" ry="5" fill="#2b2520" opacity=".7"/>
      <ellipse cx="0" cy="0" rx="5.2" ry="3.8" fill="${fill('eyes')}"/>
      <circle cx="${side * 0.5}" cy="0.2" r="2.2" fill="#7a3e00"/>
      <circle cx="${side * 0.5}" cy="0.2" r="1.3" fill="#0d0a08"/>
      <circle cx="${side * 0.5 - 0.8}" cy="-0.8" r="0.8" fill="#ffffff" opacity=".95"/>
      <path d="M-6 -2 Q0 -6 6 -2" fill="none" stroke="#3d2c20" stroke-width="1.2"/>
    </g>
  `;

  // Multi-tiered Elizabethan Ruffled Neck Collar
  const ruff = `<g transform="translate(0, -114)">
    <!-- Tier 1: Wide outer lace ruff -->
    ${Array.from({ length: 15 }, (_, i) => {
      const a = (i - 7) * 0.16;
      const x = Math.sin(a) * 35;
      const y = Math.cos(a) * 15;
      return `<path d="M0 0 L${x - 4} ${y + 5} Q${x} ${y + 9} ${x + 4} ${y + 5} Z" fill="${fill('ivory')}" stroke="#7d8076" stroke-width=".6"/>`;
    }).join('')}
    <!-- Tier 2: Inner fluffy lace ruff -->
    ${Array.from({ length: 13 }, (_, i) => {
      const a = (i - 6) * 0.18;
      const x = Math.sin(a) * 25;
      const y = Math.cos(a) * 10;
      return `<path d="M0 -3 L${x - 3} ${y + 2} Q${x} ${y + 5} ${x + 3} ${y + 2} Z" fill="#ffffff" stroke="#9da095" stroke-width=".5"/>`;
    }).join('')}
    <path d="M-14 -3 Q0 1 14 -3" fill="none" stroke="#943126" stroke-width="2"/>
  </g>`;

  return `
    <defs>
      ${linear('silver', ['#f4f6f8', '#d6dadf', '#a9b1b7', '#737b82'])}
      ${linear('pleat', ['#ffffff', '#ebeef0', '#c2c9cd'])}
      ${linear('shoe', ['#232624', '#3d3f3b', '#181917'])}
      ${linear('red', ['#d3222a', '#99171e', '#570a0f'])}
      ${linear('balloon', ['#ff3b3b', '#d31b26', '#870f17'])}
      ${linear('ivory', ['#fdfcf7', '#ece8d9', '#c5c0ad'])}
      ${linear('hair', ['#ff682e', '#cf3f11', '#751d08'])}
      ${linear('face', ['#faf9f5', '#ebe7dc', '#cac5b4'])}
      ${linear('eyes', ['#ffea3b', '#ff9800', '#d84315'])}
    </defs>

    ${joint('root', `
      ${joint('cape', `
        <!-- Peplum frills and skirt tails behind waist -->
        <path d="M-10 0 Q-28 45 -22 105 Q-8 115 12 110 Q28 65 14 0Z" fill="${fill('silver')}" stroke="#46534e" stroke-width="1.2"/>
        <path d="M-18 20 L-6 98 L-14 102 M-2 15 L4 105 L-2 108 M10 25 L16 95" fill="none" stroke="#ded9c7" stroke-width="1"/>
        ${Array.from({ length: 6 }, (_, i) => `<path d="M${-16 + i * 5} ${25 + i * 12} Q${-10 + i * 5} ${35 + i * 12} ${-2 + i * 5} ${28 + i * 12}" fill="${fill('pleat')}" stroke="#777970" stroke-width=".5"/>`).join('')}
      `)}

      ${leg('L')}${leg('R')}

      ${joint('torso', `
        <!-- Victorian Clown Bodice & Waist -->
        <path d="M-18-112 Q0-120 18-112 L24-95 L22-10 Q12 8 0 2 Q-12 8-22-10 L-24-95Z" fill="${fill('silver')}" stroke="#46534e" stroke-width="1.3"/>
        <!-- Fine pleated silk chest folds -->
        <path d="M-14-105 L-5-8 L5-8 L14-105Z" fill="${fill('pleat')}"/>
        <path d="M-10-95 L-4-15 M10-95 L4-15 M-16-75 L-8-20 M16-75 L8-20" fill="none" stroke="#b0b8bd" stroke-width=".9"/>
        <!-- Crimson chevron trim piping -->
        <path d="M-16-105 L0-88 L16-105 M-18-80 L0-63 L18-80 M-17-55 L0-38 L17-55" fill="none" stroke="#9a2b2b" stroke-width="1.6"/>
        ${path('M-20-26 Q0-19 20-26 M-20-22 Q0-15 20-22','none','stroke="#9b4834" stroke-width="1.4"')}
        ${pom(0,-89,6)}${pom(0,-64,6.3)}${pom(0,-39,6.5)}${pom(0,-17,5.7)}
        ${arm('L')}${arm('R')}${ruff}
        ${joint('head',`
          ${path('M-9-9 L-8 16 Q0 21 9 16 L10-10Z',fill('face'),'stroke="#728d7d"')}
          ${path('M-22-38 Q-36-37-44-51 Q-35-47-37-59 Q-46-68-42-79 Q-36-63-25-67 L-19-84 Q-8-100 7-87 Q23-84 26-65 Q37-66 42-78 Q43-62 37-54 L44-58 Q42-41 22-37Z',fill('hair'),'stroke="#6a3827" stroke-width="1.1"')}
          ${path('M-21-62 Q-18-80-7-84 Q3-88 14-79 Q25-69 24-48 L22-25 Q19-11 8-2 Q0 4-9-3 Q-22-14-23-30Z',fill('face'),'stroke="#607c6d" stroke-width="1.1"')}
          ${path('M-20-43 Q-12-51-4-43 M4-43 Q13-51 21-43 M-18-57 Q0-65 18-57 M-17-62 Q0-69 17-62', 'none','stroke="#a5b7a8" stroke-width=".8"')}
          ${path('M-22-33 L-17-19 L-10-15 L-17-12 L-22-24 M22-33 L17-19 L10-15 L17-12 L22-24', '#839c8a','opacity=".7"')}
          ${eye(-1)}${eye(1)}
          ${path('M-13-57 Q-13-42-12-35 Q-15-24-12-19 L-7-15 M13-57 Q13-42 12-35 Q15-24 12-19 L7-15', 'none','stroke="#a62731" stroke-width="2.1" stroke-linecap="round"')}
          ${path('M-2-33 L-4-23 Q0-20 4-23', 'none','stroke="#8caa96" stroke-width="1"')}
          <ellipse cy="-23" rx="5" ry="3.3" fill="${fill('red')}"/><ellipse cx="-1.8" cy="-24" rx="1.6" ry=".7" fill="#ffbb94"/>
          ${path('M-13-13 Q0-18 13-13 L12 3 Q0 13-12 3Z','#211d25')}
          ${Array.from({length:8},(_,i)=>{const x=-10+i*2.6;return path(`M${x} -12 L${x+2.5} -12 L${x+1.2} -6Z`,'#f3e3be','stroke="#a69478" stroke-width=".3"');}).join('')}
          ${joint('jaw',`
            ${path('M-17-13 Q-13 4-6 8 Q0 11 7 7 Q14 2 17-13 L11-4 Q0 3-11-4Z',fill('face'),'stroke="#7b9786" stroke-width=".7"')}
            ${path('M-8-1 Q0-6 8-1 Q0 4-8-1Z','#a24653')}
            ${Array.from({length:6},(_,i)=>{const x=-7+i*2.5;return path(`M${x} 1 L${x+2.3} 1 L${x+1.2} -2Z`,'#dacba6');}).join('')}
            ${path('M-15-13 Q-9 0 0 3 Q9 0 15-13 Q13 2 0 6 Q-13 2-15-13Z',fill('red'))}
          `)}
          ${path('M-16-15 Q-10-10-5-14 Q0-16 5-14 Q10-10 16-15', 'none','stroke="#9f2330" stroke-width="2.3" stroke-linecap="round"')}
          ${path('M-24-39 Q-35-42-38-55 M-25-46 Q-38-53-38-66 M-23-56 Q-31-62-29-73 M-15-77 Q-9-89 0-87 M24-39 Q34-44 38-55 M25-47 Q36-54 37-66 M22-58 Q30-63 28-73', 'none','stroke="#edaa5c" stroke-width="1.5" stroke-linecap="round"')}
          ${path('M-18-70 Q-15-82-8-87 Q3-91 2-98 Q17-89 12-80 L8-74 Q3-79-3-74 L-6-67 L-10-74Z',fill('hair'),'stroke="#7a3e26" stroke-width=".8"')}
          ${path('M-8-76 Q-3-85 2-89 M-3-74 Q7-81 6-87', 'none','stroke="#ffc377" stroke-width="1.1"')}
        `)}
      `)}
    `)}
  `;
}

/** Apply Pennywise FK pose angles to a mounted SVG rig. */
export function applyPennywisePose(
  element: SVGElement,
  pose: Partial<PennywisePose> & Record<string, any>,
  idPrefix: string = 'pen_'
): void {
  const p = idPrefix;

  // Root translation & rotation
  const rootEl = element.querySelector(`#${p}root`) as SVGGraphicsElement | null;
  if (rootEl) {
    const rx = pose.rootX ?? pose.hx ?? 0;
    const ry = pose.rootY ?? pose.hy ?? 0;
    const rot = pose.root ?? pose.rootRot ?? 0;
    rootEl.setAttribute('transform', `translate(${rx}, ${ry}) rotate(${rot})`);
  }

  // Joint rotations
  for (const [name, [px, py]] of Object.entries(PIVOTS)) {
    if (name === 'root') continue;
    const el = element.querySelector(`#${p}${name}`) as SVGGraphicsElement | null;
    if (el) {
      if (name === 'jaw') {
        const rawJaw = pose.jaw ?? (pose.mouth !== undefined ? pose.mouth * 2 : 0);
        const dropY = Math.min(8, rawJaw * 0.28);
        el.setAttribute('transform', `translate(${px}, ${py + dropY}) rotate(${rawJaw})`);
      } else {
        const angle = pose[name] ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }

  // Balloon prop visibility
  const balloonEl = element.querySelector(`[data-pennywise-balloon="true"]`) as SVGGraphicsElement | null;
  if (balloonEl) {
    const show = pose.balloonVisible !== false && (pose.balloonVisible || (pose.sword !== undefined && pose.sword !== 0));
    balloonEl.setAttribute('visibility', show ? 'visible' : 'hidden');
  }
}

/** Draw Pennywise into the scene using SVG.js API (compatible with renderer.ts pipeline). */
export function drawPennywiseCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `pen_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getPennywiseMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'pennywise',
    'class': 'rigged-pennywise-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = (PENNYWISE_PRESET_POSES as any)[poseName] || PENNYWISE_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyPennywisePose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}
