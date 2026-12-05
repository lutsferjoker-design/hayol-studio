// ============================================================================
// IDAHO HIKOYASI — 6 TA JONLI SAHNA (SCENE DEFINITIONS)
// Har bir sahna o'zining to'liq jonli foniga va mos personajlariga ega
// ============================================================================

import { SceneV2 } from '../scene/sceneSchema';
import { SceneJSON } from '../core/types';

// ── 1. MOSKVA SHAHARCHASI (TUN) ─────────────────────────────────────────────
export const SCENE_1_TOWN_V2: SceneV2 = {
  version: 2,
  canvas: { width: 1280, height: 720 },
  style: 'clean',
  background: { asset: 'town' },
  groups: [],
  objects: [
    {
      id: 'sg-1',
      asset: 'student_girl',
      assetType: 'character',
      x: 520,
      y: 500,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      pose: 'walk',
      expression: 'happy',
      label: 'Talaba Qiz 1 (Och soch)',
    },
    {
      id: 'sguy-1',
      asset: 'student_guy',
      assetType: 'character',
      x: 740,
      y: 500,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      flipX: true,
      pose: 'wave',
      expression: 'happy',
      label: 'Talaba Yigit (Univ)',
    },
  ],
};

export const SCENE_1_TOWN_JSON: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'town',
  characters: [
    {
      id: 'sg-1',
      type: 'student_girl',
      pose: 'walk',
      expression: 'happy',
      x: 520,
      y: 500,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
    {
      id: 'sguy-1',
      type: 'student_guy',
      pose: 'wave',
      expression: 'happy',
      x: 740,
      y: 500,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};

// ── 2. IJARA UY (TUN / TONG) ────────────────────────────────────────────────
export const SCENE_2_HOUSE_V2: SceneV2 = {
  version: 2,
  canvas: { width: 1280, height: 720 },
  style: 'clean',
  background: { asset: 'house' },
  groups: [],
  objects: [
    {
      id: 'sg2-1',
      asset: 'student_girl_2',
      assetType: 'character',
      x: 620,
      y: 510,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      pose: 'study',
      expression: 'happy',
      label: 'Talaba Qiz 2 (Yashil sviter)',
    },
  ],
};

export const SCENE_2_HOUSE_JSON: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'house',
  characters: [
    {
      id: 'sg2-1',
      type: 'student_girl_2',
      pose: 'study',
      expression: 'happy',
      x: 620,
      y: 510,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};

// ── 3. POLITSIYA BO'LIMI (TERGOV DOSKASI) ────────────────────────────────────
export const SCENE_3_STATION_V2: SceneV2 = {
  version: 2,
  canvas: { width: 1280, height: 720 },
  style: 'clean',
  background: { asset: 'station' },
  groups: [],
  objects: [
    {
      id: 'cop-1',
      asset: 'police_officer',
      assetType: 'character',
      x: 480,
      y: 500,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      pose: 'think',
      expression: 'confident',
      label: 'Politsiya Tergovchisi',
    },
    {
      id: 'det-1',
      asset: 'noir_detective',
      assetType: 'character',
      x: 800,
      y: 500,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      flipX: true,
      pose: 'stand',
      expression: 'confident',
      label: 'Detektiv',
    },
  ],
};

export const SCENE_3_STATION_JSON: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'station',
  characters: [
    {
      id: 'cop-1',
      type: 'police_officer',
      pose: 'think',
      expression: 'confident',
      x: 480,
      y: 500,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
    {
      id: 'det-1',
      type: 'noir_detective',
      pose: 'stand',
      expression: 'confident',
      x: 800,
      y: 500,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};

// ── 4. DNK LABORATORIYASI (OILA DARAXTI) ─────────────────────────────────────
export const SCENE_4_LAB_V2: SceneV2 = {
  version: 2,
  canvas: { width: 1280, height: 720 },
  style: 'clean',
  background: { asset: 'lab' },
  groups: [],
  objects: [
    {
      id: 'sci-1',
      asset: 'scientist',
      assetType: 'character',
      x: 640,
      y: 500,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      pose: 'stand',
      expression: 'confident',
      label: 'Genetik Olim',
    },
  ],
};

export const SCENE_4_LAB_JSON: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'lab',
  characters: [
    {
      id: 'sci-1',
      type: 'scientist',
      pose: 'stand',
      expression: 'confident',
      x: 640,
      y: 500,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};

// ── 5. OTA-ONA UYI (PENSILVANIYA, TONG) ──────────────────────────────────────
export const SCENE_5_HOME_V2: SceneV2 = {
  version: 2,
  canvas: { width: 1280, height: 720 },
  style: 'clean',
  background: { asset: 'home' },
  groups: [],
  objects: [
    {
      id: 'sg3-1',
      asset: 'student_girl_3',
      assetType: 'character',
      x: 610,
      y: 500,
      scale: 1.0,
      rotation: 0,
      depth: 'foreground',
      pose: 'think',
      expression: 'happy',
      label: 'Talaba Qiz 3 (Ko‘k kurtka)',
    },
  ],
};

export const SCENE_5_HOME_JSON: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'home',
  characters: [
    {
      id: 'sg3-1',
      type: 'student_girl_3',
      pose: 'think',
      expression: 'happy',
      x: 610,
      y: 500,
      scale: 1.0,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};

// ── 6. SUD ZALI (YAKUN) ─────────────────────────────────────────────────────
export const SCENE_6_COURT_V2: SceneV2 = {
  version: 2,
  canvas: { width: 1280, height: 720 },
  style: 'clean',
  background: { asset: 'court' },
  groups: [],
  objects: [
    {
      id: 'judge-1',
      asset: 'king',
      assetType: 'character',
      x: 640,
      y: 480,
      scale: 1.1,
      rotation: 0,
      depth: 'foreground',
      pose: 'stand',
      expression: 'confident',
      label: 'Sudya',
    },
    {
      id: 'sguy-court',
      asset: 'student_guy',
      assetType: 'character',
      x: 380,
      y: 510,
      scale: 0.95,
      rotation: 0,
      depth: 'foreground',
      pose: 'stand',
      expression: 'neutral',
      label: 'Talaba Yigit',
    },
    {
      id: 'sg-court',
      asset: 'student_girl',
      assetType: 'character',
      x: 900,
      y: 510,
      scale: 0.95,
      rotation: 0,
      depth: 'foreground',
      flipX: true,
      pose: 'stand',
      expression: 'happy',
      label: 'Talaba Qiz',
    },
  ],
};

export const SCENE_6_COURT_JSON: SceneJSON = {
  width: 1280,
  height: 720,
  style: 'clean',
  background: 'court',
  characters: [
    {
      id: 'judge-1',
      type: 'king',
      pose: 'stand',
      expression: 'confident',
      x: 640,
      y: 480,
      scale: 1.1,
      rotation: 0,
      detailLevel: 1,
    },
    {
      id: 'sguy-court',
      type: 'student_guy',
      pose: 'stand',
      expression: 'neutral',
      x: 380,
      y: 510,
      scale: 0.95,
      rotation: 0,
      detailLevel: 1,
    },
    {
      id: 'sg-court',
      type: 'student_girl',
      pose: 'stand',
      expression: 'happy',
      x: 900,
      y: 510,
      scale: 0.95,
      rotation: 0,
      detailLevel: 1,
    },
  ],
};

export const IDAHO_SCENES_V2: Record<string, SceneV2> = {
  scene1_town: SCENE_1_TOWN_V2,
  scene2_house: SCENE_2_HOUSE_V2,
  scene3_station: SCENE_3_STATION_V2,
  scene4_lab: SCENE_4_LAB_V2,
  scene5_home: SCENE_5_HOME_V2,
  scene6_court: SCENE_6_COURT_V2,
};

export const IDAHO_SCENES_JSON: Record<string, SceneJSON> = {
  scene1_town: SCENE_1_TOWN_JSON,
  scene2_house: SCENE_2_HOUSE_JSON,
  scene3_station: SCENE_3_STATION_JSON,
  scene4_lab: SCENE_4_LAB_JSON,
  scene5_home: SCENE_5_HOME_JSON,
  scene6_court: SCENE_6_COURT_JSON,
};
