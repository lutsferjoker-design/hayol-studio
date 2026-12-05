// ============================================================================
// ANTWERP HEIST — INVERSE KINEMATICS & MOTION SOLVER
// Dynamic walking, running, idle breathing, talking gestures, and prop manipulation
// ============================================================================

import { Point2D, SkeletonJoints, CharacterConfig } from '../core/types';
import { computeSkeleton } from '../core/skeleton';
import { getPose } from '../poses/poseRegistry';
import { ANTWERP_POSES, sampleAntwerpPose } from '../poses/antwerpPoses';

export const MOTIONS = {
  idle: 'Tinch turish',
  walk: 'Yurish',
  run: 'Yugurish',
  talk: 'Gapirish',
  inspect: 'Tekshirish',
  work: 'Asbob bilan ishlash',
  wave: 'Salomlashish',
  laugh: 'Kulish',
  pose: 'Tanlangan poza',
};

const tau = Math.PI * 2;
const p = (x: number, y: number): Point2D => ({ x, y });

/** Two-bone analytical IK keeps limb lengths constant and clamps unreachable targets. */
export function solveLimb(
  a: Point2D,
  target: Point2D,
  l1: number,
  l2: number,
  bend = 1
): { joint: Point2D; end: Point2D } {
  const dx = target.x - a.x;
  const dy = target.y - a.y;
  const len = Math.max(0.001, Math.hypot(dx, dy));
  const d = Math.max(Math.abs(l1 - l2) + 0.001, Math.min(len, l1 + l2 - 0.001));
  const ux = dx / len;
  const uy = dy / len;
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const height = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  return {
    joint: p(a.x + along * ux + bend * height * uy, a.y + along * uy - bend * height * ux),
    end: p(a.x + ux * d, a.y + uy * d),
  };
}

export interface AntwerpAnimState {
  joints: SkeletonJoints;
  headTilt: number;
  prop?: string;
  hand: 'leftHand' | 'rightHand';
  propAngle: number;
  blink: number;
  speech: number;
}

export function animationState(config: CharacterConfig & { motion?: string; timeMs?: number; posePhase?: number }): AntwerpAnimState {
  const ms = Number.isFinite(config.timeMs) ? (config.timeMs as number) : 0;
  const t = ms / 1000;
  const active = config.timeMs !== undefined;
  const motion = config.motion ?? 'pose';
  const def = ANTWERP_POSES[config.pose];

  let phase = config.posePhase ?? (active && def ? (ms % def.durationMs) / def.durationMs : 0);
  if (active && def && !def.loop) {
    phase = (1 - Math.cos(tau * phase)) / 2;
  }

  let j = sampleAntwerpPose(config.pose, phase, getPose(config.pose)?.getJoints(1) || {});
  let tilt = def?.headTilt ?? 0;
  let prop = def?.prop;
  let hand: 'leftHand' | 'rightHand' = def?.hand ?? 'rightHand';
  let propAngle = 0;

  if (active && motion !== 'pose') {
    j = computeSkeleton();
    prop = undefined;
    hand = 'rightHand';
    const breath = Math.sin(tau * t * 0.35);
    for (const key of ['neck', 'head', 'leftShoulder', 'rightShoulder'] as const) {
      j[key].y += breath * 0.8;
    }

    if (motion === 'walk' || motion === 'run') {
      const isRun = motion === 'run';
      const cycle = tau * t * (isRun ? 1.9 : 0.9);
      const stride = isRun ? 43 : 25;
      // Smooth sinusoidal hip bobbing without harsh cusps/notches
      j.hip.y = (isRun ? -8 : -1) - ((1 - Math.cos(2 * cycle)) / 2) * (isRun ? 7 : 2);
      const lean = isRun ? 14 : 4;
      j.neck = p(lean, j.hip.y - 65);
      j.head = p(lean + 2, j.hip.y - 91);
      j.leftShoulder = p(lean - 22, j.hip.y - 58);
      j.rightShoulder = p(lean + 22, j.hip.y - 58);

      for (const [side, offset] of [
        ['left', 0],
        ['right', Math.PI],
      ] as const) {
        const a = cycle + offset;
        const swing = Math.max(0, Math.sin(a));
        const sign = side === 'left' ? -1 : 1;
        const start = p(j.hip.x + sign * 11, j.hip.y);
        const foot = p(sign * 11 + Math.cos(a) * stride, 90 - swing * (isRun ? 42 : 17));
        const leg = solveLimb(start, foot, 49, 48, 1);
        j[`${side}Knee`] = leg.joint;
        j[`${side}Foot`] = leg.end;

        const shoulder = j[`${side}Shoulder`];
        const armSwing = -Math.cos(a);
        const target = p(shoulder.x + armSwing * (isRun ? 32 : 22), shoulder.y + (isRun ? 31 : 60));
        const arm = solveLimb(shoulder, target, 35, 33, -1);
        j[`${side}Elbow`] = arm.joint;
        j[`${side}Hand`] = arm.end;
      }
    } else if (motion === 'talk') {
      const g = Math.sin(t * 2.3);
      const shoulder = j.rightShoulder;
      const target = p(57 + g * 9, -45 + Math.cos(t * 2.3) * 8);
      const arm = solveLimb(shoulder, target, 35, 33, -1);
      j.rightElbow = arm.joint;
      j.rightHand = arm.end;
      j.leftElbow = p(-38, -27);
      j.leftHand = p(-24, -6);
      tilt = Math.sin(t * 1.8) * 3;
    } else if (motion === 'inspect') {
      j = sampleAntwerpPose('showItem');
      j.rightHand = p(36 + Math.sin(t * 1.4) * 4, -67 + Math.cos(t * 1.7) * 3);
      const arm = solveLimb(j.rightShoulder, j.rightHand, 35, 33, -1);
      j.rightElbow = arm.joint;
      j.rightHand = arm.end;
      tilt = -6 + Math.sin(t * 1.4) * 4;
      prop = 'magnifier';
      propAngle = -8;
    } else if (motion === 'work') {
      j = sampleAntwerpPose('crouchTinker');
      for (const [side, offset] of [
        ['left', 0],
        ['right', 1.7],
      ] as const) {
        const h = j[`${side}Hand`];
        h.x += Math.sin(t * 4 + offset) * 3;
        h.y += Math.cos(t * 4 + offset) * 3;
      }
      tilt = 7 + Math.sin(t * 2) * 2;
    } else if (motion === 'wave') {
      const arm = solveLimb(j.rightShoulder, p(51 + Math.sin(t * 6) * 10, -105), 35, 33, -1);
      j.rightElbow = arm.joint;
      j.rightHand = arm.end;
      tilt = -3;
    } else if (motion === 'laugh') {
      j = sampleAntwerpPose('laugh');
      const bounce = Math.sin(t * 10) * 1.4;
      for (const key of ['neck', 'head', 'leftShoulder', 'rightShoulder'] as const) {
        j[key].y += bounce;
      }
      tilt = -10 + Math.sin(t * 5) * 2;
    }
  }

  const blinkPhase = (t + 0.37) % 4.3;
  const blink = blinkPhase < 0.16 ? Math.sin((blinkPhase / 0.16) * Math.PI) : 0;
  const speech = motion === 'talk' ? Math.max(0, Math.sin(t * 14)) * 0.85 : 0;

  return { joints: j, headTilt: tilt, prop, hand, propAngle, blink, speech };
}

