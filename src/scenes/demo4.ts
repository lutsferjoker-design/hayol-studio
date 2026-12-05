import { SceneJSON } from '../core/types';

export const DEMO_4_SCENE: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'cartoon',
  background: 'mountains',
  props: [
    {
      id: 'war-horse',
      type: 'horse',
      x: 600,
      y: 470,
      scale: 1.4,
      rotation: 0,
      options: { color: '#854d0e', maneColor: '#451a03' },
    },
  ],
  characters: [
    {
      id: 'char-warrior',
      type: 'warrior',
      pose: 'rideHorse',
      expression: 'confident',
      x: 600,
      y: 410,
      scale: 1.25,
      rotation: 0,
      detailLevel: 4,
      clothes: 'armor',
      headProp: 'helmet',
      prop: 'sword',
    },
  ],
};
