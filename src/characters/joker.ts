import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

/**
 * JOKER (Arthur Fleck — Illustrated FK Masterpiece)
 * The definitive Arthur-inspired illustrated FK puppet module.
 * SVG units, hips at (0,0), +Y down.
 * Features:
 * - Dynamic smileHands (barmoqlar bilan og'iz chetlarini tortuvchi maxsus grimassa)
 * - Dynamic weaponVisible & muzzleFlash (.38 kalibrli revolver va o't chaqnashi/tutuni)
 * - Anatomik jag' ochilishi (ochilganda pastga siljish va burilish)
 * - 6 ta afsonaviy kinematik poza (Bronx raqsi, tabassum, ta'zim, telba kulgi, otishma)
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
export type Channels = Record<Joint, number> & { rootX: number; rootY: number };
export type JokerPose = Channels & { weaponVisible: boolean; muzzleFlash: number; smileHands: boolean };

const REST: JokerPose = {
  root: 0, rootX: 0, rootY: 0, cape: 0, torso: 0,
  legL: 0, shinL: 0, footL: 0, legR: 0, shinR: 0, footR: 0,
  armL: 0, forearmL: 0, armR: 0, forearmR: 0, sword: 0, head: 0, jaw: 0,
  weaponVisible: false, muzzleFlash: 0, smileHands: false,
};

const preset = (patch: Partial<JokerPose>): HeroPoseState =>
  ({ ...REST, ...patch } as unknown as HeroPoseState);

export const JOKER_PRESET_POSES: Record<string, HeroPoseState> = {
  staircase_dance: preset({
    root: -9, torso: -10, cape: 21, head: -24,
    armL: 105, forearmL: -24, armR: -108, forearmR: 28,
    legL: 24, shinL: -34, footL: 10, legR: -24, shinR: 55, footR: -25, jaw: 9,
  }),
  put_on_smile: preset({
    armL: 99, forearmL: 153, armR: -102, forearmR: -152,
    head: 0, jaw: 3, smileHands: true, legL: 3, legR: -3,
  }),
  stand: preset({
    head: 8, torso: -3, armL: 7, forearmL: -8,
    armR: -8, forearmR: 10, legL: 6, legR: -5, footL: -6, footR: 5,
  }),
  theatrical_bow: preset({
    root: 17, torso: 25, head: 22, cape: -22,
    armL: 65, forearmL: -104, armR: -100, forearmR: -20,
    legL: -12, shinL: 18, footL: -23, legR: -20, shinR: 10,
  }),
  mad_laugh: preset({
    torso: -8, head: -19, jaw: 30, cape: 7,
    armL: 133, forearmL: 163, armR: -31, forearmR: 162,
    legL: 10, shinL: -8, legR: -9, shinR: 14,
  }),
  bang_pistol: preset({
    torso: -7, head: -8, armR: -84, forearmR: -9,
    sword: 3, armL: 30, forearmL: -48, legL: 13, legR: -14,
    shinL: -8, footR: 7, weaponVisible: true, muzzleFlash: 0.95,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('Joker idPrefix must start with a letter/underscore and contain only letters, digits, _, . or -.');
  }
  return prefix;
}

export function getJokerMarkup(idPrefix: string = 'jok_'): string {
  const p = safePrefix(idPrefix);
  const paint = (name: string) => `url(#${p}${name})`;
  const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const linear = (name: string, colors: string[]) =>
    `<linearGradient id="${p}${name}" x1="0" y1="0" x2="1" y2=".6">${colors
      .map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;
  const joint = (name: Joint, body: string) => {
    const [x, y] = PIVOTS[name];
    return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
  };
  const shoe = (side: number) => `<g transform="scale(${side},1)">
    ${path('M-12-9 L10-10 Q13-1 24 3 Q34 5 34 13 L-14 13 Q-17 5-12-9Z', paint('shoe'), 'stroke="#241911" stroke-width="1.4"')}
    ${path('M-15 11 Q9 15 34 11 L35 16 L-15 16Z', '#211913')}
    ${path('M-14 15 H-1 V19 H-14Z', '#36251d')}
    ${path('M9 1 Q16 2 17 11 M-9-6 Q-1-9 8-4 L12 7 Q0 10-9 5Z', 'none', 'stroke="#b88b58" stroke-width=".8"')}
    ${[-3, 0, 3].map((y) => path(`M-7 ${y} L6 ${y + 2} M6 ${y} L-6 ${y + 2}`, 'none', 'stroke="#332119" stroke-width="1.1"')).join('')}
    ${path('M18 7 Q25 5 30 9 M-11 5 L-9 7 M19 11 L23 10', 'none', 'stroke="#ddac76" stroke-width=".7" opacity=".65"')}
  </g>`;
  const leg = (s: 'L' | 'R') => joint(`leg${s}`, `
    ${path('M-15-10 Q0-17 15-8 L14 46 L11 99 Q0 105-12 98 L-15 40Z', paint('suit'), 'stroke="#581721" stroke-width="1.3"')}
    ${path('M-3 4 L-5 80 L2 89 L0 12Z', '#fa6650', 'opacity=".3"')}
    ${path('M11 12 L8 80 L1 95 L13 98Z', '#611b28', 'opacity=".7"')}
    ${joint(`shin${s}`, `
      ${path('M-12-7 Q0-13 12-7 L10 51 L13 94 L-13 94 L-11 53Z', paint('suit'), 'stroke="#581721" stroke-width="1.2"')}
      ${path('M0 9 L-2 77 M-10 84 L8 87 M-9 89 L10 91', 'none', 'stroke="#f16b58" stroke-width="1" opacity=".55"')}
      ${path('M8 7 L5 75 L12 90 L13 94 L2 93Z', '#761a28')}
      ${joint(`foot${s}`, shoe(s === 'L' ? -1 : 1))}
    `)}
  `);
  const hand = (s: string) => `<g data-joker-hand="${s}">
    <g data-hand-normal="${s}">${path('M-6 59 Q-9 65-7 73 L-4 82 Q-1 85 1 81 Q5 84 7 79 L9 69 Q10 63 5 59Z', paint('skin'), 'stroke="#754c42" stroke-width="1"')}
      ${path('M-5 66 Q-13 73-6 77 L0 70 M0 73 L0 80 M4 72 L4 79', 'none', 'stroke="#805649" stroke-width=".9"')}
    </g>
    <g data-hand-smile="${s}" visibility="hidden">
      ${path('M-6 59 L6 59 L8 70 Q8 76 3 77 L-3 76 L-7 69Z', paint('skin'), 'stroke="#754c42"')}
      ${path(s === 'L' ? 'M0 68 Q-1 78-8 80 L-19 81 Q-22 80-20 77 L-11 76 L-6 66Z' : 'M0 68 Q1 78 8 80 L19 81 Q22 80 20 77 L11 76 L6 66Z', paint('skin'), 'stroke="#754c42" stroke-width=".8"')}
    </g></g>`;
  const gun = joint('sword', `<g data-joker-weapon="true" visibility="hidden">
    <g transform="rotate(90)">
      ${path('M-4-3 L3-11 L10-8 L9 8 L4 19 L-5 16Z', paint('shoe'), 'stroke="#171c23" stroke-width="1.4"')}
      ${path('M-3 1 L3 3 L0 15 M0 0 L6 3 L3 15', 'none', 'stroke="#b17c50" stroke-width=".8"')}
      ${path('M-8-14 L21-14 L21-20 L44-20 L44-10 L19-9 L11-2 L-3-2Z', paint('steel'), 'stroke="#111923" stroke-width="1.3"')}
      ${path('M40-20 V-23 H43 V-20 M-8-13 L-13-19 L-8-21 L-3-15', '#394655', 'stroke="#111923"')}
      <rect x="0" y="-17" width="16" height="13" rx="4" fill="${paint('steel')}" stroke="#121c24"/>
      ${path('M4-15 V-7 M9-15 V-7 M14-14 V-8 M22-17 H41', 'none', 'stroke="#c5d6d4" stroke-width="1"')}
      ${path('M10-3 Q23-5 20 5 Q17 10 8 6 M14-3 Q12 2 16 3', 'none', 'stroke="#29333c" stroke-width="2"')}
      <g data-joker-flash="true" opacity="0" pointer-events="none">
        ${path('M44-15 L59-21 L56-32 L67-23 L86-26 L73-15 L89-9 L66-8 L61 3 L57-9Z', '#ffb637')}
        ${path('M44-15 L70-19 L61-14 L75-10 L53-12Z', '#fff5b4')}
        ${path('M49-23 C65-42 41-44 57-59 S79-76 64-91', 'none', 'stroke="#d8e6df" stroke-width="5" opacity=".3" stroke-linecap="round"')}
        ${path('M69-34 L75-39 M86-17 L94-18 M71 0 L77 5', 'none', 'stroke="#ffe6a2" stroke-width="1.4"')}
      </g>
    </g>
    ${path('M-5-1 Q1-6 7-2 L7 5 Q2 8-3 5Z', paint('skin'), 'stroke="#805649" stroke-width=".8"')}
  </g>`);
  const arm = (s: 'L' | 'R') => joint(`arm${s}`, `
    ${path('M-12 0 Q-10-13 0-13 Q13-12 14 2 L11 41 L10 77 L-10 77 L-13 32Z', paint('suit'), 'stroke="#5c1823" stroke-width="1.3"')}
    ${path('M-9 0 Q-5-8 0-8 M-9 10 L-7 58 M-7 66 L6 70', 'none', 'stroke="#fa6c57" stroke-width="1.3" opacity=".7"')}
    ${path('M11 8 L7 62 L0 73 L10 76Z', '#76192a')}
    ${joint(`forearm${s}`, `
      ${path('M-10-6 Q0-11 10-6 L8 34 L8 61 L-8 61 L-10 32Z', paint('suit'), 'stroke="#5c1823" stroke-width="1.2"')}
      ${path('M-8 0 L-5 48 L-1 52 M-8 52 L7 55', 'none', 'stroke="#f76553" opacity=".65"')}
      <path d="M-7 60 H7 V65 H-7Z" fill="${paint('teal')}"/>
      <circle cx="5" cy="52" r="1.5" fill="#e6a06f"/><circle cx="5" cy="57" r="1.4" fill="#e6a06f"/>
      ${hand(s)}${s === 'R' ? gun : ''}
    `)}
  `);
  const eye = (side: number) => `<g transform="translate(${side * 10},-31)">
    ${path('M-7-1 Q-1-6 6-1 Q0 3-7-1Z', '#eee8db', 'stroke="#453b3a" stroke-width="1"')}
    <ellipse cx="0" cy="-1" rx="2.8" ry="3" fill="#81978c"/>
    <ellipse cx=".3" cy="-1" rx="1.4" ry="2.4" fill="#162724"/><circle cx="-.7" cy="-2" r=".8" fill="#fff"/>
    ${path('M-8-3 Q-1-8 7-3 M-6 4 Q0 6 5 3', 'none', 'stroke="#665d5a" stroke-width=".8"')}
  </g>`;

  return joint('root', `
  <defs>
    ${linear('suit', ['#ff785c', '#dc2626', '#b91c1c', '#7f1d1d', '#3d1729'])}
    ${linear('vest', ['#ffe19a', '#e5a329', '#cd741b', '#7c361a'])}
    ${linear('teal', ['#9ce5cf', '#14b8a6', '#0d9488', '#074e51'])}
    ${linear('hair', ['#709542', '#16a34a', '#15803d', '#134b32', '#102e28'])}
    ${linear('blue', ['#61c7e0', '#0284c7', '#075784', '#123a58'])}
    ${linear('shoe', ['#b18559', '#805136', '#513421', '#241c1b'])}
    ${linear('skin', ['#f2d6b5', '#c9997f', '#8d6054'])}
    ${linear('steel', ['#dbe4de', '#7b8e99', '#303d49', '#121b25'])}
    <radialGradient id="${p}white" cx=".32" cy=".25" r=".8"><stop stop-color="#fffdf0"/><stop offset=".45" stop-color="#e9e9de"/><stop offset=".78" stop-color="#c0cbc3"/><stop offset="1" stop-color="#788c86"/></radialGradient>
    <radialGradient id="${p}red" cx=".3" cy=".25" r=".8"><stop stop-color="#ff947e"/><stop offset=".25" stop-color="#db3a32"/><stop offset=".65" stop-color="#b01d27"/><stop offset="1" stop-color="#64172a"/></radialGradient>
    <pattern id="${p}damask" width="10" height="14" patternUnits="userSpaceOnUse"><path d="M5 1 Q0 4 5 7 Q10 4 5 1 M5 7 Q0 10 5 13 Q10 10 5 7" fill="none" stroke="#ffe5a3" stroke-width=".6" opacity=".25"/></pattern>
  </defs>
  ${joint('cape', path('M-10 1 Q12-8 34 1 L42 112 L51 147 L17 132 L11 76 L4 136 L-28 146 L-20 109Z', paint('suit'), 'stroke="#571b26" stroke-width="1.4"') + path('M9 25 L7 114 L-20 138 M19 30 L26 116 L43 138', 'none', 'stroke="#ed5a49" stroke-width="1"'))}
  ${leg('L')}${leg('R')}
  ${joint('torso', `
    ${path('M-18-121 Q0-128 21-121 L32-109 L26-64 L26 10 Q12 17 0 7 Q-13 19-29 10 L-25-57 L-32-108Z', paint('suit'), 'stroke="#541b27" stroke-width="1.5"')}
    ${path('M-14-122 L15-122 L19-90 L0-65 L-18-93Z', paint('teal'), 'stroke="#114a47"')}
    ${path('M-14-104 L0-85 L14-105 L19-23 L6 2 L0-5 L-8 3 L-20-22Z', paint('vest'), 'stroke="#79401f" stroke-width="1"')}
    ${path('M-14-104 L0-85 L14-105 L19-23 L6 2 L0-5 L-8 3 L-20-22Z', paint('damask'))}
    ${path('M-13-122 L-2-111 L-10-88 L-22-110Z M13-122 L-2-111 L10-90 L23-111Z', paint('teal'), 'stroke="#08695f" stroke-width=".8"')}
    ${path('M0-85 L0-8', 'none', 'stroke="#965220"')}
    ${[-73, -56, -39, -22].map((y) => `<circle cx="3" cy="${y}" r="2.3" fill="#593821"/><circle cx="2.5" cy="${y - 0.6}" r=".9" fill="#e9c17c"/>`).join('')}
    ${path('M-19-122 L-32-110 L-24-97 L-29-91 L-8-48 L-13-96 L-8-108Z M19-122 L32-110 L24-97 L29-91 L8-48 L13-96 L8-108Z', paint('suit'), 'stroke="#6d1826" stroke-width="1.2"')}
    ${path('M-20-120 L-29-110 L-21-97 L-26-91 L-9-54 M20-120 L29-110 L21-97', 'none', 'stroke="#ff9671" stroke-width="1.1" opacity=".8"')}
    ${path('M-24-37 L-10-34 L-11-27 L-25-30Z M11-34 L24-37 L25-30 L12-27Z', '#8f1d28', 'stroke="#f25343" stroke-width=".7"')}
    ${path('M17-83 L26-85 M-23-62 L-26-10 M22-58 L25-10', 'none', 'stroke="#651a25" stroke-width="1.2"')}
    ${arm('L')}${arm('R')}
    ${joint('head', `
      ${path('M-12-45 Q-31-46-29-16 L-32 8 Q-24 22-12 14 L16 16 Q33 18 29-1 L29-30Z', paint('hair'), 'stroke="#173d2d" stroke-width="1.4"')}
      ${path('M-9-7 L-8 17 Q0 26 9 17 L10-8Z', paint('skin'), 'stroke="#75564d"')}
      ${path('M-8 3 L7 5 L6 17 L0 21 L-7 13Z', '#845950', 'opacity=".6"')}
      <ellipse cx="-23" cy="-24" rx="5" ry="10" fill="${paint('skin')}"/><ellipse cx="23" cy="-24" rx="5" ry="10" fill="${paint('skin')}"/>
      ${path('M-22-42 Q-20-59 0-60 Q24-57 23-37 L21-16 L13-4 Q0 2-14-5 L-23-22Z', paint('white'), 'stroke="#57645b" stroke-width="1.1"')}
      ${path('M-20-36 L-16-19 L-10-12 L-18-15 L-22-27 M19-36 L15-19 L10-12 L18-15 L21-28', '#899b94', 'opacity=".65"')}
      ${path('M-16-38 L-11-51 L-5-38Z M5-38 L11-51 L17-38Z M-16-26 L-10-12 L-5-26Z M5-26 L10-12 L16-26Z', paint('blue'))}
      ${path('M-18-48 Q-13-58-5-52 M5-52 Q13-58 19-48', 'none', 'stroke="#a82b32" stroke-width="3.6" stroke-linecap="round"')}
      ${eye(-1)}${eye(1)}
      ${path('M-2-33 L-4-22 Q0-19 4-22 M2-34 L4-25', 'none', 'stroke="#98a197" stroke-width="1"')}
      <ellipse cx="0" cy="-21" rx="6.3" ry="4.8" fill="${paint('red')}"/>
      <ellipse cx="-2" cy="-23" rx="1.8" ry=".9" fill="#ffd0b5" opacity=".7"/>
      ${path('M-15-10 Q0-16 15-10 L13 4 Q0 13-13 4Z', '#281724')}
      ${path('M-13-10 Q0-6 13-10 L10-4 Q0-1-11-4Z', '#e8d8b7', 'stroke="#9b7764" stroke-width=".5"')}
      ${path('M-7-9 L-7-4 M-2-8 L-2-3 M3-8 L3-3 M8-9 L8-4', 'none', 'stroke="#8a6f60" stroke-width=".6"')}
      ${joint('jaw', `
        ${path('M-18-10 Q-15 5-7 9 Q0 13 9 8 Q17 2 18-10 L12-5 Q0 3-12-5Z', paint('white'), 'stroke="#7f8d83" stroke-width=".8"')}
        ${path('M-11-3 Q0-8 11-3 Q8 2 0 2 Q-7 1-11-3Z', '#a94760')}
        ${path('M0-4 V0', 'none', 'stroke="#6c2945" stroke-width=".7"')}
        ${path('M-10-1 Q0 3 10-1 L8 2 Q0 5-8 2Z', '#dbcfb4')}
        ${path('M-19-13 Q-14-4-10-4 Q0 3 12-5 L20-14 Q18-3 13 0 Q0 10-13 1Z', paint('red'))}
        ${path('M-17-8 L-20-5 M-13 1 L-15 4 M14 1 L18-2 M-6 5 L3 7', 'none', 'stroke="#af2730" stroke-width="1" opacity=".6"')}
      `)}
      ${path('M-21-13 Q-16-7-9-10 Q0-13 10-9 Q17-8 21-14', 'none', 'stroke="#b42530" stroke-width="3" stroke-linecap="round"')}
      ${path('M-24-26 Q-33-44-20-56 Q-18-67-5-65 Q4-69 13-61 Q29-59 27-40 L24-22 L20-33 Q23-45 15-50 Q5-46-7-51 Q-21-52-20-35Z', paint('hair'), 'stroke="#183d2c" stroke-width="1.3"')}
      ${path('M-24-36 Q-29-51-15-56 Q-8-61 1-57 M-18-46 Q-18-55-7-56 M-7-61 Q5-64 15-55 M10-59 Q25-58 24-44 M-25-26 Q-28-15-23-9 Q-18-5-23 7 M24-26 Q29-14 23-5 Q20 4 26 9', 'none', 'stroke="#8ead56" stroke-width="1.5" opacity=".7" stroke-linecap="round"')}
      ${path('M-26-44 Q-19-58-9-53 M3-59 Q18-61 21-47 M-26-18 Q-22-12-25-3 M26-16 Q22-8 25-2', 'none', 'stroke="#0d392d" stroke-width="2"')}
    `)}
  `)}
  `);
}

export function applyJokerPose(
  element: SVGElement,
  pose: Partial<HeroPoseState> & Record<string, any>,
  idPrefix: string = 'jok_'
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
        const dropY = Math.min(8, rawJaw * 0.25);
        el.setAttribute('transform', `translate(${px}, ${py + dropY}) rotate(${rawJaw})`);
      } else {
        const angle = pose[name] ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }

  // Weapon visibility & muzzle flash
  const weapon = element.querySelector(`[data-joker-weapon="true"]`) as SVGGraphicsElement | null;
  if (weapon) {
    const show = pose.weaponVisible || (pose.sword !== undefined && pose.sword !== 0);
    weapon.setAttribute('visibility', show ? 'visible' : 'hidden');
  }

  const flash = element.querySelector(`[data-joker-flash="true"]`) as SVGGraphicsElement | null;
  if (flash) {
    const flashVal = pose.muzzleFlash ?? (pose.weaponVisible ? 0.95 : 0);
    flash.setAttribute('opacity', String(flashVal));
  }

  // Smile hands (fingers pulling mouth)
  const smileHands = !!pose.smileHands;
  element.querySelectorAll(`[data-hand-normal]`).forEach((el) => {
    (el as SVGGraphicsElement).setAttribute('visibility', smileHands ? 'hidden' : 'visible');
  });
  element.querySelectorAll(`[data-hand-smile]`).forEach((el) => {
    (el as SVGGraphicsElement).setAttribute('visibility', smileHands ? 'visible' : 'hidden');
  });
}

export function drawJokerCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `jok_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getJokerMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'joker',
    'class': 'rigged-joker-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'staircase_dance';
  const basePose = (JOKER_PRESET_POSES as any)[poseName] || JOKER_PRESET_POSES.staircase_dance;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyJokerPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}
