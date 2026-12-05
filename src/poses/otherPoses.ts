import { PoseDefinition } from '../core/types';

export const walkPose: PoseDefinition = {
  name: 'walk',
  description: 'Walking motion',
  getJoints: () => ({
    hip: { x: 0, y: -5 },
    neck: { x: 5, y: -65 },
    head: { x: 8, y: -90 },
    leftShoulder: { x: -18, y: -58 },
    rightShoulder: { x: 22, y: -58 },
    leftElbow: { x: 15, y: -35 },
    leftHand: { x: 30, y: -15 },
    rightElbow: { x: -20, y: -35 },
    rightHand: { x: -35, y: -15 },
    leftKnee: { x: -25, y: 35 },
    leftFoot: { x: -40, y: 80 },
    rightKnee: { x: 25, y: 35 },
    rightFoot: { x: 38, y: 85 },
  }),
};

export const jumpPose: PoseDefinition = {
  name: 'jump',
  description: 'Mid-air jumping pose',
  getJoints: () => ({
    hip: { x: 0, y: -45 },
    neck: { x: 0, y: -105 },
    head: { x: 0, y: -130 },
    leftShoulder: { x: -25, y: -98 },
    rightShoulder: { x: 25, y: -98 },
    leftElbow: { x: -52, y: -130 },
    leftHand: { x: -70, y: -155 },
    rightElbow: { x: 52, y: -130 },
    rightHand: { x: 70, y: -155 },
    leftKnee: { x: -35, y: -10 },
    leftFoot: { x: -25, y: 30 },
    rightKnee: { x: 35, y: -10 },
    rightFoot: { x: 25, y: 30 },
  }),
};

export const sitPose: PoseDefinition = {
  name: 'sit',
  description: 'Seated posture',
  getJoints: () => ({
    hip: { x: 0, y: 25 },
    neck: { x: 0, y: -35 },
    head: { x: 0, y: -60 },
    leftShoulder: { x: -20, y: -30 },
    rightShoulder: { x: 20, y: -30 },
    leftElbow: { x: -25, y: 0 },
    leftHand: { x: 15, y: 15 },
    rightElbow: { x: 25, y: 0 },
    rightHand: { x: 35, y: 15 },
    leftKnee: { x: 45, y: 25 },
    leftFoot: { x: 45, y: 85 },
    rightKnee: { x: 55, y: 25 },
    rightFoot: { x: 55, y: 85 },
  }),
};

export const pointPose: PoseDefinition = {
  name: 'point',
  description: 'Pointing forward with right index finger/arm',
  getJoints: () => ({
    hip: { x: 0, y: 0 },
    neck: { x: 5, y: -65 },
    head: { x: 8, y: -90 },
    leftShoulder: { x: -22, y: -58 },
    rightShoulder: { x: 22, y: -58 },
    leftElbow: { x: -35, y: -25 },
    leftHand: { x: -18, y: -10 },
    rightElbow: { x: 55, y: -58 },
    rightHand: { x: 90, y: -58 },
    leftKnee: { x: -16, y: 45 },
    leftFoot: { x: -20, y: 90 },
    rightKnee: { x: 16, y: 45 },
    rightFoot: { x: 20, y: 90 },
  }),
};

export const angryPose: PoseDefinition = {
  name: 'angry',
  description: 'Aggressive angry stance with clenched fists',
  getJoints: () => ({
    hip: { x: 0, y: 10 },
    neck: { x: 0, y: -50 },
    head: { x: 0, y: -74 },
    leftShoulder: { x: -26, y: -48 },
    rightShoulder: { x: 26, y: -48 },
    leftElbow: { x: -45, y: -25 },
    leftHand: { x: -35, y: -5 },
    rightElbow: { x: 45, y: -25 },
    rightHand: { x: 35, y: -5 },
    leftKnee: { x: -30, y: 50 },
    leftFoot: { x: -40, y: 90 },
    rightKnee: { x: 30, y: 50 },
    rightFoot: { x: 40, y: 90 },
  }),
};

export const happyPose: PoseDefinition = {
  name: 'happy',
  description: 'Joyful happy posture with hands up',
  getJoints: () => ({
    hip: { x: 0, y: -10 },
    neck: { x: 0, y: -70 },
    head: { x: 0, y: -96 },
    leftShoulder: { x: -22, y: -64 },
    rightShoulder: { x: 22, y: -64 },
    leftElbow: { x: -45, y: -90 },
    leftHand: { x: -55, y: -115 },
    rightElbow: { x: 45, y: -90 },
    rightHand: { x: 55, y: -115 },
    leftKnee: { x: -18, y: 40 },
    leftFoot: { x: -24, y: 85 },
    rightKnee: { x: 18, y: 40 },
    rightFoot: { x: 24, y: 85 },
  }),
};
