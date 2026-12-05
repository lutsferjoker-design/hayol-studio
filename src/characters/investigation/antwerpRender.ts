// ============================================================================
// ANTWERP INVESTIGATION CAST — ADVANCED RIG RENDERER
// Vector anatomy, tapered contoured limbs, fabric weaves, shadows and props
// ============================================================================

import { CharacterConfig, DrawContext, Point2D } from '../../core/types';
import { INVESTIGATION_CAST } from './catalog';
import { costume } from './antwerpDetails';
import { refinedFace } from './antwerpFace';
import { animationState } from '../../animation/antwerpMotion';
import { ANTWERP_POSES, sampleAntwerpPose } from '../../poses/antwerpPoses';
import { getPose } from '../../poses/poseRegistry';
import { getProp } from '../../props/propRegistry';
import { ANTWERP_PROP_SVG } from '../../props/antwerpProps';

export const ANTWERP_IDS = [
  'bob',
  'leonardo',
  'leonardoCourt',
  'electronicsExpert',
  'locksmith',
  'lookout',
  'monster',
  'forestOwner',
  'policeOfficer',
  'policeChief',
  'dnaExpert',
  'judge',
] as const;

export type AntwerpCharacterId = (typeof ANTWERP_IDS)[number];

export const isAntwerp = (type: string): type is AntwerpCharacterId =>
  (ANTWERP_IDS as readonly string[]).includes(type);

const ink = '#202733';
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] || c));
const num = (n?: number) => (Number.isFinite(n) ? (n as number) : 0);
const path = (d: string, fill = 'none', stroke = ink, w = 0.85) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const local = (s: string, p: Point2D, angle = 0) => `<g transform="translate(${p.x} ${p.y}) rotate(${angle})">${s}</g>`;
const angle = (a: Point2D, b: Point2D) => (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90;
const shade = (hex: string, amount: number) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + amount)))
        .toString(16)
        .padStart(2, '0')
    )
    .join('');

/** Vector anatomy and fabric lighting: every contour remains attached to its rig. */
export function antwerpMarkup(
  config: CharacterConfig & {
    timeMs?: number;
    motion?: string;
    expression?: string;
    posePhase?: number;
    prop?: string;
    headProp?: string;
  }
): string {
  const type = config.type;
  const isMonster = type === 'monster';
  const effectiveType = isMonster ? 'locksmith' : type;
  const c = (INVESTIGATION_CAST as any)[effectiveType] || INVESTIGATION_CAST.detective;

  const state = animationState({ ...config, type: effectiveType });
  const j = state.joints;
  const hip = j.hip;
  const h = j.head;
  const id = 'a-' + type;
  const stocky = type === 'locksmith' || isMonster;
  const slim = type === 'electronicsExpert';
  const coat = isMonster ? '#0b0f19' : type === 'bob' ? '#b8975f' : c.coat;
  const pants = isMonster ? '#05070a' : c.pants;
  const skin = isMonster ? '#111827' : c.skin;

  const gradient = (name: string, color: string) =>
    `<linearGradient id="${id}-${name}" x1="0" x2="1" y1="0" y2=".2"><stop stop-color="${shade(
      color,
      -32
    )}"/><stop offset=".25" stop-color="${shade(color, 14)}"/><stop offset=".52" stop-color="${color}"/><stop offset=".83" stop-color="${shade(
      color,
      -13
    )}"/><stop offset="1" stop-color="${shade(color, -40)}"/></linearGradient>`;
  const fill = (name: string) => `url(#${id}-${name})`;

  let s = `<defs>${gradient('coat', coat)}${gradient('pants', pants)}${gradient('skin', skin)}${gradient(
    'shoe',
    isMonster ? '#030508' : '#292932'
  )}<pattern id="${id}-weave" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0H3M0 0V3" stroke="#fff" stroke-opacity=".065" stroke-width=".3"/></pattern></defs>`;

  // Tapered, contoured limbs instead of straight sticks.
  const segment = (a: Point2D, b: Point2D, width: number, material: string, lower = false) => {
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const w = width / 2;
    const end = w * (lower ? 0.68 : 0.78);
    const shape = `M${-w} 1Q${-w * 0.88}-5 0-5Q${w * 0.85}-5 ${w} 1C${w + 1} ${len * 0.25} ${end + 1} ${
      len * 0.75
    } ${end} ${len}Q0 ${len + 3} ${-end} ${len}C${-end - 1} ${len * 0.65} ${-w - 1} ${len * 0.3} ${-w} 1Z`;
    return local(
      path(shape, fill(material)) +
        path(shape, `url(#${id}-weave)`, 'none', 0) +
        path(`M${-w * 0.55} 3Q${-w * 0.5} ${len * 0.5} ${-end * 0.5} ${len - 3}`, 'none', '#fff', 0.55).replace(
          'stroke="#fff"',
          'stroke="#fff" opacity=".22"'
        ) +
        path(`M${end - 1} ${len - 8}l-${end} 2m${end - 2} 2l-${end * 0.7} 2`, 'none', ink, 0.55),
      a,
      angle(a, b)
    );
  };

  const leg = (side: 'left' | 'right') => {
    const sign = side === 'left' ? -1 : 1;
    const k = j[`${side}Knee`];
    const f = j[`${side}Foot`];
    const start = { x: hip.x + sign * (stocky ? 15 : 12), y: hip.y };
    const width = stocky ? 29 : slim ? 21 : 25;
    const sneaker = type === 'lookout';
    const boot = type === 'forestOwner';

    let shoe = path('M-8-7Q-1-10 6-6L8-1Q19 0 22 6L22 10Q8 13-9 10L-10 3Z', sneaker ? '#eeeae2' : fill('shoe'));
    shoe += path('M-9 8Q6 12 22 8L22 12Q6 15-9 12Z', sneaker ? '#fcfaf6' : '#181d27');
    shoe += path('M-4-5L5-4M-4-2L7-1M-4 1L8 2M10 2Q17 1 19 5', 'none', sneaker ? '#8e9599' : '#777d84', 0.7);
    shoe += path('M-7 4Q-5 7 4 7', 'none', '#ffffff', 0.6).replace('stroke="#ffffff"', 'stroke="#ffffff" opacity=".35"');
    if (boot) {
      shoe =
        path('M-10-29Q0-26 9-29L8-5Q19-2 21 7L21 11H-10Z', '#3b4a2f') +
        path('M-10-26H9M-9 8H21', 'none', '#1e2920', 2) +
        path('M-6-21L-7 3', 'none', '#778165', 1);
    }
    const swing = config.timeMs !== undefined && (config.motion === 'walk' || config.motion === 'run');
    const footAngle = swing ? Math.max(-17, Math.min(18, (90 * 1.25 - f.y) * 0.65)) : 0;
    return `<g data-part="${side}-leg">${segment(start, k, width, 'pants')}${segment(
      k,
      f,
      width * 0.78,
      'pants',
      true
    )}${local(shoe, f, footAngle)}</g>`;
  };

  s += leg('left') + leg('right');
  s += path(
    `M${j.neck.x - 7} ${j.neck.y + 4}L${h.x - 6} ${h.y + 13}Q${h.x} ${h.y + 19} ${h.x + 6} ${h.y + 13}L${j.neck.x + 8} ${
      j.neck.y + 4
    }Z`,
    fill('skin')
  );

  const arm = (side: 'left' | 'right') => {
    const a = j[`${side}Shoulder`];
    const b = j[`${side}Elbow`];
    return `<g data-part="${side}-arm">${segment(a, b, stocky ? 23 : slim ? 17 : 21, 'coat')}${segment(
      b,
      j[`${side}Hand`],
      stocky ? 19 : slim ? 14 : 17,
      'coat',
      true
    )}</g>`;
  };

  s += arm('left');

  const torsoAngle = (Math.atan2(j.neck.x - hip.x, hip.y - j.neck.y) * 180) / Math.PI;
  const length = Math.hypot(j.neck.x - hip.x, j.neck.y - hip.y);
  const sx = stocky ? 1.22 : slim ? 0.92 : 1;
  const silhouette = 'M-29-70Q-25-78-11-80Q0-73 11-80Q25-78 29-70L25-44Q20-20 23 8Q0 17-23 8Q-20-20-25-44Z';
  let torso = path(silhouette, fill('coat')) + path(silhouette, `url(#${id}-weave)`, 'none', 0);
  torso += path(
    'M-23-67Q-16-60-18-43M23-67Q16-60 18-43M-20-18Q-13-15-7-18M8-11Q15-15 21-11',
    'none',
    shade(coat, -42),
    0.65
  );
  torso += path('M-23 4Q0 10 23 4', 'none', shade(coat, 28), 0.6);

  if (!isMonster) {
    const neutral = {
      ...j,
      hip: { x: 0, y: 0 },
      neck: { x: 0, y: -65 },
      leftFoot: { x: -18, y: 90 },
      rightFoot: { x: 18, y: 90 },
      leftHand: { x: -40, y: 0 },
      rightHand: { x: 40, y: 0 },
    };
    let tailoring = costume(type, neutral);
    tailoring = tailoring.slice(0, tailoring.indexOf('</g>') + 4);
    torso += `<g transform="scale(1.1 1.2)">${tailoring}</g>`;

    if (type === 'bob') {
      const flap = config.timeMs === undefined ? 0 : Math.sin((config.timeMs as number) * 0.006) * 2;
      torso += path(`M-26 4L-30 ${35 + flap}Q-20 38-7 34L-7 4ZM7 4V34Q20 38 30 ${35 - flap}L26 4Z`, fill('coat'));
      torso +=
        path('M-25 7H25', 'none', '#6e593c', 3) +
        path('M-5 3H5V11H-5Z', '#b7a071') +
        path('M-23-21H-9L-10-17H-23ZM9-21H23V-17H10Z', '#8d7149');
      for (const y of [-24, -9, 20]) {
        torso += `<circle cx="-3" cy="${y}" r="1.5" fill="#51483a" stroke="#d2b887" stroke-width=".5"/>`;
      }
    }
    if (type === 'leonardoCourt') {
      torso +=
        path('M-14-78L0-61 14-78 9-79 0-69-9-79Z', '#eaa36d') +
        path('M0-60V8', 'none', '#8d4b2d', 0.9) +
        path('M-20-45H-5V-25H-20Z', '#af6134') +
        path('M-19-42H-6', 'none', '#e8a671', 0.8);
    }
    if (type === 'leonardo') {
      torso +=
        path('M-21-30Q-19-13-7-13', 'none', '#cba757', 0.7) +
        `<circle cx="-20" cy="-30" r="1" fill="#cba757"/>`;
    }
  }

  s += `<g data-part="torso" transform="translate(${hip.x} ${hip.y}) rotate(${torsoAngle}) scale(${sx} ${
    length / 81.25
  })">${torso}</g>`;
  s += arm('right');

  if (isMonster) {
    // Monster is rendered as a dark, imposing silhouette (scale 1.15, no face features)
    s += `<g data-part="head" transform="translate(${h.x} ${h.y}) scale(.85 .9)"><ellipse cx="0" cy="0" rx="20" ry="24" fill="#090d15" stroke="#05070a" stroke-width="1.5"/></g>`;
  } else {
    const faceExpression = config.motion === 'laugh' ? 'laughing' : config.expression || 'neutral';
    let face = refinedFace(type, faceExpression, state.blink, state.speech);
    face = face.replace(`fill="${c.skin}"`, `fill="${fill('skin')}"`);
    s += `<g data-part="head" transform="translate(${h.x} ${h.y}) rotate(${state.headTilt}) scale(.76 .82)">${face}</g>`;
  }

  // Individual fingers, knuckles, tendon lines and cuffs
  for (const side of ['left', 'right'] as const) {
    const hand = j[`${side}Hand`];
    const elbow = j[`${side}Elbow`];
    const open =
      config.pose === 'shrug' ||
      config.pose === 'shockedFreeze' ||
      (config.timeMs !== undefined && ['talk', 'wave'].includes(config.motion || '') && side === 'right');
    let palm = open
      ? 'M-5 7L-8 0-9-7Q-9-10-7-9L-4-3-4-14Q-3-17-1-14L0-4 1-17Q3-19 4-16L3-3 6-14Q8-16 9-13L7 0 10-7Q13-8 12-4L8 8Q2 13-5 7Z'
      : 'M-5-4L4-4Q7-2 6 2L8 7Q8 12 5 13L-1 13Q-5 12-6 8L-8 3Q-9 0-7-1L-4 2Z';
    if (config.pose === 'thumbsUp' && side === 'right') {
      palm = 'M-6 7V-4L-2-5-1-16Q2-20 4-15L3-5H8L9 7Z';
    }
    let handSVG =
      path('M-7-10H7V-4H-7Z', type === 'bob' || type === 'leonardo' ? '#d9d7cd' : coat) +
      path(palm, fill('skin'), isMonster ? '#05070a' : '#765643', 0.65);
    handSVG += path(
      open ? 'M-3 3Q1 0 5 4M-1 8Q1 5 5 6' : 'M-2 3v7M1 3v8M4 3v7M-6 2l3 3',
      'none',
      isMonster ? '#05070a' : '#956c56',
      0.5
    );
    if (type === 'electronicsExpert') {
      handSVG += path('M-6-5H5L6 4-5 6Z', '#292932') + path('M-4-2H3', 'none', '#81868b', 0.6);
    }
    if (side === 'left' && ['bob', 'leonardo', 'locksmith'].includes(type)) {
      handSVG +=
        path('M-7-10H7V-5H-7Z', '#635a4b') +
        `<circle cx="0" cy="-7.5" r="3.7" fill="#d2d1c5" stroke="#393f48" stroke-width=".7"/><circle cx="0" cy="-7.5" r="2.6" fill="#27323e"/>` +
        path('M0-9.5v2l1 1', 'none', '#e8e0c7', 0.6);
    }
    s += local(handSVG, hand, angle(elbow, hand));
  }

  // Draw Props if held in hand
  const activePose = ANTWERP_POSES[config.pose];
  const propName = config.prop ?? state.prop ?? activePose?.prop;
  const propHand = state.hand ?? activePose?.hand ?? 'rightHand';
  if (propName && ANTWERP_PROP_SVG[propName]) {
    const handJoint = j[propHand];
    s += `<g transform="translate(${handJoint.x} ${handJoint.y}) rotate(${state.propAngle}) scale(1)">${ANTWERP_PROP_SVG[propName]}</g>`;
  }

  const baseScale = num(config.scale) || 1;
  const finalScale = isMonster ? baseScale * 1.15 : baseScale;
  return `<g aria-label="${esc(c.name)}" data-investigation-character="${type}" transform="translate(${num(
    config.x
  )} ${num(config.y)}) rotate(${num(config.rotation)}) scale(${config.flipX ? -finalScale : finalScale} ${finalScale})">${s}</g>`;
}

export function drawAntwerpProps(ctx: DrawContext, group: any, config: CharacterConfig): boolean {
  const pose = ANTWERP_POSES[config.pose];
  if (!isAntwerp(config.type) && !pose) return false;
  const state = isAntwerp(config.type) ? animationState(config) : null;
  const j = state?.joints ?? sampleAntwerpPose(config.pose, 0, getPose(config.pose)?.getJoints(1));
  const prop = config.prop ?? state?.prop ?? pose?.prop;
  const hand = (state?.hand ?? pose?.hand ?? 'rightHand') as 'leftHand' | 'rightHand';
  if (prop && prop !== 'none') {
    getProp(prop)?.render({ ...ctx, svg: group }, j[hand], { scale: 1, angle: state?.propAngle ?? 0 });
  }
  if (config.headProp && config.headProp !== 'none') {
    getProp(config.headProp)?.render({ ...ctx, svg: group }, j.head, { headRadius: 17, scale: 0.76 });
  }
  return true;
}
