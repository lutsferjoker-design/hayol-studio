// ============================================================================
// POSE & ANIMATION REGISTRY 2.0
// Multi-second cinematic keyframe clips, subtitles, and poses
// ============================================================================

import { PoseDefinition } from '../core/types';
import { Keyframe } from '../core/tweenEngine';
import { standPose } from './stand';
import { wavePose, runPose, scaredPose, celebratePose } from './wave';
import { attackSwordPose } from './attackSword';
import { holdSpearPose } from './holdSpear';
import { rideHorsePose } from './rideHorse';
import { scientistPose } from './scientistPose';
import {
  walkPose,
  jumpPose,
  sitPose,
  pointPose,
  angryPose,
  happyPose,
} from './otherPoses';
import { ANTWERP_POSES } from './antwerpPoses';

export interface SubtitleCue {
  from: number;
  to: number;
  speaker: string;
  text: string;
}

export interface AnimationClip {
  id: string;
  name: string;
  description: string;
  duration: number;
  keys: Keyframe[];
  keyframes?: Keyframe[];
  subtitles: SubtitleCue[];
  dialogues?: SubtitleCue[];
  defaultBackground?: string;
  defaultCast?: string[];
}

// 1. EPIC BATTLE CLIP (5.0s)
export const EPIC_BATTLE_CLIP: AnimationClip = {
  id: 'epic_battle',
  name: 'Epik Jang (Warrior vs Dragon)',
  description: 'Jangchi chaqirig‘i, ajdar olov purkashi, sehrli qalqon va hal qiluvchi qilich zarbasi.',
  duration: 5.0,
  defaultBackground: 'bloodMoonMountains',
  defaultCast: ['warrior', 'dragon'],
  subtitles: [
    {
      from: 0.0,
      to: 1.1,
      speaker: 'warrior',
      text: '⚔️ Botir: "Ey olovli ajdar! Yurtimga qadam bosishingga yo‘l qo‘ymayman!"',
    },
    {
      from: 1.1,
      to: 2.5,
      speaker: 'narrator',
      text: '🐉 Ajdar bor kuchi bilan olov purkaydi — Sehrli qalqon alangani to‘sadi!',
    },
    {
      from: 2.5,
      to: 3.7,
      speaker: 'warrior',
      text: '⚡ Botir: "Nurli qilich zarbasini qabul qil! Olg‘a!"',
    },
    {
      from: 3.7,
      to: 5.0,
      speaker: 'narrator',
      text: '🏆 Hal qiluvchi zarba! Yovuz ajdar orqaga chekinadi.',
    },
  ],
  keys: [
    {
      t: 0.0,
      state: {
        hx: 0, hy: 0, torso: 4, head: -4, cape: 8, armL: 20, forearmL: -35,
        armR: -30, forearmR: -45, sword: 75, legL: 18, shinL: 12, legR: -18, shinR: 12,
        dx: 0, dy: 0, d_neck: 5, d_head: 0, d_jaw: 0, d_wing: -15, d_wingBack: -5, d_tail: 10,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
    {
      t: 0.9,
      state: {
        hx: -20, hy: 15, torso: -8, head: 6, cape: 20, armL: -55, forearmL: -25,
        armR: 35, forearmR: -60, sword: 85, legL: 35, shinL: 30, legR: -30, shinR: 25,
        dx: 30, dy: -65, d_neck: -18, d_head: 15, d_jaw: -8, d_wing: 42, d_wingBack: 30, d_tail: -18,
        fire: 0, shield: 0.3, slash: 0, camX: -40, camY: -10, camScale: 1.03,
      },
    },
    {
      t: 1.3,
      state: {
        hx: -45, hy: 22, torso: -14, head: 10, cape: 45, armL: -75, forearmL: -10,
        armR: 50, forearmR: -70, sword: 95, legL: 45, shinL: 40, legR: -40, shinR: 35,
        dx: -20, dy: -20, d_neck: 15, d_head: -12, d_jaw: 32, d_wing: -35, d_wingBack: -25, d_tail: 22,
        fire: 1, shield: 1, slash: 0, camX: -85, camY: -25, camScale: 1.07,
      },
    },
    {
      t: 2.2,
      state: {
        hx: -55, hy: 28, torso: -10, head: 8, cape: 50, armL: -70, forearmL: -15,
        armR: 95, forearmR: -95, sword: 45, legL: 50, shinL: 45, legR: -45, shinR: 45,
        dx: -10, dy: -35, d_neck: 12, d_head: -8, d_jaw: 28, d_wing: 30, d_wingBack: 20, d_tail: -12,
        fire: 0.85, shield: 0.95, slash: 0, camX: -70, camY: -20, camScale: 1.06,
      },
    },
    {
      t: 2.9,
      state: {
        hx: 240, hy: -210, torso: 18, head: -12, cape: -40, armL: 35, forearmL: -40,
        armR: -155, forearmR: -20, sword: 10, legL: -30, shinL: 70, legR: 50, shinR: 25,
        dx: -30, dy: 10, d_neck: -10, d_head: 14, d_jaw: 10, d_wing: -25, d_wingBack: -15, d_tail: 15,
        fire: 0, shield: 0, slash: 0.2, camX: -180, camY: 45, camScale: 1.14,
      },
    },
    {
      t: 3.45,
      state: {
        hx: 470, hy: -30, torso: 32, head: -20, cape: -50, armL: 65, forearmL: -20,
        armR: -15, forearmR: 15, sword: 118, legL: 50, shinL: 25, legR: -55, shinR: 55,
        dx: 95, dy: 65, d_neck: -35, d_head: 35, d_jaw: 25, d_wing: 48, d_wingBack: 38, d_tail: -35,
        fire: 0, shield: 0, slash: 1, camX: -240, camY: -35, camScale: 1.18,
      },
    },
    {
      t: 4.2,
      state: {
        hx: 320, hy: 20, torso: 18, head: -8, cape: -10, armL: 35, forearmL: -30,
        armR: -5, forearmR: 5, sword: 100, legL: 40, shinL: 30, legR: -45, shinR: 45,
        dx: 40, dy: -15, d_neck: -8, d_head: 5, d_jaw: 5, d_wing: -20, d_wingBack: -10, d_tail: 12,
        fire: 0, shield: 0, slash: 0, camX: -90, camY: -10, camScale: 1.05,
      },
    },
    {
      t: 5.0,
      state: {
        hx: 0, hy: 0, torso: 4, head: -4, cape: 8, armL: 20, forearmL: -35,
        armR: -30, forearmR: -45, sword: 75, legL: 18, shinL: 12, legR: -18, shinR: 12,
        dx: 0, dy: 0, d_neck: 5, d_head: 0, d_jaw: 0, d_wing: -15, d_wingBack: -5, d_tail: 10,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
  ],
};

// 1.5. RIG CONTROL SAMPLE CLIP (4.0s)
export const RIG_CONTROL_SAMPLE_CLIP: AnimationClip = {
  id: 'rig_control_sample',
  name: 'Rig Nazorat Namunasi',
  description: 'Qo‘l, oyoq, tirsak, tizza, bosh, plash va ajdar bo‘g‘inlarini birma-bir ko‘rsatadigan namuna.',
  duration: 4.0,
  defaultBackground: 'bloodMoonMountains',
  defaultCast: ['warrior', 'dragon'],
  subtitles: [
    {
      from: 0.0,
      to: 1.2,
      speaker: 'narrator',
      text: '🛠️ Namuna: qahramonning yelka, tirsak, oyoq va bosh bo‘g‘inlari ishlamoqda.',
    },
    {
      from: 1.2,
      to: 2.5,
      speaker: 'narrator',
      text: '⚔️ Endi zarba uchun qo‘l, qilich va tizzalar sinovdan o‘tmoqda.',
    },
    {
      from: 2.5,
      to: 4.0,
      speaker: 'narrator',
      text: '🐉 Ajdar qanot, bo‘yin, bosh, jag‘ va dumi bilan javob qaytarmoqda.',
    },
  ],
  keys: [
    {
      t: 0.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 6, armL: 15, forearmL: -20,
        armR: -20, forearmR: -25, sword: 70, legL: 12, shinL: 10, legR: -12, shinR: 10,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: -10, d_wingBack: -5, d_tail: 8,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
    {
      t: 0.8,
      state: {
        hx: -30, hy: 5, torso: -10, head: 12, cape: 18, armL: -55, forearmL: 25,
        armR: 55, forearmR: -65, sword: 35, legL: 35, shinL: 40, legR: -35, shinR: 25,
        dx: 20, dy: -25, d_neck: -18, d_head: 16, d_jaw: 6, d_wing: 36, d_wingBack: 24, d_tail: -15,
        fire: 0, shield: 0.25, slash: 0, camX: -25, camY: -8, camScale: 1.03,
      },
    },
    {
      t: 1.6,
      state: {
        hx: 90, hy: -60, torso: 16, head: -14, cape: -24, armL: 42, forearmL: -42,
        armR: -135, forearmR: -10, sword: 5, legL: -12, shinL: 58, legR: 32, shinR: 22,
        dx: -10, dy: -5, d_neck: 12, d_head: -10, d_jaw: 24, d_wing: -28, d_wingBack: -18, d_tail: 20,
        fire: 0, shield: 0, slash: 0.3, camX: -90, camY: 18, camScale: 1.08,
      },
    },
    {
      t: 2.5,
      state: {
        hx: 180, hy: 12, torso: 24, head: -18, cape: -16, armL: 30, forearmL: -12,
        armR: -10, forearmR: 22, sword: 118, legL: 45, shinL: 28, legR: -50, shinR: 48,
        dx: 55, dy: 35, d_neck: -24, d_head: 28, d_jaw: 28, d_wing: 42, d_wingBack: 34, d_tail: -25,
        fire: 0, shield: 0, slash: 1, camX: -120, camY: -12, camScale: 1.12,
      },
    },
    {
      t: 3.2,
      state: {
        hx: 40, hy: 0, torso: 8, head: 8, cape: 12, armL: -25, forearmL: 8,
        armR: 25, forearmR: -28, sword: 84, legL: 20, shinL: 18, legR: -18, shinR: 15,
        dx: 10, dy: -30, d_neck: 18, d_head: -18, d_jaw: 35, d_wing: -38, d_wingBack: -28, d_tail: 32,
        fire: 0.6, shield: 0.2, slash: 0.15, camX: -35, camY: -20, camScale: 1.05,
      },
    },
    {
      t: 4.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 6, armL: 15, forearmL: -20,
        armR: -20, forearmR: -25, sword: 70, legL: 12, shinL: 10, legR: -12, shinR: 10,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: -10, d_wingBack: -5, d_tail: 8,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
  ],
};

// 2. HEROIC SLASH CLIP (3.0s)
export const HEROIC_SLASH_CLIP: AnimationClip = {
  id: 'heroic_slash',
  name: 'Qilich Zarbasi (Heroic Slash)',
  description: 'Kuch yig‘ish, shiddatli sakrash va havodan kuchli qilich zarbasi.',
  duration: 3.0,
  defaultBackground: 'bloodMoonMountains',
  defaultCast: ['warrior'],
  subtitles: [
    {
      from: 0.0,
      to: 1.2,
      speaker: 'warrior',
      text: '⚔️ Botir: "Qilichim har qanday zulmatni yoradi!"',
    },
    {
      from: 1.2,
      to: 2.8,
      speaker: 'narrator',
      text: '⚡ Chaqlomoqdek shiddatli zarba!',
    },
  ],
  keys: [
    {
      t: 0.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 0, armL: 15, forearmL: -20,
        armR: -25, forearmR: -30, sword: 60, legL: 10, shinL: 10, legR: -10, shinR: 10,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: 0, d_wingBack: 0, d_tail: 0,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
    {
      t: 0.8,
      state: {
        hx: -30, hy: 25, torso: -15, head: 10, cape: 25, armL: -40, forearmL: -20,
        armR: 110, forearmR: -80, sword: 30, legL: 40, shinL: 40, legR: -30, shinR: 35,
        dx: 0, dy: -20, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: 20, d_wingBack: 15, d_tail: -5,
        fire: 0, shield: 0, slash: 0, camX: -30, camY: -10, camScale: 1.05,
      },
    },
    {
      t: 1.5,
      state: {
        hx: 200, hy: -180, torso: 20, head: -15, cape: -45, armL: 20, forearmL: -30,
        armR: -140, forearmR: -20, sword: 15, legL: -20, shinL: 50, legR: 40, shinR: 20,
        dx: 20, dy: 10, d_neck: -10, d_head: 10, d_jaw: 5, d_wing: -25, d_wingBack: -15, d_tail: 10,
        fire: 0, shield: 0, slash: 0.1, camX: -140, camY: 30, camScale: 1.12,
      },
    },
    {
      t: 2.1,
      state: {
        hx: 360, hy: 0, torso: 35, head: -18, cape: -35, armL: 50, forearmL: -15,
        armR: -10, forearmR: 20, sword: 120, legL: 45, shinL: 20, legR: -50, shinR: 50,
        dx: 60, dy: 40, d_neck: -25, d_head: 25, d_jaw: 15, d_wing: 40, d_wingBack: 30, d_tail: -25,
        fire: 0, shield: 0, slash: 1, camX: -180, camY: -20, camScale: 1.15,
      },
    },
    {
      t: 3.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 0, armL: 15, forearmL: -20,
        armR: -25, forearmR: -30, sword: 60, legL: 10, shinL: 10, legR: -10, shinR: 10,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: 0, d_wingBack: 0, d_tail: 0,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
  ],
};

// 3. IDLE BREATHE CLIP (2.4s)
export const IDLE_BREATHE_CLIP: AnimationClip = {
  id: 'idle_breathe',
  name: 'Sokin Nafas Olish (Idle Breathe)',
  description: 'Qahramon va ajdarhoning mayin va silliq nafas olishi hamda plash tebranishi.',
  duration: 2.4,
  defaultBackground: 'bloodMoonMountains',
  defaultCast: ['warrior', 'dragon'],
  subtitles: [
    {
      from: 0.0,
      to: 2.4,
      speaker: 'narrator',
      text: '🌌 Tun bag‘rida sokin nafas olish — bo‘ron oldidan osoyishtalik.',
    },
  ],
  keys: [
    {
      t: 0.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 5, armL: 10, forearmL: -20,
        armR: -15, forearmR: -25, sword: 70, legL: 10, shinL: 8, legR: -10, shinR: 8,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: -10, d_wingBack: -5, d_tail: 5,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
    {
      t: 1.2,
      state: {
        hx: 0, hy: -10, torso: 3, head: -3, cape: -12, armL: 15, forearmL: -25,
        armR: -22, forearmR: -30, sword: 74, legL: 8, shinL: 6, legR: -8, shinR: 6,
        dx: 0, dy: -25, d_neck: 5, d_head: -4, d_jaw: 0, d_wing: 22, d_wingBack: 15, d_tail: -8,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: -5, camScale: 1.02,
      },
    },
    {
      t: 2.4,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 5, armL: 10, forearmL: -20,
        armR: -15, forearmR: -25, sword: 70, legL: 10, shinL: 8, legR: -10, shinR: 8,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: -10, d_wingBack: -5, d_tail: 5,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
  ],
};

// 4. VICTORY JUMP CLIP (2.0s)
export const VICTORY_JUMP_CLIP: AnimationClip = {
  id: 'victory_jump',
  name: 'G‘alaba Quvonchi (Victory Jump)',
  description: 'Zafar quchgan qahramonning baland sakrashi va qilichini ko‘kka ko‘tarishi.',
  duration: 2.0,
  defaultBackground: 'bloodMoonMountains',
  defaultCast: ['warrior'],
  subtitles: [
    {
      from: 0.0,
      to: 2.0,
      speaker: 'warrior',
      text: '🏆 Botir: "G‘alaba bizniki! El-yurtimiz omon bo‘lsin!"',
    },
  ],
  keys: [
    {
      t: 0.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 5, armL: 15, forearmL: -20,
        armR: -25, forearmR: -30, sword: 70, legL: 10, shinL: 8, legR: -10, shinR: 8,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: 0, d_wingBack: 0, d_tail: 0,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
    {
      t: 0.5,
      state: {
        hx: 0, hy: 30, torso: -12, head: 8, cape: 20, armL: -30, forearmL: -15,
        armR: 40, forearmR: -50, sword: 85, legL: 45, shinL: 45, legR: -40, shinR: 45,
        dx: 40, dy: 10, d_neck: -5, d_head: 5, d_jaw: 0, d_wing: -15, d_wingBack: -10, d_tail: 5,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: -10, camScale: 1.02,
      },
    },
    {
      t: 1.1,
      state: {
        hx: 0, hy: -230, torso: 10, head: -15, cape: -45, armL: 85, forearmL: -30,
        armR: -165, forearmR: -10, sword: -15, legL: -25, shinL: 65, legR: 35, shinR: 25,
        dx: 80, dy: 30, d_neck: -15, d_head: 15, d_jaw: 0, d_wing: 35, d_wingBack: 25, d_tail: -15,
        fire: 0, shield: 0, slash: 0.2, camX: 0, camY: 60, camScale: 1.12,
      },
    },
    {
      t: 1.6,
      state: {
        hx: 0, hy: 15, torso: 8, head: -5, cape: 5, armL: 35, forearmL: -25,
        armR: -60, forearmR: -20, sword: 50, legL: 25, shinL: 20, legR: -25, shinR: 20,
        dx: 30, dy: 15, d_neck: -5, d_head: 5, d_jaw: 0, d_wing: 0, d_wingBack: 0, d_tail: 0,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1.03,
      },
    },
    {
      t: 2.0,
      state: {
        hx: 0, hy: 0, torso: 0, head: 0, cape: 5, armL: 15, forearmL: -20,
        armR: -25, forearmR: -30, sword: 70, legL: 10, shinL: 8, legR: -10, shinR: 8,
        dx: 0, dy: 0, d_neck: 0, d_head: 0, d_jaw: 0, d_wing: 0, d_wingBack: 0, d_tail: 0,
        fire: 0, shield: 0, slash: 0, camX: 0, camY: 0, camScale: 1,
      },
    },
  ],
};

export const ANIMATION_CLIPS: Record<string, AnimationClip> = {
  epic_battle: EPIC_BATTLE_CLIP,
  rig_control_sample: RIG_CONTROL_SAMPLE_CLIP,
  heroic_slash: HEROIC_SLASH_CLIP,
  idle_breathe: IDLE_BREATHE_CLIP,
  victory_jump: VICTORY_JUMP_CLIP,
};

export function getAnimationClip(id: string): AnimationClip {
  return ANIMATION_CLIPS[id] || EPIC_BATTLE_CLIP;
}

export function getAllAnimationClips(): AnimationClip[] {
  return Object.values(ANIMATION_CLIPS);
}

// ============================================================================
// STATIC POSES (Preserved for backwards compatibility)
// ============================================================================
export const POSES: Record<string, PoseDefinition> = {
  stand: standPose,
  walk: walkPose,
  run: runPose,
  jump: jumpPose,
  fly: jumpPose,
  sit: sitPose,
  wave: wavePose,
  point: pointPose,
  scared: scaredPose,
  angry: angryPose,
  happy: happyPose,
  celebrate: celebratePose,
  attackSword: attackSwordPose,
  holdSpear: holdSpearPose,
  rideHorse: rideHorsePose,
  scientistPose: scientistPose,
  ...ANTWERP_POSES,
};

export function getPose(name: string): PoseDefinition {
  return POSES[name] || POSES.stand;
}

export function getAllPoseNames(): string[] {
  return Object.keys(POSES);
}
