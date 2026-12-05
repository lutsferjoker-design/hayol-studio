// ============================================================
// GROUP GENERATOR
// Distributes N characters across an area with natural variation.
// Uses a seeded PRNG for deterministic, repeatable layouts.
// ============================================================

import { SceneObjectV2, DepthLayer } from './sceneSchema';
import { DetailLevel } from '../core/types';

const EXPRESSION_VARIANTS = ['happy', 'neutral', 'confident', 'laughing'];
const POSE_VARIANTS: Record<string, string[]> = {
  celebrate: ['celebrate', 'wave', 'happy', 'celebrate'],
  stand:     ['stand', 'point', 'wave', 'stand'],
  run:       ['run', 'run', 'run', 'scared'],
  holdSpear: ['holdSpear', 'stand', 'holdSpear', 'celebrate'],
};

export interface GroupArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

// ── Seeded pseudo-random (mulberry32) ──────────────────────
function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(31, h) + str.charCodeAt(i) | 0;
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function generateGroup(
  groupId: string,
  assetType: string,
  count: number,
  area: GroupArea,
  depth: DepthLayer,
  basePose: string = 'stand',
  baseExpression: string = 'neutral',
  baseScale: number = 0.85,
  clothes?: string,
  prop?: string,
  detailLevel: DetailLevel = 3
): SceneObjectV2[] {
  const results: SceneObjectV2[] = [];

  const poseVariants = POSE_VARIANTS[basePose] || [basePose];

  for (let i = 0; i < count; i++) {
    // Deterministic seed per member
    const seed = hashSeed(`${groupId}_member_${i}`);
    const rng = mulberry32(seed);

    // Spread evenly with deterministic jitter
    const t = count > 1 ? i / (count - 1) : 0.5;
    const baseX = area.x + t * area.width;
    const jitterX = (rng() - 0.5) * (area.width / count) * 0.4;
    const jitterY = (rng() - 0.5) * area.height * 0.25;

    const x = Math.round(baseX + jitterX);
    const y = Math.round(area.y + jitterY);

    // Vary scale slightly (deterministic)
    const scaleVariation = 0.9 + rng() * 0.2;
    const scale = parseFloat((baseScale * scaleVariation).toFixed(2));

    // Vary expression
    const expression = EXPRESSION_VARIANTS[i % EXPRESSION_VARIANTS.length];

    // Vary pose
    const pose = poseVariants[i % poseVariants.length];

    // Alternate flip (deterministic)
    const flipX = i % 3 === 0;

    const obj: SceneObjectV2 = {
      id: `${groupId}_${i + 1}`,
      asset: assetType,
      assetType: 'character',
      x, y, scale,
      rotation: 0,
      depth,
      flipX,
      pose,
      expression: baseExpression === 'neutral' ? expression : baseExpression,
      detailLevel,
      clothes,
      attachments: prop ? [{ asset: prop, joint: 'rightHand' }] : [],
      label: `${assetType} ${i + 1}`,
    };

    results.push(obj);
  }

  return results;
}
