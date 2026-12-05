// ============================================================================
// ANTWERP HEIST — RIG POSES & JOINT INTERPOLATION
// Poses: thinkChin, shrug, laugh, thumbsUp, carryBriefcase, showItem, whisper,
// nervous, handcuffed, crouchTinker, runWithBag, holdKeyUp, binoculars,
// sneakRun, examineBag, phoneCall, shockedFreeze, walkWithStick, holdTube, gavelStrike
// ============================================================================

import { Point2D, SkeletonJoints } from '../core/types';
import { computeSkeleton } from '../core/skeleton';
import { walkPose, sitPose } from './otherPoses';
import { runPose } from './wave';

const pt = (x: number, y: number): Point2D => ({ x, y });

export interface AntwerpPoseDef {
  name: string;
  description: string;
  headTilt: number;
  prop?: string;
  hand: 'leftHand' | 'rightHand';
  frames: Partial<SkeletonJoints>[];
  loop: boolean;
  durationMs: number;
  getJoints: () => SkeletonJoints;
}

const pose = (
  name: string,
  j: Partial<SkeletonJoints>,
  headTilt = 0,
  prop?: string,
  hand: 'leftHand' | 'rightHand' = 'rightHand',
  end?: Partial<SkeletonJoints>,
  loop = false,
  durationMs = 900
): AntwerpPoseDef => ({
  name,
  description: name,
  headTilt,
  prop,
  hand,
  frames: end ? [j, end] : [j],
  loop,
  durationMs,
  getJoints: () => computeSkeleton(j),
});

const lean = (degrees: number): Partial<SkeletonJoints> => {
  const a = (degrees * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const j = computeSkeleton();
  const out: Partial<SkeletonJoints> = {};
  for (const k of [
    'neck',
    'head',
    'leftShoulder',
    'rightShoulder',
    'leftElbow',
    'rightElbow',
    'leftHand',
    'rightHand',
  ] as const) {
    out[k] = pt(j[k].x * c - j[k].y * s, j[k].x * s + j[k].y * c);
  }
  return out;
};

const walk = walkPose.getJoints();
const run = runPose.getJoints();
const reverseLegs = (j: Partial<SkeletonJoints>): Partial<SkeletonJoints> => ({
  ...j,
  leftKnee: j.rightKnee,
  rightKnee: j.leftKnee,
  leftFoot: j.rightFoot,
  rightFoot: j.leftFoot,
});

const carry: Partial<SkeletonJoints> = { ...walk, leftElbow: pt(-34, -28), leftHand: pt(-40, 3) };
const bag: Partial<SkeletonJoints> = { ...run, ...lean(12), rightElbow: pt(44, -25), rightHand: pt(39, 2) };
const sneak: Partial<SkeletonJoints> = {
  ...run,
  ...lean(20),
  hip: pt(0, 18),
  leftKnee: pt(25, 46),
  rightKnee: pt(-24, 45),
  leftFoot: pt(36, 80),
  rightFoot: pt(-35, 77),
};
const stick: Partial<SkeletonJoints> = { ...walk, rightElbow: pt(43, -30), rightHand: pt(48, -3) };

export const ANTWERP_POSES: Record<string, AntwerpPoseDef> = {
  idle: pose('idle', {}),
  stand: pose('stand', {}),
  walk: pose('walk', walk, 0, undefined, 'rightHand', reverseLegs(walk), true, 800),
  thinkChin: pose('thinkChin', { rightElbow: pt(37, -43), rightHand: pt(3, -72) }, 8),
  shrug: pose('shrug', {
    leftShoulder: pt(-22, -63),
    rightShoulder: pt(22, -63),
    leftElbow: pt(-51, -39),
    rightElbow: pt(51, -39),
    leftHand: pt(-64, -70),
    rightHand: pt(64, -70),
  }),
  laugh: pose('laugh', lean(-8), -10),
  thumbsUp: pose('thumbsUp', { rightElbow: pt(48, -44), rightHand: pt(48, -78) }),
  carryBriefcase: pose('carryBriefcase', carry, 0, 'briefcase', 'leftHand', reverseLegs(carry), true),
  showItem: pose('showItem', { rightElbow: pt(52, -72), rightHand: pt(81, -90) }, -6, 'diamond'),
  whisper: pose('whisper', { ...lean(15), rightElbow: pt(56, -47), rightHand: pt(33, -77) }, 3),
  nervous: pose(
    'nervous',
    { leftElbow: pt(-31, -26), rightElbow: pt(31, -26), leftHand: pt(-3, -6), rightHand: pt(4, -6) },
    10
  ),
  handcuffed: pose(
    'handcuffed',
    { leftElbow: pt(-32, -27), rightElbow: pt(32, -27), leftHand: pt(-9, -7), rightHand: pt(9, -7) },
    14,
    'handcuffs'
  ),
  crouchTinker: pose(
    'crouchTinker',
    {
      hip: pt(0, 34),
      neck: pt(22, -23),
      head: pt(31, -48),
      leftShoulder: pt(2, -21),
      rightShoulder: pt(42, -17),
      leftElbow: pt(34, -20),
      rightElbow: pt(71, -22),
      leftHand: pt(56, -50),
      rightHand: pt(84, -49),
      leftKnee: pt(-39, 53),
      rightKnee: pt(43, 51),
      leftFoot: pt(-19, 86),
      rightFoot: pt(23, 87),
    },
    7
  ),
  runWithBag: pose('runWithBag', bag, 0, 'duffelBag', 'rightHand', reverseLegs(bag), true, 550),
  holdKeyUp: pose('holdKeyUp', { rightElbow: pt(49, -63), rightHand: pt(49, -97) }, -8, 'key'),
  binoculars: pose(
    'binoculars',
    { leftElbow: pt(-48, -61), rightElbow: pt(48, -61), leftHand: pt(-15, -90), rightHand: pt(15, -90) },
    0,
    'binoculars'
  ),
  sneakRun: pose('sneakRun', sneak, 3, undefined, 'rightHand', reverseLegs(sneak), true, 420),
  examineBag: pose(
    'examineBag',
    {
      ...lean(35),
      rightElbow: pt(69, -2),
      rightHand: pt(67, 35),
      leftElbow: pt(-4, 5),
      leftHand: pt(-18, 42),
    },
    12,
    'trashBag'
  ),
  phoneCall: pose(
    'phoneCall',
    { rightElbow: pt(49, -54), rightHand: pt(24, -88), leftElbow: pt(-40, -25), leftHand: pt(-19, -2) },
    0,
    'phone'
  ),
  shockedFreeze: pose(
    'shockedFreeze',
    {
      leftElbow: pt(-48, -38),
      rightElbow: pt(48, -38),
      leftHand: pt(-55, -66),
      rightHand: pt(55, -66),
      rightKnee: pt(27, 41),
      rightFoot: pt(43, 77),
    },
    -10
  ),
  walkWithStick: pose('walkWithStick', stick, 0, 'walkingStick', 'rightHand', reverseLegs(stick), true),
  holdTube: pose('holdTube', { rightElbow: pt(49, -64), rightHand: pt(49, -94) }, -5, 'testTube'),
  gavelStrike: pose(
    'gavelStrike',
    { ...sitPose.getJoints(), rightElbow: pt(43, -48), rightHand: pt(48, -81) },
    0,
    'gavel',
    'rightHand',
    { ...sitPose.getJoints(), rightElbow: pt(49, -21), rightHand: pt(64, 2) },
    false,
    450
  ),
};

/** Interpolated joints; advances from elapsed phase (0..1). */
export function sampleAntwerpPose(
  name: string,
  phase: number = 0,
  fallback: Partial<SkeletonJoints> = {}
): SkeletonJoints {
  const def = ANTWERP_POSES[name];
  if (!def) return computeSkeleton(fallback);
  if (def.frames.length === 1) return computeSkeleton(def.frames[0]);
  const t = Math.max(0, Math.min(1, Number.isFinite(phase) ? phase : 0));
  // Smooth sinusoidal easing eliminates knee-snapping, abrupt jerk, and jittering
  const f = def.loop ? (1 - Math.cos(2 * Math.PI * t)) / 2 : (1 - Math.cos(Math.PI * t)) / 2;
  const a = computeSkeleton(def.frames[0]);
  const b = computeSkeleton(def.frames[1]);
  const out: Partial<SkeletonJoints> = {};
  for (const k of Object.keys(a) as (keyof SkeletonJoints)[]) {
    out[k] = pt(a[k].x + (b[k].x - a[k].x) * f, a[k].y + (b[k].y - a[k].y) * f);
  }
  return out as SkeletonJoints;
}

