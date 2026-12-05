// ============================================================================
// FAMOUS — Taniqli va rol-personajlar
// NOT: sherlock o'z "PIVOTS" va "Joint" ni export qiladi,
//      named export bilan to'qnashuv oldini olinadi.
// ============================================================================
export * from '../trump';
export * from '../king';
export * from '../noirDetective';
export * from '../policeOfficer';
export * from '../daydi';
export * from '../scientist';
export * from '../cyborg';

// Named export — to'qnashuv oldini olish uchun
export {
  SHERLOCK_PRESET_POSES,
  getSherlockMarkup,
  applySherlockPose,
  drawSherlockCharacter,
} from '../sherlock';
