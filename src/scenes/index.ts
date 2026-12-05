import { SceneJSON } from '../core/types';
import { DEMO_1_SCENE } from './demo1';
import { DEMO_2_SCENE } from './demo2';
import { DEMO_3_SCENE } from './demo3';
import { DEMO_4_SCENE } from './demo4';
import { DEMO_5_SCENE } from './demo5';
import {
  SCENE_1_TOWN_JSON,
  SCENE_2_HOUSE_JSON,
  SCENE_3_STATION_JSON,
  SCENE_4_LAB_JSON,
  SCENE_5_HOME_JSON,
  SCENE_6_COURT_JSON,
  IDAHO_SCENES_JSON,
  IDAHO_SCENES_V2,
} from './idahoScenes';
import { HAYOL_SCENES_JSON } from './hayolScenes';

export * from './idahoScenes';
export * from './hayolScenes';

export const DEMO_SCENES: Record<string, SceneJSON> = {
  demo1: DEMO_1_SCENE,
  demo2: DEMO_2_SCENE,
  demo3: DEMO_3_SCENE,
  demo4: DEMO_4_SCENE,
  demo5: DEMO_5_SCENE,

  // 6 ta Idaho Jonli Sahnasi
  scene1_town: SCENE_1_TOWN_JSON,
  scene2_house: SCENE_2_HOUSE_JSON,
  scene3_station: SCENE_3_STATION_JSON,
  scene4_lab: SCENE_4_LAB_JSON,
  scene5_home: SCENE_5_HOME_JSON,
  scene6_court: SCENE_6_COURT_JSON,

  idaho1: SCENE_1_TOWN_JSON,
  idaho2: SCENE_2_HOUSE_JSON,
  idaho3: SCENE_3_STATION_JSON,
  idaho4: SCENE_4_LAB_JSON,
  idaho5: SCENE_5_HOME_JSON,
  idaho6: SCENE_6_COURT_JSON,

  // 22 ta Hayol Jonli Sahnasi va namunalari
  ...HAYOL_SCENES_JSON,
};

export function getDemoScene(id: string): SceneJSON {
  return DEMO_SCENES[id] || DEMO_1_SCENE;
}
