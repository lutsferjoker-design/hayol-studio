import { PoseDefinition } from '../core/types';

export const holdSpearPose: PoseDefinition = {
  name: 'holdSpear',
  description: 'Heroic stance holding vertical spear upright',
  getJoints: () => ({
    hip: { x: 0, y: -5 },
    neck: { x: 0, y: -68 },
    head: { x: 0, y: -94 },
    leftShoulder: { x: -22, y: -60 },
    rightShoulder: { x: 22, y: -60 },
    // Left hand on waist
    leftElbow: { x: -38, y: -30 },
    leftHand: { x: -22, y: -5 },
    // Right arm firmly holding upright spear
    rightElbow: { x: 45, y: -45 },
    rightHand: { x: 48, y: -75 },
    // Regal stance
    leftKnee: { x: -20, y: 40 },
    leftFoot: { x: -28, y: 88 },
    rightKnee: { x: 20, y: 40 },
    rightFoot: { x: 28, y: 88 },
  }),
};
