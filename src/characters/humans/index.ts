// ============================================================================
// HUMANS — Oddiy inson personajlar
// Yangi personaj qo'shganda: shu yerga export qo'shing + characterRegistry.ts ga import
// ============================================================================
export * from '../civilian';
export * from '../doctor';
export * from '../chef';
export * from '../soldier';
export * from '../taxiDriver';
export * from '../schoolboy';
export * from '../schoolgirl';
export * from '../streetMusician';
export * from '../mountaineer';
export * from '../grandma';
export * from '../grandpa';
export {
  drawStudentGirlCharacter,
  getStudentGirlMarkup,
  applyStudentGirlPose,
  applyStudentGirlPoseToDom,
  STUDENT_GIRL_PRESET_POSES,
} from '../studentGirl';
export {
  drawStudentGirl2Character,
  getStudentGirl2Markup,
  applyStudentGirl2Pose,
  applyStudentGirl2PoseToDom,
  STUDENT_GIRL_2_PRESET_POSES,
} from '../studentGirl2';
export {
  drawStudentGirl3Character,
  getStudentGirl3Markup,
  applyStudentGirl3Pose,
  applyStudentGirl3PoseToDom,
  STUDENT_GIRL_3_PRESET_POSES,
} from '../studentGirl3';
export {
  drawStudentGuyCharacter,
  getStudentGuyMarkup,
  applyStudentGuyPose,
  applyStudentGuyPoseToDom,
  STUDENT_GUY_PRESET_POSES,
} from '../studentGuy';
export {
  drawRoommatesCharacter,
  getRoommatesMarkup,
  applyRoommatesPose,
  applyRoommatesPoseToDom,
  ROOMMATES_PRESET_POSES,
} from '../roommates';
