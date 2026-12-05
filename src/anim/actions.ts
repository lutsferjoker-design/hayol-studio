// ============================================================================
// CHARACTER ACTIONS (CAMP SCENE PHYSICS & INTERPOLATION)
// S-curve smoothstep, window easing, and articulated Pose calculations
// Ported from reference/camp-scene.html drive() logic
// ============================================================================

import { Pose } from '../rig/makeCharacter';

export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));

export const smoothstep = (x: number): number => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};

export const lerp = (a: number, b: number, u: number): number => a + (b - a) * u;

/**
 * Creates an in-and-out smooth window curve for gestures (wave, look_up, point_up)
 * Based on camp-scene.html: sm((t-w0)/ease) * (1 - sm((t-w0-dur+ease)/ease))
 */
export function windowCurve(t: number, dur: number, easeDur = 0.4): number {
  const actualEase = Math.min(easeDur, dur * 0.45);
  const uIn = smoothstep(t / actualEase);
  const uOut = 1 - smoothstep((t - (dur - actualEase)) / actualEase);
  return clamp(uIn * uOut);
}

export type ActionType = 'idle' | 'walk_to' | 'wave' | 'point_up' | 'look_up';

export interface ActionDef {
  type: ActionType;
  dur: number;
  slot?: number;
  target?: number;
  [key: string]: any;
}

/**
 * Idle action generator
 */
export function idle(dur: number = 1.0): ActionDef {
  return { type: 'idle', dur };
}

/**
 * Walk to target slot / x position
 */
export function walk_to(slot: number, dur: number): ActionDef {
  return { type: 'walk_to', slot, target: slot, dur };
}

/**
 * Wave hand action
 */
export function wave(dur: number = 2.5): ActionDef {
  return { type: 'wave', dur };
}

/**
 * Point finger up at the sky/stars
 */
export function point_up(dur: number = 2.0): ActionDef {
  return { type: 'point_up', dur };
}

/**
 * Look up at the sky/moon
 */
export function look_up(dur: number = 2.0): ActionDef {
  return { type: 'look_up', dur };
}

export interface EvaluateContext {
  startX: number;
  startY: number;
  currentFacing: number;
  globalTime: number;
}

/**
 * Evaluates an action at local time `localT` (0 <= localT <= dur)
 * and returns the computed Pose for that frame.
 */
export function evaluateAction(
  action: ActionDef,
  localT: number,
  ctx: EvaluateContext
): Pose {
  const { startX, startY, currentFacing, globalTime } = ctx;
  const dur = Math.max(0.001, action.dur);
  const tNorm = clamp(localT / dur);

  switch (action.type) {
    case 'walk_to': {
      const targetX = action.slot ?? action.target ?? startX;
      const u = smoothstep(tNorm);
      const x = lerp(startX, targetX, u);
      const facing = targetX !== startX ? (targetX >= startX ? 1 : -1) : currentFacing;

      // Compute walk amplitude from instantaneous speed using finite differences (camp-scene.html)
      const dt = 0.04;
      const uNext = smoothstep(clamp((localT + dt) / dur));
      const uPrev = smoothstep(clamp((localT - dt) / dur));
      const xNext = lerp(startX, targetX, uNext);
      const xPrev = lerp(startX, targetX, uPrev);
      const speed = Math.abs(xNext - xPrev) / (2 * dt);
      const walkAmp = clamp(speed / 160);
      const walkPhase = Math.abs(x - startX) * 0.055;

      return {
        x,
        y: startY,
        facing,
        walkPhase,
        walkAmp,
        armL: 0,
        armR: 0,
        elbowR: 0,
        headTilt: 0,
        look: 0,
        time: globalTime,
      };
    }

    case 'wave': {
      const w = windowCurve(localT, dur, 0.4);
      return {
        x: startX,
        y: startY,
        facing: currentFacing,
        walkPhase: 0,
        walkAmp: 0,
        armL: 0,
        armR: 150 * w,
        elbowR: w * (8 + 28 * Math.sin(globalTime * 9)),
        headTilt: 4 * w,
        look: 0.5 * w,
        time: globalTime,
      };
    }

    case 'point_up': {
      const L = windowCurve(localT, dur, 0.5);
      return {
        x: startX,
        y: startY,
        facing: currentFacing,
        walkPhase: 0,
        walkAmp: 0,
        armL: 0,
        armR: 145 * L,
        elbowR: 10 * L,
        headTilt: 13 * L,
        look: L,
        time: globalTime,
      };
    }

    case 'look_up': {
      const L = windowCurve(localT, dur, 0.5);
      return {
        x: startX,
        y: startY,
        facing: currentFacing,
        walkPhase: 0,
        walkAmp: 0,
        armL: 35 * L,
        armR: 25 * L,
        elbowR: 5 * L,
        headTilt: 15 * L,
        look: L,
        time: globalTime,
      };
    }

    case 'idle':
    default: {
      return {
        x: startX,
        y: startY,
        facing: currentFacing,
        walkPhase: 0,
        walkAmp: 0,
        armL: 0,
        armR: 0,
        elbowR: 0,
        headTilt: 0,
        look: 0,
        time: globalTime,
      };
    }
  }
}
