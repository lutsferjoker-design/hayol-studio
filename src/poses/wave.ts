import { PoseDefinition } from '../core/types';

export const wavePose: PoseDefinition = {
  name: 'wave',
  description: 'Waving right hand cheerfully',
  getJoints: () => ({
    hip: { x: 0, y: 0 },
    neck: { x: 0, y: -65 },
    head: { x: 4, y: -90 },
    leftShoulder: { x: -22, y: -58 },
    rightShoulder: { x: 22, y: -58 },
    leftElbow: { x: -35, y: -25 },
    leftHand: { x: -40, y: 8 },
    // Right arm waving high
    rightElbow: { x: 45, y: -80 },
    rightHand: { x: 60, y: -110 },
    leftKnee: { x: -16, y: 45 },
    rightKnee: { x: 16, y: 45 },
    leftFoot: { x: -20, y: 90 },
    rightFoot: { x: 20, y: 90 },
  }),
};

export const runPose: PoseDefinition = {
  name: 'run',
  description: 'Running with wide stride and bent limbs',
  getJoints: () => ({
    hip: { x: 0, y: -10 },
    neck: { x: 15, y: -70 },
    head: { x: 25, y: -92 },
    leftShoulder: { x: -10, y: -62 },
    rightShoulder: { x: 30, y: -62 },
    // Arms bent in running stride
    leftElbow: { x: 20, y: -45 },
    leftHand: { x: 45, y: -40 },
    rightElbow: { x: -15, y: -45 },
    rightHand: { x: -38, y: -25 },
    // Stride legs
    leftKnee: { x: 35, y: 25 },
    leftFoot: { x: 60, y: 70 },
    rightKnee: { x: -40, y: 20 },
    rightFoot: { x: -45, y: 75 },
  }),
};

export const scaredPose: PoseDefinition = {
  name: 'scared',
  description: 'Scared pose with knees inward and hands raised to face',
  getJoints: () => ({
    hip: { x: 0, y: 15 },
    neck: { x: -5, y: -45 },
    head: { x: -10, y: -72 },
    leftShoulder: { x: -20, y: -42 },
    rightShoulder: { x: 18, y: -42 },
    // Hands near face in terror
    leftElbow: { x: -30, y: -60 },
    leftHand: { x: -15, y: -75 },
    rightElbow: { x: 25, y: -60 },
    rightHand: { x: 10, y: -75 },
    // Knock-kneed stance
    leftKnee: { x: -5, y: 55 },
    leftFoot: { x: -30, y: 85 },
    rightKnee: { x: 5, y: 55 },
    rightFoot: { x: 30, y: 85 },
  }),
};

export const celebratePose: PoseDefinition = {
  name: 'celebrate',
  description: 'Victory celebration pose with both arms high',
  getJoints: () => ({
    hip: { x: 0, y: -15 },
    neck: { x: 0, y: -75 },
    head: { x: 0, y: -102 },
    leftShoulder: { x: -24, y: -70 },
    rightShoulder: { x: 24, y: -70 },
    // Both arms up high in V shape
    leftElbow: { x: -50, y: -105 },
    leftHand: { x: -65, y: -135 },
    rightElbow: { x: 50, y: -105 },
    rightHand: { x: 65, y: -135 },
    // Energetic stance
    leftKnee: { x: -25, y: 35 },
    leftFoot: { x: -35, y: 80 },
    rightKnee: { x: 25, y: 35 },
    rightFoot: { x: 35, y: 80 },
  }),
};
