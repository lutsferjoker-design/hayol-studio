// ============================================================================
// INVESTIGATION CAST — 100% ORIGINAL ARTWORK + STUDIO SCALE (1.95x) + FK RIG
// Preserves every single original path, badge, detail, face & uniform from namuna.
// Scaled to standard studio height (~400px), with full FK joint hierarchy and Lip-Sync.
// ============================================================================

import { CharacterConfig, DrawContext } from '../../core/types';
import { HeroPoseState } from '../sampleRiggedCharacter';
import { INVESTIGATION_CAST, InvestigationType, resolveInvestigationType } from './catalog';
import { headDetails, costume } from './antwerpDetails';

const NS = 'http://www.w3.org/2000/svg';
const ink = '#202733';

// Pivot nuqtalari (Asl koordinatalar tizimida)
export const PIVOTS = {
  root: [0, 0],
  torso: [0, 0],
  legL: [-11, 0],
  shinL: [-5, 45],
  footL: [-4, 45],
  legR: [11, 0],
  shinR: [5, 45],
  footR: [4, 45],
  armL: [-22, -58],
  forearmL: [-13, 33],
  wristL: [-7, 35],
  armR: [22, -58],
  forearmR: [13, 33],
  wristR: [7, 35],
  head: [0, -90],
  jaw: [0, 0],
} as const;

export type Joint = keyof typeof PIVOTS;
export type Channels = Record<Joint, number> & { rootX: number; rootY: number };
export type InvestigationPose = Channels & { mouth: number };

const REST: InvestigationPose = {
  root: 0, rootX: 0, rootY: 0,
  torso: 0,
  legL: 0, shinL: 0, footL: 0,
  legR: 0, shinR: 0, footR: 0,
  armL: 0, forearmL: 0, wristL: 0,
  armR: 0, forearmR: 0, wristR: 0,
  head: 0, jaw: 0,
  mouth: 2,
};

const preset = (patch: Partial<InvestigationPose>): HeroPoseState =>
  ({ ...REST, ...patch } as unknown as HeroPoseState);

export const INVESTIGATION_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: preset({
    torso: 0, head: 0,
    armL: 12, forearmL: -16, wristL: 0,
    armR: -12, forearmR: -16, wristR: 0,
    legL: 2, shinL: 1, footL: -1,
    legR: -2, shinR: 1, footR: 1,
    mouth: 2,
  }),
  walk: preset({
    torso: 4, head: -2,
    armL: -28, forearmL: -15,
    armR: 28, forearmR: -25,
    legL: 24, shinL: -10, footL: 6,
    legR: -22, shinR: 24, footR: -8,
    mouth: 2,
  }),
  investigate: preset({
    torso: 5, head: 10,
    armL: -45, forearmL: -50, wristL: 15,
    armR: -30, forearmR: -60, wristR: 25,
    legL: 3, legR: -3,
    mouth: 2,
  }),
  point: preset({
    torso: -3, head: -2,
    armL: 10, forearmL: -10,
    armR: -75, forearmR: -5, wristR: 10,
    legL: -5, legR: 8,
    mouth: 5,
  }),
  sit: preset({
    rootY: 45, torso: 4, head: 0,
    armL: -30, forearmL: -45,
    armR: -30, forearmR: -45,
    legL: -75, shinL: 80, footL: 5,
    legR: -75, shinR: 80, footR: 5,
    mouth: 2,
  }),
  talk: preset({
    torso: 2, head: 4,
    armL: -25, forearmL: -35,
    armR: 15, forearmR: -25,
    mouth: 9,
  }),
  scared: preset({
    torso: -6, head: -5,
    armL: -60, forearmL: -70,
    armR: -60, forearmR: -70,
    legL: 8, shinL: 12,
    legR: -8, shinR: 12,
    mouth: 8,
  }),
};

function safePrefix(prefix: string): string {
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(prefix)) {
    return prefix.replace(/[^A-Za-z0-9_.-]/g, '_');
  }
  return prefix;
}

/**
 * 100% asl namuna SVG geometriyasini FK Rig ierarxiyasida yig'ish.
 * Har bir bo'g'in o'z id ga ega va DOM dispatcher orqali silliq aylanadi.
 */
export function getInvestigationMarkup(idPrefix: string, type: InvestigationType): string {
  const p = safePrefix(idPrefix);
  const c = INVESTIGATION_CAST[type] || INVESTIGATION_CAST.detective;

  const path = (d: string, fill: string, width = 1.5) =>
    `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const circle = (x: number, y: number, r: number, fill: string) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="1"/>`;
  const limb = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, w: number) =>
    `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" fill="none" stroke="${ink}" stroke-width="${w + 2}" stroke-linecap="round"/><path d="M${a.x} ${a.y}L${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${a.x - 2} ${a.y}L${b.x - 2} ${b.y}" fill="none" stroke="#ffffff" opacity=".10" stroke-width="2"/>`;
  const detail = (markup: string, x: number, y: number) =>
    `<g transform="translate(${x} ${y})" stroke-linecap="round" stroke-linejoin="round">${markup}</g>`;

  const joint = (name: Joint, body: string) => {
    const [x, y] = PIVOTS[name];
    return `<g id="${p}${name}" transform="translate(${x}, ${y})">${body}</g>`;
  };

  const isMonster = type === 'monster';
  const sneaker = c.kind === 'longHair' || c.kind === 'bobHair';
  const longHair = c.kind === 'longHair' || c.kind === 'lab';
  const hem = c.kind === 'judge' ? 35 : c.kind === 'lab' ? 16 : 5;
  const skin = isMonster ? '#111827' : (c.kind === 'lab' ? '#8bd1dc' : c.skin);
  const coatColor = isMonster ? '#0f172a' : c.coat;
  const pantsColor = isMonster ? '#0b0f19' : c.pants;

  // 1. OYOQLAR (Chap va O'ng)
  const leftLeg = joint('legL', `
    ${limb({ x: 0, y: 0 }, { x: -5, y: 45 }, pantsColor, 15)}
    ${joint('shinL', `
      ${limb({ x: 0, y: 0 }, { x: -4, y: 45 }, pantsColor, 12)}
      ${detail('<path d="M-5-7l8 3-6 3m-1 5l7 2" fill="none" stroke="#122131" stroke-opacity=".5" stroke-width="1"/>', 0, 0)}
      ${joint('footL', `
        ${path('M-6 -3l12 0 7 10-22 0Z', '#292932')}
        ${detail(`
          <path d="M-7-5L5-5 8 0Q15 1 16 7L-8 7Z" fill="${sneaker ? '#d6dce0' : '#33313b'}" stroke="#17202c" stroke-width="1.3"/>
          <path d="M-8 7h24v3H-8Z" fill="${sneaker ? '#f4efe3' : '#111c28'}"/>
          <path d="M-3-3l8 1m-8 2l8 1m-8 2l8 1" stroke="${sneaker ? '#8a929a' : '#9e9388'}" stroke-width=".8"/>
          <path d="M9 2q5 0 5 3" stroke="#fff" opacity=".25" fill="none"/>
        `, 0, 0)}
      `)}
    `)}
  `);

  const rightLeg = joint('legR', `
    ${limb({ x: 0, y: 0 }, { x: 5, y: 45 }, pantsColor, 15)}
    ${joint('shinR', `
      ${limb({ x: 0, y: 0 }, { x: 4, y: 45 }, pantsColor, 12)}
      ${detail('<path d="M-5-7l8 3-6 3m-1 5l7 2" fill="none" stroke="#122131" stroke-opacity=".5" stroke-width="1"/>', 0, 0)}
      ${joint('footR', `
        ${path('M-6 -3l12 0 7 10-22 0Z', '#292932')}
        ${detail(`
          <path d="M-7-5L5-5 8 0Q15 1 16 7L-8 7Z" fill="${sneaker ? '#d6dce0' : '#33313b'}" stroke="#17202c" stroke-width="1.3"/>
          <path d="M-8 7h24v3H-8Z" fill="${sneaker ? '#f4efe3' : '#111c28'}"/>
          <path d="M-3-3l8 1m-8 2l8 1m-8 2l8 1" stroke="${sneaker ? '#8a929a' : '#9e9388'}" stroke-width=".8"/>
          <path d="M9 2q5 0 5 3" stroke="#fff" opacity=".25" fill="none"/>
        `, 0, 0)}
      `)}
    `)}
  `);

  // 2. QO'LLAR (Chap va O'ng)
  let handPropL = '';
  if (type === 'locksmith') {
    handPropL = `<g transform="translate(0, 10)"><circle cx="0" cy="0" r="5" fill="none" stroke="#fbbf24" stroke-width="1.8"/><path d="M-2 4l-1 12M2 4l1 10" stroke="#f59e0b" stroke-width="1.5"/></g>`;
  } else if (type === 'forestOwner') {
    handPropL = `<g transform="translate(0, 0)"><line x1="0" y1="-25" x2="0" y2="75" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/><path d="M0 -25 Q10 -35 15 -25" stroke="#78350f" stroke-width="3.2" fill="none"/></g>`;
  } else if (type === 'lookout') {
    handPropL = `<g transform="translate(0, 6)"><rect x="-5" y="-12" width="10" height="18" rx="2" fill="#1e293b" stroke="#0f172a"/><line x1="2" y1="-12" x2="2" y2="-22" stroke="#0f172a" stroke-width="1.5"/></g>`;
  }

  let handPropR = '';
  if (type === 'electronicsExpert') {
    handPropR = `<g transform="translate(0, 8)"><rect x="-4" y="-8" width="8" height="14" rx="1.5" fill="#334155" stroke="#1e293b"/><line x1="0" y1="-8" x2="0" y2="-18" stroke="#fbbf24" stroke-width="1.2"/></g>`;
  }

  const leftArm = joint('armL', `
    ${limb({ x: 0, y: 0 }, { x: -13, y: 33 }, coatColor, 16)}
    ${joint('forearmL', `
      ${limb({ x: 0, y: 0 }, { x: -7, y: 35 }, coatColor, 13)}
      ${detail('<path d="M-5-3l8 2m-7 3l6 2" fill="none" stroke="#101c2a" stroke-opacity=".4" stroke-width=".7"/>', 0, 0)}
      ${joint('wristL', `
        ${circle(0, 0, 5, skin)}
        <g transform="rotate(11.3)">
          <path d="M-6-10h12v7H-6Z" fill="${c.kind === 'suit' ? '#dddeda' : coatColor}" stroke="#243543" stroke-width=".7"/>
          <path d="M-4-3h8l2 7-1 6-2 2-6-1-2-5-2-2 1-3 2 1Z" fill="${skin}" stroke="#634d45" stroke-width=".7"/>
          <path d="M0 4v6m3-6v6m-6-7l1 5" fill="none" stroke="#835e4d" stroke-opacity=".6" stroke-width=".5"/>
          <circle cx="3" cy="-7" r=".8" fill="${c.accent}"/>
          ${handPropL}
        </g>
        ${c.kind === 'suit' ? detail('<rect x="-6" y="-12" width="12" height="5" rx="2" fill="#b8b9b1"/><circle cy="-9.5" r="3" fill="#1b2b3c" stroke="#d3cbb9" stroke-width=".8"/><path d="M0-11v2h2" stroke="#e9debe" stroke-width=".6" fill="none"/>', 0, 0) : ''}
      `)}
    `)}
  `);

  const rightArm = joint('armR', `
    ${limb({ x: 0, y: 0 }, { x: 13, y: 33 }, coatColor, 16)}
    ${joint('forearmR', `
      ${limb({ x: 0, y: 0 }, { x: 7, y: 35 }, coatColor, 13)}
      ${detail('<path d="M-5-3l8 2m-7 3l6 2" fill="none" stroke="#101c2a" stroke-opacity=".4" stroke-width=".7"/>', 0, 0)}
      ${joint('wristR', `
        ${circle(0, 0, 5, skin)}
        <g transform="rotate(-11.3)">
          <path d="M-6-10h12v7H-6Z" fill="${c.kind === 'suit' ? '#dddeda' : coatColor}" stroke="#243543" stroke-width=".7"/>
          <path d="M-4-3h8l2 7-1 6-2 2-6-1-2-5-2-2 1-3 2 1Z" fill="${skin}" stroke="#634d45" stroke-width=".7"/>
          <path d="M0 4v6m3-6v6m-6-7l1 5" fill="none" stroke="#835e4d" stroke-opacity=".6" stroke-width=".5"/>
          <circle cx="3" cy="-7" r=".8" fill="${c.accent}"/>
          ${handPropR}
        </g>
      `)}
    `)}
  `);

  // 3. KASBGA MOS KIYIM VA AKSESSUARLAR (Outfit details)
  let outfit = '';
  if (c.kind === 'suit') {
    outfit = `<path d="M-18-58l10 5 7 38-15-17 5-6-9-7ZM18-58l-10 5-7 38 15-17-5-6 9-7Z" fill="#73808e" stroke="#263748"/><path d="M-19-16h13v5h-13m26-2h11v5H7" fill="#354458" stroke="#8b96a1" stroke-width=".6"/><path d="M-17-42h9v3h-9" stroke="#d2c6b3" stroke-width="1"/><circle cx="1" cy="-11" r="1.4" fill="#d4b36e"/><path d="M-20-4q7 2 14 0M8 0q6 1 11-1" fill="none" stroke="#8e9ba5" stroke-width=".6"/>`;
  }
  if (['chief', 'officer'].includes(c.kind)) {
    outfit = `<path d="M-19-35h14v16h-14ZM5-35h14v16H5Z" fill="#28445e" stroke="#61788a" stroke-width=".7"/><path d="M-19-35l7 5 7-5m10 0l7 5 7-5" fill="none" stroke="#99a9b6" stroke-width=".7"/><circle cx="-12" cy="-29" r="1" fill="#d6bd7c"/><circle cx="12" cy="-29" r="1" fill="#d6bd7c"/><path d="M0-39v34" stroke="#0f2337" stroke-width="2"/><path d="M0-36v30" stroke="#c4b17e" stroke-width="1.5" stroke-dasharray="1 7"/><rect x="-17" y="-43" width="12" height="4" rx=".6" fill="#d4bd84"/><path d="M-15-41h8" stroke="#4e4835" stroke-width=".8"/><rect x="17" y="-8" width="9" height="16" rx="2" fill="#152534" stroke="#677482"/><rect x="-27" y="-9" width="9" height="17" rx="2" fill="#152534" stroke="#677482"/><path d="M-23-9v-7m-2 12h4m-4 3h4" stroke="#8795a0" stroke-width="1"/>`;
  }
  if (c.kind === 'chief') {
    outfit += `<path d="M-18-57h10m-10 3h10m16-3h10m-10 3h10" stroke="#dec17d" stroke-width="2"/><rect x="6" y="-44" width="4" height="3" fill="#a65955"/><rect x="10" y="-44" width="4" height="3" fill="#76a2af"/><rect x="14" y="-44" width="4" height="3" fill="#d7c283"/>`;
  }
  if (c.kind === 'agent') {
    outfit = `<path d="M-18-55l8-4v11h20v-11l8 4 3 48h-42Z" fill="#26394a" stroke="#111f2c" stroke-width="1.5"/><path d="M-16-53v13m32-13v13" stroke="#5b6b74" stroke-width="5"/><text x="0" y="-33" text-anchor="middle" fill="#e8c978" font-family="Arial" font-size="11" font-weight="bold">FBI</text><path d="M-17-25h14v13h-14Zm20 0h14v13H3Z" fill="#304b5a" stroke="#829194" stroke-width=".6"/><path d="M-14-21h8m12 0h8m-28 5h8m12 0h8" stroke="#172a38" stroke-width="1.5"/><rect x="-22" y="-53" width="7" height="13" rx="1" fill="#162635"/><path d="M-19-53v-7m-2 14h4m-4 3h4" stroke="#8e9ca2" stroke-width=".8"/>`;
  }
  if (c.kind === 'lab') {
    outfit = `<path d="M-19-58l8 3 10 26-13-9 4-5-10-7m39-8l-8 3-10 26 13-9-4-5 10-7" fill="#fcfaf2" stroke="#96a7b1" stroke-width=".6"/><path d="M-19-12h13V3h-13ZM7-12h13V3H7Z" fill="#d3dce3" stroke="#93a4ae" stroke-width=".7"/><path d="M-16-15v8m3-9v9" stroke="#527d91" stroke-width="2"/><path d="M-5-47l5 18 6-18" fill="none" stroke="#3b7c8f" stroke-width="1.5"/><rect x="-5" y="-30" width="11" height="15" rx="1" fill="#fffaf0" stroke="#819aa9" stroke-width=".7"/><circle cx=".5" cy="-26" r="2" fill="#86a6b2"/><path d="M-3-22h7m-7 3h5" stroke="#5e8394" stroke-width=".7"/><path d="M0-10v23" stroke="#9aa9b3"/><path d="M1-8v18" stroke="#617d8c" stroke-width="1.5" stroke-dasharray="1 6"/>`;
  }
  if (c.kind === 'judge') {
    outfit = `<path d="M-18-57l8 4-2 82h-7Zm36 0l-8 4 2 82h7Z" fill="#444451" stroke="#76717a" stroke-width=".6"/><path d="M-8-48l-2 78m18-78l2 78M-2-35v65m6-65v65" stroke="#141d2a" stroke-width="2"/><path d="M-7-54l7 8 7-8-3 18H-4Z" fill="#e9e5d9" stroke="#9ea3a4" stroke-width=".6"/><path d="M-4-46h8m-8 4h8" stroke="#b7b6b0" stroke-width=".6"/>`;
  }
  if (c.kind === 'casual') {
    outfit = `<path d="M-18-56l10 3 8 12 8-12 10-3-5 17-13 4-13-4Z" fill="#59616e" stroke="#25313f"/><path d="M-7-42v18m14-18v18" stroke="#adb0b3" stroke-width="1"/><path d="M-14-18h28l5 13h-38Z" fill="#394654" stroke="#7a8490" stroke-width=".8"/><path d="M-15-14l5 5m25-5l-5 5" stroke="#172c3e"/>`;
  }
  if (c.kind === 'custody') {
    outfit = `<path d="M-14-57l14 15 14-15-7 1-7 7-7-7Z" fill="#e39c5b" stroke="#77482f"/><path d="M-18-33h14v14h-14Z" fill="#b05f32" stroke="#e6a46c" stroke-width=".8"/><path d="M0-40V4" stroke="#82492e"/><path d="M-20-6H20" stroke="#e2a16b" stroke-width="1.3"/>`;
  }
  if (c.kind === 'longHair' || c.kind === 'bobHair') {
    outfit = `<path d="M-12-58q12 14 24 0" fill="none" stroke="${c.accent}" stroke-width="3"/><path d="M-21 0h42" stroke="${c.accent}" stroke-width="4"/><path d="M-19-48v42m8-42v42m11-40v40m11-42v42m8-42v42" stroke="${c.accent}" stroke-opacity=".25" stroke-width=".7"/>`;
    for (let yy = -40; yy < -5; yy += 7) {
      outfit += `<path d="M-16 ${yy}l3 2 3-2m5 0l3 2 3-2m5 0l3 2 3-2" stroke="${c.accent}" stroke-opacity=".45" stroke-width=".6" fill="none"/>`;
    }
    if (c.kind === 'bobHair') {
      outfit += `<path d="M-10-55q10 18 20 0" fill="none" stroke="#e3bc78" stroke-width=".8"/><circle cx="0" cy="-42" r="2" fill="#e6bc74"/>`;
    }
  }

  // Antwerp Heist specific costume details (vests, suspenders, belts, keys)
  const antwerpCostume = costume(type, { hip: { x: 0, y: 0 }, neck: { x: 0, y: -65 } } as any);
  if (antwerpCostume) {
    outfit += antwerpCostume;
  }

  // 4. GAVDA (Torso)
  let torsoDetails = '';
  if (['suit', 'chief', 'officer', 'lab', 'judge'].includes(c.kind)) {
    torsoDetails += path(`M-11 -62L0 -42L11 -62Z`, c.kind === 'lab' ? '#65a8b4' : '#e9e9e4');
    if (c.kind !== 'lab' && c.kind !== 'judge') {
      torsoDetails += path(`M0 -53l-4 7 3 22 5-2-2-20 3-5Z`, '#344456');
    }
    torsoDetails += path(`M-19 -55L-8 -36L-3 ${hem - 3}M19 -55L8 -36`, 'none', 1);
  } else {
    torsoDetails += path(`M-12 -61Q0 -45 12 -61M0 -51L0 ${hem}`, 'none', 1);
  }
  if (['chief', 'officer', 'suit'].includes(c.kind)) {
    torsoDetails += path(`M10 -41l6-3 6 3-1 8-5 4-5-4Z`, c.accent);
  }
  if (c.kind === 'chief') {
    torsoDetails += path(`M-22 -58l12 2M10 -56l12-2`, 'none', 4).replace(`stroke="${ink}"`, `stroke="${c.accent}"`);
  }
  if (c.kind === 'agent') {
    torsoDetails += `<text x="0" y="-31" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="${c.accent}">FBI</text>`;
  }
  if (c.kind === 'lab') {
    torsoDetails += `<rect x="7" y="-34" width="12" height="16" rx="2" fill="white" stroke="${ink}"/><path d="M10 -29h6m-6 4h6" stroke="${c.accent}" stroke-width="2"/>`;
  }
  if (['chief', 'officer', 'agent'].includes(c.kind)) {
    torsoDetails += `<rect x="-22" y="-3" width="44" height="6" rx="2" fill="#202832"/><rect x="-4" y="-4" width="8" height="8" fill="${c.accent}"/>`;
  }
  torsoDetails += detail(outfit, 0, 0);

  // 5. BOSH VA YUZ (Head & Face — 100% original elementlar)
  let hairLines = '';
  for (let i = 0; i < 7; i++) {
    hairLines += `<path d="M${-17 + i * 5} -15q${c.kind === 'casual' || c.kind === 'custody' ? -5 : 6} -9 ${10 - i * 2} -9" fill="none" stroke="#f6dab2" stroke-opacity=".19" stroke-width=".8"/>`;
  }
  if (longHair || c.kind === 'bobHair') {
    for (const sign of [-1, 1]) {
      hairLines += `<path d="M${sign * 19} -12q${sign * 4} 12 ${sign * 2} 28t${sign * 2} ${longHair ? 23 : 8}" fill="none" stroke="#f0cda7" stroke-opacity=".4" stroke-width="1"/>`;
    }
  }

  let beardWrinkles = '';
  if (c.kind === 'suit') {
    beardWrinkles = detail('<path d="M-16 10q16 19 32 0l-4 10q-12 11-24 0Z" fill="#4d3f39" opacity=".22"/><path d="M-9 15l1 2m3 1l1 2m3 0v2m4-3l-1 2m4-5l-1 2" stroke="#594335" stroke-width=".5"/>', 0, 0);
  }
  if (c.kind === 'chief' || c.kind === 'judge') {
    beardWrinkles = detail('<path d="M-8-9q8-2 16 0m-23 13l-3 2m33-2l3 2m-29 6l-2 5m22-5l2 5" stroke="#9d725b" fill="none" stroke-width=".6"/><path d="M-18-14l-1 8m37-8l1 8" stroke="#c5c5c1" stroke-width="2"/>', 0, 0);
  }

  let headAccessories = '';
  if (c.kind === 'lab' || c.kind === 'judge') {
    headAccessories += `<g fill="none" stroke="#334757" stroke-width="1.3"><circle cx="-8" cy="-2" r="7"/><circle cx="8" cy="-2" r="7"/><path d="M-1 -2h2"/></g>`;
  }
  if (c.kind === 'officer') {
    headAccessories += path('M-22 -14L-18 -27Q0 -34 18 -27L22 -14Z', c.coat) +
      path('M-23 -14Q0 -5 24 -14Z', '#202d3d') +
      circle(0, -23, 3, c.accent);
  }
  if (c.kind === 'longHair' || c.kind === 'bobHair') {
    headAccessories += detail('<circle cx="-21" cy="8" r="1.8" fill="#e8c47b"/><circle cx="21" cy="8" r="1.8" fill="#e8c47b"/>', 0, 0);
  }

  // Antwerp Heist head details (fedora, glasses, cap, goggles, white beard)
  const antwerpHat = headDetails(type);
  if (antwerpHat) {
    headAccessories += antwerpHat;
  }

  const headPart = joint('head', `
    <!-- Quloqlar -->
    ${circle(-21, 2, 4, c.skin)}
    ${circle(21, 2, 4, c.skin)}
    <!-- Yuz shakli -->
    ${path('M-20 -10Q-22 -26 0 -24Q22 -24 20 -6L17 12Q0 30 -17 12Z', c.skin)}
    <!-- Soch asosi -->
    ${path('M-21 -3L-22 -17Q-12 -32 12 -24L23 -12L20 1L13 -14Q-3 -6 -14 -14Z', c.hair)}
    <!-- Yuz soyasi -->
    ${detail('<path d="M14-12q7 8 2 23L4 21 0 20Q14 13 12 0Z" fill="#805849" opacity=".17"/><path d="M-16 7q4 4 8 2m16 0q4 2 8-2" fill="none" stroke="#a97058" stroke-opacity=".45" stroke-width=".7"/><path d="M-21 0l2 3-2 3m42-6l-2 3 2 3" fill="none" stroke="#9d6e57" stroke-width=".6"/>', 0, 0)}
    <!-- Soch jilvalari -->
    ${detail(hairLines, 0, 0)}
    <!-- Soqol va yosh chiziqlari -->
    ${beardWrinkles}
    <!-- Ko'zlar (Sklera + chaqnoq nur) -->
    <ellipse cx="-8" cy="-2" rx="4" ry="3" fill="#fff8ed"/>
    ${circle(-8, -2, 1.8, '#28394b')}
    <ellipse cx="8" cy="-2" rx="4" ry="3" fill="#fff8ed"/>
    ${circle(8, -2, 1.8, '#28394b')}
    ${detail('<circle cx="-8.5" cy="-2.7" r=".6" fill="white"/><path d="M-12-3q4-3 8 0" fill="none" stroke="#513d37" stroke-width=".7"/>', 0, 0)}
    ${detail('<circle cx="7.5" cy="-2.7" r=".6" fill="white"/><path d="M4-3q4-3 8 0" fill="none" stroke="#513d37" stroke-width=".7"/>', 0, 0)}
    <!-- Qoshlar -->
    ${path('M-13 -9l9 0M4 -9l9 0', 'none', 1.7)}
    <!-- Burun -->
    ${path('M0 0l-2 6 4 0', 'none', 0.8)}
    <!-- Aksessuarlar (Ko\'zoynak, Furaqa) -->
    ${headAccessories}
    <!-- Harakatlanuvchi Og\'iz / Jag\' (Lip-Sync qo\'llab-quvvatlaydi) -->
    ${joint('jaw', `
      ${path('M-6 13Q0 13 6 13', 'none', 1.4)}
    `)}
  `);

  // Orqa soch (Long hair bo'lsa gavda orqasida)
  let backHair = '';
  if (longHair || c.kind === 'bobHair') {
    backHair = path(`M-22 -90Q-29 -122 0 -117Q28 -118 23 -76L26 ${-90 + (longHair ? 50 : 27)}L-26 ${-90 + (longHair ? 50 : 27)}Z`, c.hair);
  }

  return joint('root', `
    <!-- Orqa soch qatlami -->
    ${backHair}

    <!-- Oyoqlar -->
    ${leftLeg}
    ${rightLeg}

    <!-- Gavda -->
    ${joint('torso', `
      <!-- Bo'yin -->
      ${limb({ x: 0, y: -65 }, { x: 0, y: -90 }, c.skin, 12)}
      <!-- Kostyum/forma tanasi -->
      ${path(`M-22 -61Q0 -69 22 -61L23 ${hem}Q0 ${hem + 5} -23 ${hem}Z`, c.coat)}
      ${path(`M5 -62L20 ${hem}L8 ${hem}Z`, '#000000', 0).replace('fill="#000000"', 'fill="#000000" opacity=".12"')}
      <!-- Kasb belgilari va kiyim naqshlari -->
      ${torsoDetails}

      <!-- Qo'llar (Torso ichida ulangan) -->
      ${leftArm}
      ${rightArm}

      <!-- Bosh (Torso ichida ulangan) -->
      ${headPart}
    `)}
  `);
}

/**
 * Bo'g'inlarga burchaklar va harakat parametrlarini qo'llash (FK Rig Dispatcher)
 */
export function applyInvestigationPose(
  element: SVGElement,
  poseOrPrefix: (Partial<HeroPoseState> & Record<string, any>) | string,
  prefixOrPose?: (Partial<HeroPoseState> & Record<string, any>) | string
): void {
  let p = '';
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

  // Prefixni avtomatik aniqlash (Agar p topilmasa root qidiriladi)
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

  // Har bir bo'g'inni aylantirish
  for (const [name, [px, py]] of Object.entries(PIVOTS)) {
    if (name === 'root') continue;
    let el = element.querySelector(`#${activeP}${name}`) as SVGGraphicsElement | null;
    if (!el) {
      el = element.querySelector(`[id$="${name}"]`) as SVGGraphicsElement | null;
    }
    if (el) {
      if (name === 'jaw') {
        const rawMouth = pose.mouth ?? (pose.jaw !== undefined ? pose.jaw / 2 : 2);
        const dropY = Math.min(6, Math.max(0, (rawMouth - 2) * 0.5));
        el.setAttribute('transform', `translate(${px}, ${py + dropY})`);
      } else {
        const angle = pose[name] ?? 0;
        el.setAttribute('transform', `translate(${px}, ${py}) rotate(${angle})`);
      }
    }
  }
}

export const applyInvestigationPoseToDom = applyInvestigationPose;

/**
 * Personajni sahnaga chizish
 * Standart studio masshtabi: scale * 1.95 (Sherlock va Joker bilan 1:1 balandlik, ~400px)
 */
export function drawInvestigationCharacter(ctx: DrawContext, config: CharacterConfig): any {
  const { svg } = ctx;
  const rawType = config.type || (config as any).asset || (config as any).characterId || 'detective';
  const typeKey = resolveInvestigationType(rawType) || 'detective';

  const p = config.idPrefix || `${typeKey}_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;

  // STANDART STUDIO KATTALASHTIRISH:
  // Asl namuna balandligi ~205px bo'lgani uchun, 1.95x kattalashtirish uni to'liq 400px ga tenglashtiradi.
  const rawScale = Number.isFinite(config.scale) && config.scale! > 0 ? config.scale! : 1.0;
  const isMonster = typeKey === 'monster';
  const studioScale = rawScale * (isMonster ? 2.25 : 1.95);
  const flip = config.flipX ? -1 : 1;

  const markup = getInvestigationMarkup(p, typeKey);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || typeKey,
    'class': `rigged-investigation-character character-${typeKey}`,
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${studioScale * flip}, ${studioScale}) rotate(${config.rotation || 0})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="${NS}">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = (INVESTIGATION_PRESET_POSES as any)[poseName] || INVESTIGATION_PRESET_POSES.stand;
  const initialPose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : ((config as any).poseAngles || basePose);

  applyInvestigationPose(containerGroup.node as unknown as SVGElement, initialPose, p);

  return containerGroup;
}

export function createInvestigationRenderer(type: InvestigationType) {
  return (ctx: DrawContext, config: CharacterConfig) => drawInvestigationCharacter(ctx, { ...config, type });
}
