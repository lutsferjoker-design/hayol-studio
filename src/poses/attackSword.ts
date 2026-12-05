import { PoseDefinition } from '../core/types';

export const attackSwordPose: PoseDefinition = {
  name: 'attackSword',
  description: 'Sword attack thrust / strike pose',
  getJoints: () => ({
    hip: { x: -10, y: 10 },
    neck: { x: 15, y: -55 },
    head: { x: 25, y: -80 },
    leftShoulder: { x: -15, y: -50 },
    rightShoulder: { x: 30, y: -52 },
    // Sword arm thrusting forward
    rightElbow: { x: 65, y: -55 },
    rightHand: { x: 100, y: -55 },
    // Off arm back for balance
    leftElbow: { x: -45, y: -30 },
    leftHand: { x: -65, y: -10 },
    // Deep forward lunge stance
    leftKnee: { x: -50, y: 40 },
    leftFoot: { x: -75, y: 85 },
    rightKnee: { x: 40, y: 35 },
    rightFoot: { x: 65, y: 85 },
  }),
};
