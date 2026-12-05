// ============================================================================
// CHARACTERS — Bosh export fayl
//
// ISHLATISH:
//   Registry (draw funksiyalar ro'yxati):
//     import { CHARACTER_REGISTRY } from '../characters';
//   Kategoriya bo'yicha (to'g'ridan draw funksiyalar):
//     import { drawZombieCharacter } from '../characters/villains';
//     import { drawBatmanCharacter } from '../characters/heroes';
//
// ESLATMA: Alohida *.ts fayllar bir xil nomli ichki tip export qiladi
// (Joint, PIVOTS), shuning uchun faqat registry va tur ta'riflari shu yerdan.
// ============================================================================

// Registrylar — asosiy ishlatish joyi
export * from './characterRegistry';
export * from './characterPoseRegistry';

// Asosiy tiplar (engine bilan integratsiya)
export type { CharacterRenderer } from './characterRegistry';
