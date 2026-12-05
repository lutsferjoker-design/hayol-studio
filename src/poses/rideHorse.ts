import { PoseDefinition } from '../core/types';

export const rideHorsePose: PoseDefinition = {
  name: 'rideHorse',
  description: 'Seated horseback riding pose with legs spread',
  getJoints: () => ({
    hip: { x: 0, y: -25 },
    neck: { x: 5, y: -85 },
    head: { x: 10, y: -110 },
    leftShoulder: { x: -18, y: -78 },
    rightShoulder: { x: 26, y: -78 },
    // Right hand holding reins or weapon forward
    rightElbow: { x: 50, y: -75 },
    rightHand: { x: 75, y: -85 },
    // Left hand holding reins
    leftElbow: { x: 15, y: -65 },
    leftHand: { x: 35, y: -60 },
    // Legs straddling horse saddle
    leftKnee: { x: -45, y: -5 },
    leftFoot: { x: -55, y: 35 },
    rightKnee: { x: 45, y: -5 },
    rightFoot: { x: 55, y: 35 },
  }),
};
