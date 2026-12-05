// ============================================================================
// TWEEN ENGINE & CINEMATIC CAMERA SYSTEM
// 60 FPS keyframe interpolation, Forward Kinematics solver, Screen Shake & Camera
// ============================================================================

import { HERO_OFFSETS, DRAGON_OFFSETS } from '../characters/riggedCharacters';

export interface SceneState {
  // Hero (Warrior / Main Actor)
  hx: number;
  hy: number;
  torso: number;
  head: number;
  cape: number;
  armL: number;
  forearmL: number;
  armR: number;
  forearmR: number;
  sword: number;
  legL: number;
  shinL: number;
  legR: number;
  shinR: number;

  // Dragon / Boss Actor
  dx: number;
  dy: number;
  d_neck: number;
  d_head: number;
  d_jaw: number;
  d_wing: number;
  d_wingBack: number;
  d_tail: number;

  // Special Effects (0..1)
  fire: number;
  shield: number;
  slash: number;

  // Cinematic Camera
  camX: number;
  camY: number;
  camScale: number;

  [key: string]: number;
}

export interface Keyframe {
  t: number;
  state: Partial<SceneState>;
}

export function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export const DEFAULT_SCENE_STATE: SceneState = {
  hx: 0,
  hy: 0,
  torso: 0,
  head: 0,
  cape: 0,
  armL: 0,
  forearmL: 0,
  armR: 0,
  forearmR: 0,
  sword: 0,
  legL: 0,
  shinL: 0,
  legR: 0,
  shinR: 0,
  dx: 0,
  dy: 0,
  d_neck: 0,
  d_head: 0,
  d_jaw: 0,
  d_wing: 0,
  d_wingBack: 0,
  d_tail: 0,
  fire: 0,
  shield: 0,
  slash: 0,
  camX: 0,
  camY: 0,
  camScale: 1,
};

/**
 * Samples and smoothly interpolates between keyframes at any given point in time.
 */
export function sampleState(keys: Keyframe[], time: number): SceneState {
  if (!keys || keys.length === 0) return { ...DEFAULT_SCENE_STATE };
  if (time <= keys[0].t) return Object.assign({}, DEFAULT_SCENE_STATE, keys[0].state) as SceneState;

  const lastKey = keys[keys.length - 1];
  if (time >= lastKey.t) return Object.assign({}, DEFAULT_SCENE_STATE, lastKey.state) as SceneState;

  const idx = keys.findIndex((k) => k.t > time);
  const a = keys[idx - 1];
  const b = keys[idx];
  const u = easeInOutCubic((time - a.t) / (b.t - a.t));

  const result: SceneState = { ...DEFAULT_SCENE_STATE };
  const allKeys = new Set([...Object.keys(DEFAULT_SCENE_STATE), ...Object.keys(a.state), ...Object.keys(b.state)]);

  for (const k of allKeys) {
    const valA = (a.state as Record<string, number>)[k] ?? (DEFAULT_SCENE_STATE as Record<string, number>)[k] ?? 0;
    const valB = (b.state as Record<string, number>)[k] ?? (DEFAULT_SCENE_STATE as Record<string, number>)[k] ?? 0;
    (result as Record<string, number>)[k] = valA + (valB - valA) * u;
  }

  return result;
}

export interface Particle {
  el: SVGElement;
  seed: number;
}

/**
 * Applies a SceneState to the active SVG DOM elements.
 */
export function applySceneStateToDOM(
  container: SVGElement | Document,
  state: SceneState,
  timeSec: number,
  options?: {
    isSpeaking?: boolean;
    subtitleText?: string;
    particles?: Particle[];
  }
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${id}`);

  // 1. Camera & Screen Shake during impact or fire
  const cameraRig = find('cameraRig');
  if (cameraRig) {
    const shake = state.fire > 0.4 || state.slash > 0.5 ? Math.sin(timeSec * 55) * 8 : 0;
    const cx = state.camX + shake;
    const cy = state.camY + shake * 0.6;
    const cScale = state.camScale || 1;
    cameraRig.setAttribute('transform', `translate(${cx}, ${cy}) scale(${cScale})`);
  }

  // 2. Warrior / Hero Rig & Tabiiy Harakatlar (Breathing & Blinking)
  const heroRoot = find('heroRoot');
  if (heroRoot) {
    const hx = 600 + (state.hx || 0);
    const hy = 700 + (state.hy || 0);
    heroRoot.setAttribute('transform', `translate(${hx}, ${hy})`);

    const heroShadow = find('heroShadow');
    if (heroShadow) {
      const hScale = Math.max(0.3, 1 + (state.hy || 0) / 350);
      heroShadow.setAttribute('cx', String(hx));
      heroShadow.setAttribute('rx', String(150 * hScale));
    }

    // Tabiiy nafas olish (Idle breathing) va inersiya (secondary motion)
    const breathCycle = Math.sin(timeSec * 2.6);
    const breathTorso = breathCycle * 1.2;
    const breathCape = Math.cos(timeSec * 2.0) * 2.8 + Math.sin(timeSec * 3.4) * 1.5;

    for (const [joint, [ox, oy]] of Object.entries(HERO_OFFSETS)) {
      const el = find(`j_${joint}`);
      if (el) {
        let angle = state[joint] || 0;
        if (joint === 'torso') angle += breathTorso;
        if (joint === 'cape') angle += breathCape;
        el.setAttribute('transform', `translate(${ox}, ${oy}) rotate(${angle})`);
      }
    }

    // Jonli ko'z pirpirashi (Har ~3.6 soniyada 120ms yumilib ochiladi)
    const heroEye = find('heroEyeGroup');
    if (heroEye) {
      const blinkCycle = (timeSec + 1.2) % 3.6;
      const isBlinking = blinkCycle > 3.48;
      heroEye.setAttribute('transform', isBlinking ? 'translate(15, -34) scale(1, 0.12)' : 'translate(15, -34) scale(1, 1)');
    }
  }

  // 3. Dragon Rig & Organik Harakatlar (Tail swaying, breathing)
  const dragonRoot = find('dragonRoot');
  if (dragonRoot) {
    const dx = 1380 + (state.dx || 0);
    const dy = 480 + (state.dy || 0);
    dragonRoot.setAttribute('transform', `translate(${dx}, ${dy})`);

    const dragonShadow = find('dragonShadow');
    if (dragonShadow) {
      dragonShadow.setAttribute('cx', String(dx));
    }

    for (const [joint, [ox, oy]] of Object.entries(DRAGON_OFFSETS)) {
      const el = find(`d_${joint}`);
      if (el) {
        let angle = state[`d_${joint}`] || 0;
        if (joint === 'tail') angle += Math.sin(timeSec * 2.8) * 4.5;
        if (joint === 'wingBack') angle += Math.cos(timeSec * 2.2) * 2.2;
        if (joint === 'neck') angle += Math.sin(timeSec * 1.8) * 1.2;
        el.setAttribute('transform', `translate(${ox}, ${oy}) rotate(${angle})`);
      }
    }
  }

  // 4. Special Effects
  const dragonFire = find('dragonFireGroup');
  if (dragonFire) {
    dragonFire.setAttribute('opacity', String(Math.max(0, Math.min(1, state.fire || 0))));
  }

  const shieldBubble = find('magicShieldBubble');
  if (shieldBubble) {
    shieldBubble.setAttribute('opacity', String(Math.max(0, Math.min(1, state.shield || 0))));
  }

  const swordTrail = find('swordTrail');
  if (swordTrail) {
    swordTrail.setAttribute('opacity', String(Math.max(0, Math.min(1, state.slash || 0))));
  }

  // 5. Hero Mouth Lip-Sync
  const heroMouth = find('heroMouth');
  if (heroMouth) {
    const isSpeaking = options?.isSpeaking ?? false;
    const mouthOpen = isSpeaking ? 2 + Math.abs(Math.sin(timeSec * 24)) * 9 : 2;
    heroMouth.setAttribute('ry', mouthOpen.toFixed(1));
  }

  // 6. Subtitles
  if (options?.subtitleText !== undefined) {
    const subTextEl = find('subtitleText');
    if (subTextEl) {
      subTextEl.textContent = options.subtitleText;
    }
  }

  // 7. Dynamic Sparks / Particles
  if (options?.particles) {
    options.particles.forEach((p, idx) => {
      const px = 1920 - ((timeSec * 220 + p.seed * 19) % 1920);
      const py = 880 - ((timeSec * 140 + p.seed * 31) % 820) + Math.sin(timeSec * 5 + idx) * 25;
      p.el.setAttribute('cx', px.toFixed(1));
      p.el.setAttribute('cy', py.toFixed(1));
      p.el.setAttribute('opacity', (0.35 + (idx % 5) * 0.12).toFixed(2));
    });
  }
}
