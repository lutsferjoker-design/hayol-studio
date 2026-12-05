import type { CharacterConfig, DrawContext } from '../core/types';
import type { HeroPoseState } from './sampleRiggedCharacter';

/**
 * SHERLOCK HOLMES (Master Detective / Victorian Masterpiece)
 * Original hand-authored 2D vector rigged SVG illustration.
 * 16-joint FK rig: hips origin (0, 0), positive Y down, rotation angles in degrees.
 * Features:
 * - Authentic Victorian tweed Inverness overcoat with houndstooth check pattern
 * - Iconic Deerstalker tweed hat with front/back visors and tied earflaps
 * - Double-breasted tailored coat with gleaming brass buttons and pocket watch chain
 * - High stiffened winged collar with crimson silk cravat and pearl pin
 * - Briar smoking pipe with curly smoke plume (toggled via pipeVisible)
 * - Brass-rimmed magnifying glass with glass refraction (toggled via magnifierVisible)
 * - Leather-bound detective casebook / notebook (toggled via notebookVisible)
 * - 6 signature FK detective poses: stand, inspect, think, notebook, walk, explain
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

export type SherlockPose = Record<Joint, number> & {
  rootX: number;
  rootY: number;
  magnifierVisible: boolean;
  pipeVisible: boolean;
  notebookVisible: boolean;
};

const REST: SherlockPose = {
  root: 0, rootX: 0, rootY: 0, cape: 0, torso: 0,
  legL: 0, shinL: 0, footL: 0, legR: 0, shinR: 0, footR: 0,
  armL: 0, forearmL: 0, armR: 0, forearmR: 0, sword: 0, head: 0, jaw: 0,
  magnifierVisible: false, pipeVisible: false, notebookVisible: false,
};

const preset = (patch: Partial<SherlockPose>): SherlockPose => ({ ...REST, ...patch });

export const SHERLOCK_PRESET_POSES: Record<string, SherlockPose> = {
  stand: preset({
    head: 4, armL: 13, forearmL: -8, armR: -13, forearmR: 8, legL: 5, legR: -5,
  }),
  inspect: preset({
    head: 0, armR: -80, forearmR: -150, armL: 17, forearmL: -12, magnifierVisible: true, legL: 7, legR: -7,
  }),
  inspecting: preset({
    head: 0, armR: -80, forearmR: -150, armL: 17, forearmL: -12, magnifierVisible: true, legL: 7, legR: -7,
  }),
  think: preset({
    head: 10, armR: -132, forearmR: -163, armL: 35, forearmL: -85, pipeVisible: true, legL: 4, legR: -4,
  }),
  notebook: preset({
    head: 13, armL: 70, forearmL: -140, armR: -19, forearmR: 124, notebookVisible: true, legL: 6, legR: -6,
  }),
  walk: preset({
    root: -3, head: 3, cape: 9, armL: 26, forearmL: -17, armR: -25, forearmR: -15, legL: 22, shinL: -18, footL: -4, legR: -25, shinR: 27, footR: 0,
  }),
  explain: preset({
    head: -6, torso: -4, armL: 24, forearmL: -30, armR: -74, forearmR: -45, jaw: 5, legL: 7, legR: -7,
  }),
  deduce: preset({
    head: -6, torso: -4, armL: 24, forearmL: -30, armR: -74, forearmR: -45, jaw: 5, legL: 7, legR: -7, pipeVisible: true,
  }),
  search: preset({
    rootY: 25, torso: 28, head: -16, cape: 15, armR: -65, forearmR: -120, magnifierVisible: true, legL: 30, shinL: -25, legR: -25, shinR: 35,
  }),
  chase: preset({
    root: -8, torso: 18, head: -5, cape: 25, armL: 55, forearmL: -20, armR: -65, forearmR: 30, legL: -45, shinL: 20, legR: 45, shinR: 50,
  }),
  bow: preset({
    root: 10, torso: 25, head: 18, armL: 25, forearmL: -40, armR: -25, forearmR: -30, legL: -5, legR: -5,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('Use a prefix starting with a letter or underscore, followed by letters, digits, _, . or -.');
  }
  return prefix;
}

export function getSherlockMarkup(idPrefix: string = 'sh_'): string {
  const p = safePrefix(idPrefix);
  const fill = (name: string) => `url(#${p}${name})`;
  const path = (d: string, color: string, attrs = '') => `<path d="${d}" fill="${color}" ${attrs}/>`;
  const joint = (name: Joint, body: string) =>
    `<g id="${p}${name}" transform="translate(${PIVOTS[name][0]}, ${PIVOTS[name][1]}) rotate(0)">${body}</g>`;
  const linear = (name: string, colors: string[]) =>
    `<linearGradient id="${p}${name}" x1="0%" y1="0%" x2="100%" y2="65%">${colors
      .map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;

  const tweed = (d: string) =>
    path(d, fill('coat'), 'stroke="#44392e" stroke-width="1.1"') + path(d, fill('check'));
  const button = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="2" fill="${fill('brass')}" stroke="#56402b" stroke-width=".6"/><path d="M${
      x - 0.5
    } ${y - 0.5} l1 1" stroke="#f7d998" stroke-width=".5"/>`;

  const shoe = (side: number) => `<g transform="scale(${side},1)">
    ${path('M-12-9 L10-10 L13-1 Q26 1 33 9 L34 16 Q15 21-14 17 L-16 9Z', fill('leather'), 'stroke="#2c251e" stroke-width="1.2"')}
    ${path('M-15 15 Q9 21 34 14 L35 20 Q14 24-15 21Z', '#29261f')}
    ${path('M-14 21 H-3 V25 H-14Z', '#3b3026')}
    ${path('M12 1 Q10 9 18 16 M-9-6 L6-6 L11 6 Q0 10-9 5Z', 'none', 'stroke="#c29a64" stroke-width=".8"')}
    ${[-3, 0, 3].map((y) => path(`M-6 ${y} L6 ${y + 2} M6 ${y} L-6 ${y + 2}`, 'none', 'stroke="#30241b" stroke-width=".9"')).join('')}
    ${path('M20 8 Q26 6 30 10 M-11 15 L9 18', 'none', 'stroke="#d4b081" stroke-width=".7" opacity=".7"')}
  </g>`;

  const leg = (side: 'L' | 'R') => joint(`leg${side}`, `
    ${path('M-15-9 Q0-16 15-9 L14 46 L12 98 L-12 98 L-15 47Z', fill('trousers'), 'stroke="#2c322f" stroke-width="1.1"')}
    ${path('M-2-2 L-5 79 L1 91 L1 10Z', '#c1b69c', 'opacity=".3"')}
    ${path('M11 10 L8 80 L2 97 L12 96Z', '#343a33', 'opacity=".7"')}
    ${joint(`shin${side}`, `
      ${path('M-12-6 Q0-11 12-6 L10 45 L13 94 L-13 94 L-10 45Z', fill('trousers'), 'stroke="#2e352e" stroke-width="1.1"')}
      ${path('M0 10 L-2 77 M-10 82 L9 86 M-10 89 L10 92', 'none', 'stroke="#a9aa91" stroke-width=".9"')}
      ${path('M7 10 L6 75 L12 90 L3 91Z', '#303931', 'opacity=".7"')}
      ${joint(`foot${side}`, shoe(side === 'L' ? -1 : 1))}
    `)}
  `);

  const magnifier = joint('sword', `<g data-sherlock-magnifier="true" visibility="hidden">
    <rect x="-3.5" y="0" width="7" height="28" rx="3" fill="${fill('leather')}" stroke="#342b22" stroke-width=".8"/>
    <path d="M-3 5 H3 M-3 9 H3 M-3 13 H3 M-3 17 H3" stroke="#c2a06c" stroke-width=".6"/>
    <rect x="-2" y="23" width="4" height="6" fill="${fill('brass')}"/>
    <circle cy="42" r="16" fill="${fill('glass')}" stroke="#453c2a" stroke-width="4"/>
    <circle cy="42" r="16" fill="none" stroke="${fill('brass')}" stroke-width="2.7"/>
    <path d="M-10 39 Q-10 32-4 31 M6 53 Q12 50 12 44" fill="none" stroke="#ecffff" stroke-width="1.2" opacity=".8"/>
  </g>`);

  const notebook = `<g data-sherlock-notebook="true" visibility="hidden" transform="translate(0, 73) rotate(70)">
    <path d="M-18-20 L0-17 L18-20 V20 L0 23 L-18 20Z" fill="${fill('leather')}" stroke="#3f2a1e" stroke-width="1.4"/>
    <path d="M-16-18 L0-15 L16-18 V17 L0 20 L-16 17Z" fill="${fill('paper')}"/>
    <path d="M0-15 V19" stroke="#b7a078" stroke-width="1"/>
    ${[-10, -4, 2, 8, 14].map((y) => path(`M-13 ${y} L-3 ${y + 2} M3 ${y + 2} L13 ${y}`, 'none', 'stroke="#8c816a" stroke-width=".65"')).join('')}
  </g>`;

  const hand =
    path(
      'M-6 60 Q0 57 6 60 L8 69 L7 79 Q5 83 3 80 Q0 84-2 80 Q-6 83-7 77 L-8 69 Q-13 68-11 64 Q-9 62-6 66Z',
      fill('skin'),
      'stroke="#805f49" stroke-width=".85"'
    ) + path('M-5 70 L-4 78 M0 70 V79 M4 70 L4 78', 'none', 'stroke="#9d7659" stroke-width=".6"');

  const arm = (side: 'L' | 'R') => joint(`arm${side}`, `
    ${tweed('M-12-5 Q0-16 13-5 L15 22 L11 77 L-11 77 L-15 26Z')}
    ${path('M-9 0 L-7 53 M-9 63 L7 69', 'none', 'stroke="#e6cda0" stroke-width="1" opacity=".65"')}
    ${joint(`forearm${side}`, `
      ${tweed('M-11-6 Q0-12 11-6 L9 31 L8 60 L-8 60 L-10 30Z')}
      ${path('M-7 60 H7 V65 H-7Z', fill('paper'), 'stroke="#9d967d" stroke-width=".6"')}
      ${path('M-8 50 L8 52 M-8 56 L8 58', 'none', 'stroke="#4c3d2c" stroke-width=".8"')}
      ${button(5, 52)}${button(5, 57)}
      ${side === 'L' ? notebook : magnifier}${hand}
    `)}
  `);

  return `
    <defs>
      ${linear('coat', ['#9d8568', '#7d674c', '#54432f'])}
      ${linear('brass', ['#fde047', '#ca8a04', '#713f12'])}
      ${linear('leather', ['#543825', '#3a2315', '#1a0d05'])}
      ${linear('trousers', ['#3c4644', '#27302e', '#141a18'])}
      ${linear('paper', ['#fbf6e9', '#ebe1cc', '#d1c4ab'])}
      ${linear('glass', ['#e0f7fa', '#80deea', '#26c6da'])}
      ${linear('skin', ['#fde3cf', '#e5bea6', '#ba8d72'])}
      ${linear('vest', ['#785338', '#543722', '#331f12'])}
      ${linear('tie', ['#991b1b', '#7f1d1d', '#450a0a'])}
      ${linear('hair', ['#26201b', '#18130f', '#0a0705'])}
      ${linear('iris', ['#7dd3fc', '#0284c7', '#0369a1'])}
      ${linear('pipe', ['#6c351b', '#48200d', '#281105'])}
      ${linear('smoke', ['#f8fafc', '#cbd5e1', '#64748b'])}

      <!-- Houndstooth Tweed Pattern Overlay -->
      <pattern id="${p}check" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 0 L10 10 M10 0 L0 10" stroke="#38291c" stroke-width=".6" opacity=".35"/>
        <path d="M0 5 H10 M5 0 V10" stroke="#d5be9b" stroke-width=".5" opacity=".25"/>
      </pattern>
    </defs>

    ${joint('root', `
      ${joint('cape', `
        <!-- Inverness Cape Mantle (Coachman tweed cape draped behind shoulders) -->
        <g data-sherlock-cape="true">
          ${tweed('M-10 0 Q-35 55 -28 115 Q-10 120 15 116 Q35 65 18 0 Z')}
          <path d="M-22 30 Q-28 75 -24 112 M-8 20 L2 114 M12 30 Q22 75 16 112" fill="none" stroke="#2c2219" stroke-width="1.1" opacity=".6"/>
          <path d="M-26 100 Q0 115 22 102" fill="none" stroke="#e0caa3" stroke-width=".9" opacity=".5"/>
        </g>
      `)}

      ${leg('L')}${leg('R')}

      ${joint('torso', `
        <!-- Double-breasted Victorian Tweed Frock Overcoat -->
        ${tweed('M-18-112 Q0-120 18-112 L26-96 L22 10 Q10 18 0 8 Q-10 18 -22 10 L-26-96Z')}

        <!-- Waistcoat / Vest & White Wing Collar & Silk Cravat Tie -->
        <path d="M-12-114 L12-114 L15-88 L0-62 L-15-88Z" fill="${fill('vest')}" stroke="#3d2a1c" stroke-width="1"/>
        <path d="M-10-114 L0-98 L10-114 L12-92 L0-65 L-12-92Z" fill="${fill('paper')}"/>
        <!-- Crimson Silk Cravat Tie with Gold Pearl Pin -->
        <path d="M-4-106 L4-106 L6-85 L0-70 L-6-85Z" fill="${fill('tie')}" stroke="#590d16" stroke-width=".7"/>
        <circle cx="0" cy="-88" r="1.3" fill="${fill('brass')}"/>

        <!-- Double-breasted Brass Button rows -->
        ${button(-7, -85)}${button(7, -85)}
        ${button(-7, -68)}${button(7, -68)}
        ${button(-7, -51)}${button(7, -51)}
        ${button(-7, -34)}${button(7, -34)}

        <!-- Overcoat pockets and tailored seams -->
        <path d="M-22 -28 L-10 -26 L-10 -21 L-22 -23Z M10 -26 L22 -28 L22 -23 L10 -21Z" fill="${fill('leather')}" stroke="#2a1f16" stroke-width=".7"/>
        <path d="M0 -62 V5 M-16 -96 L-4 -62 M16 -96 L4 -62" fill="none" stroke="#3b2b1d" stroke-width="1.1"/>
        <!-- Gold Albert Pocket Watch Chain -->
        <path d="M-5 -45 Q0 -35 6 -42" fill="none" stroke="${fill('brass')}" stroke-width="1.2"/>

        ${arm('L')}${arm('R')}

        ${joint('head', `
          <!-- Neck & High Starch Shirt Collar -->
          <path d="M-9 -10 L9 -10 L10 8 Q0 14 -10 8Z" fill="${fill('skin')}" stroke="#7d5940" stroke-width=".9"/>
          <path d="M-11 -8 L-4 5 L-10 8Z M11 -8 L4 5 L10 8Z" fill="${fill('paper')}" stroke="#9d9582" stroke-width=".7"/>

          <!-- Head Base & Angular Victorian Jaw -->
          <path d="M-12 -38 Q-15 -10 -9 4 Q0 13 9 4 Q15 -10 12 -38 Q0 -44 -12 -38Z" fill="${fill('skin')}" stroke="#78553d" stroke-width="1.2"/>

          <!-- Dark wavy sideburns / temples -->
          <path d="M-13 -32 L-11 -12 L-8 -15 M13 -32 L11 -12 L8 -15" fill="${fill('hair')}" stroke="#1f1813" stroke-width=".9"/>

          <!-- Sharp Aquiline Nose & Keen Cheekbones -->
          <path d="M-2 -28 L0 -17 L3 -21" fill="none" stroke="#875e44" stroke-width="1.2"/>
          <path d="M-10 -18 Q-5 -15 0 -18 Q5 -15 10 -18" fill="none" stroke="#b08c73" stroke-width=".8" opacity=".6"/>

          <!-- Piercing Observant Grey-Blue Eyes -->
          <g transform="translate(-7, -26)">
            <ellipse cx="0" cy="0" rx="4.5" ry="3.2" fill="#ffffff"/>
            <circle cx="0.4" cy="0" r="1.8" fill="${fill('iris')}"/>
            <circle cx="0.4" cy="0" r="0.9" fill="#0b0e12"/>
            <circle cx="-0.2" cy="-0.6" r="0.6" fill="#ffffff"/>
            <path d="M-5 -2 Q0 -5 5 -2" fill="none" stroke="#2d221a" stroke-width="1.2"/>
          </g>
          <g transform="translate(7, -26)">
            <ellipse cx="0" cy="0" rx="4.5" ry="3.2" fill="#ffffff"/>
            <circle cx="0.4" cy="0" r="1.8" fill="${fill('iris')}"/>
            <circle cx="0.4" cy="0" r="0.9" fill="#0b0e12"/>
            <circle cx="-0.2" cy="-0.6" r="0.6" fill="#ffffff"/>
            <path d="M-5 -2 Q0 -5 5 -2" fill="none" stroke="#2d221a" stroke-width="1.2"/>
          </g>

          <!-- Determined Thin Mouth -->
          <path d="M-5 -7 Q0 -8 5 -7" fill="none" stroke="#854840" stroke-width="1.3" stroke-linecap="round"/>

          ${joint('jaw', `
            <!-- Lower chin and jaw -->
            <path d="M-7 -4 Q0 3 7 -4 L6 5 Q0 10 -6 5Z" fill="${fill('skin')}" stroke="#78553d" stroke-width=".8"/>
            <!-- Chin cleft shadow -->
            <path d="M-1.5 2 Q0 3.5 1.5 2" fill="none" stroke="#946b52" stroke-width=".8"/>
          `)}

          <!-- Calabash Briar Smoking Pipe -->
          <g data-sherlock-pipe="true" visibility="hidden" transform="translate(4, -8) rotate(15)">
            <path d="M0 0 Q6 8 14 6 Q20 4 23 -4 L27 -3 Q23 9 13 11 Q4 12 -2 2Z" fill="${fill('pipe')}" stroke="#211007" stroke-width=".9"/>
            <path d="M21 -6 L30 -4 L29 8 Q25 12 21 8Z" fill="${fill('pipe')}" stroke="#211007" stroke-width="1"/>
            <ellipse cx="25.5" cy="-5" rx="4.5" ry="2" fill="#140a04"/>
            <ellipse cx="25.5" cy="-5" rx="3" ry="1.2" fill="#e25822" opacity=".8"/>
            <path d="M26 -8 Q30 -16 25 -22 Q20 -28 28 -34" fill="none" stroke="${fill('smoke')}" stroke-width="1.6" opacity=".65" stroke-linecap="round"/>
          </g>

          <!-- Iconic Deerstalker Tweed Hat -->
          <g transform="translate(0, -36)">
            ${tweed('M-18 -5 Q-20 -24 0 -25 Q20 -24 18 -5Z')}
            <path d="M-22 -3 Q-32 3 -28 7 Q-20 4 -16 -2Z" fill="${fill('coat')}" stroke="#3d3023" stroke-width="1"/>
            <path d="M16 -2 Q20 4 28 7 Q32 3 22 -3Z" fill="${fill('coat')}" stroke="#3d3023" stroke-width="1"/>
            <path d="M-14 -12 Q-17 -22 0 -22 Q17 -22 14 -12 L10 -4 Q0 -9 -10 -4Z" fill="${fill('check')}" stroke="#423528" stroke-width=".8"/>
            <path d="M-4 -24 Q-7 -29 -2 -28 L0 -24 L2 -28 Q7 -29 4 -24Z" fill="#1c1611"/>
            <path d="M-18 -5 Q0 -2 18 -5 L19 -2 Q0 2 -19 -2Z" fill="${fill('leather')}" stroke="#2d2217" stroke-width=".7"/>
          </g>
        `)}
      `)}
    `)}
  `;
}

export function applySherlockPose(
  element: SVGElement,
  pose: Partial<SherlockPose> & Record<string, any>,
  idPrefix: string = 'sh_'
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
        const dropY = Math.min(6, rawJaw * 0.2);
        el.setAttribute('transform', `translate(${px}, ${py + dropY}) rotate(${rawJaw})`);
      } else {
        const angle = pose[name] ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }

  // Magnifier visibility
  const magnifierEl = element.querySelector(`[data-sherlock-magnifier="true"]`) as SVGGraphicsElement | null;
  if (magnifierEl) {
    const show = pose.magnifierVisible || (pose.sword !== undefined && pose.sword !== 0);
    magnifierEl.setAttribute('visibility', show ? 'visible' : 'hidden');
  }

  // Pipe visibility
  const pipeEl = element.querySelector(`[data-sherlock-pipe="true"]`) as SVGGraphicsElement | null;
  if (pipeEl) {
    const show = pose.pipeVisible || (pose.pipe !== undefined && pose.pipe !== 0);
    pipeEl.setAttribute('visibility', show ? 'visible' : 'hidden');
  }

  // Notebook visibility
  const notebookEl = element.querySelector(`[data-sherlock-notebook="true"]`) as SVGGraphicsElement | null;
  if (notebookEl) {
    const show = !!pose.notebookVisible;
    notebookEl.setAttribute('visibility', show ? 'visible' : 'hidden');
  }
}

export function drawSherlockCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `sh_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getSherlockMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'sherlock',
    'class': 'rigged-sherlock-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = (SHERLOCK_PRESET_POSES as any)[poseName] || SHERLOCK_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applySherlockPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}
