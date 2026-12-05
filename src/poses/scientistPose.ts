import { PoseDefinition } from '../core/types';

export const scientistPose: PoseDefinition = {
  name: 'scientistPose',
  description: 'Scientist pose holding flask and examining result',
  getJoints: () => ({
    hip: { x: 0, y: 0 },
    neck: { x: 5, y: -65 },
    head: { x: 8, y: -90 },
    leftShoulder: { x: -22, y: -58 },
    rightShoulder: { x: 22, y: -58 },
    // Right arm holding flask up high inspecting it
    rightElbow: { x: 45, y: -65 },
    rightHand: { x: 55, y: -85 },
    // Left arm holding test tube or pointing
    leftElbow: { x: -35, y: -45 },
    leftHand: { x: -45, y: -60 },
    // Steady laboratory stance
    leftKnee: { x: -16, y: 45 },
    leftFoot: { x: -22, y: 90 },
    rightKnee: { x: 16, y: 45 },
    rightFoot: { x: 22, y: 90 },
  }),
};
