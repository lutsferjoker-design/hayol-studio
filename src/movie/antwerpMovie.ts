// ============================================================================
// ANTWERP DIAMOND HEIST — 26-SHOT COMPLETE CINEMATIC TRUE CRIME DOCUMENTARY
// Channel: Bob's Case Files
// Dual-Layer Pipeline: Persistent Backgrounds with Synced 60FPS CSS Animations,
// Dynamic Character Choreography (renderActorsSvg), and Combined Offline Render
// ============================================================================

import {
  vaultMondayEmpty,
  detectiveOffice,
  antwerpStreet,
  leonardoOffice,
  gangHideout,
  vaultCorridor,
  vaultDoor,
  vaultInsideNight,
  nightRoad,
  forestRoad,
  policeLab,
  courtroom,
  plainDark,
} from '../backgrounds/antwerp/index';

import { antwerpMarkup } from '../characters/investigation/antwerpRender';
import { BackgroundDefinition } from '../backgrounds/watts/wattsBackgrounds';
import { ANTWERP_PROP_SVG } from '../props/antwerpProps';

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export interface CharacterPlacement {
  type: string;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  pose?: string;
  prop?: string;
  motion?: string;
  expression?: string;
  rotation?: number;
  detailLevel?: 'low' | 'medium' | 'high';
}

export function lerp(a: number, b: number, t0: number, t1: number, t: number): number {
  if (t <= t0) return a;
  if (t >= t1) return b;
  const p = (t - t0) / (t1 - t0);
  return a + (b - a) * p;
}

export function renderChar(c: CharacterPlacement, t: number): string {
  // Global character scale boost (requested by user: make people noticeably larger, clearer, and more cinematic)
  const CHAR_SCALE_BOOST = 1.30;
  const baseScale = c.scale ?? 1.0;
  const boostedScale = baseScale * CHAR_SCALE_BOOST;

  // Grounding compensation:
  // In the character rig, feet are at y ≈ +90 relative to the hip center (0, 0).
  // Scaling around hip pushes feet downward by 90 * (boostedScale - baseScale).
  // Elevating y by that amount keeps feet firmly anchored at the exact same floor plane.
  const isHighBench = (c.y ?? 550) < 450;
  const dy = isHighBench ? 42 * (boostedScale - baseScale) : 88 * (boostedScale - baseScale);
  const adjustedY = (c.y ?? 550) - dy;

  return antwerpMarkup({
    rotation: 0,
    detailLevel: 'high',
    pose: 'stand',
    motion: 'pose',
    ...c,
    scale: boostedScale,
    y: adjustedY,
    timeMs: t * 1000,
  } as any);
}

export function renderProp(id: string, x: number, y: number, scale = 1, rotation = 0): string {
  const svg = ANTWERP_PROP_SVG[id];
  if (!svg) return '';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotation.toFixed(1)}) scale(${scale.toFixed(2)})">${svg}</g>`;
}

export function renderEvidenceMarker(num: string, x: number, y: number): string {
  return `
    <g transform="translate(${x} ${y})">
      <polygon points="-11,14 0,-11 11,14" fill="#fbbf24" stroke="#d97706" stroke-width="1.6"/>
      <text x="0" y="8" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="900" font-size="11" fill="#0f172a" text-anchor="middle">${num}</text>
    </g>
  `;
}

// ----------------------------------------------------------------------------
// DYNAMIC FLUTTERING EVIDENCE DOCUMENTS (Paperwork, Envelopes, Receipts)
// ----------------------------------------------------------------------------
export function renderFlutteringDocuments(t = 0): string {
  // Wind gust forces for document fluttering
  const wind1 = Math.sin(t * 3.2);
  const wind2 = Math.cos(t * 4.1);
  const wind3 = Math.sin(t * 5.6);

  // Document 1: Antwerp Diamond Center Manila Envelope (610, 582)
  const env1Rot = -6 + wind1 * 5.5;
  const env1LiftY = -Math.abs(wind1) * 3.2;
  const env1Flap = Math.sin(t * 7.2) * 2.0;

  // Document 2: Delhaize Belgian Grocery Receipt (655, 592) — long ribbon-like fluttering
  const recRot = 14 + wind2 * 8.0;
  const recBend = Math.sin(t * 6.5) * 4.0;

  // Document 3: Diamond Certificate / Inventory Manifest Sheet (705, 574)
  const doc1Rot = -12 + wind2 * 6.5;
  const doc1LiftY = -Math.abs(Math.sin(t * 2.5)) * 3.8;
  const cornerFlap = Math.sin(t * 8.5) * 3.5;

  // Document 4: Bank Wire Transfer Slip (555, 580)
  const doc2Rot = 8 + wind3 * 5.0;

  // Document 5: Small loose receipt scraps tumbling / blowing along ground (675, 602)
  const scrapX = 675 + Math.sin(t * 1.4) * 8;
  const scrapY = 602 - Math.abs(Math.sin(t * 4.2)) * 3;
  const scrapRot = Math.sin(t * 3.8) * 16;

  // Document 6: Second Diamond Center envelope peeking near trash bag (780, 578)
  const env2Rot = 24 + Math.sin(t * 2.8) * 4.2;

  // Document 7: Half-torn envelope with paper sticking out (590, 595)
  const env3Rot = -18 + Math.cos(t * 3.6) * 5.0;

  return `
    <g id="scattered-heist-evidence" pointer-events="none">
      <!-- Ground shadows for documents -->
      <ellipse cx="612" cy="585" rx="20" ry="4" fill="#000000" opacity="0.6" />
      <ellipse cx="660" cy="595" rx="16" ry="3.5" fill="#000000" opacity="0.55" />
      <ellipse cx="708" cy="578" rx="22" ry="4.5" fill="#000000" opacity="0.6" />
      <ellipse cx="558" cy="583" rx="14" ry="3" fill="#000000" opacity="0.5" />
      <ellipse cx="${scrapX.toFixed(1)}" cy="604" rx="8" ry="2" fill="#000000" opacity="0.45" />

      <!-- DOC 1: Antwerp Diamond Center Manila Envelope -->
      <g transform="translate(610 ${(582 + env1LiftY).toFixed(1)}) rotate(${env1Rot.toFixed(1)})">
        <rect x="-18" y="-12" width="36" height="24" rx="2" fill="#d97706" stroke="#92400e" stroke-width="1" />
        <rect x="-16" y="-10" width="32" height="20" fill="#fef3c7" />
        <line x1="-16" y1="-10" x2="16" y2="-10" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 3" />
        <line x1="-16" y1="10" x2="16" y2="10" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="3 3" />
        <circle cx="6" cy="0" r="5" fill="none" stroke="#1d4ed8" stroke-width="0.9" opacity="0.85" />
        <text x="6" y="2.5" font-family="Arial, sans-serif" font-size="3.5" font-weight="900" fill="#1d4ed8" text-anchor="middle">ADC</text>
        <path d="M -16 -10 L 0 ${(-2 + env1Flap).toFixed(1)} L 16 -10 Z" fill="#fde68a" stroke="#b45309" stroke-width="0.8" />
      </g>

      <!-- DOC 2: Delhaize Salami Grocery Receipt (fluttering ribbon) -->
      <g transform="translate(655 592) rotate(${recRot.toFixed(1)})">
        <path d="M -5 -16 Q 0 ${(-8 + recBend).toFixed(1)} 2 0 Q 4 ${(8 - recBend).toFixed(1)} -2 16 L 3 16 Q 9 ${(8 - recBend).toFixed(1)} 7 0 Q 5 ${(-8 + recBend).toFixed(1)} 0 -16 Z" 
              fill="#f8fafc" stroke="#94a3b8" stroke-width="0.7" />
        <line x1="-2" y1="-12" x2="1" y2="-12" stroke="#475569" stroke-width="0.7" />
        <line x1="-1" y1="-7" x2="3" y2="-7" stroke="#475569" stroke-width="0.7" />
        <line x1="1" y1="-2" x2="4" y2="-2" stroke="#475569" stroke-width="0.7" />
        <line x1="0" y1="5" x2="4" y2="5" stroke="#dc2626" stroke-width="0.8" />
        <line x1="-2" y1="10" x2="2" y2="10" stroke="#475569" stroke-width="0.7" />
      </g>

      <!-- DOC 3: Diamond Inventory Manifest Sheet (Printed Carat Sheet) -->
      <g transform="translate(705 ${(574 + doc1LiftY).toFixed(1)}) rotate(${doc1Rot.toFixed(1)})">
        <polygon points="-16,-20 16,-20 16,16 -16,16" fill="#f1f5f9" stroke="#64748b" stroke-width="0.8" />
        <line x1="-12" y1="-15" x2="8" y2="-15" stroke="#334155" stroke-width="1" />
        <line x1="-12" y1="-11" x2="12" y2="-11" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="-7" x2="12" y2="-7" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="-3" x2="12" y2="-3" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="1" x2="6" y2="1" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="5" x2="10" y2="5" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-12" y1="9" x2="12" y2="9" stroke="#94a3b8" stroke-width="0.6" />
        <polygon points="12,-20 16,-20 16,${(-16 + cornerFlap).toFixed(1)}" fill="#cbd5e1" stroke="#64748b" stroke-width="0.5" />
      </g>

      <!-- DOC 4: Bank Wire Transfer Slip -->
      <g transform="translate(555 580) rotate(${doc2Rot.toFixed(1)})">
        <rect x="-14" y="-8" width="28" height="16" rx="1" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8" />
        <line x1="-11" y1="-4" x2="4" y2="-4" stroke="#0284c7" stroke-width="0.8" />
        <line x1="-11" y1="0" x2="10" y2="0" stroke="#0369a1" stroke-width="0.6" />
        <line x1="-11" y1="4" x2="6" y2="4" stroke="#0369a1" stroke-width="0.6" />
      </g>

      <!-- DOC 5: Tumbling loose paper scrap drifting in the wind -->
      <g transform="translate(${scrapX.toFixed(1)} ${scrapY.toFixed(1)}) rotate(${scrapRot.toFixed(1)})">
        <polygon points="-5,-4 6,-5 4,5 -6,3" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6" />
        <line x1="-3" y1="-1" x2="3" y2="-1" stroke="#64748b" stroke-width="0.5" />
        <line x1="-2" y1="2" x2="2" y2="2" stroke="#64748b" stroke-width="0.5" />
      </g>

      <!-- DOC 6: Second ADC Envelope near trash bag -->
      <g transform="translate(780 578) rotate(${env2Rot.toFixed(1)})">
        <rect x="-16" y="-10" width="32" height="20" rx="1.5" fill="#fef3c7" stroke="#b45309" stroke-width="0.8" />
        <circle cx="4" cy="0" r="4.5" fill="none" stroke="#dc2626" stroke-width="0.8" opacity="0.8" />
        <line x1="-12" y1="-5" x2="1" y2="-5" stroke="#475569" stroke-width="0.6" />
        <line x1="-12" y1="0" x2="-2" y2="0" stroke="#475569" stroke-width="0.6" />
      </g>

      <!-- DOC 7: Torn envelope with white folded note sticking out -->
      <g transform="translate(590 595) rotate(${env3Rot.toFixed(1)})">
        <rect x="-15" y="-9" width="30" height="18" rx="1" fill="#f1f5f9" stroke="#94a3b8" stroke-width="0.8" />
        <polygon points="-11,-15 5,-15 5,-9 -11,-9" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.7" />
        <line x1="-9" y1="-12" x2="2" y2="-12" stroke="#334155" stroke-width="0.6" />
      </g>
    </g>
  `;
}

export function renderPoliceTape(x1: number, y1: number, x2: number, y2: number): string {
  return `
    <g opacity="0.9">
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#facc15" stroke-width="14" stroke-dasharray="28 14"/>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0f172a" stroke-width="1.8"/>
      <text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 4}" font-family="Arial, sans-serif" font-weight="900" font-size="9" fill="#0f172a" letter-spacing="1.5" text-anchor="middle">POLICE LINE DO NOT CROSS</text>
    </g>
  `;
}

export function renderDiamondScatter(x: number, y: number, count = 4): string {
  let out = '';
  for (let i = 0; i < count; i++) {
    const dx = (i * 22) % 65 - 32;
    const dy = (i * 11) % 18 - 8;
    const rot = (i * 55) % 360;
    out += renderProp('diamond', x + dx, y + dy, 0.6, rot);
  }
  return out;
}

export interface AntwerpSceneDefinition {
  id: number;
  shotId: string;
  title: string;
  startTime: number;
  endTime: number;
  duration: number;
  bgId: string;
  bgDef: BackgroundDefinition;
  bgTimeOffset?: number;
  audioEn: string;
  subEn: string;
  cues: SubtitleCue[];
  characters: CharacterPlacement[];
  renderActorsSvg: (t: number) => string;
  renderStaticSvg: (t: number) => string;
}

export const ANTWERP_SCENES: AntwerpSceneDefinition[] = [
  // ==========================================================================
  // ACT 1: THE DISCOVERY & HOOK
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 01A: Vault Ruin Discovery (Wide Establishing)
  // --------------------------------------------------------------------------
  {
    id: 0,
    shotId: 'shot_01a',
    title: 'Shot 01A: The Discovery (Vault Ruin)',
    startTime: 0.0,
    endTime: 16.5,
    duration: 16.5,
    bgId: 'vault_monday_empty',
    bgDef: vaultMondayEmpty,
    audioEn: 'story-video/audio/antwerp_vo/shot_01.mp3',
    subEn: 'Monday morning. February seventeenth, two thousand and three. Deep beneath the diamond district of Antwerp, Belgium, workers discovered a sight that should have been impossible. The vault door was open. Safe-deposit boxes had been emptied.',
    cues: [
      { start: 0.0, end: 4.8, text: 'Monday morning. February 17, 2003.' },
      { start: 4.8, end: 11.2, text: 'Deep beneath Antwerp’s diamond district, workers found an impossible sight.' },
      { start: 11.2, end: 16.5, text: 'The vault door was wide open. Safe-deposit boxes had been emptied.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderPoliceTape(20, 640, 420, 690)}
        ${renderEvidenceMarker('1', 520, 580)}
        ${renderDiamondScatter(540, 588, 3)}
      `;
      const offX = lerp(80, 420, 0, 8, t);
      const offPose = t < 8 ? 'walk' : 'shockedFreeze';
      const officer = renderChar({
        type: 'policeOfficer',
        x: offX,
        y: 550,
        scale: 0.95,
        pose: offPose,
        flipX: false,
      }, t);
      return `${props}${officer}`;
    },
    renderStaticSvg(t: number) {
      return `${vaultMondayEmpty.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 01B: Lead Detective Floor Inspection
  // --------------------------------------------------------------------------
  {
    id: 1,
    shotId: 'shot_01b',
    title: 'Shot 01B: The Crime Scene Investigation',
    startTime: 16.5,
    endTime: 34.78,
    duration: 18.28,
    bgId: 'vault_monday_empty',
    bgDef: vaultMondayEmpty,
    bgTimeOffset: 16.5,
    audioEn: 'story-video/audio/antwerp_vo/shot_01.mp3',
    subEn: 'Valuables worth at least one hundred million dollars were gone. And the greatest surprise? The highly protected building had not sounded the kind of alarm anyone expected. This was no ordinary robbery: the Antwerp diamond heist.',
    cues: [
      { start: 0.0, end: 5.0, text: 'Valuables worth over one hundred million dollars were gone.' },
      { start: 5.0, end: 12.0, text: 'And the high-security alarms had never sounded.' },
      { start: 12.0, end: 18.28, text: 'This was no ordinary robbery: the Antwerp diamond heist.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderPoliceTape(20, 640, 420, 690)}
        ${renderEvidenceMarker('1', 520, 580)}
        ${renderEvidenceMarker('2', 740, 585)}
        ${renderDiamondScatter(540, 588, 3)}
        ${renderProp('envelope', 680, 592, 0.9, 15)}
        ${renderProp('key', 810, 590, 1.2, -25)}
      `;
      const officer = renderChar({
        type: 'policeOfficer',
        x: 360,
        y: 550,
        scale: 0.95,
        pose: 'point',
        flipX: false,
      }, t);
      const chiefX = lerp(980, 660, 0, 8, t);
      const chiefPose = t < 8 ? 'walk' : t < 14 ? 'examineBag' : 'thinkChin';
      const chief = renderChar({
        type: 'policeChief',
        x: chiefX,
        y: 550,
        scale: 0.95,
        pose: chiefPose,
        flipX: true,
      }, t);
      return `${props}${officer}${chief}`;
    },
    renderStaticSvg(t: number) {
      return `${vaultMondayEmpty.render(t + 16.5)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 02A: Bob's Introduction
  // --------------------------------------------------------------------------
  {
    id: 2,
    shotId: 'shot_02a',
    title: "Shot 02A: Bob's Case Files",
    startTime: 34.78,
    endTime: 51.5,
    duration: 16.72,
    bgId: 'detective_office',
    bgDef: detectiveOffice,
    audioEn: 'story-video/audio/antwerp_vo/shot_02.mp3',
    subEn: "My name is Bob, and welcome to Bob’s Case Files. This is our first animated true-crime investigation. Tonight, we explore a crime that seemed to defy common sense. How could thieves enter Europe’s most secure vault...",
    cues: [
      { start: 0.0, end: 5.2, text: 'My name is Bob, and welcome to Bob’s Case Files.' },
      { start: 5.2, end: 11.0, text: 'Tonight, we explore a crime that seemed to defy common sense.' },
      { start: 11.0, end: 16.72, text: 'How could thieves enter Europe’s most secure vault...' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('briefcase', 890, 580, 0.9, 0)}
        ${renderProp('envelope', 1010, 425, 0.85, -10)}
        <g transform="translate(970 420)">
          <rect x="-16" y="-12" width="32" height="24" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>
          <text x="0" y="4" font-family="Arial, sans-serif" font-size="8" font-weight="900" fill="#fff" text-anchor="middle">CASE</text>
        </g>
      `;
      const bobX = lerp(460, 620, 0, 7, t);
      const bob = renderChar({
        type: 'bob',
        x: bobX,
        y: 550,
        scale: 1.0,
        pose: t < 7 ? 'walk' : 'point',
        flipX: false,
      }, t);
      return `${props}${bob}`;
    },
    renderStaticSvg(t: number) {
      return `${detectiveOffice.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 02B: The 100M Question (Detective Office Desk)
  // --------------------------------------------------------------------------
  {
    id: 3,
    shotId: 'shot_02b',
    title: 'Shot 02B: The $100M Enigma (Detective Office Desk)',
    startTime: 51.5,
    endTime: 66.47,
    duration: 14.97,
    bgId: 'detective_office',
    bgDef: detectiveOffice,
    bgTimeOffset: 16.7,
    audioEn: 'story-video/audio/antwerp_vo/shot_02.mp3',
    subEn: '...leave with an enormous fortune, and almost vanish? The answer begins not with a dramatic chase, but with something much quieter: patience, access, and a carefully constructed identity.',
    cues: [
      { start: 0.0, end: 5.5, text: '...leave with an enormous fortune, and almost vanish?' },
      { start: 5.5, end: 10.5, text: 'The answer begins not with a dramatic chase...' },
      { start: 10.5, end: 14.97, text: '...but with patience, access, and a carefully constructed identity.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const rot = Math.sin(t * 1.5) * 8;
      const bob = renderChar({
        type: 'bob',
        x: 480,
        y: 550,
        scale: 1.0,
        pose: 'thinkChin',
        prop: 'magnifier',
        flipX: false,
      }, t);
      const diamondInsert = `
        <g transform="translate(820 420)">
          <circle cx="0" cy="0" r="110" fill="url(#lampGlow)" opacity="0.6"/>
          ${renderProp('diamond', 0, 0, 3.2, rot)}
        </g>
      `;
      return `${bob}${diamondInsert}`;
    },
    renderStaticSvg(t: number) {
      return `${detectiveOffice.render(t + 16.7)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 2: ANTWERP & THE DIAMOND DISTRICT
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 03A: The Diamond District Streets
  // --------------------------------------------------------------------------
  {
    id: 4,
    shotId: 'shot_03a',
    title: 'Shot 03A: Pelikaanstraat Diamond District',
    startTime: 66.47,
    endTime: 86.5,
    duration: 20.03,
    bgId: 'antwerp_street',
    bgDef: antwerpStreet,
    audioEn: 'story-video/audio/antwerp_vo/shot_03.mp3',
    subEn: 'Antwerp is one of the great centers of the international diamond trade. In its diamond district, tiny stones can represent extraordinary sums of money. Traders, couriers, and jewelers move through ordinary-looking streets.',
    cues: [
      { start: 0.0, end: 6.8, text: 'Antwerp is one of the great capitals of the international diamond trade.' },
      { start: 6.8, end: 13.5, text: 'In just a few narrow streets, fortunes change hands every single day.' },
      { start: 13.5, end: 20.03, text: 'Traders, couriers, and jewelers move through ordinary-looking streets.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = renderDiamondScatter(920, 420, 3);
      const bob = renderChar({
        type: 'bob',
        x: 280,
        y: 570,
        scale: 0.95,
        pose: t < 10 ? 'point' : 'talk',
        flipX: false,
      }, t);
      return `${props}${bob}`;
    },
    renderStaticSvg(t: number) {
      return `${antwerpStreet.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 03B: Leonardo's Arrival in Antwerp
  // --------------------------------------------------------------------------
  {
    id: 5,
    shotId: 'shot_03b',
    title: "Shot 03B: Leonardo's Arrival",
    startTime: 86.5,
    endTime: 113.69,
    duration: 27.19,
    bgId: 'antwerp_street',
    bgDef: antwerpStreet,
    bgTimeOffset: 20,
    audioEn: 'story-video/audio/antwerp_vo/shot_03.mp3',
    subEn: 'That concentration of wealth makes security essential. In the early 2000s, one man moved through this world with surprising ease. Leonardo Notarbartolo — an Italian posing as a diamond merchant. In public, he looked like he belonged.',
    cues: [
      { start: 0.0, end: 6.5, text: 'That concentration of wealth makes security essential.' },
      { start: 6.5, end: 13.0, text: 'In the early 2000s, one man moved through this world with surprising ease.' },
      { start: 13.0, end: 20.5, text: 'Leonardo Notarbartolo — an Italian posing as a diamond merchant.' },
      { start: 20.5, end: 27.19, text: 'In public, he looked like he belonged. Police would soon think otherwise.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const leoX = lerp(1060, 560, 0, 16, t);
      const leo = renderChar({
        type: 'leonardo',
        x: leoX,
        y: 540,
        scale: 0.92,
        pose: t < 16 ? 'carryBriefcase' : 'showItem',
        prop: t < 16 ? 'briefcase' : 'diamond',
        flipX: true,
      }, t);
      const officer = renderChar({
        type: 'policeOfficer',
        x: lerp(120, 340, 6, 24, t),
        y: 550,
        scale: 0.88,
        pose: 'walk',
        flipX: false,
      }, t);
      return `${leo}${officer}`;
    },
    renderStaticSvg(t: number) {
      return `${antwerpStreet.render(t + 20)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 04A: The Rented Tenant Office 507
  // --------------------------------------------------------------------------
  {
    id: 6,
    shotId: 'shot_04a',
    title: 'Shot 04A: Office 507 Inside Diamond Centre',
    startTime: 113.69,
    endTime: 133.0,
    duration: 19.31,
    bgId: 'leonardo_office',
    bgDef: leonardoOffice,
    audioEn: 'story-video/audio/antwerp_vo/shot_04.mp3',
    subEn: 'Leonardo rented an office inside the Diamond Center years before. He entered as a tenant, greeted everyone, and blended in. The biggest advantage was not a dramatic disguise.',
    cues: [
      { start: 0.0, end: 6.2, text: 'Leonardo rented an office inside the Diamond Center years before.' },
      { start: 6.2, end: 12.8, text: 'He entered as a tenant, greeted everyone, and blended in.' },
      { start: 12.8, end: 19.31, text: 'The biggest advantage was not a dramatic disguise.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('briefcase', 440, 560, 0.9, 0)}
        ${renderProp('key', 710, 505, 1.1, 40)}
      `;
      const leoX = lerp(240, 560, 0, 9, t);
      const leo = renderChar({
        type: 'leonardo',
        x: leoX,
        y: 550,
        scale: 0.98,
        pose: t < 9 ? 'carryBriefcase' : 'talk',
        prop: 'briefcase',
        flipX: false,
      }, t);
      return `${props}${leo}`;
    },
    renderStaticSvg(t: number) {
      return `${leonardoOffice.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 04B: Leonardo’s Diamond Desk & Key Impressions
  // --------------------------------------------------------------------------
  {
    id: 7,
    shotId: 'shot_04b',
    title: 'Shot 04B: Leonardo’s Diamond Desk & Key Impressions',
    startTime: 133.0,
    endTime: 153.06,
    duration: 20.06,
    bgId: 'leonardo_office',
    bgDef: leonardoOffice,
    bgTimeOffset: 20.0,
    audioEn: 'story-video/audio/antwerp_vo/shot_04.mp3',
    subEn: 'It was the ordinary appearance of someone familiar. Sustained preparation, patient observation, and meticulous planning. The crime involved months of patience and a specialized crew.',
    cues: [
      { start: 0.0, end: 6.5, text: 'It was the ordinary appearance of someone familiar.' },
      { start: 6.5, end: 13.5, text: 'Sustained preparation, patient observation, and meticulous planning.' },
      { start: 13.5, end: 20.06, text: 'The crime involved months of patience and a specialized crew.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const leo = renderChar({
        type: 'leonardo',
        x: 450,
        y: 550,
        scale: 0.95,
        pose: 'thinkChin',
        prop: 'magnifier',
        flipX: false,
      }, t);
      const deskProps = `
        <g transform="translate(740 440)">
          ${renderProp('blueprint', -40, 10, 2.0, -5)}
          ${renderProp('key', 60, -10, 1.8, 25)}
          ${renderDiamondScatter(-20, 20, 4)}
        </g>
      `;
      return `${leo}${deskProps}`;
    },
    renderStaticSvg(t: number) {
      return `${leonardoOffice.render(t + 20.0)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 3: THE CREW & PLANNING
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 05A: The School of Turin Assemble
  // --------------------------------------------------------------------------
  {
    id: 8,
    shotId: 'shot_05a',
    title: 'Shot 05A: The School of Turin Assemble',
    startTime: 153.06,
    endTime: 173.0,
    duration: 19.94,
    bgId: 'gang_hideout',
    bgDef: gangHideout,
    audioEn: 'story-video/audio/antwerp_vo/shot_05.mp3',
    subEn: 'The heist was the work of a highly specialized team. The School of Turin: electronics expert, locksmith, lookout, and organizer. Each member brought a crucial set of skills to bypass security.',
    cues: [
      { start: 0.0, end: 6.8, text: 'The heist was the work of a highly specialized team.' },
      { start: 6.8, end: 13.8, text: 'The School of Turin: electronics expert, locksmith, lookout, and organizer.' },
      { start: 13.8, end: 19.94, text: 'Each member brought a crucial set of skills to bypass security.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('blueprint', 640, 520, 1.4, 0)}
        ${renderProp('keyRing', 580, 505, 1.2, 15)}
        ${renderProp('duffelBag', 320, 560, 1.0, -10)}
      `;
      const leonardo = renderChar({
        type: 'leonardo',
        x: 390,
        y: 550,
        scale: 0.95,
        pose: 'point',
        flipX: false,
      }, t);
      const locksmith = renderChar({
        type: 'locksmith',
        x: 560,
        y: 550,
        scale: 0.95,
        pose: 'holdKeyUp',
        prop: 'key',
        flipX: false,
      }, t);
      const expert = renderChar({
        type: 'electronicsExpert',
        x: 740,
        y: 550,
        scale: 0.95,
        pose: 'stand',
        flipX: true,
      }, t);
      const lookout = renderChar({
        type: 'lookout',
        x: 960,
        y: 550,
        scale: 0.95,
        pose: 'binoculars',
        prop: 'binoculars',
        flipX: true,
      }, t);
      return `${props}${leonardo}${locksmith}${expert}${lookout}`;
    },
    renderStaticSvg(t: number) {
      return `${gangHideout.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 05B: Hairspray & Key Duplication in Hideout
  // --------------------------------------------------------------------------
  {
    id: 9,
    shotId: 'shot_05b',
    title: 'Shot 05B: Hairspray & Key Duplication in Hideout',
    startTime: 173.0,
    endTime: 192.93,
    duration: 19.93,
    bgId: 'gang_hideout',
    bgDef: gangHideout,
    bgTimeOffset: 20.0,
    audioEn: 'story-video/audio/antwerp_vo/shot_05.mp3',
    subEn: 'An attempt on this scale required months of coordination. Rehearsing alarm bypasses, key impressions, and timing. Even after all the preparation, there was no guarantee it would succeed.',
    cues: [
      { start: 0.0, end: 6.8, text: 'An attempt on this scale required months of coordination.' },
      { start: 6.8, end: 13.2, text: 'Rehearsing alarm bypasses, key impressions, and timing.' },
      { start: 13.2, end: 19.93, text: 'Even after all the preparation, there was no guarantee it would succeed.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const leo = renderChar({
        type: 'leonardo',
        x: 420,
        y: 550,
        scale: 0.95,
        pose: 'point',
        flipX: false,
      }, t);
      const locksmith = renderChar({
        type: 'locksmith',
        x: 780,
        y: 550,
        scale: 0.95,
        pose: 'crouchTinker',
        prop: 'key',
        flipX: true,
      }, t);
      const hideoutTools = `
        <g transform="translate(600 540)">
          ${renderProp('hairSprayCan', -45, 0, 1.8, -8)}
          ${renderProp('keyRing', 35, 10, 1.6, 15)}
        </g>
      `;
      return `${hideoutTools}${leo}${locksmith}`;
    },
    renderStaticSvg(t: number) {
      return `${gangHideout.render(t + 20.0)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 4: THE SUBTERRANEAN GAUNTLET
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 06A: The Underground Security Network
  // --------------------------------------------------------------------------
  {
    id: 10,
    shotId: 'shot_06a',
    title: 'Shot 06A: Underground Sensors & Security Grid',
    startTime: 192.93,
    endTime: 214.0,
    duration: 21.07,
    bgId: 'vault_corridor',
    bgDef: vaultCorridor,
    audioEn: 'story-video/audio/antwerp_vo/shot_06.mp3',
    subEn: 'The Diamond Center vault had an impenetrable reputation. Two floors underground: guards, cameras, radar, and magnetic sensors. Security professionals saw overlapping barriers to prevent any intrusion.',
    cues: [
      { start: 0.0, end: 6.8, text: 'The Diamond Center vault had an impenetrable reputation.' },
      { start: 6.8, end: 13.8, text: 'Two floors underground: guards, cameras, radar, and magnetic sensors.' },
      { start: 13.8, end: 21.07, text: 'Security professionals saw overlapping barriers to prevent any intrusion.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      return `
        <line x1="280" y1="360" x2="680" y2="480" stroke="#ef4444" stroke-width="1.4" opacity="${0.4 + 0.3 * Math.sin(t * 4)}"/>
        <line x1="980" y1="340" x2="620" y2="490" stroke="#ef4444" stroke-width="1.4" opacity="${0.5 + 0.3 * Math.cos(t * 3)}"/>
      `;
    },
    renderStaticSvg(t: number) {
      return `${vaultCorridor.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 06B: Stealth Sensor Bypass
  // --------------------------------------------------------------------------
  {
    id: 11,
    shotId: 'shot_06b',
    title: 'Shot 06B: Stealth Infiltration & Sensor Bypass',
    startTime: 214.0,
    endTime: 235.44,
    duration: 21.44,
    bgId: 'vault_corridor',
    bgDef: vaultCorridor,
    bgTimeOffset: 20,
    audioEn: 'story-video/audio/antwerp_vo/shot_06.mp3',
    subEn: 'Yet every barrier had a subtle, calculated vulnerability. Hairspray on thermal detectors, tape on magnetic contacts. The protections failed, and investigators faced an impossible puzzle.',
    cues: [
      { start: 0.0, end: 7.0, text: 'Yet every barrier had a subtle, calculated vulnerability.' },
      { start: 7.0, end: 14.0, text: 'Hairspray on thermal detectors, tape on magnetic contacts.' },
      { start: 14.0, end: 21.44, text: 'The protections failed, and investigators faced an impossible puzzle.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = renderProp('hairSprayCan', 580, 560, 0.85, 20);
      const leoX = lerp(140, 460, 0, 10, t);
      const leonardo = renderChar({
        type: 'leonardo',
        x: leoX,
        y: 550,
        scale: 0.75,
        pose: 'nervous',
        flipX: false,
      }, t);
      const expertX = lerp(80, 570, 0, 12, t);
      const expert = renderChar({
        type: 'electronicsExpert',
        x: expertX,
        y: 550,
        scale: 0.75,
        pose: 'crouchTinker',
        prop: 'hairSprayCan',
        flipX: false,
      }, t);
      return `${props}${leonardo}${expert}`;
    },
    renderStaticSvg(t: number) {
      return `${vaultCorridor.render(t + 20)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 07A: The Imposing 3-Ton Vault Door
  // --------------------------------------------------------------------------
  {
    id: 12,
    shotId: 'shot_07a',
    title: 'Shot 07A: The 3-Ton Vault Door',
    startTime: 235.44,
    endTime: 252.0,
    duration: 16.56,
    bgId: 'vault_door',
    bgDef: vaultDoor,
    audioEn: 'story-video/audio/antwerp_vo/shot_07.mp3',
    subEn: 'At the heart of the building stood the vault door itself: enormous, heavy, and designed to inspire confidence. Behind it sat rows of boxes holding millions in private wealth.',
    cues: [
      { start: 0.0, end: 6.2, text: 'At the heart of the building stood the vault door itself.' },
      { start: 6.2, end: 12.8, text: 'Enormous, heavy, and designed to inspire absolute confidence.' },
      { start: 12.8, end: 16.56, text: 'Behind it sat rows of boxes holding millions in private wealth.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      return '';
    },
    renderStaticSvg(t: number) {
      return vaultDoor.render(t);
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 07B: Breaching the Door with the Golden Key
  // --------------------------------------------------------------------------
  {
    id: 13,
    shotId: 'shot_07b',
    title: 'Shot 07B: Breaching the Vault Door',
    startTime: 252.0,
    endTime: 269.67,
    duration: 17.67,
    bgId: 'vault_door',
    bgDef: vaultDoor,
    bgTimeOffset: 16,
    audioEn: 'story-video/audio/antwerp_vo/shot_07.mp3',
    subEn: 'On the weekend of February 15–16, 2003, the door was breached. The entire system suffered a stunning, quiet failure. The world would only hear about it on Monday morning.',
    cues: [
      { start: 0.0, end: 8.5, text: 'On the weekend of February 15–16, 2003, the door was breached.' },
      { start: 8.5, end: 17.67, text: 'The entire system suffered a stunning, quiet failure.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const lockX = lerp(260, 550, 0, 8, t);
      const locksmith = renderChar({
        type: 'locksmith',
        x: lockX,
        y: 560,
        scale: 0.88,
        pose: t < 8 ? 'walk' : 'crouchTinker',
        prop: 'key',
        flipX: false,
      }, t);
      const props = renderProp('key', 580, 520, 1.4, -20);
      return `${props}${locksmith}`;
    },
    renderStaticSvg(t: number) {
      return `${vaultDoor.render(t + 16)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 5: THE HEIST & THE VANISHING WEALTH
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 08A: Cracking 109 Safe Deposit Boxes
  // --------------------------------------------------------------------------
  {
    id: 14,
    shotId: 'shot_08a',
    title: 'Shot 08A: Emptying 109 Safety Boxes',
    startTime: 269.67,
    endTime: 292.0,
    duration: 22.33,
    bgId: 'vault_inside_night',
    bgDef: vaultInsideNight,
    audioEn: 'story-video/audio/antwerp_vo/shot_08.mp3',
    subEn: 'Over that weekend, thieves opened more than 100 safe-deposit boxes. Diamonds, jewelry, and cash disappeared into the night. One of the biggest diamond robberies in recorded history.',
    cues: [
      { start: 0.0, end: 7.0, text: 'Over that weekend, thieves opened more than 100 safe-deposit boxes.' },
      { start: 7.0, end: 14.0, text: 'Diamonds, jewelry, and cash disappeared into the night.' },
      { start: 14.0, end: 22.33, text: 'One of the biggest diamond robberies in recorded history.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderDiamondScatter(510, 580, 5)}
        ${renderProp('duffelBag', 420, 575, 1.1, 10)}
      `;
      const locksmith = renderChar({
        type: 'locksmith',
        x: 360,
        y: 550,
        scale: 0.95,
        pose: 'crouchTinker',
        prop: 'key',
        flipX: false,
      }, t);
      const leonardo = renderChar({
        type: 'leonardo',
        x: 580,
        y: 550,
        scale: 0.95,
        pose: 'showItem',
        prop: 'diamond',
        flipX: false,
      }, t);
      return `${props}${locksmith}${leonardo}`;
    },
    renderStaticSvg(t: number) {
      return `${vaultInsideNight.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 08B: $100 Million Vault Spoils & Duffel Bags
  // --------------------------------------------------------------------------
  {
    id: 15,
    shotId: 'shot_08b',
    title: 'Shot 08B: $100 Million Vault Spoils & Duffel Bags',
    startTime: 292.0,
    endTime: 315.76,
    duration: 23.76,
    bgId: 'vault_inside_night',
    bgDef: vaultInsideNight,
    bgTimeOffset: 20.0,
    audioEn: 'story-video/audio/antwerp_vo/shot_08.mp3',
    subEn: 'The scene left behind was chaotic: drawers open, items scattered. A place of absolute security transformed into extraordinary ruins. Yet the most important clue was waiting somewhere else entirely.',
    cues: [
      { start: 0.0, end: 7.5, text: 'The scene left behind was chaotic: drawers open, items scattered.' },
      { start: 7.5, end: 15.5, text: 'A place of absolute security transformed into extraordinary ruins.' },
      { start: 15.5, end: 23.76, text: 'Yet the most important clue was waiting somewhere else entirely.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const leo = renderChar({
        type: 'leonardo',
        x: 480,
        y: 550,
        scale: 0.95,
        pose: 'crouchTinker',
        prop: 'diamond',
        flipX: false,
      }, t);
      const spoils = `
        <g transform="translate(700 550)">
          ${renderProp('duffelBag', 50, 15, 1.6, 5)}
          ${renderProp('emeraldPile', -50, 15, 2.0, 0)}
          ${renderDiamondScatter(0, 0, 6)}
        </g>
      `;
      return `${leo}${spoils}`;
    },
    renderStaticSvg(t: number) {
      return `${vaultInsideNight.render(t + 20.0)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 6: THE MIDNIGHT ESCAPE
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 09A: Rainy Highway Getaway
  // --------------------------------------------------------------------------
  {
    id: 16,
    shotId: 'shot_09a',
    title: 'Shot 09A: The E19 Highway Getaway',
    startTime: 315.76,
    endTime: 335.0,
    duration: 19.24,
    bgId: 'night_road',
    bgDef: nightRoad,
    audioEn: 'story-video/audio/antwerp_vo/shot_09.mp3',
    subEn: 'After the robbery, the crew headed away from Antwerp on the E19. In later accounts, a panicked moment occurred along the roadside. Evidence from the operation was hastily discarded into the woods.',
    cues: [
      { start: 0.0, end: 6.8, text: 'After the robbery, the crew headed away from Antwerp on the E19.' },
      { start: 6.8, end: 13.5, text: 'In later accounts, a panicked moment occurred along the roadside.' },
      { start: 13.5, end: 19.24, text: 'Evidence from the operation was hastily discarded into the woods.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      return '';
    },
    renderStaticSvg(t: number) {
      return nightRoad.render(t);
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 09B: The Panic Dump on the Roadside
  // --------------------------------------------------------------------------
  {
    id: 17,
    shotId: 'shot_09b',
    title: 'Shot 09B: The Panicked Garbage Dump',
    startTime: 335.0,
    endTime: 354.74,
    duration: 19.74,
    bgId: 'night_road',
    bgDef: nightRoad,
    bgTimeOffset: 18,
    audioEn: 'story-video/audio/antwerp_vo/shot_09.mp3',
    subEn: 'Scraps of packaging, documents, and ordinary garbage. An ordinary pile of litter was about to crack the entire case.',
    cues: [
      { start: 0.0, end: 7.0, text: 'Scraps of packaging, documents, and ordinary garbage.' },
      { start: 7.0, end: 19.74, text: 'An ordinary pile of litter was about to crack the entire case.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('trashBag', 820, 560, 1.2, -15)}
        ${renderProp('trashBag', 870, 570, 1.0, 10)}
        ${renderProp('envelope', 780, 580, 0.85, 25)}
      `;
      const lookout = renderChar({
        type: 'lookout',
        x: 760,
        y: 550,
        scale: 0.9,
        pose: 'runWithBag',
        prop: 'trashBag',
        flipX: false,
      }, t);
      const leonardo = renderChar({
        type: 'leonardo',
        x: 480,
        y: 550,
        scale: 0.9,
        pose: 'point',
        flipX: false,
      }, t);
      return `${props}${lookout}${leonardo}`;
    },
    renderStaticSvg(t: number) {
      return `${nightRoad.render(t + 18)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 7: THE WOODS & THE SANDWICH
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 10A: August Van Camp's Discovery
  // --------------------------------------------------------------------------
  {
    id: 18,
    shotId: 'shot_10a',
    title: 'Shot 10A: August Van Camp in the Woods',
    startTime: 354.74,
    endTime: 375.0,
    duration: 20.26,
    bgId: 'forest_road',
    bgDef: forestRoad,
    audioEn: 'story-video/audio/antwerp_vo/shot_10.mp3',
    subEn: 'A local property owner found unusual rubbish near the E19 motorway. Among the debris: envelopes stamped Antwerp Diamond Center. Paperwork, a grocery receipt, and a half-eaten salami sandwich.',
    cues: [
      { start: 0.0, end: 6.8, text: 'A local property owner found unusual rubbish near the E19 motorway.' },
      { start: 6.8, end: 13.8, text: 'Among the debris: envelopes stamped Antwerp Diamond Center.' },
      { start: 13.8, end: 20.26, text: 'Paperwork, a grocery receipt, and a half-eaten salami sandwich.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('trashBag', 760, 565, 1.1, 20)}
        ${renderProp('halfEatenSandwich', 580, 575, 1.2, -15)}
        ${renderFlutteringDocuments(t)}
      `;
      const vanX = lerp(160, 420, 0, 12, t);
      const forestOwner = renderChar({
        type: 'forestOwner',
        x: vanX,
        y: 550,
        scale: 0.95,
        pose: t < 12 ? 'walkWithStick' : 'shockedFreeze',
        prop: 'walkingStick',
        flipX: false,
      }, t);
      return `${props}${forestOwner}`;
    },
    renderStaticSvg(t: number) {
      return `${forestRoad.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 10B: The Salami Sandwich Evidence in the Forest
  // --------------------------------------------------------------------------
  {
    id: 19,
    shotId: 'shot_10b',
    title: 'Shot 10B: The Salami Sandwich Evidence in the Forest',
    startTime: 375.0,
    endTime: 396.53,
    duration: 21.53,
    bgId: 'forest_road',
    bgDef: forestRoad,
    bgTimeOffset: 20.0,
    audioEn: 'story-video/audio/antwerp_vo/shot_10.mp3',
    subEn: 'Everyday objects left behind in a moment of panic. August Van Camp alerted police, bringing detectives to the woods. The most powerful evidence was something nobody would want to keep.',
    cues: [
      { start: 0.0, end: 7.0, text: 'Everyday objects left behind in a moment of panic.' },
      { start: 7.0, end: 14.0, text: 'August Van Camp alerted police, bringing detectives to the woods.' },
      { start: 14.0, end: 21.53, text: 'The most powerful evidence was something nobody would want to keep.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const bob = renderChar({
        type: 'bob',
        x: 380,
        y: 550,
        scale: 0.95,
        pose: 'thinkChin',
        prop: 'magnifier',
        flipX: false,
      }, t);
      const owner = renderChar({
        type: 'forestOwner',
        x: 780,
        y: 550,
        scale: 0.95,
        pose: 'point',
        flipX: true,
      }, t);
      const evidence = `
        <g transform="translate(580 575)">
          ${renderEvidenceMarker('1', -70, -20)}
          ${renderProp('halfEatenSandwich', 0, 0, 2.2, -12)}
          ${renderEvidenceMarker('2', 70, -10)}
        </g>
        ${renderProp('trashBag', 760, 565, 1.1, 20)}
        ${renderFlutteringDocuments(t + 20.0)}
      `;
      return `${evidence}${bob}${owner}`;
    },
    renderStaticSvg(t: number) {
      return `${forestRoad.render(t + 20.0)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 8: FORENSICS & DNA MATCH
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 11A: The Forensic Laboratory Investigation
  // --------------------------------------------------------------------------
  {
    id: 20,
    shotId: 'shot_11a',
    title: 'Shot 11A: Forensics & Saliva DNA Swab',
    startTime: 396.53,
    endTime: 420.0,
    duration: 23.47,
    bgId: 'police_lab',
    bgDef: policeLab,
    audioEn: 'story-video/audio/antwerp_vo/shot_11.mp3',
    subEn: 'Detectives connected the roadside debris directly to the heist. Documents, receipts, and phone records began assembling the puzzle. The sandwich yielded biological evidence: clean DNA.',
    cues: [
      { start: 0.0, end: 7.2, text: 'Detectives connected the roadside debris directly to the heist.' },
      { start: 7.2, end: 14.5, text: 'Documents, receipts, and phone records began assembling the puzzle.' },
      { start: 14.5, end: 23.47, text: 'The sandwich yielded biological evidence: clean DNA.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('halfEatenSandwich', 580, 445, 1.0, 0)}
        ${renderProp('receipt', 650, 440, 0.9, -10)}
        ${renderProp('key', 710, 435, 1.1, 30)}
      `;
      const dnaExpert = renderChar({
        type: 'dnaExpert',
        x: 480,
        y: 550,
        scale: 0.95,
        pose: 'holdTube',
        prop: 'testTube',
        flipX: false,
      }, t);
      return `${props}${dnaExpert}`;
    },
    renderStaticSvg(t: number) {
      return `${policeLab.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 11B: The DNA Match Breakthrough
  // --------------------------------------------------------------------------
  {
    id: 21,
    shotId: 'shot_11b',
    title: 'Shot 11B: DNA Database Match Confirmation',
    startTime: 420.0,
    endTime: 443.94,
    duration: 23.94,
    bgId: 'police_lab',
    bgDef: policeLab,
    bgTimeOffset: 22,
    audioEn: 'story-video/audio/antwerp_vo/shot_11.mp3',
    subEn: 'Forensic scientists matched the DNA to Leonardo Notarbartolo. Real investigations advance when ordinary facts reinforce one another. The story of the untraceable masterminds was falling apart.',
    cues: [
      { start: 0.0, end: 7.0, text: 'Forensic scientists matched the DNA to Leonardo Notarbartolo.' },
      { start: 7.0, end: 15.0, text: 'Real investigations advance when ordinary facts reinforce one another.' },
      { start: 15.0, end: 23.94, text: 'The story of the untraceable masterminds was falling apart.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('halfEatenSandwich', 580, 445, 1.0, 0)}
        ${renderProp('receipt', 650, 440, 0.9, -10)}
      `;
      const dnaExpert = renderChar({
        type: 'dnaExpert',
        x: 480,
        y: 550,
        scale: 0.95,
        pose: 'point',
        flipX: false,
      }, t);
      const chiefX = lerp(1040, 780, 0, 10, t);
      const chief = renderChar({
        type: 'policeChief',
        x: chiefX,
        y: 550,
        scale: 0.95,
        pose: 'thumbsUp',
        flipX: true,
      }, t);
      return `${props}${dnaExpert}${chief}`;
    },
    renderStaticSvg(t: number) {
      return `${policeLab.render(t + 22)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 9: THE TRIAL & VERDICT
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 12A: The Courtroom & The Accused
  // --------------------------------------------------------------------------
  {
    id: 22,
    shotId: 'shot_12a',
    title: 'Shot 12A: The Antwerp Appeals Court',
    startTime: 443.94,
    endTime: 465.0,
    duration: 21.06,
    bgId: 'courtroom',
    bgDef: courtroom,
    audioEn: 'story-video/audio/antwerp_vo/shot_12.mp3',
    subEn: 'Notarbartolo was arrested after returning to the Diamond Center. The Belgian court sentenced him to ten years in prison. Three key accomplices were each sentenced to five years.',
    cues: [
      { start: 0.0, end: 6.8, text: 'Notarbartolo was arrested after returning to the Diamond Center.' },
      { start: 6.8, end: 13.8, text: 'The Belgian court sentenced him to ten years in prison.' },
      { start: 13.8, end: 21.06, text: 'Three key accomplices were each sentenced to five years.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const benchOverlay = `
        <g id="court-judge-desk" pointer-events="none">
          <path d="M420 440 L860 440 L895 500 L385 500 Z" fill="#1b0e12" stroke="#090406" stroke-width="3" />
          <rect x="385" y="480" width="510" height="65" fill="#14070a" stroke="#090406" stroke-width="2" />
          <line x1="420" y1="440" x2="860" y2="440" stroke="#3b1920" stroke-width="2" />
          <rect x="445" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
          <rect x="582" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
          <rect x="720" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
          <rect x="630" y="432" width="20" height="6" rx="1" fill="#c49a4d" />
          <rect x="625" y="425" width="30" height="8" rx="2" fill="#523219" stroke="#1f1107" stroke-width="1" />
        </g>
      `;
      const judgeChar = `
        <g clip-path="url(#judgeBenchClip12A)">
          <clipPath id="judgeBenchClip12A">
            <rect x="350" y="50" width="580" height="280" />
          </clipPath>
          ${renderChar({
            type: 'judge',
            x: 640,
            y: 310,
            scale: 0.95,
            pose: 'stand',
            flipX: false,
          }, t)}
        </g>
      `;
      const leonardoCourt = renderChar({
        type: 'leonardoCourt',
        x: 350,
        y: 550,
        scale: 0.95,
        pose: 'handcuffed',
        prop: 'handcuffs',
        flipX: false,
      }, t);
      const chief = renderChar({
        type: 'policeChief',
        x: 940,
        y: 550,
        scale: 0.95,
        pose: 'stand',
        flipX: true,
      }, t);
      return `${judgeChar}${benchOverlay}${leonardoCourt}${chief}`;
    },
    renderStaticSvg(t: number) {
      return `${courtroom.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 12B: The Gavel Strikes & Missing Millions
  // --------------------------------------------------------------------------
  {
    id: 23,
    shotId: 'shot_12b',
    title: 'Shot 12B: The Gavel & The Unrecovered Fortune',
    startTime: 465.0,
    endTime: 486.98,
    duration: 21.98,
    bgId: 'courtroom',
    bgDef: courtroom,
    bgTimeOffset: 20,
    audioEn: 'story-video/audio/antwerp_vo/shot_12.mp3',
    subEn: 'Yet an even bigger mystery remains: the missing fortune. The vast majority of the $100 million in diamonds was never found. A vault was emptied, convictions were won, but the treasure vanished.',
    cues: [
      { start: 0.0, end: 7.7, text: 'Yet an even bigger mystery remains: the missing fortune.' },
      { start: 7.7, end: 15.0, text: 'The vast majority of the $100 million in diamonds was never found.' },
      { start: 15.0, end: 21.98, text: 'A vault was emptied, convictions were won, but the treasure vanished.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const benchOverlay = `
        <g id="court-judge-desk" pointer-events="none">
          <path d="M420 440 L860 440 L895 500 L385 500 Z" fill="#1b0e12" stroke="#090406" stroke-width="3" />
          <rect x="385" y="480" width="510" height="65" fill="#14070a" stroke="#090406" stroke-width="2" />
          <line x1="420" y1="440" x2="860" y2="440" stroke="#3b1920" stroke-width="2" />
          <rect x="445" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
          <rect x="582" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
          <rect x="720" y="455" width="115" height="35" fill="#14070a" stroke="#2b1418" stroke-width="1.5" />
          <rect x="630" y="432" width="20" height="6" rx="1" fill="#c49a4d" />
          <rect x="625" y="425" width="30" height="8" rx="2" fill="#523219" stroke="#1f1107" stroke-width="1" />
        </g>
      `;
      const judgeChar = `
        <g clip-path="url(#judgeBenchClip12B)">
          <clipPath id="judgeBenchClip12B">
            <rect x="350" y="50" width="580" height="280" />
          </clipPath>
          ${renderChar({
            type: 'judge',
            x: 640,
            y: 310,
            scale: 0.95,
            pose: 'gavelStrike',
            prop: 'gavel',
            flipX: false,
          }, t)}
        </g>
      `;
      const leonardoCourt = renderChar({
        type: 'leonardoCourt',
        x: 350,
        y: 550,
        scale: 0.95,
        pose: 'nervous',
        prop: 'handcuffs',
        flipX: false,
      }, t);
      return `${judgeChar}${benchOverlay}${leonardoCourt}`;
    },
    renderStaticSvg(t: number) {
      return `${courtroom.render(t + 20)}${this.renderActorsSvg(t)}`;
    },
  },

  // ==========================================================================
  // ACT 10: CASE CLOSED... FOR NOW
  // ==========================================================================

  // --------------------------------------------------------------------------
  // SHOT 13A: The Ordinary Clue
  // --------------------------------------------------------------------------
  {
    id: 24,
    shotId: 'shot_13a',
    title: 'Shot 13A: Reflections on the Clue',
    startTime: 486.98,
    endTime: 498.5,
    duration: 11.52,
    bgId: 'detective_office',
    bgDef: detectiveOffice,
    audioEn: 'story-video/audio/antwerp_vo/shot_13.mp3',
    subEn: 'Spectacular crimes do not always end with high-tech solutions. Sometimes, the decisive clue is painfully ordinary.',
    cues: [
      { start: 0.0, end: 5.8, text: 'Spectacular crimes do not always end with high-tech solutions.' },
      { start: 5.8, end: 11.52, text: 'Sometimes, the decisive clue is painfully ordinary.' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('envelope', 1010, 420, 0.85, -10)}
        ${renderProp('diamond', 960, 425, 0.9, 0)}
        ${renderProp('briefcase', 890, 580, 0.9, 0)}
      `;
      const bob = renderChar({
        type: 'bob',
        x: 520,
        y: 550,
        scale: 1.0,
        pose: 'thinkChin',
        prop: 'magnifier',
        flipX: false,
      }, t);
      return `${props}${bob}`;
    },
    renderStaticSvg(t: number) {
      return `${detectiveOffice.render(t)}${this.renderActorsSvg(t)}`;
    },
  },

  // --------------------------------------------------------------------------
  // SHOT 13B: Case Closed Stamp & Channel Outro
  // --------------------------------------------------------------------------
  {
    id: 25,
    shotId: 'shot_13b',
    title: 'Shot 13B: Case Closed Sign-off',
    startTime: 498.5,
    endTime: 511.04,
    duration: 12.54,
    bgId: 'detective_office',
    bgDef: detectiveOffice,
    bgTimeOffset: 12,
    audioEn: 'story-video/audio/antwerp_vo/shot_13.mp3',
    subEn: 'I’m Bob, and this has been Bob’s Case Files. Follow for the next animated case. Case closed... for now!',
    cues: [
      { start: 0.0, end: 6.0, text: 'I’m Bob, and this has been Bob’s Case Files.' },
      { start: 6.0, end: 12.54, text: 'Follow for the next animated case. Case closed... for now!' },
    ],
    characters: [],
    renderActorsSvg(t: number) {
      const props = `
        ${renderProp('envelope', 1010, 420, 0.85, -10)}
        ${renderProp('diamond', 960, 425, 0.9, 0)}
        ${renderProp('briefcase', 890, 580, 0.9, 0)}
        <g transform="translate(640 160)">
          <rect x="-95" y="-20" width="190" height="40" rx="8" fill="#dc2626" stroke="#991b1b" stroke-width="2.5"/>
          <text x="0" y="7" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="900" font-size="18" fill="#fff" letter-spacing="2.5" text-anchor="middle">CASE CLOSED</text>
        </g>
      `;
      const bob = renderChar({
        type: 'bob',
        x: 640,
        y: 550,
        scale: 1.0,
        pose: t < 6 ? 'shrug' : 'thumbsUp',
        flipX: false,
      }, t);
      return `${props}${bob}`;
    },
    renderStaticSvg(t: number) {
      return `${detectiveOffice.render(t + 12)}${this.renderActorsSvg(t)}`;
    },
  },
];

// Helper to get active subtitle cue text for any given second within a scene
export function getActiveCueText(scene: AntwerpSceneDefinition, sceneT: number): string {
  if (!scene.cues || scene.cues.length === 0) return '';
  const match = scene.cues.find((c) => sceneT >= c.start && sceneT < c.end);
  return match ? match.text : '';
}

/**
 * Dynamic cinematic camera transform for documentary storytelling:
 * Applies slow Ken Burns push-in, pull-out, tracking pan, and organic handheld sway
 */
export function getCinematicCameraWrapper(shotId: string, t: number, duration: number, content: string): string {
  // Return steady 1:1 content without artificial handheld sway, jitter or sub-pixel scale drift
  return content;
}

// Automatically wrap every Antwerp scene's static SVG renderer with cinematic camera movement
for (const scene of ANTWERP_SCENES) {
  const origRender = scene.renderStaticSvg.bind(scene);
  scene.renderStaticSvg = (t: number) => {
    const raw = origRender(t);
    return getCinematicCameraWrapper(scene.shotId, t, scene.duration, raw);
  };
}

if (typeof window !== 'undefined') {
  (window as any).ANTWERP_SCENES = ANTWERP_SCENES;
  (window as any).getActiveCueText = getActiveCueText;
}
