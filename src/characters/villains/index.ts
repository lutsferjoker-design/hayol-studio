// ============================================================================
// VILLAINS — Yovuz va dahshatli personajlar
// NOT: pennywise/joker har biri o'z "PIVOTS" va "Joint" ni export qiladi,
//      shuning uchun ular named export bilan chiqariladi (to'qnashuv oldini olish).
// ============================================================================
export * from '../zombie';
export * from '../toxicZombie';
export * from '../frostZombie';
export * from '../goblin';
export * from '../vampire';
export * from '../mummy';
export * from '../skeletonChar';
export * from '../deadElder';

// Named export — to'qnashuv oldini olish uchun
export {
  PENNYWISE_PRESET_POSES,
  getPennywiseMarkup,
  applyPennywisePose,
  drawPennywiseCharacter,
} from '../pennywise';

export {
  JOKER_PRESET_POSES,
  getJokerMarkup,
  applyJokerPose,
  drawJokerCharacter,
} from '../joker';
