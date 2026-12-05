// ============================================================================
// HAYOL BARCHA TAYYOR SAHNALAR — 13 TA JONLI DETEKTIV VA ATMOSFERA SAHNASI
// ============================================================================

export * from './car-book';
export * from './clothing-label';
export * from './evidence-desk';
export * from './hidden-pocket';
export * from './hinterkaifeck';
export * from './isdalen';
export * from './left-luggage';
export * from './office';
export * from './pathology';
export * from './poetry-book';
export * from './police';
export * from './somerton-dusk';
export * from './somerton';

import { carBook } from './car-book';
import { clothingLabelOffice } from './clothing-label';
import { evidenceDesk } from './evidence-desk';
import { hiddenPocket } from './hidden-pocket';
import { hinterkaifeckNight } from './hinterkaifeck';
import { isdalenValley } from './isdalen';
import { leftLuggage } from './left-luggage';
import { bobOffice } from './office';
import { pathologyRoom } from './pathology';
import { poetryBook } from './poetry-book';
import { policeOffice } from './police';
import { somertonDusk } from './somerton-dusk';
import { somertonDawn } from './somerton';

export interface HayolBarchaSceneMeta {
  id: string;
  name: string;
  icon: string;
  description: string;
  gradient: string;
  accent: string;
}

export const HAYOL_BARCHA_SCENE_LIST: HayolBarchaSceneMeta[] = [
  {
    id: 'somerton_dawn_01',
    name: '🏖️ S01: Somerton — tongdagi sohil',
    icon: '🏖️',
    description: '1948-yil tongi, jonli to‘lqinlar, suzuvchi bulutlar va shamolli sohil o‘tlari',
    gradient: 'linear-gradient(135deg, #25364b, #617f87)',
    accent: '#e6bca0',
  },
  {
    id: 'hinterkaifeck_night_02',
    name: '❄️ S02: Qorli tungi ferma',
    icon: '❄️',
    description: '1922-yil qorli tun, shamoldagi daraxtlar, suzuvchi tutun va derazadagi siluet',
    gradient: 'linear-gradient(135deg, #0f172a, #334155)',
    accent: '#93c5fd',
  },
  {
    id: 'isdalen_valley_03',
    name: '🌫️ S03: Isdalen vodiysi',
    icon: '🌫️',
    description: '1970-yil sovuq vodiy, jonli tuman, tutun, shamol va ayol silueti',
    gradient: 'linear-gradient(135deg, #1e293b, #475569)',
    accent: '#cbd5e1',
  },
  {
    id: 'bob_office_04',
    name: '🕵️ S04: Bobning detektiv xonasi',
    icon: '🕵️',
    description: 'Yomg‘irli tun, tergov xaritasi, stol lampasi va detektiv Bob',
    gradient: 'linear-gradient(135deg, #1c1917, #44403c)',
    accent: '#f59e0b',
  },
  {
    id: 's05_somerton_dusk',
    name: '🌅 S05: Somerton sohili — kech',
    icon: '🌅',
    description: 'Personajsiz kechki sohil, to‘lqinlar, qirg‘oq ko‘pigi va iliq uy chiroqlari',
    gradient: 'linear-gradient(135deg, #312e81, #9a3412)',
    accent: '#fb923c',
  },
  {
    id: 'police_office_1940s_05',
    name: '🚨 S07: 1940-yillar politsiya idorasi',
    icon: '🚨',
    description: 'Personajsiz jonli xona, osma chiroq, ventilyator, diskli telefon va hujjatlar',
    gradient: 'linear-gradient(135deg, #064e3b, #1e293b)',
    accent: '#34d399',
  },
  {
    id: 's08_evidence_desk',
    name: '🔍 S08: Stol ustidagi dalillar',
    icon: '🔍',
    description: 'Taroq, saqich, sigaret qutisi, lupa va yashil chiroqli tergov stoli',
    gradient: 'linear-gradient(135deg, #14532d, #1e293b)',
    accent: '#4ade80',
  },
  {
    id: 's09_pathology',
    name: '🏥 S09: Patologiya xonasi',
    icon: '🏥',
    description: '1940-yillar tibbiy xonasi, jarrohlik chirog‘i, po‘lat stol va anatomik jadval',
    gradient: 'linear-gradient(135deg, #0f172a, #164e63)',
    accent: '#38bdf8',
  },
  {
    id: 's10_left_luggage',
    name: '🧳 S10: Bekatdagi omonat xonasi',
    icon: '🧳',
    description: 'Ochiq chamadon, ip, asboblar va 1940-yillar yuk javonlari',
    gradient: 'linear-gradient(135deg, #451a03, #292524)',
    accent: '#fbbf24',
  },
  {
    id: 's11_clothing_label',
    name: '🏷️ S11: Kiyim yorlig‘i va ro‘yxat',
    icon: '🏷️',
    description: 'Politsiya xonasi, bo‘sh kiyim yorlig‘i va yaqin plandagi tekshiruv ro‘yxati',
    gradient: 'linear-gradient(135deg, #1e293b, #3f3f46)',
    accent: '#a1a1aa',
  },
  {
    id: 's12_hidden_pocket',
    name: '🔎 S12: Yashirin cho‘ntak va qog‘oz',
    icon: '🔎',
    description: 'Patologiya stolida ochilgan shim cho‘ntagi va yirtilgan qog‘oz parchasi',
    gradient: 'linear-gradient(135deg, #18181b, #334155)',
    accent: '#f87171',
  },
  {
    id: 's13_poetry_book',
    name: '📖 S13: Qorong‘i stol va ochiq kitob',
    icon: '📖',
    description: 'Iliq tebranuvchi chiroq, suzuvchi chang, yirtilgan qog‘oz va ochiq qizil kitob',
    gradient: 'linear-gradient(135deg, #450a0a, #1c1917)',
    accent: '#ef4444',
  },
  {
    id: 's14_car_book',
    name: '🚗 S14: Mashinadagi kitob',
    icon: '🚗',
    description: 'Tungi yo‘l, siljuvchi ko‘cha chiroqlari, charm o‘rindiq va yopiq qizil kitob',
    gradient: 'linear-gradient(135deg, #09090b, #1e1b4b)',
    accent: '#818cf8',
  },
];

export const HAYOL_BARCHA_SCENE_RENDERERS: Record<string, () => string> = {
  somerton_dawn_01: () => somertonDawn('scene'),
  hinterkaifeck_night_02: () => hinterkaifeckNight('scene'),
  isdalen_valley_03: () => isdalenValley('scene'),
  bob_office_04: () => bobOffice('scene'),
  s05_somerton_dusk: () => somertonDusk('scene'),
  police_office_1940s_05: () => policeOffice('scene'),
  s08_evidence_desk: () => evidenceDesk('scene'),
  s09_pathology: () => pathologyRoom('scene'),
  s10_left_luggage: () => leftLuggage('scene'),
  s11_clothing_label: () => clothingLabelOffice('scene'),
  s12_hidden_pocket: () => hiddenPocket('scene'),
  s13_poetry_book: () => poetryBook('scene'),
  s14_car_book: () => carBook('scene'),
};
