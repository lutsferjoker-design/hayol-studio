import { JointName, Point2D, SkeletonJoints, DetailLevel } from './types';

export const DEFAULT_JOINTS: SkeletonJoints = {
  hip: { x: 0, y: 0 },
  neck: { x: 0, y: -65 },
  head: { x: 0, y: -90 },
  leftShoulder: { x: -22, y: -58 },
  rightShoulder: { x: 22, y: -58 },
  leftElbow: { x: -40, y: -25 },
  rightElbow: { x: 40, y: -25 },
  leftHand: { x: -52, y: 5 },
  rightHand: { x: 52, y: 5 },
  leftKnee: { x: -18, y: 45 },
  rightKnee: { x: 18, y: 45 },
  leftFoot: { x: -22, y: 90 },
  rightFoot: { x: 22, y: 90 },
};

export const BONES: [JointName, JointName][] = [
  // Torso & Head
  ['hip', 'neck'],
  ['neck', 'head'],
  // Left arm
  ['neck', 'leftShoulder'],
  ['leftShoulder', 'leftElbow'],
  ['leftElbow', 'leftHand'],
  // Right arm
  ['neck', 'rightShoulder'],
  ['rightShoulder', 'rightElbow'],
  ['rightElbow', 'rightHand'],
  // Left leg
  ['hip', 'leftKnee'],
  ['leftKnee', 'leftFoot'],
  // Right leg
  ['hip', 'rightKnee'],
  ['rightKnee', 'rightFoot'],
];

export function computeSkeleton(
  poseJoints: Partial<SkeletonJoints> = {},
  scale: number = 1,
  flipX: boolean = false
): SkeletonJoints {
  const result: SkeletonJoints = { ...DEFAULT_JOINTS };

  // Merge pose joint overrides
  for (const key of Object.keys(DEFAULT_JOINTS) as JointName[]) {
    if (poseJoints[key]) {
      result[key] = { ...poseJoints[key]! };
    }
  }

  // Handle flipX and scale
  const finalJoints: SkeletonJoints = { ...result };
  for (const key of Object.keys(result) as JointName[]) {
    let px = result[key].x;
    let py = result[key].y;

    if (flipX) {
      px = -px;
      // Also swap left & right joints if flipped for visual consistency
      let swappedKey = key;
      if (key.startsWith('left')) {
        swappedKey = ('right' + key.slice(4)) as JointName;
      } else if (key.startsWith('right')) {
        swappedKey = ('left' + key.slice(5)) as JointName;
      }
      finalJoints[swappedKey] = {
        x: px * scale,
        y: py * scale,
      };
    } else {
      finalJoints[key] = {
        x: px * scale,
        y: py * scale,
      };
    }
  }

  return finalJoints;
}

/**
 * Calculates world coordinates for a skeleton joint relative to character base position & rotation
 */
export function getJointWorldPos(
  joint: Point2D,
  charX: number,
  charY: number,
  scale: number,
  rotationRad: number
): Point2D {
  const cos = Math.cos(rotationRad);
  const sin = Math.sin(rotationRad);

  const rx = joint.x * cos - joint.y * sin;
  const ry = joint.x * sin + joint.y * cos;

  return {
    x: charX + rx,
    y: charY + ry,
  };
}
