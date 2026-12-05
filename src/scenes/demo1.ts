import { SceneJSON } from '../core/types';

export const DEMO_1_SCENE: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'grassField',
  characters: [
    {
      id: 'char-1',
      type: 'basic',
      pose: 'wave',
      expression: 'happy',
      x: 640,
      y: 450,
      scale: 1.4,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};
