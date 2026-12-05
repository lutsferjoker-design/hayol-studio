import { SceneJSON } from '../core/types';

export const DEMO_3_SCENE: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'cartoon',
  background: 'battlefield',
  props: [
    {
      id: 'rock-pedestal',
      type: 'rock',
      x: 640,
      y: 530,
      scale: 1.8,
      rotation: 0,
      options: { width: 180, height: 90 },
    },
  ],
  characters: [
    {
      id: 'char-king',
      type: 'king',
      pose: 'holdSpear',
      expression: 'confident',
      x: 640,
      y: 400,
      scale: 1.3,
      rotation: 0,
      detailLevel: 3,
      clothes: 'kingRobe',
      headProp: 'crown',
      prop: 'spear',
    },
  ],
};
