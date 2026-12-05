// ============================================================================
// POSE INSPECTOR & SKELETAL RIG CONTROLLER
// Live slider-based skeletal posing & animated motion loops
// Supports Zombie (Articulated Jaw, Claws, Wrists, Torso, Limbs),
// Sherlock Holmes (Magnifying glass, Cape, Pipe) & Knight Warrior.
// ============================================================================

import { SceneState } from '../core/tweenEngine';
import { RigCharacterType, getCharacterPresetPoses } from '../characters/characterPoseRegistry';

export interface SliderJointConfig {
  key: string;
  label: string;
  min: number;
  max: number;
}

export const ZOMBIE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '💀 Bosh burilishi', min: -50, max: 50 },
  { key: 'mouth', label: '🦷 Jag‘ ochilishi / Bo‘kirish', min: 0, max: 35 },
  { key: 'torso', label: '🧟 Egri Gavda (Tana)', min: -55, max: 55 },
  { key: 'armL', label: '💪 Chap Yelka', min: -160, max: 80 },
  { key: 'forearmL', label: '🦾 Chap Tirsak & Bilak', min: -130, max: 60 },
  { key: 'wristL', label: '🩸 Chap Kaft & Tirnoq', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -160, max: 80 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak & Bilak', min: -130, max: 60 },
  { key: 'wristR', label: '🩸 O‘ng Kaft & Tirnoq', min: -60, max: 60 },
  { key: 'legL', label: '🦵 Chap Son / Bo‘ksa', min: -90, max: 90 },
  { key: 'shinL', label: '🦿 Chap Tizza (Sudralish)', min: -20, max: 110 },
  { key: 'legR', label: '🦵 O‘ng Son / Bo‘ksa', min: -90, max: 90 },
  { key: 'shinR', label: '🦿 O‘ng Tizza (Sudralish)', min: -20, max: 110 },
];

export const DEAD_ELDER_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '💀 Bosh egilishi & Murda yuzi', min: -50, max: 50 },
  { key: 'mouth', label: '🦷 Jag‘ osilishi / Nola', min: 0, max: 35 },
  { key: 'torso', label: '🧟 Bukur Tana & Qovurg‘a', min: -55, max: 90 },
  { key: 'armL', label: '💪 Chap Yelka', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'wristL', label: '🖐️ Chap Suyakdor Kaft', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -160, max: 90 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'wristR', label: '🖐️ O‘ng Kaft (Hassa)', min: -60, max: 60 },
  { key: 'sword', label: '🪵 Egri Hassa Burchagi', min: -90, max: 90 },
  { key: 'legL', label: '🦵 Chap Oyoq / Bo‘ksa', min: -90, max: 90 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 110 },
  { key: 'legR', label: '🦵 O‘ng Oyoq / Bo‘ksa', min: -90, max: 90 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 110 },
];

export const GRANDPA_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👴 Bosh & Chust Do‘ppisi', min: -40, max: 40 },
  { key: 'mouth', label: '💬 Jag‘ / Tabassum & Gap', min: 0, max: 35 },
  { key: 'torso', label: '👘 Baxmal Chapan & Qiyiqcha', min: -40, max: 50 },
  { key: 'armL', label: '💪 Chap Yelka', min: -160, max: 90 },
  { key: 'forearmL', label: '🍵 Chap Tirsak & Piyola', min: -130, max: 60 },
  { key: 'wristL', label: '☕ Chap Kaft & Choy', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -160, max: 90 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'wristR', label: '🖐️ O‘ng Kaft & Hassa', min: -60, max: 60 },
  { key: 'sword', label: '🪵 Yong‘oq Hassa Burchagi', min: -90, max: 90 },
  { key: 'legL', label: '🦵 Chap Oyoq / Ishton', min: -80, max: 80 },
  { key: 'shinL', label: '🥾 Chap Tizza & Mahsi', min: -20, max: 100 },
  { key: 'legR', label: '🦵 O‘ng Oyoq / Ishton', min: -80, max: 80 },
  { key: 'shinR', label: '🥾 O‘ng Tizza & Mahsi', min: -20, max: 100 },
];

export const GRANDMA_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👵 Bosh & Oq Shoyi Ro‘mol', min: -40, max: 40 },
  { key: 'mouth', label: '💬 Jag‘ / Mehrli So‘z & Tabassum', min: 0, max: 35 },
  { key: 'torso', label: '🎽 Zardo‘zi Baxmal Nimcha & Ko‘ylak', min: -40, max: 50 },
  { key: 'armL', label: '💪 Chap Yelka', min: -160, max: 90 },
  { key: 'forearmL', label: '🧣 Chap Tirsak & Dastro‘mol', min: -130, max: 60 },
  { key: 'wristL', label: '🖐️ Chap Kaft & Oq Ro‘molcha', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -160, max: 90 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'wristR', label: '🖐️ O‘ng Kaft & Hassa', min: -60, max: 60 },
  { key: 'sword', label: '🪵 Yong‘oq Hassa Burchagi', min: -90, max: 90 },
  { key: 'legL', label: '🦵 Chap Oyoq / Loziq', min: -80, max: 80 },
  { key: 'shinL', label: '🥿 Chap Tizza & Baxmal Kovush', min: -20, max: 100 },
  { key: 'legR', label: '🦵 O‘ng Oyoq / Loziq', min: -80, max: 80 },
  { key: 'shinR', label: '🥿 O‘ng Tizza & Baxmal Kovush', min: -20, max: 100 },
];

export const SHERLOCK_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🕵️ Bosh & Dilstalker Shlyapa', min: -40, max: 40 },
  { key: 'jaw', label: '🗣️ Jag‘ & Nutq (Deduksiya)', min: 0, max: 35 },
  { key: 'torso', label: '🧥 Tvidd Kostyum & Jilet', min: -45, max: 45 },
  { key: 'cape', label: '🧥 Inverness Plash Mantiyasi', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Yelka & Qo‘l', min: -160, max: 90 },
  { key: 'forearmL', label: '📓 Chap Tirsak & Qayd Daftari', min: -140, max: 60 },
  { key: 'armR', label: '🔍 O‘ng Yelka & Qo‘l', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak (Bilak)', min: -170, max: 60 },
  { key: 'sword', label: '🔍 Lupa / Trubka Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq & Ingliz Shimi', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza & Oksford Etik', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq & Ingliz Shimi', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza & Oksford Etik', min: -20, max: 90 },
];

export const INVESTIGATION_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🕵️ Bosh & Nigoh', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Jag‘ & Og‘iz (Lip-Sync)', min: 0, max: 30 },
  { key: 'torso', label: '🧥 Gavda & Kostyum', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'wristL', label: '🖐️ Chap Kaft', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'wristR', label: '🖐️ O‘ng Kaft', min: -60, max: 60 },
  { key: 'legL', label: '🦵 Chap Son / Bo‘ksa', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Son / Bo‘ksa', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const STUDENT_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🎓 Bosh & Qiyofa', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Jag‘ & Og‘iz (Lip-Sync)', min: 0, max: 30 },
  { key: 'torso', label: '👕 Gavda & Xudi / Sviter', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'wristL', label: '🖐️ Chap Kaft', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'wristR', label: '🖐️ O‘ng Kaft', min: -60, max: 60 },
  { key: 'legL', label: '👖 Chap Oyoq / Jinsi', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza & Krossovka', min: -20, max: 90 },
  { key: 'legR', label: '👖 O‘ng Oyoq / Jinsi', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza & Krossovka', min: -20, max: 90 },
];

export const WARRIOR_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🛡️ Bosh (Head)', min: -40, max: 40 },
  { key: 'torso', label: '🛡️ Tana (Torso)', min: -45, max: 45 },
  { key: 'cape', label: 'Plash (Cape)', min: -70, max: 70 },
  { key: 'armL', label: 'Chap Yelka', min: -140, max: 90 },
  { key: 'forearmL', label: 'Chap Tirsak / Qalqon', min: -120, max: 60 },
  { key: 'armR', label: 'O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: 'O‘ng Tirsak / Qilich', min: -120, max: 60 },
  { key: 'sword', label: 'Qilich burchagi', min: -60, max: 140 },
  { key: 'legL', label: 'Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: 'Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: 'O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: 'O‘ng Tizza', min: -20, max: 90 },
];

export const PIRATE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🏴‍☠️ Bosh & Shlyapa', min: -40, max: 40 },
  { key: 'torso', label: '🧥 Gavda & Kamzul', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka (Qilich)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak (Bilak)', min: -120, max: 60 },
  { key: 'sword', label: '⚔️ Qilich (Cutlass)', min: -60, max: 140 },
  { key: 'legL', label: '🦵 Chap Oyoq & Etik', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq & Etik', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const CHEF_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👨‍🍳 Bosh & Qalpoq', min: -40, max: 40 },
  { key: 'torso', label: '👔 Gavda & Fartuk', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak & Kapgir', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🍳 Qovurish tovasi', min: -60, max: 140 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SOLDIER_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🪖 Bosh & Kaska', min: -40, max: 40 },
  { key: 'torso', label: '🦺 Gavda & Zirh', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka (Ratsiya)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🔫 M4 Avtomat nishoni', min: -60, max: 140 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SCIENTIST_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🔬 Bosh & Ko‘zoynak', min: -40, max: 40 },
  { key: 'torso', label: '🥼 Gavda & Xalat', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka (Kolba)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka (Lupa)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🔍 Lupa burchagi', min: -60, max: 140 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const TAXI_DRIVER_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🚕 Bosh & Kepka', min: -40, max: 40 },
  { key: 'torso', label: '🧥 Gavda & Kurtka', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka (Kofe)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🔑 Mashina Kaliti', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const DAYDI_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🧢 Bosh & Shapka', min: -40, max: 40 },
  { key: 'torso', label: '🧥 Gavda & Palto', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Yelka (Krujka)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🪵 Hassa & Tugun', min: -90, max: 140 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const NOIR_DETECTIVE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🕵️ Bosh & Fedora', min: -40, max: 40 },
  { key: 'torso', label: '🧥 Gavda & Plash', min: -45, max: 45 },
  { key: 'armL', label: '📁 Chap Yelka (Papka)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🛡️ Oltin Nishon', min: -120, max: 120 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const POLICE_OFFICER_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👮 Bosh & Furajka', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Jag‘ / Buyruq berish', min: 0, max: 25 },
  { key: 'torso', label: '👔 Forma & Kamar', min: -45, max: 45 },
  { key: 'armL', label: '🔗 Chap Qo‘l (Kishanlar)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🦯 Politsiya Dubinkasi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const TRUMP_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👱‍♂️ Bosh & Soch', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Jag‘ / Nutq so‘zlash', min: 0, max: 25 },
  { key: 'torso', label: '👔 Kostyum & Qizil galstuk', min: -45, max: 45 },
  { key: 'armL', label: '📁 Chap Qo‘l (Farmon)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🖋️ Oltin Qalam / Bosh barmoq', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const TOXIC_ZOMBIE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '☣️ Zaharli Bosh & Gaz niqobi', min: -50, max: 50 },
  { key: 'mouth', label: '🦷 Jag‘ ochilishi / Zahar oqishi', min: 0, max: 35 },
  { key: 'torso', label: '☢️ Radiatsion Gavda (Tana)', min: -55, max: 55 },
  { key: 'armL', label: '💪 Chap Yelka', min: -160, max: 80 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'wristL', label: '🩸 Ulkan Mutatsiya Changali', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -160, max: 80 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🧪 Kimyoviy Kolba Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -90, max: 90 },
  { key: 'shinL', label: '🦿 Chap Tizza (Sudralish)', min: -20, max: 110 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -90, max: 90 },
  { key: 'shinR', label: '🦿 O‘ng Tizza (Sudralish)', min: -20, max: 110 },
];

export const FROST_ZOMBIE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '❄️ Muzlagan Bosh & Shoxlar', min: -50, max: 50 },
  { key: 'mouth', label: '🦷 Qirovli Jag‘ / Qor faryodi', min: 0, max: 35 },
  { key: 'torso', label: '🧊 Muz Yurakli Gavda', min: -55, max: 55 },
  { key: 'armL', label: '💪 Chap Yelka', min: -160, max: 80 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'wristL', label: '❄️ Muz Tirnoqlar', min: -60, max: 60 },
  { key: 'armR', label: '💪 O‘ng Yelka', min: -160, max: 80 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🗡️ Muz Nayzasi / Tayoq', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -90, max: 90 },
  { key: 'shinL', label: '🦿 Chap Tizza (Muz qadami)', min: -20, max: 110 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -90, max: 90 },
  { key: 'shinR', label: '🦿 O‘ng Tizza (Muz qadami)', min: -20, max: 110 },
];

export const SCHOOLBOY_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👦 O‘quvchi Bosh (Head)', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Og‘iz / Javob berish', min: 0, max: 20 },
  { key: 'torso', label: '👔 Maktab Nimchasi & Galstuk', min: -45, max: 45 },
  { key: 'armL', label: '📘 Chap Qo‘l (Daftar)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '✏️ O‘ng Qo‘l (Qalam)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '✏️ Qalam / Qo‘l ko‘tarish', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SCHOOLGIRL_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👧 O‘quvchi Qiz Bosh & O‘rimlar', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Shirin Tabassum / She’r', min: 0, max: 20 },
  { key: 'torso', label: '👗 Oq Bluzka & Navy Yubka', min: -45, max: 45 },
  { key: 'armL', label: '📗 Chap Qo‘l (Darslik Kitob)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '📏 O‘ng Qo‘l (Chizg‘ich)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '📏 Chizg‘ich / Qo‘l ko‘tarish', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq (Oq paypoq)', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq (Oq paypoq)', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const KING_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👑 Oltin Toj va Bosh', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Oq Soqol & Jag‘ / Farmon', min: 0, max: 25 },
  { key: 'torso', label: '👑 Shohona Baxmal Qizil Libos', min: -45, max: 45 },
  { key: 'cape', label: '🧥 Oq mo‘ynali Plash (Ermine)', min: -70, max: 70 },
  { key: 'armL', label: '🔮 Chap Qo‘l (Oltin Shar)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '🪄 O‘ng Qo‘l (Qirollik Asosi)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🪄 Oltin Asos / Scepter Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq (Shohona Etik)', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq (Shohona Etik)', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const CIVILIAN_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '📱 Bosh & Nigoh', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Gaplashish / Tabassum', min: 0, max: 25 },
  { key: 'torso', label: '👕 Zamonaviy Xudi / Kurtka', min: -45, max: 45 },
  { key: 'armL', label: '☕ Chap Qo‘l (Qahva stakani)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '📱 O‘ng Qo‘l (Smartfon)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '📱 Smartfon Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '👖 Chap Oyoq (Jinsi & Krossovka)', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '👖 O‘ng Oyoq (Jinsi & Krossovka)', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const STREET_MUSICIAN_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🧢 Kasketka & Bosh', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Kuylash / Jag‘', min: 0, max: 25 },
  { key: 'torso', label: '🧥 Velvet Nimcha & Sharf', min: -45, max: 45 },
  { key: 'armL', label: '🎸 Chap Qo‘l (Grif akkordlari)', min: -140, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -120, max: 60 },
  { key: 'armR', label: '🎸 O‘ng Qo‘l (Torlarni chertish)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -120, max: 60 },
  { key: 'sword', label: '🎸 Gitara Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SUPERMAN_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🦸 Bosh va Nigoh', min: -40, max: 40 },
  { key: 'torso', label: '🛡️ Qahramon Ko‘kragi (S-Shield)', min: -45, max: 45 },
  { key: 'cape', label: '🚩 Qizil Plash Hilpirashi', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Musht / Yelka', min: -170, max: 120 },
  { key: 'forearmL', label: '🦾 Chap Bilak', min: -130, max: 60 },
  { key: 'armR', label: '👊 O‘ng Musht / Super Zarba', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Bilak', min: -130, max: 60 },
  { key: 'legL', label: '🦵 Chap Oyoq (Qizil Etik)', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq (Qizil Etik)', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const BATMAN_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🦇 Niqob & Quloqlar (Bat-Cowl)', min: -40, max: 40 },
  { key: 'jaw', label: '👄 Qat’iy Jag‘ & Iyak (Bruce Wayne)', min: 0, max: 25 },
  { key: 'torso', label: '🛡️ Kevlar Bronelibos & Oltin Kamar', min: -45, max: 45 },
  { key: 'cape', label: '🦇 Tishli Plash (Bat-Cape)', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Qo‘l & Gauntlet Finlar', min: -170, max: 120 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🪃 O‘ng Qo‘l (Batarang)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🪃 Batarang Otish Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq & Zirhli Etik', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza & Shinpads', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq & Zirhli Etik', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza & Shinpads', min: -20, max: 90 },
];

export const THOR_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '⚡ Qanotli Dubulg‘a & Bosh', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Asgardcha Bo‘kirish', min: 0, max: 25 },
  { key: 'torso', label: '🛡️ Qora Zirh & Medalyonlar', min: -45, max: 45 },
  { key: 'cape', label: '🚩 Qizil Asgard Plashi', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Qo‘l', min: -170, max: 120 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🔨 O‘ng Qo‘l (Mjolnir Bolg‘a)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🔨 Mjolnir Bolg‘a Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const GOBLIN_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👺 Quloqlar & Burun', min: -45, max: 45 },
  { key: 'mouth', label: '🦷 Tirjayish / Tishlar', min: 0, max: 30 },
  { key: 'torso', label: '🧌 Bukur Gavda (Goblin)', min: -55, max: 55 },
  { key: 'armL', label: '💰 Chap Qo‘l (Oltin xalta)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🗡️ O‘ng Qo‘l (Zaharli xanjar)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🗡️ Xanjar Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq (Bukik)', min: -90, max: 90 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 110 },
  { key: 'legR', label: '🦵 O‘ng Oyoq (Bukik)', min: -90, max: 90 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 110 },
];

export const VAMPIRE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🧛 Bosh & Qizil Ko‘zlar', min: -40, max: 40 },
  { key: 'mouth', label: '🩸 Oziq Tishlar & Qon', min: 0, max: 25 },
  { key: 'torso', label: '👔 Qora Smokingsh', min: -45, max: 45 },
  { key: 'cape', label: '🦇 Qizil Astarlı Baland Yoqa Plash', min: -70, max: 70 },
  { key: 'armL', label: '🍷 Chap Qo‘l (Qadah)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🖐️ O‘ng Qo‘l (Gipnoz)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SKELETON_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '💀 Kalla suyagi & Moviy olov', min: -45, max: 45 },
  { key: 'mouth', label: '🦴 Jag‘ taqillashi', min: 0, max: 30 },
  { key: 'torso', label: '🦴 Qovurg‘alar & Umurtqa', min: -50, max: 50 },
  { key: 'armL', label: '🛡️ Chap Qo‘l (Eski Qalqon)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak suyagi', min: -130, max: 60 },
  { key: 'armR', label: '🗡️ O‘ng Qo‘l (Zanglagan qilich)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak suyagi', min: -130, max: 60 },
  { key: 'sword', label: '🗡️ Qilich burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Son suyagi', min: -90, max: 90 },
  { key: 'shinL', label: '🦿 Chap Boldir', min: -20, max: 100 },
  { key: 'legR', label: '🦵 O‘ng Son suyagi', min: -90, max: 90 },
  { key: 'shinR', label: '🦿 O‘ng Boldir', min: -20, max: 100 },
];

export const CYCLOPS_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👁️ Bitta Ko‘z & Bosh', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Dev Hayqirig‘i / Bo‘kirish', min: 0, max: 35 },
  { key: 'torso', label: '🦍 Bahaybat Baquvvat Gavda', min: -45, max: 45 },
  { key: 'armL', label: '🪨 Chap Qo‘l (Ulkan xarsang)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🪵 O‘ng Qo‘l (Tikanli Gurzi)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🪵 Gurzi burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Yo‘g‘on Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Yo‘g‘on Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const CENTAUR_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🏹 Jangchi Boshi', min: -40, max: 40 },
  { key: 'torso', label: '🛡️ Inson Gavdasi / Kamonchi', min: -45, max: 45 },
  { key: 'armL', label: '🏹 Chap Qo‘l (Ov Kamoni)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🏹 O‘ng Qo‘l (Paykonni tortish)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🏹 Kamon Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🐎 Oldingi Chap Tuyog‘', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Oldingi Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🐎 Oldingi O‘ng Tuyog‘', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 Oldingi O‘ng Tizza', min: -20, max: 90 },
];

export const GRIFFIN_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🦅 Burgut Boshi & Tumshuq', min: -45, max: 45 },
  { key: 'mouth', label: '🗣️ Burgut Qichqirig‘i', min: 0, max: 30 },
  { key: 'torso', label: '🦁 Arslon Gavdasi', min: -45, max: 45 },
  { key: 'cape', label: '🪶 Qanotlar Qulochi (Wings)', min: -80, max: 80 },
  { key: 'armL', label: '🦅 Chap Tirnoqli Qanot', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Qanot Bo‘g‘ini', min: -130, max: 60 },
  { key: 'armR', label: '🦅 O‘ng Tirnoqli Qanot', min: -160, max: 90 },
  { key: 'forearmR', label: '🦾 O‘ng Qanot Bo‘g‘ini', min: -130, max: 60 },
  { key: 'legL', label: '🐾 Chap Arslon Panjasi', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Panja Bo‘g‘ini', min: -20, max: 90 },
  { key: 'legR', label: '🐾 O‘ng Arslon Panjasi', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Panja Bo‘g‘ini', min: -20, max: 90 },
];

export const WIZARD_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🧙 Yulduzli Qalpoq & Oq Soqol', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Afsun Aytish / Jag‘', min: 0, max: 25 },
  { key: 'torso', label: '🔮 Sehrli Moviy Xalat', min: -45, max: 45 },
  { key: 'cape', label: '✨ Xalat Yenglari & Maniya', min: -70, max: 70 },
  { key: 'armL', label: '📖 Chap Qo‘l (Qadimiy Kitob)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🪄 O‘ng Qo‘l (Kristalli Asos)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🪄 Sehrli Asos Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const NINJA_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🥷 Niqob & Bosh', min: -40, max: 40 },
  { key: 'torso', label: '🥋 Shinobi Kimono & Bog‘lam', min: -45, max: 45 },
  { key: 'cape', label: '🚩 Qizil Tasma Hilpirashi', min: -70, max: 70 },
  { key: 'armL', label: '⭐ Chap Qo‘l (Shuriken)', min: -170, max: 120 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🗡️ O‘ng Qo‘l (Ninjato Katana)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🗡️ Ninjato Qilich Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Tabi Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 95 },
  { key: 'legR', label: '🦵 O‘ng Tabi Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 95 },
];

export const ASTRONAUT_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '👨‍🚀 Fazo Shlemi & Oltin Vayzor', min: -40, max: 40 },
  { key: 'torso', label: '🛰️ Skafandr & Kislorod Tizimi', min: -45, max: 45 },
  { key: 'armL', label: '💪 Chap Qo‘l (Kosmik Qo‘lqop)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '📡 O‘ng Qo‘l (Fazo Skaneri)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '📡 Skaner / Bayroq Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq (Oy Etigi)', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq (Oy Etigi)', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SAMURAI_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '⚔️ Kabuto Dubulg‘asi & Oy Nishoni', min: -40, max: 40 },
  { key: 'torso', label: '🛡️ Qizil Do Zirhi & Kamar', min: -45, max: 45 },
  { key: 'cape', label: '🚩 Sashimono Jang Bayrog‘i', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Yelka & Sode Zirhi', min: -170, max: 120 },
  { key: 'forearmL', label: '🦾 Chap Tirsak & Qobiq (Saya)', min: -130, max: 60 },
  { key: 'armR', label: '🗡️ O‘ng Qo‘l (Katana Qilich)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🗡️ Katana Zarba Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq & Suneate', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq & Suneate', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const VIKING_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🪓 Shoxli Temir Dubulg‘a & Soqol', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Viking Jang Hayqirig‘i', min: 0, max: 30 },
  { key: 'torso', label: '🛡️ Zanjirli Sovut & Mo‘yna', min: -45, max: 45 },
  { key: 'cape', label: '🐻 Bo‘ri / Ayiq Mo‘yna Plashi', min: -70, max: 70 },
  { key: 'armL', label: '🛡️ Chap Qo‘l (Dumaloq Qalqon)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🪓 O‘ng Qo‘l (Jangovar Bolta)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🪓 Bolta Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq (Tasma bog‘ich)', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq (Tasma bog‘ich)', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const CYBORG_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🤖 Kiber Bosh & Qizil Sensor', min: -40, max: 40 },
  { key: 'torso', label: '⚡ Titan Korpus & Reaktor', min: -45, max: 45 },
  { key: 'armL', label: '🦾 Chap Titan Changal (Pincer)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak Bo‘g‘ini', min: -130, max: 60 },
  { key: 'armR', label: '🔫 O‘ng Plazma Zambarak (Blaster)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak Bo‘g‘ini', min: -130, max: 60 },
  { key: 'sword', label: '🔫 Lazer Nuri Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Gidravlik Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza Porsheni', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Gidravlik Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza Porsheni', min: -20, max: 90 },
];

export const MUMMY_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🏺 Boylangan Bosh & Fir’avn Iloni', min: -40, max: 40 },
  { key: 'torso', label: '📜 Bog‘lamlar & Skarabei Amuleti', min: -45, max: 45 },
  { key: 'cape', label: '🪡 Osilib Turgan Bog‘lamlar', min: -70, max: 70 },
  { key: 'armL', label: '🤲 Chap Qurigan Qo‘l (Qarg‘ish)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🪄 O‘ng Qo‘l (Oltin Anx Asosi)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🪄 Anx Asosi Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Boylangan Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Boylangan Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const JOKER_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🃏 Yashil Soch & Oq Yuz', min: -40, max: 40 },
  { key: 'jaw', label: '👄 Qah-Qah Urish (Telba Tabassum / Jag‘)', min: 0, max: 35 },
  { key: 'torso', label: '🔴 Qizil Kostyum & Zangori Ko‘ylak', min: -45, max: 45 },
  { key: 'cape', label: '🧥 Kostyum Dumlarining Hilpirashi', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Qo‘l & Tabassum Barmoq', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🔫 O‘ng Qo‘l (.38 Revolver)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🔫 Revolver Otish Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Qizil Shim & Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Qizil Shim & Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const COWBOY_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🤠 Keng Qirrali Kovboy Shlyapasi', min: -40, max: 40 },
  { key: 'torso', label: '👕 Charm Nimcha & Qizil Dastro‘mol', min: -45, max: 45 },
  { key: 'armL', label: '🪢 Chap Qo‘l (Lasso Arqoni)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🔫 O‘ng Qo‘l (Kolt Revolver)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🔫 Revolver Nishoni Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq & Charm Cheps', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq & Charm Cheps', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const SEA_KING_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🔱 Marjon Toj & Oq Soqol', min: -40, max: 40 },
  { key: 'mouth', label: '🗣️ Dengiz Hayqirig‘i / Jag‘', min: 0, max: 30 },
  { key: 'torso', label: '🌊 Baliq Tangachali Zirh (Akva)', min: -45, max: 45 },
  { key: 'cape', label: '🌊 To‘lqin Suv Mantiyasi', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Qo‘l & Chig‘anoq Zirhi', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🔱 O‘ng Qo‘l (Oltin Uch Ayrili Asos)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🔱 Uch Ayrili Asos (Trident)', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Suzgichli Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Suzgichli Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export const MOUNTAINEER_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🧗 Muzlik Ko‘zoynagi & Qalin Qalpoq', min: -40, max: 40 },
  { key: 'torso', label: '🧥 Qishki Issiq Parka & Karabinlar', min: -45, max: 45 },
  { key: 'armL', label: '🧤 Chap Qo‘l (Qalin Qishki Qo‘lqop)', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '⛏️ O‘ng Qo‘l (Muz Cho‘qiri / Bolta)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '⛏️ Muz Cho‘qiri Burchagi', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Oyoq & Qor Shimi', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza & Tikanli Tishlar', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Oyoq & Qor Shimi', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza & Tikanli Tishlar', min: -20, max: 90 },
];

export const PENNYWISE_SLIDER_JOINTS: SliderJointConfig[] = [
  { key: 'head', label: '🎈 Chinni Manglay & Olovrang Soch', min: -40, max: 40 },
  { key: 'jaw', label: '👄 Yirtqich Tishlar / Jag‘ Ochilishi', min: 0, max: 35 },
  { key: 'torso', label: '🥈 Viktorian Ipak Kostyum & Pomponlar', min: -45, max: 45 },
  { key: 'cape', label: '🧥 Frill Peplum / Skirt Dumlar', min: -70, max: 70 },
  { key: 'armL', label: '💪 Chap Qo‘l & To‘rli Manshet', min: -160, max: 90 },
  { key: 'forearmL', label: '🦾 Chap Tirsak', min: -130, max: 60 },
  { key: 'armR', label: '🎈 O‘ng Qo‘l (Qizil Shar Ipi)', min: -170, max: 120 },
  { key: 'forearmR', label: '🦾 O‘ng Tirsak', min: -130, max: 60 },
  { key: 'sword', label: '🎈 Qizil Shar Burchagi (Balloon)', min: -180, max: 180 },
  { key: 'legL', label: '🦵 Chap Burmali Shim & Oyoq', min: -80, max: 80 },
  { key: 'shinL', label: '🦿 Chap Tizza', min: -20, max: 90 },
  { key: 'legR', label: '🦵 O‘ng Burmali Shim & Oyoq', min: -80, max: 80 },
  { key: 'shinR', label: '🦿 O‘ng Tizza', min: -20, max: 90 },
];

export type { RigCharacterType };

export interface PoseInspectorCallbacks {
  onJointChange?: (joint: string, angle: number) => void;
  onPoseChange?: (angles: Record<string, number>) => void;
  onCopyPose?: (poseJson: string) => void;
  onToggleAllMotion?: (active: boolean, motionType: 'walk' | 'attack' | 'twitch') => void;
}

export class PoseInspector {
  private container: HTMLElement;
  private sliderInputs: Record<string, HTMLInputElement> = {};
  private valueLabels: Record<string, HTMLElement> = {};
  private modeBadge: HTMLElement | null = null;
  private currentAngles: Record<string, number> = {};
  private activeCharType: RigCharacterType = 'sherlock';

  // Live animation cycle state
  private isPlayingMotionCycle = false;
  private motionCycleRafId: number | null = null;
  private motionCycleStartTime = 0;
  private motionCycleType: 'walk' | 'attack' | 'twitch' = 'walk';

  constructor(container: HTMLElement, private callbacks: PoseInspectorCallbacks) {
    this.container = container;
    this.render();
  }

  public setCharacterType(type: RigCharacterType): void {
    if (this.activeCharType !== type) {
      this.stopMotionCycle();
    }
    this.activeCharType = type;
    this.renderPresets();
    this.renderSliders();
    this.updateMotionPlayerVisibility();
  }

  private getActiveJoints(): SliderJointConfig[] {
    if (this.activeCharType === 'zombie') return ZOMBIE_SLIDER_JOINTS;
    if (this.activeCharType === 'king') return KING_SLIDER_JOINTS;
    if (this.activeCharType === 'civilian') return CIVILIAN_SLIDER_JOINTS;
    if (this.activeCharType === 'street_musician') return STREET_MUSICIAN_SLIDER_JOINTS;
    if (this.activeCharType === 'toxic_zombie') return TOXIC_ZOMBIE_SLIDER_JOINTS;
    if (this.activeCharType === 'frost_zombie') return FROST_ZOMBIE_SLIDER_JOINTS;
    if (this.activeCharType === 'schoolboy') return SCHOOLBOY_SLIDER_JOINTS;
    if (this.activeCharType === 'schoolgirl') return SCHOOLGIRL_SLIDER_JOINTS;
    if (this.activeCharType === 'sherlock') return SHERLOCK_SLIDER_JOINTS;
    if (this.activeCharType === 'pirate') return PIRATE_SLIDER_JOINTS;
    if (this.activeCharType === 'chef') return CHEF_SLIDER_JOINTS;
    if (this.activeCharType === 'soldier') return SOLDIER_SLIDER_JOINTS;
    if (this.activeCharType === 'scientist') return SCIENTIST_SLIDER_JOINTS;
    if (this.activeCharType === 'taxi_driver') return TAXI_DRIVER_SLIDER_JOINTS;
    if (this.activeCharType === 'daydi') return DAYDI_SLIDER_JOINTS;
    if (this.activeCharType === 'noir_detective') return NOIR_DETECTIVE_SLIDER_JOINTS;
    if (this.activeCharType === 'police_officer') return POLICE_OFFICER_SLIDER_JOINTS;
    if (this.activeCharType === 'trump') return TRUMP_SLIDER_JOINTS;
    if (this.activeCharType === 'superman') return SUPERMAN_SLIDER_JOINTS;
    if (this.activeCharType === 'batman') return BATMAN_SLIDER_JOINTS;
    if (this.activeCharType === 'thor') return THOR_SLIDER_JOINTS;
    if (this.activeCharType === 'goblin') return GOBLIN_SLIDER_JOINTS;
    if (this.activeCharType === 'vampire') return VAMPIRE_SLIDER_JOINTS;
    if (this.activeCharType === 'skeleton') return SKELETON_SLIDER_JOINTS;
    if (this.activeCharType === 'cyclops') return CYCLOPS_SLIDER_JOINTS;
    if (this.activeCharType === 'centaur') return CENTAUR_SLIDER_JOINTS;
    if (this.activeCharType === 'griffin') return GRIFFIN_SLIDER_JOINTS;
    if (this.activeCharType === 'wizard') return WIZARD_SLIDER_JOINTS;
    if (this.activeCharType === 'ninja') return NINJA_SLIDER_JOINTS;
    if (this.activeCharType === 'astronaut') return ASTRONAUT_SLIDER_JOINTS;
    if (this.activeCharType === 'samurai') return SAMURAI_SLIDER_JOINTS;
    if (this.activeCharType === 'viking') return VIKING_SLIDER_JOINTS;
    if (this.activeCharType === 'cyborg') return CYBORG_SLIDER_JOINTS;
    if (this.activeCharType === 'mummy') return MUMMY_SLIDER_JOINTS;
    if (this.activeCharType === 'joker') return JOKER_SLIDER_JOINTS;
    if (this.activeCharType === 'cowboy') return COWBOY_SLIDER_JOINTS;
    if (this.activeCharType === 'sea_king') return SEA_KING_SLIDER_JOINTS;
    if (this.activeCharType === 'mountaineer') return MOUNTAINEER_SLIDER_JOINTS;
    if (this.activeCharType === 'pennywise') return PENNYWISE_SLIDER_JOINTS;
    if (this.activeCharType === 'dead_elder') return DEAD_ELDER_SLIDER_JOINTS;
    if (this.activeCharType === 'grandpa') return GRANDPA_SLIDER_JOINTS;
    if (this.activeCharType === 'grandma') return GRANDMA_SLIDER_JOINTS;
    if (
      this.activeCharType === 'investigation_detective' ||
      this.activeCharType === 'police_chief' ||
      this.activeCharType === 'fbi_agent' ||
      this.activeCharType === 'dna_expert' ||
      this.activeCharType === 'investigation_police' ||
      this.activeCharType === 'suspect' ||
      this.activeCharType === 'suspect_court' ||
      this.activeCharType === 'judge' ||
      this.activeCharType === 'roommate_one' ||
      this.activeCharType === 'roommate_two'
    ) {
      return INVESTIGATION_SLIDER_JOINTS;
    }
    if (
      this.activeCharType === 'student_guy' ||
      this.activeCharType === 'student_girl' ||
      this.activeCharType === 'student_girl_2' ||
      this.activeCharType === 'student_girl_3' ||
      this.activeCharType === 'roommates'
    ) {
      return STUDENT_SLIDER_JOINTS;
    }
    return WARRIOR_SLIDER_JOINTS;
  }

  public render(): void {
    this.container.innerHTML = `
      <div class="pose-inspector-header">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
          <h3 style="font-size: 0.95rem; font-weight: 700; color: #f1f5f9; display: flex; align-items: center; gap: 6px;">
            <span>🛠️ Bo‘g‘inlar Boshqaruvi (Rig)</span>
          </h3>
          <span class="mode-badge" id="poseModeBadge" style="color: #10b981; font-weight: 800; font-size: 0.75rem; background: rgba(16, 185, 129, 0.15); padding: 2px 8px; border-radius: 4px;">RIG</span>
        </div>
        <p class="pose-hint" style="font-size: 0.76rem; color: #94a3b8; margin: 0 0 10px; line-height: 1.4;">
          Slayderlarni surib, personajning barcha bo‘g‘inlari, boshi, jag‘i va qo‘l-oyoqlarini to‘g‘ridan-to‘g‘ri boshqaring.
        </p>
      </div>

      <!-- Live Motion Cycle Player -->
      <div class="motion-cycle-box" id="motionCycleBox" style="margin-bottom: 12px; padding: 10px; background: rgba(30, 41, 59, 0.6); border: 1px solid rgba(99, 102, 241, 0.25); border-radius: 8px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
          <span style="font-size: 0.75rem; font-weight: 700; color: #a5b4fc; display: flex; align-items: center; gap: 5px;">
            <span>🎬 Jonli Harakat Sikli:</span>
          </span>
          <select id="motionCycleType" style="font-size: 0.72rem; background: #0f172a; color: #f8fafc; border: 1px solid #334155; border-radius: 5px; padding: 3px 6px; cursor: pointer;">
            <option value="walk">🚶 Qadam / Yurish (Walk)</option>
            <option value="attack">🗣️ Suhbat & Harakat (Talk & Action)</option>
            <option value="twitch">🌬️ Tinch nafas olish (Idle Breath)</option>
          </select>
        </div>
        <div style="display: flex; gap: 6px;">
          <button type="button" id="btnToggleMotionCycle" style="flex: 1; padding: 7px 6px; background: #10b981; border: 1px solid #059669; border-radius: 6px; color: white; font-weight: 700; font-size: 0.74rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; transition: all 0.2s;">
            <span id="motionPlayIcon">▶️</span> <span id="motionPlayText">Tanlangan Harakati</span>
          </button>
          <button type="button" id="btnToggleAllMotion" style="flex: 1; padding: 7px 6px; background: #6366f1; border: 1px solid #4f46e5; border-radius: 6px; color: white; font-weight: 700; font-size: 0.74rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; transition: all 0.2s;">
            <span id="allMotionIcon">🌐</span> <span id="allMotionText">Barchasini Yurgizish</span>
          </button>
        </div>
      </div>

      <!-- Quick Preset Poses Bar -->
      <div class="pose-presets-bar" style="margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.08);">
        <div style="font-size: 0.72rem; font-weight: 700; color: #818cf8; text-transform: uppercase; margin-bottom: 6px;">⚡ Tayyor Pozalar:</div>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px;" id="posePresetsContainer"></div>
      </div>

      <div class="sliders-list" id="poseSlidersList" style="display: flex; flex-direction: column; gap: 8px;"></div>

      <div class="pose-actions" style="margin-top: 14px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; gap: 8px;">
        <button type="button" class="btn-copy-pose" id="btnCopyPoseJson" style="width: 100%; padding: 8px 12px; background: #6366f1; border: 1px solid #818cf8; border-radius: 7px; color: #fff; font-weight: 600; font-size: 0.78rem; cursor: pointer;">
          📋 Joriy Pozani JSON qilib nusxalash
        </button>
      </div>
    `;

    this.modeBadge = this.container.querySelector('#poseModeBadge');
    this.renderPresets();
    this.renderSliders();
    this.setupMotionPlayer();

    const copyBtn = this.container.querySelector('#btnCopyPoseJson');
    copyBtn?.addEventListener('click', () => {
      this.copyCurrentPose();
    });
  }

  private updateMotionPlayerVisibility(): void {
    const box = this.container.querySelector('#motionCycleBox') as HTMLElement;
    if (box) {
      box.style.display = 'block';
    }
  }

  public isPlayingAllMotion = false;

  public getMotionType(): 'walk' | 'attack' | 'twitch' {
    return this.motionCycleType;
  }

  private setupMotionPlayer(): void {
    const btn = this.container.querySelector('#btnToggleMotionCycle') as HTMLButtonElement | null;
    const allBtn = this.container.querySelector('#btnToggleAllMotion') as HTMLButtonElement | null;
    const select = this.container.querySelector('#motionCycleType') as HTMLSelectElement | null;

    select?.addEventListener('change', () => {
      this.motionCycleType = select.value as 'walk' | 'attack' | 'twitch';
      if (this.isPlayingAllMotion) {
        this.callbacks.onToggleAllMotion?.(true, this.motionCycleType);
      }
    });

    btn?.addEventListener('click', () => {
      if (this.isPlayingMotionCycle) {
        this.stopMotionCycle();
      } else {
        this.startMotionCycle();
      }
    });

    allBtn?.addEventListener('click', () => {
      this.isPlayingAllMotion = !this.isPlayingAllMotion;
      const allIcon = this.container.querySelector('#allMotionIcon');
      const allText = this.container.querySelector('#allMotionText');
      if (this.isPlayingAllMotion) {
        if (allBtn) {
          allBtn.style.background = '#ef4444';
          allBtn.style.borderColor = '#dc2626';
        }
        if (allIcon) allIcon.textContent = '⏸️';
        if (allText) allText.textContent = 'Barchasini To‘xtatish';
      } else {
        if (allBtn) {
          allBtn.style.background = '#6366f1';
          allBtn.style.borderColor = '#4f46e5';
        }
        if (allIcon) allIcon.textContent = '🌐';
        if (allText) allText.textContent = 'Barchasini Yurgizish';
      }
      this.callbacks.onToggleAllMotion?.(this.isPlayingAllMotion, this.motionCycleType);
    });
  }

  public startMotionCycle(): void {
    this.isPlayingMotionCycle = true;
    this.motionCycleStartTime = performance.now();
    this.setModeBadge('JONLI SIKL', '#10b981');

    const btn = this.container.querySelector('#btnToggleMotionCycle') as HTMLButtonElement | null;
    const icon = this.container.querySelector('#motionPlayIcon');
    const text = this.container.querySelector('#motionPlayText');
    if (btn) {
      btn.style.background = '#ef4444';
      btn.style.borderColor = '#dc2626';
    }
    if (icon) icon.textContent = '⏸️';
    if (text) text.textContent = 'Harakatni To‘xtatish';

    const loop = () => {
      if (!this.isPlayingMotionCycle) return;
      const t = (performance.now() - this.motionCycleStartTime) / 1000;
      let angles: Record<string, number> = {};

      if (this.activeCharType === 'zombie') {
        if (this.motionCycleType === 'walk') {
          // Creepy asymmetric zombie shuffle walk cycle
          const speed = 2.8;
          const p = t * speed;
          angles = {
            torso: Math.round(18 + 4 * Math.sin(p * 2)),
            head: Math.round(-14 + 6 * Math.sin(p)),
            mouth: Math.round(8 + 6 * Math.sin(p * 1.5)),
            armL: Math.round(-80 + 26 * Math.sin(p + Math.PI)),
            forearmL: Math.round(-20 + 16 * Math.sin(p)),
            wristL: Math.round(20 + 16 * Math.sin(p)),
            armR: Math.round(-40 + 26 * Math.sin(p)),
            forearmR: Math.round(-60 + 16 * Math.sin(p + Math.PI)),
            wristR: Math.round(-15 + 16 * Math.sin(p + Math.PI)),
            legL: Math.round(34 * Math.sin(p)),
            shinL: Math.round(16 + 26 * Math.max(0, Math.sin(p))),
            legR: Math.round(34 * Math.sin(p + Math.PI)),
            shinR: Math.round(16 + 26 * Math.max(0, Math.sin(p + Math.PI))),
          };
        } else if (this.motionCycleType === 'attack') {
          // Lunge and double claw slash with gaping jaw
          const speed = 3.6;
          const p = t * speed;
          const lunge = Math.sin(p);
          angles = {
            torso: Math.round(22 + 10 * lunge),
            head: Math.round(-20 + 8 * lunge),
            mouth: Math.round(18 + 16 * Math.max(0, lunge)),
            armL: Math.round(-100 + 35 * Math.sin(p)),
            forearmL: Math.round(-15 + 20 * Math.sin(p * 1.5)),
            wristL: Math.round(32 + 15 * Math.sin(p)),
            armR: Math.round(-110 + 35 * Math.sin(p + 0.6)),
            forearmR: Math.round(-18 + 20 * Math.sin(p * 1.5 + 0.6)),
            wristR: Math.round(32 + 15 * Math.sin(p + 0.6)),
            legL: Math.round(36 + 14 * lunge),
            shinL: Math.round(18 + 14 * Math.max(0, lunge)),
            legR: Math.round(-32 - 14 * lunge),
            shinR: Math.round(44 + 18 * Math.max(0, -lunge)),
          };
        } else {
          // Creepy idle breath and nervous twitch
          const breath = Math.sin(t * 1.8);
          const twitch = Math.sin(t * 7.5);
          angles = {
            torso: Math.round(10 + 3 * breath),
            head: Math.round(-12 + 5 * twitch),
            mouth: Math.round(6 + 6 * Math.max(0, breath)),
            armL: Math.round(-55 + 6 * breath + 4 * twitch),
            forearmL: Math.round(-35 + 8 * twitch),
            wristL: Math.round(10 + 12 * Math.sin(t * 9)),
            armR: Math.round(-65 + 6 * breath - 4 * twitch),
            forearmR: Math.round(-45 + 8 * twitch),
            wristR: Math.round(-10 + 12 * Math.sin(t * 9 + 1)),
            legL: Math.round(10 + 2 * breath),
            shinL: Math.round(14),
            legR: Math.round(-12 - 2 * breath),
            shinR: Math.round(20),
          };
        }
      } else {
        if (this.motionCycleType === 'walk') {
          // Dynamic human / investigation / student walk cycle
          const speed = 3.2;
          const p = t * speed;
          angles = {
            head: Math.round(3 * Math.sin(p)),
            torso: Math.round(4 * Math.sin(p * 2)),
            mouth: Math.round(2 + 2 * Math.sin(p * 2)),
            armL: Math.round(34 * Math.sin(p + Math.PI)),
            forearmL: Math.round(-15 + 18 * Math.max(0, Math.sin(p))),
            wristL: Math.round(10 * Math.sin(p + Math.PI)),
            armR: Math.round(34 * Math.sin(p)),
            forearmR: Math.round(-15 + 18 * Math.max(0, Math.sin(p + Math.PI))),
            wristR: Math.round(10 * Math.sin(p)),
            legL: Math.round(36 * Math.sin(p)),
            shinL: Math.round(16 + 24 * Math.max(0, Math.sin(p))),
            legR: Math.round(36 * Math.sin(p + Math.PI)),
            shinR: Math.round(16 + 24 * Math.max(0, Math.sin(p + Math.PI))),
          };
        } else if (this.motionCycleType === 'attack') {
          // Lively conversation, expressive gestures & lip-sync
          const speed = 2.4;
          const p = t * speed;
          angles = {
            torso: Math.round(6 * Math.sin(p)),
            head: Math.round(8 * Math.sin(p * 1.4)),
            mouth: Math.round(8 + 8 * Math.sin(p * 2.8)),
            armL: Math.round(-32 + 26 * Math.sin(p)),
            forearmL: Math.round(-38 + 20 * Math.cos(p * 1.2)),
            wristL: Math.round(16 * Math.sin(p * 2)),
            armR: Math.round(-46 + 32 * Math.cos(p * 0.9)),
            forearmR: Math.round(-48 + 22 * Math.sin(p * 1.3)),
            wristR: Math.round(-18 * Math.cos(p * 2)),
            legL: Math.round(6 * Math.sin(p * 0.5)),
            shinL: Math.round(4),
            legR: Math.round(-6 * Math.sin(p * 0.5)),
            shinR: Math.round(4),
          };
        } else {
          // Natural alive breathing & posture cycle
          const breath = Math.sin(t * 1.8);
          const micro = Math.sin(t * 0.9);
          angles = {
            torso: Math.round(3.5 * breath),
            head: Math.round(-2 * micro + 1.5 * breath),
            mouth: Math.round(2 + Math.max(0, breath * 2)),
            armL: Math.round(12 + 4 * breath),
            forearmL: Math.round(-18 + 3 * breath),
            wristL: Math.round(5 * micro),
            armR: Math.round(-14 - 4 * breath),
            forearmR: Math.round(-20 - 3 * breath),
            wristR: Math.round(-5 * micro),
            legL: Math.round(4),
            shinL: Math.round(2),
            legR: Math.round(-4),
            shinR: Math.round(2),
          };
        }
      }

      this.syncSliders(angles);
      this.callbacks.onPoseChange?.(angles);
      this.motionCycleRafId = requestAnimationFrame(loop);
    };

    this.motionCycleRafId = requestAnimationFrame(loop);
  }

  public stopMotionCycle(): void {
    if (this.motionCycleRafId) {
      cancelAnimationFrame(this.motionCycleRafId);
      this.motionCycleRafId = null;
    }
    this.isPlayingMotionCycle = false;
    this.setModeBadge('RIG', '#10b981');

    const btn = this.container.querySelector('#btnToggleMotionCycle') as HTMLButtonElement | null;
    const icon = this.container.querySelector('#motionPlayIcon');
    const text = this.container.querySelector('#motionPlayText');
    if (btn) {
      btn.style.background = '#10b981';
      btn.style.borderColor = '#059669';
    }
    if (icon) icon.textContent = '▶️';
    if (text) text.textContent = 'Jonli Harakatni Boshlash';
  }

  private renderPresets(): void {
    const container = this.container.querySelector('#posePresetsContainer');
    if (!container) return;
    container.innerHTML = '';

    const presets = this.activeCharType === 'king'
      ? [
          { key: 'stand', label: '👑 Viqorli turish' },
          { key: 'command', label: '📜 Buyruq berish' },
          { key: 'scepter_high', label: '✨ Asosni ko‘tarish' },
          { key: 'sit', label: '🪑 Taxtda o‘tirish' },
          { key: 'walk', label: '🚶 Shohona qadam' },
          { key: 'think', label: '💭 Donishmandlik' },
        ]
      : this.activeCharType === 'sherlock'
      ? [
          { key: 'stand', label: '🧍 Kuzatuv (Tik turish)' },
          { key: 'inspect', label: '🔍 Lupa tekshiruvi' },
          { key: 'think', label: '💭 Trubka & Chuqur o‘y' },
          { key: 'notebook', label: '📓 Qayd daftarchasi' },
          { key: 'walk', label: '🚶 London ko‘chasi qadami' },
          { key: 'explain', label: '💡 Deduksiya & Xulosa' },
          { key: 'search', label: '🕵️ Izquvarlik qidiruvi' },
          { key: 'chase', label: '🏃 Ta’qib / Quvish' },
          { key: 'bow', label: '🙇 Janobcha ta’zim' },
        ]
      : this.activeCharType === 'zombie'
      ? [
          { key: 'stand', label: '🧟 Egri turish' },
          { key: 'walk', label: '🚶 Sudralish' },
          { key: 'attack', label: '🩸 Hujum' },
          { key: 'reach', label: '🤲 Cho‘zilish' },
          { key: 'scared', label: '💥 Chayqalish' },
          { key: 'roar', label: '🗣️ Bo‘kirish' },
          { key: 'crawl', label: '🧎 Yerda sudralish' },
          { key: 'fall', label: '💀 Yiqilish' },
          { key: 'rise', label: '🔄 Uyg‘onish' },
        ]
      : this.activeCharType === 'pirate'
      ? [
          { key: 'stand', label: '🏴‍☠️ Kapitan' },
          { key: 'slash', label: '⚔️ Qilich zarbasi' },
          { key: 'charge', label: '⚡ Olg‘a!' },
          { key: 'laugh', label: '😂 Yo-ho-ho!' },
          { key: 'lookout', label: '🔭 Kuzatuv' },
          { key: 'walk', label: '🚶 Qadam' },
        ]
      : this.activeCharType === 'chef'
      ? [
          { key: 'stand', label: '👨‍🍳 Turish' },
          { key: 'taste', label: '🍲 Tatib ko‘rish' },
          { key: 'fry', label: '🍳 Qovurish' },
          { key: 'serve', label: '✨ Bon Appétit' },
          { key: 'walk', label: '🚶 Oshxona qadami' },
        ]
      : this.activeCharType === 'soldier'
      ? [
          { key: 'stand', label: '🪖 Tik tur!' },
          { key: 'aim', label: '🎯 Nishonga olish' },
          { key: 'patrol', label: '🔍 Patrul' },
          { key: 'salute', label: '🫡 Salom berish' },
          { key: 'charge', label: '⚡ Hujum / Olg‘a!' },
        ]
      : this.activeCharType === 'scientist'
      ? [
          { key: 'stand', label: '🔬 Lab turish' },
          { key: 'experiment', label: '🧪 Kolba / Evrika!' },
          { key: 'think', label: '💡 Ilmiy g‘oya' },
          { key: 'discover', label: '🔍 Lupa / Tekshirish' },
          { key: 'walk', label: '🚶 Qadam' },
        ]
      : this.activeCharType === 'taxi_driver'
      ? [
          { key: 'drive', label: '🔑 Kalit ko‘rsatish' },
          { key: 'call_passenger', label: '📢 Mijoz chaqirish' },
          { key: 'stand', label: '🚕 Xotirjam turish' },
          { key: 'drink_coffee', label: '☕ Kofe ichish' },
          { key: 'check_watch', label: '⏱️ Soatga qarash' },
          { key: 'walk', label: '🚶 Qadam tashlash' },
        ]
      : this.activeCharType === 'daydi'
      ? [
          { key: 'stand', label: '🪵 Hassaga suyanish' },
          { key: 'ask', label: '🤲 Qo‘l cho‘zish / Yordam' },
          { key: 'walk', label: '🚶 Ko‘chada yurish' },
          { key: 'warm_hands', label: '🧤 Qo‘lni isitish' },
          { key: 'sit', label: '🧎 Yo‘l chetida o‘tirish' },
          { key: 'rest', label: '💤 Dam olish' },
        ]
      : this.activeCharType === 'noir_detective'
      ? [
          { key: 'badge', label: '🛡️ Nishonni ko‘rsatish' },
          { key: 'stand', label: '🕵️ Xotirjam kuzatuv' },
          { key: 'investigate', label: '📁 Ish faylini o‘qish' },
          { key: 'comms', label: '📻 Ratsiyada aloqa' },
          { key: 'interrogate', label: '❓ So‘roq qilish' },
          { key: 'walk', label: '🚶 Qadam' },
        ]
      : this.activeCharType === 'police_officer'
      ? [
          { key: 'stand', label: '👮 Patrulda turish' },
          { key: 'stop', label: '🛑 To‘xtang!' },
          { key: 'cuff', label: '🔗 Kishan solish' },
          { key: 'radio', label: '📻 Ratsiyada aloqa' },
          { key: 'salute', label: '🫡 Xizmat salomi' },
          { key: 'patrol', label: '🚶 Patrul qadami' },
          { key: 'interrogate', label: '📋 Hujjat tekshirish' },
        ]
      : this.activeCharType === 'trump'
      ? [
          { key: 'speech', label: '🎙️ Nutq so‘zlash' },
          { key: 'thumbs_up', label: '👍 Thumbs Up' },
          { key: 'sign_order', label: '📜 Farmon imzolash' },
          { key: 'fist_pump', label: '✊ Musht ko‘tarish' },
          { key: 'dance', label: '🕺 Miting raqsi' },
          { key: 'wave', label: '👋 Salom berish' },
          { key: 'walk', label: '🚶 Prezident qadami' },
        ]
      : this.activeCharType === 'toxic_zombie'
      ? [
          { key: 'stand', label: '☣️ Zaharli turish' },
          { key: 'attack', label: '🩸 Changal hujumi' },
          { key: 'crawl', label: '🧟 Zaharli o‘rmalash' },
          { key: 'roar', label: '🗣️ Radiaktiv nola' },
          { key: 'walk', label: '🚶 Sudralish' },
        ]
      : this.activeCharType === 'frost_zombie'
      ? [
          { key: 'stand', label: '❄️ Muzlagan turish' },
          { key: 'strike', label: '🗡️ Muz nayza zarbasi' },
          { key: 'claw_swipe', label: '🧊 Muz changali' },
          { key: 'howl', label: '🗣️ Qor bo‘roni nolasi' },
          { key: 'walk', label: '🚶 Qirovli qadam' },
        ]
      : this.activeCharType === 'schoolboy'
      ? [
          { key: 'stand', label: '👦 Odobli turish' },
          { key: 'raise_hand', label: '🙋 Qo‘l ko‘tarish' },
          { key: 'read', label: '📖 Daftar o‘qish' },
          { key: 'write', label: '✍️ Yozish' },
          { key: 'walk', label: '🎒 Maktabga borish' },
          { key: 'cheer', label: '⭐ A’lo baho!' },
        ]
      : this.activeCharType === 'schoolgirl'
      ? [
          { key: 'stand', label: '👧 Nafis turish' },
          { key: 'raise_hand', label: '🙋 Qo‘l ko‘tarish' },
          { key: 'read', label: '📗 Kitob o‘qish' },
          { key: 'wave', label: '👋 Salom berish' },
          { key: 'walk', label: '🎒 Maktabga borish' },
          { key: 'thinking', label: '🤔 Fikr qilish' },
        ]
      : this.activeCharType === 'civilian'
      ? [
          { key: 'stand', label: '📱 Xotirjam turish' },
          { key: 'phone_chat', label: '📞 Telefonda gaplashish' },
          { key: 'phone_text', label: '💬 Xabar yozish' },
          { key: 'coffee_sip', label: '☕ Qahva ichish' },
          { key: 'walk', label: '🚶 Sayr qilish' },
          { key: 'wave', label: '👋 Salom berish' },
        ]
      : this.activeCharType === 'street_musician'
      ? [
          { key: 'play_guitar', label: '🎸 Gitara chalish' },
          { key: 'sing', label: '🎤 Kuylash' },
          { key: 'stand', label: '🎸 Tik turish' },
          { key: 'sit', label: '🧎 Qutida o‘tirish' },
          { key: 'bow', label: '🙇 Ta’zim / Rahmat' },
          { key: 'walk', label: '🚶 Ko‘chada yurish' },
        ]
      : this.activeCharType === 'superman'
      ? [
          { key: 'stand', label: '🦸 Qahramon turishi' },
          { key: 'fly', label: '✈️ Osmonda uchish' },
          { key: 'punch', label: '👊 Kuchli zarba' },
          { key: 'laser', label: '🔥 Ko‘zdan lazer' },
          { key: 'power', label: '💪 Quvvat ko‘rsatish' },
          { key: 'walk', label: '🚶 Qadam' },
        ]
      : this.activeCharType === 'batman'
      ? [
          { key: 'stand', label: '🦇 Qorong‘u posbon' },
          { key: 'guard', label: '🛡️ Taktik mudofaa' },
          { key: 'punch', label: '👊 Kuchli musht' },
          { key: 'batarang', label: '🪃 Batarang nishoni' },
          { key: 'cape_spread', label: '🦇 Qanot yozish (Cape)' },
          { key: 'crouch', label: '🥷 Pistirma (Crouch)' },
        ]
      : this.activeCharType === 'thor'
      ? [
          { key: 'hammer_high', label: '⚡ Mjolnirni ko‘tarish' },
          { key: 'strike', label: '🔨 Chaqmoqli zarba' },
          { key: 'stand', label: '🛡️ Viqorli turish' },
          { key: 'fly', label: '🌪️ Bolg‘ada uchish' },
          { key: 'roar', label: '🗣️ Asgard na’rasi' },
          { key: 'walk', label: '🚶 Jang maydoni qadami' },
        ]
      : this.activeCharType === 'goblin'
      ? [
          { key: 'sneak', label: '👣 Bildirmay yurish' },
          { key: 'cackle', label: '😈 Tirjayib kulish' },
          { key: 'stab', label: '🗡️ Zaharli sanchish' },
          { key: 'steal', label: '💰 Oltinni o‘g‘irlash' },
          { key: 'stand', label: '👺 Qo‘riqchilik' },
          { key: 'walk', label: '🚶 Bukur qadam' },
        ]
      : this.activeCharType === 'vampire'
      ? [
          { key: 'hypnotize', label: '👁️ Gipnoz nigohi' },
          { key: 'bite', label: '🧛 Qon so‘rish' },
          { key: 'sip', label: '🍷 Qadahdan ichish' },
          { key: 'stand', label: '🎩 Graf Drakula' },
          { key: 'stalk', label: '👣 Sokin yaqinlashish' },
          { key: 'transform', label: '🦇 Ko‘rshapalak' },
        ]
      : this.activeCharType === 'skeleton'
      ? [
          { key: 'attack', label: '⚔️ Qilich zarbasi' },
          { key: 'shield_block', label: '🛡️ Qalqon himoyasi' },
          { key: 'rattle', label: '🦴 Jag‘ taqillatish' },
          { key: 'stand', label: '💀 Tik qotish' },
          { key: 'collapse', label: '💥 Suyaklar sochilishi' },
          { key: 'walk', label: '🚶 Qiltiriq qadam' },
        ]
      : this.activeCharType === 'cyclops'
      ? [
          { key: 'smash', label: '🪵 Gurzi bilan ezish' },
          { key: 'roar', label: '🗣️ Dev bo‘kirishi' },
          { key: 'throw_rock', label: '🪨 Xarsang otish' },
          { key: 'stand', label: '👁️ Devona turish' },
          { key: 'stomp', label: '💥 Yer tebratish' },
          { key: 'walk', label: '🚶 Og‘ir qadam' },
        ]
      : this.activeCharType === 'centaur'
      ? [
          { key: 'aim_bow', label: '🏹 Kamondan nishon' },
          { key: 'rear_up', label: '🐎 Tikka sakrash' },
          { key: 'gallop', label: '⚡ Chopish (Gallop)' },
          { key: 'stand', label: '🏹 G‘ururli turish' },
          { key: 'charge', label: '⚔️ Hujumga otilish' },
          { key: 'walk', label: '🚶 Tuyog‘ tovushi' },
        ]
      : this.activeCharType === 'griffin'
      ? [
          { key: 'spread_wings', label: '🪶 Qanotlarni yozish' },
          { key: 'swoop', label: '🦅 Havodan shung‘ish' },
          { key: 'stand', label: '🦅 Mag‘rur o‘tirish' },
          { key: 'hover', label: '🪶 Muallaq turish' },
          { key: 'pounce', label: '🐾 Changallash' },
          { key: 'walk', label: '🚶 Yerdagi qadam' },
        ]
      : this.activeCharType === 'wizard'
      ? [
          { key: 'cast_spell', label: '✨ Afsun o‘qish' },
          { key: 'read_tome', label: '📖 Sehrli kitob' },
          { key: 'summon', label: '🔮 Ruh chaqirish' },
          { key: 'stand', label: '🧙 Xotirjam turish' },
          { key: 'ponder', label: '💭 Chuqur o‘y' },
          { key: 'walk', label: '🚶 Donishmand qadam' },
        ]
      : this.activeCharType === 'ninja'
      ? [
          { key: 'stealth', label: '🥷 Pistirma' },
          { key: 'slash', label: '⚔️ Katana zarbasi' },
          { key: 'shuriken_throw', label: '⭐ Shuriken' },
          { key: 'stand', label: '🥷 Jangovar turish' },
          { key: 'wall_crouch', label: '🧗 Devorda o‘tirish' },
          { key: 'walk', label: '👣 Sokin qadam' },
        ]
      : this.activeCharType === 'astronaut'
      ? [
          { key: 'moon_walk', label: '🌑 Oy qadami' },
          { key: 'zero_gravity', label: '🛰️ Vaznsizlik' },
          { key: 'plant_flag', label: '🚩 Bayroq o‘rnatish' },
          { key: 'stand', label: '👨‍🚀 Fazo qahramoni' },
          { key: 'salute', label: '🫡 Kosmik salom' },
          { key: 'scanner', label: '📡 Skanerlash' },
        ]
      : this.activeCharType === 'samurai'
      ? [
          { key: 'draw_blade', label: '⚔️ Qilichni sug‘urish' },
          { key: 'iaido_strike', label: '⚡ Tezkor zarba' },
          { key: 'stand', label: '🛡️ Bushido turishi' },
          { key: 'meditate', label: '🧘 Meditatsiya' },
          { key: 'guard', label: '🛡️ Himoya' },
          { key: 'walk', label: '🚶 Ronin qadami' },
        ]
      : this.activeCharType === 'viking'
      ? [
          { key: 'axe_smash', label: '🪓 Bolta zarbasi' },
          { key: 'shield_bash', label: '🛡️ Qalqon zarbasi' },
          { key: 'war_cry', label: '🗣️ Valxalla hayqirig‘i' },
          { key: 'stand', label: '🐻 Mag‘rur jangchi' },
          { key: 'charge', label: '⚡ Qonli hujum' },
          { key: 'walk', label: '🚶 Shimoliy qadam' },
        ]
      : this.activeCharType === 'cyborg'
      ? [
          { key: 'target_lock', label: '🎯 Nishonni qulflash' },
          { key: 'laser_blast', label: '🔫 Plazma otish' },
          { key: 'reboot', label: '⚡ Qayta yuklash' },
          { key: 'stand', label: '🤖 Kiber posbon' },
          { key: 'hover', label: '🚀 Reaktiv parvoz' },
          { key: 'walk', label: '🚶 Robot qadami' },
        ]
      : this.activeCharType === 'mummy'
      ? [
          { key: 'curse', label: '🏺 Fir’avn qarg‘ishi' },
          { key: 'lurch', label: '🧟 Sudralib tashlanish' },
          { key: 'reach', label: '🤲 Sariq qo‘llar' },
          { key: 'stand', label: '🏺 Qabr posboni' },
          { key: 'unwrap', label: '📜 Bog‘lam yechilishi' },
          { key: 'walk', label: '🚶 Ming yillik qadam' },
        ]
      : this.activeCharType === 'joker'
      ? [
          { key: 'staircase_dance', label: '🕺 Zinalar raqsi' },
          { key: 'put_on_smile', label: '🤡 Tabassum tortish' },
          { key: 'stand', label: '🧍 Tik turish' },
          { key: 'theatrical_bow', label: '🙇 Teatral ta’zim' },
          { key: 'mad_laugh', label: '😂 Telba qahqaha' },
          { key: 'bang_pistol', label: '💥 Revolver otish' },
        ]
      : this.activeCharType === 'cowboy'
      ? [
          { key: 'quick_draw', label: '🔫 Tezkor o‘q uzish' },
          { key: 'twirl_lasso', label: '🪢 Lasso aylantirish' },
          { key: 'aim_revolver', label: '🎯 Kolt nishoni' },
          { key: 'stand', label: '🤠 G‘arb posboni' },
          { key: 'lean', label: '🪵 Barga suyanish' },
          { key: 'walk', label: '🚶 Shporali qadam' },
        ]
      : this.activeCharType === 'sea_king'
      ? [
          { key: 'raise_trident', label: '🔱 Tridentni ko‘tarish' },
          { key: 'summon_wave', label: '🌊 To‘lqin chaqirish' },
          { key: 'swim', label: '🐬 Suvda suzish' },
          { key: 'stand', label: '👑 Ummon hukmdori' },
          { key: 'point', label: '👉 Buyruq berish' },
          { key: 'dive', label: '🤿 Sho‘ng‘ish' },
        ]
      : this.activeCharType === 'mountaineer'
      ? [
          { key: 'climb_ice', label: '🧗 Muzlikka tirmashish' },
          { key: 'plant_flag', label: '🚩 Cho‘qqiga bayroq' },
          { key: 'binoculars', label: '🔭 Durbin qarash' },
          { key: 'stand', label: '🏔️ Cho‘qqi zabtkori' },
          { key: 'rest', label: '☕ Issiq choy & dam' },
          { key: 'trek', label: '🚶 Qalin qorda yurish' },
        ]
      : this.activeCharType === 'pennywise'
      ? [
          { key: 'stand', label: '🧍 Tik turish' },
          { key: 'balloon', label: '🎈 Qizil shar uzatish' },
          { key: 'dance', label: '🕺 Raqqos kloun' },
          { key: 'beckon', label: '🫱 O‘ziga chorlash' },
          { key: 'laugh', label: '😂 Yovuz kulgi' },
          { key: 'bow', label: '🙇 Masxarali ta’zim' },
        ]
      : this.activeCharType === 'dead_elder'
      ? [
          { key: 'stand', label: '🧟 Egri turish' },
          { key: 'dead', label: '💀 Jonsiz yotish' },
          { key: 'coffin_rest', label: '⚰️ Tobutda yotish' },
          { key: 'rise', label: '🔄 Uyg‘onish' },
          { key: 'walk', label: '🚶 Sudralish' },
          { key: 'reach', label: '🤲 Qo‘l cho‘zish' },
          { key: 'curse', label: '🗣️ Arvohona nola' },
          { key: 'collapse', label: '💥 Yiqilish' },
          { key: 'lean_cane', label: '🪵 Hassaga suyanish' },
        ]
      : this.activeCharType === 'grandpa'
      ? [
          { key: 'stand', label: '🤝 Salom berish' },
          { key: 'duo', label: '🤲 Fotiha & Duo' },
          { key: 'walk', label: '🚶 Viqorli qadam' },
          { key: 'tea', label: '☕ Ko‘k choy' },
          { key: 'story', label: '📖 Ertak & Pand' },
          { key: 'think', label: '💭 Mulohaza' },
          { key: 'sit', label: '🪑 Chorpoyada' },
          { key: 'laugh', label: '😄 Xushchaqchaq' },
          { key: 'wave', label: '👋 Mehrli salom' },
        ]
      : this.activeCharType === 'grandma'
      ? [
          { key: 'stand', label: '👵 Kutib olish' },
          { key: 'duo', label: '🤲 Duo & Fotiha' },
          { key: 'walk', label: '🚶 Mayin qadam' },
          { key: 'cane', label: '🪵 Hassaga suyanish' },
          { key: 'story', label: '📖 Ertak & Nasihat' },
          { key: 'sit', label: '🪑 Ko‘rpachada' },
          { key: 'laugh', label: '😄 Mehrli tabassum' },
          { key: 'hug', label: '🫂 Quchoqlash' },
          { key: 'tea', label: '☕ Ko‘k choy' },
        ]
      : [
          'investigation_detective',
          'police_chief',
          'fbi_agent',
          'dna_expert',
          'investigation_police',
          'suspect',
          'suspect_court',
          'judge',
          'roommate_one',
          'roommate_two',
        ].includes(this.activeCharType)
      ? [
          { key: 'stand', label: '🧍 Tik turish' },
          { key: 'investigate', label: '🔍 Lupa / Qidiruv' },
          { key: 'point', label: '👉 Ko‘rsatish' },
          { key: 'talk', label: '🗣️ Tergov so‘rovi' },
          { key: 'walk', label: '🚶 Qidiruv qadami' },
          { key: 'sit', label: '🪑 Stulda o‘tirish' },
          { key: 'scared', label: '😨 Xavotir' },
        ]
      : [
          'student_guy',
          'student_girl',
          'student_girl_2',
          'student_girl_3',
          'roommates',
        ].includes(this.activeCharType)
      ? [
          { key: 'stand', label: '🧍 Tik turish' },
          { key: 'walk', label: '🚶 Talaba qadami' },
          { key: 'study', label: '📖 Daftar / O‘qish' },
          { key: 'think', label: '🤔 O‘ylanish' },
          { key: 'wave', label: '👋 Salom berish' },
          { key: 'sit', label: '🪑 Partada o‘tirish' },
        ]
      : [
          { key: 'stand', label: '🛡️ Turish' },
          { key: 'attack', label: '⚔️ Zarba' },
          { key: 'defense', label: '🛡️ Qalqon' },
          { key: 'walk', label: '🚶 Qadam' },
          { key: 'run', label: '🏃 Yugurish' },
          { key: 'jump', label: '🦘 Sakrash' },
          { key: 'wave', label: '👋 Salom' },
          { key: 'victory', label: '🏆 G‘alaba' },
          { key: 'bow', label: '🙇 Ta’zim' },
        ];

    presets.forEach(({ key, label }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-preset-sm';
      btn.style.cssText = 'padding: 5px 6px; font-size: 0.74rem; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #fff; cursor: pointer; text-align: center; transition: all 0.15s;';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        this.stopMotionCycle();
        const pool = getCharacterPresetPoses(this.activeCharType);
        const target = (pool as any)[key] || (pool as any).stand;
        this.setAngles(target as any);
        this.setModeBadge('SOZLANGAN', '#6366f1');
        this.callbacks.onPoseChange?.(this.currentAngles);
      });
      container.appendChild(btn);
    });
  }

  private renderSliders(): void {
    const listEl = this.container.querySelector('#poseSlidersList') as HTMLElement;
    if (!listEl) return;
    listEl.innerHTML = '';

    const joints = this.getActiveJoints();

    joints.forEach(({ key, label, min, max }) => {
      const row = document.createElement('div');
      row.className = 'slider-row';
      row.style.cssText = 'display: grid; grid-template-columns: 125px 1fr 42px; align-items: center; gap: 8px; font-size: 0.78rem;';
      row.innerHTML = `
        <span style="color: #cbd5e1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${label}">${label}</span>
        <input type="range" min="${min}" max="${max}" value="0" data-joint="${key}" style="accent-color: #6366f1; cursor: pointer; width: 100%;">
        <span class="val" id="val_${key}" style="text-align: right; color: #a5b4fc; font-variant-numeric: tabular-nums; font-weight: 600;">0°</span>
      `;
      listEl.appendChild(row);

      const input = row.querySelector('input') as HTMLInputElement;
      const valLabel = row.querySelector(`#val_${key}`) as HTMLElement;
      this.sliderInputs[key] = input;
      this.valueLabels[key] = valLabel;
      if (this.currentAngles[key] === undefined) {
        this.currentAngles[key] = 0;
      }

      input.addEventListener('input', () => {
        this.stopMotionCycle();
        const angle = Number(input.value);
        this.currentAngles[key] = angle;
        valLabel.textContent = `${angle}°`;
        this.setModeBadge('QO‘LDA', '#f59e0b');
        this.callbacks.onJointChange?.(key, angle);
        this.callbacks.onPoseChange?.(this.currentAngles);
      });
    });
  }

  public setAngles(angles: Record<string, number | undefined>): void {
    const joints = this.getActiveJoints();
    joints.forEach(({ key }) => {
      if (angles[key] !== undefined && angles[key] !== null) {
        const val = Math.round(Number(angles[key]));
        this.currentAngles[key] = val;
        if (this.sliderInputs[key] && document.activeElement !== this.sliderInputs[key]) {
          this.sliderInputs[key].value = String(val);
        }
        if (this.valueLabels[key]) {
          this.valueLabels[key].textContent = `${val}°`;
        }
      }
    });
  }

  public syncSliders(state: SceneState | Record<string, number>): void {
    this.setAngles(state as any);
  }

  public setModeBadge(text: string, color: string): void {
    if (this.modeBadge) {
      this.modeBadge.textContent = text;
      this.modeBadge.style.color = color;
    }
  }

  public copyCurrentPose(): string {
    const cleanPose: Record<string, number> = {};
    const joints = this.getActiveJoints();
    joints.forEach(({ key }) => {
      cleanPose[key] = Math.round(this.currentAngles[key] || 0);
    });
    const jsonStr = JSON.stringify(cleanPose, null, 2);
    try {
      navigator.clipboard?.writeText(jsonStr);
    } catch {
      console.warn('Clipboard write failed.');
    }
    this.callbacks.onCopyPose?.(jsonStr);
    return jsonStr;
  }
}
