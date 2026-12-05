import { PoseDefinition } from '../core/types';

export const standPose: PoseDefinition = {
  name: 'stand',
  description: 'Natural standing idle pose',
  getJoints: () => ({
    hip: { x: 0, y: 0 },
    neck: { x: 0, y: -65 },
    head: { x: 0, y: -90 },
    leftShoulder: { x: -22, y: -58 },
    rightShoulder: { x: 22, y: -58 },
    leftElbow: { x: -35, y: -25 },
    rightElbow: { x: 35, y: -25 },
    leftHand: { x: -42, y: 10 },
    rightHand: { x: 42, y: 10 },
    leftKnee: { x: -16, y: 45 },
    rightKnee: { x: 16, y: 45 },
    leftFoot: { x: -20, y: 90 },
    rightFoot: { x: 20, y: 90 },
  }),
};
