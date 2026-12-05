import { BONES, computeSkeleton } from '../core/skeleton';
import { CharacterConfig, DrawContext, SkeletonJoints } from '../core/types';
import { getClothing } from '../clothes/clothesRegistry';
import { getProp } from '../props/propRegistry';
import { getPose } from '../poses/poseRegistry';
import { char as makeChar, Pose as RigPose } from '../rig/makeCharacter';

export function drawCharacterBase(
  ctx: DrawContext,
  config: CharacterConfig,
  customSetup?: (joints: SkeletonJoints, headRadius: number) => void
) {
  const { svg, style } = ctx;
  const strokeColor = config.strokeColor || style.strokeColor || '#1e293b';
  const strokeWidth = config.lineWidth || style.strokeWidth || 3;

  // 1. Calculate pose joints for backwards compatibility (props, customSetup)
  const poseDef = getPose(config.pose);
  const rawJoints = poseDef.getJoints(config.scale);
  const joints = computeSkeleton(rawJoints, config.scale, config.flipX ?? false);

  // Group transform for character root (position X, Y & Rotation)
  const charGroup = svg.group().attr('aria-label', `character-${config.type}-${config.pose}`);
  charGroup.transform({ translate: [config.x, config.y], rotate: config.rotation });

  const ctxWithGroup: DrawContext = {
    ...ctx,
    svg: charGroup,
  };

  const headRadius = 20 * config.scale;

  // LAYER 1: ARTICULATED SKELETAL RIG (Ported from camp-scene.html)
  // Maps pose name to articulated Pose { x, y, facing, walkPhase, walkAmp, armL, armR, elbowR, headTilt, look }
  const facing = config.flipX ? -1 : 1;
  let walkPhase = 0;
  let walkAmp = 0;
  let armL = 0;
  let armR = 0;
  let elbowR = 0;
  let headTilt = 0;
  let look = 0;

  switch (config.pose) {
    case 'walk':
      walkPhase = 1.2;
      walkAmp = 0.85;
      armL = 20;
      armR = -20;
      elbowR = 10;
      break;
    case 'run':
      walkPhase = 2.4;
      walkAmp = 1.25;
      armL = 40;
      armR = -40;
      elbowR = 25;
      headTilt = 6;
      break;
    case 'wave':
      armR = 115;
      elbowR = 30;
      headTilt = 8;
      look = 1;
      break;
    case 'jump':
    case 'fly':
      walkPhase = 0.6;
      walkAmp = 0.3;
      armL = 65;
      armR = 65;
      headTilt = -4;
      look = 1;
      break;
    case 'scared':
      armL = 75;
      armR = 75;
      elbowR = 40;
      headTilt = -12;
      look = -1;
      break;
    case 'angry':
      armL = -25;
      armR = -25;
      headTilt = 10;
      look = -0.5;
      break;
    case 'happy':
    case 'celebrate':
      armL = 80;
      armR = 80;
      elbowR = 20;
      headTilt = 6;
      look = 1;
      break;
    case 'attackSword':
      armR = 100;
      elbowR = 15;
      armL = -35;
      headTilt = 5;
      break;
    case 'stand':
    default:
      walkPhase = 0;
      walkAmp = 0;
      armL = 0;
      armR = 0;
      elbowR = 0;
      headTilt = 0;
      look = 0;
      break;
  }

  const rigPose: RigPose = {
    x: 0,
    y: 70 * config.scale,
    facing,
    walkPhase,
    walkAmp,
    armL,
    armR,
    elbowR,
    headTilt,
    look,
    time: 0,
  };

  const charController = makeChar(charGroup.node || (charGroup as any), {
    shirt: config.fillColor && config.fillColor !== '#ffffff' ? config.fillColor : '#2563eb',
    pants: strokeColor,
    skin: '#fde047',
    strokeWidth: strokeWidth,
    scale: config.scale,
    hat: config.headProp === 'crown' ? 1 : 0,
  });

  // Apply articulated FK pose
  charController.set(rigPose);

  // Custom Character Setup (Hair, special decorations)
  if (customSetup) {
    customSetup(joints, headRadius);
  }

  // LAYER 2: CLOTHING
  const clothesId = config.clothes;
  if (clothesId) {
    const clothing = getClothing(clothesId);
    if (clothing) {
      clothing.render(ctxWithGroup, joints, headRadius);
    }
  }

  // LAYER 3: HEAD PROP (Crown, Helmet, etc.)
  if (config.headProp) {
    const headPropItem = getProp(config.headProp);
    if (headPropItem) {
      headPropItem.render(ctxWithGroup, joints.head, { headRadius, scale: config.scale });
    }
  }

  // LAYER 4: HAND PROP (Sword, Spear, Flask, Book, Shield)
  if (config.prop) {
    const propItem = getProp(config.prop);
    if (propItem) {
      headPropItemAttach(ctxWithGroup, joints.rightHand, config.prop, config.scale);
    }
  }

  return charGroup;
}

function headPropItemAttach(ctx: DrawContext, handPos: any, propId: string, scale: number) {
  const propItem = getProp(propId);
  if (propItem) {
    propItem.render(ctx, handPos, { scale });
  }
}

