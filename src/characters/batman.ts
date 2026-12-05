import type { CharacterConfig, DrawContext } from '../core/types';
import type { HeroPoseState } from './sampleRiggedCharacter';

/**
 * BATMAN (Dark Knight / Bruce Wayne Masterpiece)
 * Original hand-authored 2D vector rigged SVG illustration.
 * 16-joint FK rig: hips origin (0, 0), positive Y down, rotation angles in degrees.
 * Features:
 * - Reinforced Kevlar/Carbon-weave Batsuit with pectoral & abdominal armored plates
 * - Distinctive Bat-insignia emblem centered boldly across the chest
 * - Golden tactical military Utility Belt with heavy buckle and equipment pouches
 * - Scalloped Kevlar Bat-Cape responding dynamically to capeSpread
 * - Armored gauntlets with serrated Bat-fins and reinforced knuckle plating
 * - Removable aerodynamic Batarang prop mounted on the sword joint
 * - Iconic angular Bat-Cowl with pointed ears, cowl brow, glowing tactical eye lenses,
 *   and determined chiselled Bruce Wayne jaw
 * - 6 signature FK poses: stand, guard, punch, batarang, cape_spread, crouch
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

export type BatmanPose = Record<Joint, number> & {
  rootX: number;
  rootY: number;
  capeSpread: number;
  batarangVisible: boolean;
};

const REST: BatmanPose = {
  root: 0, rootX: 0, rootY: 0, cape: 0, torso: 0,
  legL: 0, shinL: 0, footL: 0, legR: 0, shinR: 0, footR: 0,
  armL: 0, forearmL: 0, armR: 0, forearmR: 0, sword: 0, head: 0, jaw: 0,
  capeSpread: 0.12, batarangVisible: false,
};

const preset = (patch: Partial<BatmanPose>): BatmanPose => ({ ...REST, ...patch });

export const BATMAN_PRESET_POSES: Record<string, BatmanPose> = {
  stand: preset({
    armL: 14, armR: -14, forearmL: -5, forearmR: 5, legL: 7, legR: -7, footL: -7, footR: 7, head: 3,
  }),
  guard: preset({
    torso: -7, head: 5, armL: 48, forearmL: 125, armR: -42, forearmR: -128, legL: 15, shinL: -12, legR: -16, shinR: 18, cape: 7, capeSpread: 0.25,
  }),
  punch: preset({
    root: -5, torso: -9, head: 8, armR: -87, forearmR: -4, armL: 35, forearmL: 112, legL: 20, shinL: -17, legR: -23, shinR: 20, cape: 13, capeSpread: 0.45,
  }),
  batarang: preset({
    torso: -5, head: -5, armR: -65, forearmR: -68, sword: 10, armL: 20, forearmL: -14, legL: 9, legR: -10, batarangVisible: true, cape: 4,
  }),
  cape_spread: preset({
    armL: 99, forearmL: -9, armR: -99, forearmR: 9, head: -3, legL: 11, legR: -11, footL: -9, footR: 9, capeSpread: 1,
  }),
  crouch: preset({
    rootY: 45, torso: 8, head: -9, legL: 35, shinL: -75, footL: 40, legR: -35, shinR: 75, footR: -40, armL: 24, forearmL: -35, armR: -24, forearmR: 35, capeSpread: 0.28, cape: -5,
  }),
  glide: preset({
    armL: 99, forearmL: -9, armR: -99, forearmR: 9, head: -3, legL: 11, legR: -11, footL: -9, footR: 9, capeSpread: 1,
  }),
  strike: preset({
    root: -5, torso: -9, head: 8, armR: -87, forearmR: -4, armL: 35, forearmL: 112, legL: 20, shinL: -17, legR: -23, shinR: 20, cape: 13, capeSpread: 0.45,
  }),
  walk: preset({
    torso: 6, armL: 25, armR: -25, forearmL: -15, forearmR: 15, legL: -24, shinL: 16, legR: 24, shinR: 26, cape: 10, capeSpread: 0.2,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    throw new Error('Use an idPrefix starting with a letter or underscore, followed by letters, digits, _, . or -.');
  }
  return prefix;
}

export function getBatmanMarkup(idPrefix: string = 'bat_'): string {
  const p = safePrefix(idPrefix);
  const fill = (name: string) => `url(#${p}${name})`;
  const path = (d: string, color: string, attrs = '') => `<path d="${d}" fill="${color}" ${attrs}/>`;
  const joint = (name: Joint, body: string) =>
    `<g id="${p}${name}" transform="translate(${PIVOTS[name][0]}, ${PIVOTS[name][1]}) rotate(0)">${body}</g>`;
  const linear = (name: string, colors: string[]) =>
    `<linearGradient id="${p}${name}" x1="0%" y1="0%" x2="95%" y2="75%">${colors
      .map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;

  const emblem =
    'M-25-7 Q-22-1-18-1 L-15-7 L-12-2 L-7-5 L-5-10 L-2-6 L2-6 L5-10 L7-5 L12-2 L15-7 L18-1 Q22-1 25-7 L23 5 Q17 0 13 8 Q8 3 5 9 L0 14 L-5 9 Q-8 3-13 8 Q-17 0-23 5Z';

  const boot = (side: number) => `<g transform="scale(${side},1)">
    ${path('M-13-11 L12-11 L13 0 Q19 4 29 5 Q36 7 36 16 L32 20 L-15 20 L-17 13Z', fill('black'), 'stroke="#080e17" stroke-width="1.3"')}
    ${path('M-16 17 Q10 23 36 15 L36 22 L25 25 L-16 23Z', '#0b1019')}
    ${path('M-14 23 H-3 V27 H-14Z', '#111a25')}
    ${path('M-9-8 L7-8 L10 5 L19 10 L14 15 L-11 10Z', fill('steel'), 'stroke="#142331" stroke-width=".8"')}
    ${path('M19 9 Q26 6 32 10 M-12 17 L10 19 L29 17', 'none', 'stroke="#74899a" stroke-width="1" opacity=".65"')}
    ${path('M-8-4 L7-3 M-8 0 L8 1 M-7 4 L10 5', 'none', 'stroke="#0c1521" stroke-width="1.5"')}
  </g>`;

  const leg = (side: 'L' | 'R') => joint(`leg${side}`, `
    ${path('M-17-10 Q0-18 17-9 L18 20 L15 53 L12 99 L-12 99 L-16 54 L-20 17Z', fill('armor'), 'stroke="#172633" stroke-width="1.4"')}
    ${path('M-12 2 L-5-5 L9 0 L13 20 L8 56 L-3 66 L-11 55 L-15 23Z', fill('plate'), 'stroke="#3e5361" stroke-width=".8"')}
    ${path('M12 20 L8 58 L2 70 L10 91 L14 77 L16 45Z', '#263643')}
    ${path('M-9 7 L-11 27 L-7 48 M-6 70 L-10 87', 'none', 'stroke="#b3c2c8" stroke-width="1.2" opacity=".55"')}
    ${joint(`shin${side}`, `
      ${path('M-12-8 L12-8 L15 16 L11 57 L13 95 L-13 95 L-11 52 L-16 15Z', fill('black'), 'stroke="#08121d" stroke-width="1.2"')}
      ${path('M-14-5 L-8-13 L8-13 L15-5 L12 13 L0 20 L-12 13Z', fill('steel'), 'stroke="#15212d" stroke-width="1.2"')}
      ${path('M-9-4 H8 L10 6 L0 12 L-10 5Z', fill('plate'))}
      ${path('M-9 23 L0 27 L9 23 L7 67 L10 84 L0 91 L-10 84 L-7 65Z', fill('steel'), 'stroke="#3e5364" stroke-width=".7"')}
      ${path('M-6 29 L-4 70 M5 31 L4 64 M-11 88 H10', 'none', 'stroke="#8ea3b1" stroke-width=".8" opacity=".6"')}
      ${joint(`foot${side}`, boot(side === 'L' ? -1 : 1))}
    `)}
  `);

  const batarang = joint('sword', `<g data-batman-batarang="true" visibility="hidden" transform="translate(0, 13) rotate(-18)">
    ${path(
      'M-33-10 Q-25 0-16-5 L-9-11 L-4-6 L-2-12 L0-8 L2-12 L4-6 L9-11 L16-5 Q25 0 33-10 L27 7 Q17-2 10 9 L4 6 L0 13 L-4 6 L-10 9 Q-17-2-27 7Z',
      fill('metal'),
      'stroke="#09131c" stroke-width="1.2"'
    )}
    ${path('M-29-5 L-25 3 Q-17-1-10 6 L-4 3 L0 9 L4 3 L10 6 Q17-1 25 3 L29-5', 'none', 'stroke="#c9dbe1" stroke-width=".8"')}
  </g>`);

  const arm = (side: 'L' | 'R') => {
    const sign = side === 'L' ? -1 : 1;
    return joint(`arm${side}`, `
      ${path('M-15-6 Q-10-19 2-18 Q18-17 21-2 L19 27 L14 46 L12 77 L-12 77 L-17 45 L-21 18Z', fill('armor'), 'stroke="#142431" stroke-width="1.3"')}
      ${path('M-18-5 L-11-15 L6-18 L18-9 L20 7 L11 18 L-13 15 L-22 6Z', fill('steel'), 'stroke="#1a2d3c" stroke-width="1.2"')}
      ${path('M-15-5 L-9-11 L5-14 L14-8 M-17 6 L9 12 L16 5', 'none', 'stroke="#99b0bf" stroke-width="1" opacity=".75"')}
      ${path('M-11 21 L10 24 L13 37 L6 59 L-6 64 L-13 45Z', fill('plate'), 'stroke="#354b5a" stroke-width=".7"')}
      ${path('M-8 26 L-9 39 L-5 51 M8 52 L6 67', 'none', 'stroke="#b2c1c8" stroke-width="1" opacity=".55"')}
      ${joint(`forearm${side}`, `
        ${path('M-12-8 L12-8 L14 10 L12 27 L9 62 L-9 62 L-13 28 L-14 9Z', fill('black'), 'stroke="#101a26" stroke-width="1.1"')}
        ${path('M-12-4 L0-9 L12-4 L10 11 L0 18 L-10 11Z', fill('steel'), 'stroke="#263a49"')}
        <g transform="scale(${sign},1)">
          ${path('M10 16 L26 5 L15 28 L11 31Z M11 32 L26 23 L14 45 L10 47Z M10 47 L23 40 L12 58 L8 60Z', fill('steel'), 'stroke="#0d1d2c" stroke-width=".9"')}
          ${path('M14 20 L22 11 M14 36 L22 29 M12 51 L19 46', 'none', 'stroke="#87a1b4" stroke-width=".7"')}
        </g>
        ${path('M-8 20 L7 20 L7 49 L0 58 L-8 49Z', fill('steel'), 'stroke="#466072" stroke-width=".7"')}
        ${path('M-4 24 V46 M1 25 V48 M-9 59 H9', 'none', 'stroke="#7f97a8" stroke-width=".8" opacity=".65"')}

        <!-- Gauntlet Armored Fist -->
        <g transform="scale(${sign},1)">
          ${path('M-8 62 L8 62 L9 74 L6 85 Q0 89 -6 85 L-9 74Z', fill('black'), 'stroke="#09111c" stroke-width="1.1"')}
          ${path('M-7 65 H7 V72 H-7Z', fill('steel'), 'stroke="#1f3445" stroke-width=".8"')}
          <circle cx="-4" cy="68.5" r="1.1" fill="#c3d5e0"/>
          <circle cx="0" cy="68.5" r="1.1" fill="#c3d5e0"/>
          <circle cx="4" cy="68.5" r="1.1" fill="#c3d5e0"/>
          ${path('M-6 76 Q0 78 6 76 M-5 81 Q0 83 5 81', 'none', 'stroke="#5c7587" stroke-width=".9"')}
        </g>
        ${side === 'R' ? batarang : ''}
      `)}
    `);
  };

  return `
    <defs>
      ${linear('armor', ['#384856', '#222f3b', '#131c24'])}
      ${linear('plate', ['#4f6372', '#364654', '#202c36'])}
      ${linear('steel', ['#6b8394', '#465b6a', '#1e2d38'])}
      ${linear('black', ['#1b242e', '#0e151c', '#03060a'])}
      ${linear('cape', ['#1a232c', '#0c1219', '#020407'])}
      ${linear('gold', ['#facc15', '#ca8a04', '#78350f'])}
      ${linear('metal', ['#e2e8f0', '#94a3b8', '#475569'])}
      ${linear('skin', ['#fde2d0', '#e5bba0', '#b88970'])}
      ${linear('eyes', ['#f0f9ff', '#7dd3fc', '#0284c7'])}
    </defs>

    ${joint('root', `
      ${joint('cape', `
        <!-- Multi-scalloped Tactical Bat-Cape -->
        <g data-batman-cape="true" transform="scale(1, 1)">
          <!-- Main dark sweeping cape with scalloped bat-wing trim -->
          <path d="M-15 -3 Q-75 60 -115 185 Q-70 160 -35 180 Q0 155 35 180 Q70 160 115 185 Q75 60 15 -3 Z" fill="${fill('cape')}" stroke="#060c14" stroke-width="1.4"/>
          <!-- Inner ribbing & leather folds -->
          <path d="M-12 0 Q-55 70 -85 178 M-8 0 Q-20 75 -28 174 M8 0 Q20 75 28 174 M12 0 Q55 70 85 178" fill="none" stroke="#253545" stroke-width="1.3" opacity=".7"/>
          <path d="M-14 35 Q-40 100 -65 175 M14 35 Q40 100 65 175" fill="none" stroke="#486278" stroke-width=".8" opacity=".5"/>
        </g>
      `)}

      ${leg('L')}${leg('R')}

      ${joint('torso', `
        <!-- Tactical Kevlar Bodice & Waist -->
        <path d="M-18-112 Q0-120 18-112 L28-98 L24-10 Q12 12 0 6 Q-12 12-24-10 L-28-98Z" fill="${fill('armor')}" stroke="#101923" stroke-width="1.4"/>

        <!-- Pectoral & Abdominal Armored Plates -->
        <path d="M-20-92 L-3-92 L-3-68 L-22-68Z M3-92 L20-92 L22-68 L3-68Z" fill="${fill('plate')}" stroke="#2a3d4c" stroke-width="1"/>
        <path d="M-16-65 L-2-65 L-2-45 L-17-45Z M2-65 L16-65 L17-45 L2-45Z" fill="${fill('plate')}" stroke="#2a3d4c" stroke-width=".9"/>
        <path d="M-14-42 L-2-42 L-2-25 L-14-25Z M2-42 L14-42 L14-25 L2-25Z" fill="${fill('plate')}" stroke="#2a3d4c" stroke-width=".8"/>

        <!-- Chest Bat-Emblem -->
        <g transform="translate(0, -78) scale(1.08)">
          <path d="${emblem}" fill="${fill('black')}" stroke="#395061" stroke-width="1.3"/>
          <path d="${emblem}" fill="none" stroke="#688496" stroke-width=".7" opacity=".6"/>
        </g>

        <!-- Golden Tactical Utility Belt -->
        <g transform="translate(0, -14)">
          <!-- Belt Base Strap -->
          <path d="M-24 -4 Q0 -8 24 -4 L25 8 Q0 4 -25 8Z" fill="#181d22" stroke="#0b1016" stroke-width="1.2"/>
          <!-- Pouches & Cartridges -->
          ${[-20, -14, -8, 8, 14, 20].map((x) => `
            <rect x="${x - 2.5}" y="-2" width="5" height="9" rx="1.2" fill="${fill('gold')}" stroke="#592b0c" stroke-width=".7"/>
            <line x1="${x - 1.5}" y1="2" x2="${x + 1.5}" y2="2" stroke="#fef08a" stroke-width=".6"/>
          `).join('')}
          <!-- Heavy Center Military Buckle -->
          <rect x="-5" y="-4" width="10" height="13" rx="1.8" fill="${fill('gold')}" stroke="#451a03" stroke-width=".9"/>
          <rect x="-3" y="-2" width="6" height="9" rx="1" fill="#78350f"/>
          <path d="M-2 1 H2 M0 -1 V3" stroke="#fef08a" stroke-width=".8"/>
        </g>

        ${arm('L')}${arm('R')}

        ${joint('head', `
          <!-- Neck & Cowl Base -->
          <path d="M-14-15 L14-15 L17 6 Q0 12-17 6Z" fill="${fill('black')}" stroke="#0b1219" stroke-width="1.1"/>

          <!-- Bat-Cowl Ears (Sharp, Tall, Menacing) -->
          <path d="M-17-38 L-22-76 L-9-46Z" fill="${fill('black')}" stroke="#091017" stroke-width="1.2"/>
          <path d="M17-38 L22-76 L9-46Z" fill="${fill('black')}" stroke="#091017" stroke-width="1.2"/>
          <path d="M-18-42 L-21-70 L-13-48 M18-42 L21-70 L13-48" fill="none" stroke="#4a6477" stroke-width=".8" opacity=".7"/>

          <!-- Cowl Mask Shell -->
          <path d="M-18-40 Q-21-12-16 6 L-9 12 Q0 16 9 12 L16 6 Q21-12 18-40 Q0-48-18-40Z" fill="${fill('black')}" stroke="#091017" stroke-width="1.3"/>

          <!-- Angular Cowl Brow & Cheek Contour Ridges -->
          <path d="M-15-28 L-4-26 L0-21 L4-26 L15-28" fill="none" stroke="#374e5e" stroke-width="1.5"/>
          <path d="M-16-16 L-7-7 L-3-6 M16-16 L7-7 L3-6" fill="none" stroke="#253543" stroke-width="1.2"/>

          <!-- Sharp Bat-Nose -->
          <path d="M-3-24 L0-17 L3-24Z" fill="${fill('steel')}" stroke="#091017" stroke-width=".7"/>

          <!-- Glowing White Tactical Eye Lenses -->
          <path d="M-14-27 L-4-26 L-6-22 L-13-23Z" fill="${fill('eyes')}" stroke="#0284c7" stroke-width=".6"/>
          <path d="M14-27 L4-26 L6-22 L13-23Z" fill="${fill('eyes')}" stroke="#0284c7" stroke-width=".6"/>
          <path d="M-12-25 L-5-25 M12-25 L5-25" fill="none" stroke="#ffffff" stroke-width=".9"/>

          <!-- Bruce Wayne Chiselled Chin Cut-out (Cowl Opening) -->
          <path d="M-8-12 L8-12 L9 2 L5 11 Q0 13 -5 11 L-9 2Z" fill="${fill('skin')}" stroke="#1b252e" stroke-width="1"/>
          <!-- Stern Mouth Line -->
          <path d="M-5 -2 Q0 -3 5 -2" fill="none" stroke="#6e4235" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Chin Cleft Shadow -->
          <path d="M-2 5 Q0 7 2 5" fill="none" stroke="#8c5847" stroke-width="1"/>
          <!-- Five o'clock shadow / stubble -->
          <path d="M-6 2 Q0 5 6 2 M-5 7 Q0 9 5 7" fill="none" stroke="#5c382b" stroke-width=".6" opacity=".4"/>

          ${joint('jaw', `
            <!-- Lower Cowl Chin Guard -->
            <path d="M-7 4 Q0 14 7 4 L6 11 Q0 15 -6 11Z" fill="${fill('black')}" stroke="#091017" stroke-width=".8"/>
          `)}
        `)}
      `)}
    `)}
  `;
}

export function applyBatmanPose(
  element: SVGElement,
  pose: Partial<BatmanPose> & Record<string, any>,
  idPrefix: string = 'bat_'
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

  // Batarang visibility
  const batarangEl = element.querySelector(`[data-batman-batarang="true"]`) as SVGGraphicsElement | null;
  if (batarangEl) {
    const show = pose.batarangVisible || (pose.sword !== undefined && pose.sword !== 0);
    batarangEl.setAttribute('visibility', show ? 'visible' : 'hidden');
  }

  // Dynamic Cape Spread
  const capeEl = element.querySelector(`[data-batman-cape="true"]`) as SVGGraphicsElement | null;
  if (capeEl) {
    const spread = typeof pose.capeSpread === 'number' ? Math.max(0.2, Math.min(2.5, pose.capeSpread)) : 1;
    const sx = 0.5 + spread * 0.7;
    const sy = 0.85 + spread * 0.25;
    capeEl.setAttribute('transform', `scale(${sx}, ${sy})`);
  }
}

export function drawBatmanCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const p = config.idPrefix || `bat_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getBatmanMarkup(p);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'batman',
    'class': 'rigged-batman-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = (BATMAN_PRESET_POSES as any)[poseName] || BATMAN_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyBatmanPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}
