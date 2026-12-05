// ============================================================
// SCENE BUILDER
// Takes a SceneIntent and produces a SceneV2 with proper
// layout, depth, scale, position, and Asset Resolution.
// Calls MissingAssetManager to route all concepts through:
// AssetMatcher -> Procedural Provider -> Missing Placeholder.
// ============================================================

import { SceneIntent, CharacterIntent, GroupIntent, ObjectIntent, DepthHint } from '../prompt/sceneIntent';
import { SceneV2, SceneObjectV2, GroupConfig, DepthLayer, createEmptySceneV2 } from './sceneSchema';
import { generateGroup } from './groupGenerator';
import { ASSET_METADATA } from '../assets/metadata';
import { StyleType, DetailLevel } from '../core/types';
import { MissingAssetManager } from '../assets/missingAssetManager';
import { MatchResult } from '../assets/assetMatcher';

// Canvas constants
const W = 1280;
const H = 720;
const GROUND_Y = H * 0.68; // y-level where characters stand

// ── DEPTH → Y MAPPING ──────────────────────────────────────
const DEPTH_Y: Record<DepthHint, number> = {
  sky: H * 0.1,
  background: H * 0.5,
  background_right: H * 0.55,
  background_left: H * 0.55,
  midground: H * 0.62,
  foreground: H * 0.68,
  foreground_center: H * 0.68,
};

const DEPTH_SCALE: Record<DepthHint, number> = {
  sky: 0.5,
  background: 0.5,
  background_right: 0.55,
  background_left: 0.55,
  midground: 0.75,
  foreground: 1.0,
  foreground_center: 1.1,
};

function depthToLayer(hint: DepthHint): DepthLayer {
  if (hint === 'sky') return 'sky';
  if (hint === 'background' || hint === 'background_right' || hint === 'background_left') return 'background';
  if (hint === 'midground') return 'midground';
  return 'foreground';
}

// ── HORIZONTAL PLACEMENT ────────────────────────────────────
let foregroundX = W / 2; // tracks hero x position

function locationToX(hint: DepthHint, index: number): number {
  switch (hint) {
    case 'foreground_center':
      return W / 2;
    case 'background_right':
      return W * 0.78;
    case 'background_left':
      return W * 0.22;
    case 'background':
      return W * (0.3 + index * 0.15);
    case 'midground':
      return W * (0.2 + index * 0.1);
    default:
      return W / 2;
  }
}

// ── CLOTHES AUTO-ASSIGNMENT ─────────────────────────────────
function defaultClothes(charType: string, explicitClothes?: string): string | undefined {
  if (explicitClothes) return explicitClothes;
  switch (charType) {
    case 'king':
      return 'kingRobe';
    case 'warrior':
      return 'armor';
    case 'soldier':
      return 'armor';
    case 'taxi_driver':
      return 'jacket';
    case 'daydi':
      return 'coat';
    case 'noir_detective':
      return 'coat';
    case 'police_officer':
      return 'uniform';
    case 'trump':
      return 'suit';
    case 'toxic_zombie':
      return 'hazmat';
    case 'frost_zombie':
      return 'furTunic';
    case 'schoolboy':
      return 'uniform';
    case 'schoolgirl':
      return 'blouseSkirt';
    case 'zombie':
      return 'shirt';
    case 'scientist':
      return 'labCoat';
    case 'archer':
      return 'shirt';
    default:
      return undefined;
  }
}

function defaultHeadProp(charType: string): string | undefined {
  if (charType === 'king') return 'crown';
  return undefined;
}

function charDetailLevel(charType: string): DetailLevel {
  if (charType === 'king') return 5;
  if (charType === 'warrior' || charType === 'soldier' || charType === 'taxi_driver' || charType === 'daydi' || charType === 'noir_detective' || charType === 'police_officer' || charType === 'trump' || charType === 'toxic_zombie' || charType === 'frost_zombie' || charType === 'schoolboy' || charType === 'schoolgirl') return 4;
  return 3;
}

// ── CHARACTER → SCENE OBJECT ────────────────────────────────
function buildCharacterObject(
  char: CharacterIntent,
  index: number,
  style: StyleType,
  resolutionLog: MatchResult[]
): SceneObjectV2 {
  const hint = char.location as DepthHint;
  const y = DEPTH_Y[hint] ?? GROUND_Y;
  const x = char.location === 'foreground_center' ? W / 2 : locationToX(hint, index);

  if (char.location === 'foreground_center') foregroundX = x;

  // Resolve Character Asset through MissingAssetManager
  const resolved = MissingAssetManager.resolveAsset(char.type, 'character', style);
  resolutionLog.push(resolved.matchResult);

  const baseMeta = ASSET_METADATA[resolved.assetId] || ASSET_METADATA[char.type];
  const baseScale = (DEPTH_SCALE[hint] ?? 1.0) * (baseMeta?.defaultScale ?? 1.0);

  // King gets boosted scale to be visually dominant
  const scale = char.type === 'king' || resolved.assetId === 'king' ? baseScale * 1.2 : baseScale;

  const attachments: SceneObjectV2['attachments'] = [];
  if (char.prop) {
    const resolvedProp = MissingAssetManager.resolveAsset(char.prop, 'prop', style);
    resolutionLog.push(resolvedProp.matchResult);
    if (!resolvedProp.isMissing) {
      attachments.push({ asset: resolvedProp.assetId, joint: 'rightHand' });
    }
  }

  return {
    id: char.id || `${char.type}_${index}`,
    asset: resolved.assetId,
    assetType: 'character',
    x: Math.round(x),
    y: Math.round(y),
    scale: parseFloat(scale.toFixed(2)),
    rotation: 0,
    depth: depthToLayer(hint),
    flipX: char.flipX ?? false,
    pose: char.pose || 'stand',
    expression: (char.expression || 'neutral') as any,
    detailLevel: charDetailLevel(char.type),
    clothes: defaultClothes(char.type, char.clothes),
    headProp: char.headProp ?? defaultHeadProp(char.type),
    attachments,
    isMissing: resolved.isMissing,
    missingLabel: resolved.missingLabel,
    resolvedMatch: resolved.matchResult,
    label: resolved.isMissing ? `Missing: ${char.type}` : baseMeta?.name ?? char.type,
    children: char.prop ? [`${char.id || char.type}_prop`] : [],
  };
}

// ── ENVIRONMENT OBJECT → SCENE OBJECT ──────────────────────
let envObjectCounter = 0;
function buildEnvObject(
  obj: ObjectIntent,
  style: StyleType,
  resolutionLog: MatchResult[]
): SceneObjectV2 {
  envObjectCounter++;
  const hint = obj.location as DepthHint;

  // Resolve Environment Asset through MissingAssetManager
  const resolved = MissingAssetManager.resolveAsset(obj.type, 'environment', style);
  resolutionLog.push(resolved.matchResult);

  const meta = ASSET_METADATA[resolved.assetId] || ASSET_METADATA[obj.type];

  let x = locationToX(hint, envObjectCounter);
  let y = DEPTH_Y[hint] ?? GROUND_Y;
  let scale = (DEPTH_SCALE[hint] ?? 1.0) * (meta?.defaultScale ?? 1.0) * (obj.scale ?? 1.0);
  const rotation = 0;

  // Custom rules for specific env objects
  const targetAsset = resolved.assetId.toLowerCase();
  if (targetAsset.includes('large') && targetAsset.includes('rock')) {
    x = foregroundX;
    y = GROUND_Y + 35;
    scale = 1.6;
  } else if (targetAsset.includes('castle')) {
    x = W * 0.8;
    y = H * 0.46;
    scale = 0.85;
  } else if (targetAsset.includes('mountain')) {
    x = W * 0.4;
    y = H * 0.35;
    scale = 1.0;
  } else if (targetAsset.includes('tree')) {
    y = GROUND_Y - 80;
    scale = 0.7;
  } else if (targetAsset.includes('cloud')) {
    y = H * 0.12;
    scale = 1.0;
  }

  return {
    id: obj.id || `${obj.type}_${envObjectCounter}`,
    asset: resolved.assetId,
    assetType: 'environment',
    x: Math.round(x),
    y: Math.round(y),
    scale: parseFloat(scale.toFixed(2)),
    rotation,
    depth: depthToLayer(hint),
    options: obj.options,
    isMissing: resolved.isMissing,
    missingLabel: resolved.missingLabel,
    resolvedMatch: resolved.matchResult,
    label: resolved.isMissing ? `Missing: ${obj.type}` : meta?.name ?? obj.type,
  };
}

// ── GROUP → GroupConfig ──────────────────────────────────────
function buildGroupConfig(
  group: GroupIntent,
  index: number,
  style: StyleType,
  resolutionLog: MatchResult[]
): GroupConfig {
  const hint = group.location as DepthHint;

  const resolved = MissingAssetManager.resolveAsset(group.type, 'character', style);
  resolutionLog.push(resolved.matchResult);

  const areaX = foregroundX - W * 0.35;
  const areaWidth = W * 0.7;
  const areaY = DEPTH_Y[hint] ?? GROUND_Y;
  const areaHeight = 60;

  return {
    id: `group_${group.type}_${index}`,
    asset: resolved.assetId,
    count: group.count,
    area: {
      x: Math.max(50, Math.round(areaX)),
      y: Math.round(areaY),
      width: Math.round(areaWidth),
      height: Math.round(areaHeight),
    },
    depth: depthToLayer(hint),
    pose: group.pose || 'celebrate',
    expression: (group.expression || 'happy') as any,
    detailLevel: 3 as DetailLevel,
    clothes: defaultClothes(group.type),
    prop: group.prop,
    isMissing: resolved.isMissing,
    missingLabel: resolved.missingLabel,
    resolvedMatch: resolved.matchResult,
    label: `${group.type.charAt(0).toUpperCase() + group.type.slice(1)} Group (${group.count})`,
  };
}

// ── MAIN BUILD FUNCTION ─────────────────────────────────────
export function buildSceneFromIntent(intent: SceneIntent, style: StyleType = 'cartoon'): SceneV2 {
  const scene = createEmptySceneV2();
  scene.style = style;
  scene.promptSource = intent.rawPrompt;
  envObjectCounter = 0;
  foregroundX = W / 2;

  const resolutionLog: MatchResult[] = [];

  // Resolve background asset
  const resolvedBg = MissingAssetManager.resolveAsset(intent.background, 'background', style);
  resolutionLog.push(resolvedBg.matchResult);
  scene.background = {
    asset: resolvedBg.assetId,
    resolvedMatch: resolvedBg.matchResult,
  };

  // Process hero characters first
  const heroCharacters = intent.characters.filter(
    (c) => c.location === 'foreground_center' || c.location === 'foreground'
  );
  const otherCharacters = intent.characters.filter(
    (c) => c.location !== 'foreground_center' && c.location !== 'foreground'
  );

  heroCharacters.forEach((char, i) => {
    scene.objects.push(buildCharacterObject(char, i, style, resolutionLog));
  });

  // Background and Foreground Environment Objects
  const backgroundObjs = intent.objects.filter(
    (o) =>
      o.location === 'background' || o.location === 'background_right' || o.location === 'background_left'
  );
  const foregroundObjs = intent.objects.filter(
    (o) =>
      o.location !== 'background' && o.location !== 'background_right' && o.location !== 'background_left'
  );

  backgroundObjs.forEach((obj) => {
    scene.objects.push(buildEnvObject(obj, style, resolutionLog));
  });

  foregroundObjs.forEach((obj) => {
    scene.objects.push(buildEnvObject(obj, style, resolutionLog));
  });

  otherCharacters.forEach((char, i) => {
    scene.objects.push(buildCharacterObject(char, i + heroCharacters.length, style, resolutionLog));
  });

  intent.groups.forEach((group, i) => {
    scene.groups.push(buildGroupConfig(group, i, style, resolutionLog));
  });

  // Categorize Resolution Log for Debug Panel Summary
  scene.resolutionSummary = {
    matched: resolutionLog.filter((m) => m.status === 'matched'),
    fallback: resolutionLog.filter((m) => m.status === 'fallback'),
    generated: resolutionLog.filter((m) => m.status === 'generated'),
    missing: resolutionLog.filter((m) => m.status === 'missing'),
  };

  return scene;
}

// ── Depth layer to scale (for group expansion) ─────────────
const LAYER_SCALE: Record<string, number> = {
  sky: 0.5,
  background: 0.55,
  midground: 0.78,
  foreground: 1.0,
};

// ── EXPAND GROUPS TO FLAT OBJECTS ───────────────────────────
export function expandGroups(scene: SceneV2): SceneObjectV2[] {
  const expanded: SceneObjectV2[] = [];
  if (!scene || !Array.isArray(scene.groups)) return expanded;
  for (const group of scene.groups) {
    const members = generateGroup(
      group.id,
      group.asset,
      group.count,
      group.area,
      group.depth,
      group.pose || 'celebrate',
      (group.expression || 'happy') as any,
      LAYER_SCALE[group.depth] ?? 0.8,
      group.clothes,
      group.prop,
      group.detailLevel ?? 3
    );

    // Copy missing status if present
    if (group.isMissing) {
      members.forEach((m) => {
        m.isMissing = true;
        m.missingLabel = group.missingLabel;
      });
    }

    expanded.push(...members);
  }
  return expanded;
}
