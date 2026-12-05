// ============================================================================
// HAYOL STUDIO — 22 TA JONLI SAHNA VA 2 TA PERSONAJ TO'LIQ SAHNALARI
// ============================================================================

import { SceneJSON } from '../core/types';
import { SceneV2 } from '../scene/sceneSchema';

export const HAYOL_SCENES_DEF = [
  { id: 'city_bus_stop', name: 'Quyoshli shahar bekati', bg: 'city_bus_stop' },
  { id: 'rainy_bus_stop', name: 'Yomg‘irli tungi bekat', bg: 'rainy_bus_stop' },
  { id: 'village_bus_stop', name: 'Kuzgi qishloq bekati', bg: 'village_bus_stop' },
  { id: 'body_under_oak', name: 'Keksa daraxt tagidagi murda', bg: 'body_under_oak' },
  { id: 'body_under_pine', name: 'Archa tagidagi murda', bg: 'body_under_pine' },
  { id: 'zombie_city', name: 'Shaharda zombi hujumi', bg: 'zombie_city' },
  { id: 'zombie_warehouse', name: 'Ombordagi to‘qnashuv', bg: 'zombie_warehouse' },
  { id: 'crime_alley', name: 'Tor ko‘chadagi jinoyat', bg: 'crime_alley' },
  { id: 'crime_courtyard', name: 'Hovlidagi jinoyat joyi', bg: 'crime_courtyard' },
  { id: 'crime_forest_road', name: 'O‘rmon yo‘lidagi hodisa', bg: 'crime_forest_road' },
  { id: 'sunlit_forest', name: 'Quyoshli yashil o‘rmon', bg: 'sunlit_forest' },
  { id: 'moonlit_forest', name: 'Tumanli tungi o‘rmon', bg: 'moonlit_forest' },
  { id: 'desert_railway', name: 'Sahrodagi temiryo‘l', bg: 'desert_railway' },
  { id: 'rainy_old_street', name: 'Yomg‘irli eski ko‘cha', bg: 'rainy_old_street' },
  { id: 'autumn_lake', name: 'Kuzgi ko‘l', bg: 'autumn_lake' },
  { id: 'space_observatory', name: 'Kosmik observatoriya', bg: 'space_observatory' },
  { id: 'uzbek_bazaar_day', name: 'Kunduzgi o‘zbek bozori', bg: 'uzbek_bazaar_day' },
  { id: 'uzbek_bazaar_evening', name: 'Kechki o‘zbek bozori', bg: 'uzbek_bazaar_evening' },
  { id: 'spring_garden', name: 'Bahorgi bog‘', bg: 'spring_garden' },
  { id: 'moon_harbor', name: 'Tungi port', bg: 'moon_harbor' },
  { id: 'old_library', name: 'Qadimiy kutubxona', bg: 'old_library' },
  { id: 'crystal_cave', name: 'Billur g‘or', bg: 'crystal_cave' },
  // Hayol Barcha — 13 ta tayyor detektiv sahnasi
  { id: 'somerton_dawn_01', name: 'Somerton — tongdagi sohil', bg: 'somerton_dawn_01' },
  { id: 'hinterkaifeck_night_02', name: 'Qorli tungi ferma', bg: 'hinterkaifeck_night_02' },
  { id: 'isdalen_valley_03', name: 'Isdalen vodiysi', bg: 'isdalen_valley_03' },
  { id: 'bob_office_04', name: 'Bobning detektiv xonasi', bg: 'bob_office_04' },
  { id: 's05_somerton_dusk', name: 'Somerton sohili — kech', bg: 's05_somerton_dusk' },
  { id: 'police_office_1940s_05', name: '1940-yillar politsiya idorasi', bg: 'police_office_1940s_05' },
  { id: 's08_evidence_desk', name: 'Stol ustidagi dalillar', bg: 's08_evidence_desk' },
  { id: 's09_pathology', name: 'Patologiya xonasi', bg: 's09_pathology' },
  { id: 's10_left_luggage', name: 'Bekatdagi omonat xonasi', bg: 's10_left_luggage' },
  { id: 's11_clothing_label', name: 'Kiyim yorlig‘i va ro‘yxat', bg: 's11_clothing_label' },
  { id: 's12_hidden_pocket', name: 'Yashirin cho‘ntak va qog‘oz', bg: 's12_hidden_pocket' },
  { id: 's13_poetry_book', name: 'Qorong‘i stol va ochiq kitob', bg: 's13_poetry_book' },
  { id: 's14_car_book', name: 'Mashinadagi kitob', bg: 's14_car_book' },
];

export const HAYOL_SCENES_JSON: Record<string, SceneJSON> = {};
export const HAYOL_SCENES_V2: Record<string, SceneV2> = {};

for (const def of HAYOL_SCENES_DEF) {
  HAYOL_SCENES_JSON[def.id] = {
    width: 1280,
    height: 720,
    style: 'cartoon',
    background: def.bg,
    characters: [],
  };

  HAYOL_SCENES_V2[def.id] = {
    version: 2,
    canvas: { width: 1280, height: 720 },
    style: 'cartoon',
    background: { asset: def.bg },
    objects: [],
    groups: [],
    resolutionSummary: { matched: [], fallback: [], generated: [], missing: [] },
  };
}

// 2 ta personajli namuna sahnalari
HAYOL_SCENES_JSON['hayol_centaur'] = {
  width: 1280,
  height: 720,
  style: 'cartoon',
  background: 'sunlit_forest',
  characters: [
    {
      id: 'centaur-1',
      type: 'centaur_guardian',
      pose: 'stand',
      expression: 'confident',
      x: 640,
      y: 420,
      scale: 1.0,
      rotation: 0,
      detailLevel: 5,
    },
  ],
};

HAYOL_SCENES_JSON['hayol_orc'] = {
  width: 1280,
  height: 720,
  style: 'cartoon',
  background: 'crime_forest_road',
  characters: [
    {
      id: 'orc-1',
      type: 'orc_warrior',
      pose: 'stand',
      expression: 'angry',
      x: 640,
      y: 420,
      scale: 1.0,
      rotation: 0,
      detailLevel: 5,
    },
  ],
};
