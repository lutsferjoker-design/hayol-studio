// ============================================================================
// QAROQCHI (PIRATE CAPTAIN) — UNIVERSAL SKELETAL RIG PERSONAJI
// ChatGPT universal arxetip bazasida yaratilgan:
// Uchburchak qaroqchi shlyapasi (Jolly Roger skull emblemasi bilan),
// Teri ko'z bog'lagichi (Eye-patch), Oltin tish va soqol,
// Qizil kapitan kamzuli (Coat), Oltin kamar va bog'ich (Sash),
// Qaroqchilar qilichi (Cutlass) va etigi.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState, applyHeroPose } from './sampleRiggedCharacter';
import {
  UniversalCharacterConfig,
  getUniversalCharacterMarkup,
  applyUniversalPose,
} from './universalCharacter';

/**
 * Qaroqchi personajining universal konfiguratsiyasi
 */
export const PIRATE_DEFAULT_CONFIG: Omit<UniversalCharacterConfig, 'idPrefix'> = {
  gender: 'male',
  skinColor: '#C88E6A',       // Quyoshda qoraygan dengizchi terisi
  hairStyle: 'curly',         // Jingalak to'q sochlar
  hairColor: '#241B18',
  eyeType: 'serious',         // Qat'iy qaroqchi nigohi
  mouthType: 'teeth',         // Oltin tishli qaroqchi tabassumi
  topType: 'coat',            // Qizil-binafsha kapitan kamzuli
  topColor: '#7F1D1D',
  bottomType: 'pants',        // To'q dengizchi shimi
  bottomColor: '#1E293B',
  shoesType: 'boots',         // Qaytarma baland charm etik
  shoesColor: '#3B2314',
  hasCape: false,
  capeColor: '#991B1B',
  propR: 'sword',             // O'ng qo'lda egri qilich (Cutlass)
  propL: 'none',              // Chap qo'lda (yoki xohishga ko'ra qurol)
  hatType: 'pirate_tricorne', // Boshida qaroqchilar shlyapasi
  eyePatch: true,             // Ko'zida qora bog'lagich
  earring: true,              // Qulog'ida oltin halqa
  beardType: 'pirate_beard',  // O'rilgan qaroqchi soqoli
};

/**
 * Qaroqchi uchun maxsus dinamik pozalar to'plami
 */
export const PIRATE_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Kapitan turishi (Pirate Stand)
  stand: {
    hx: 0, hy: 0, torso: -2, head: 2, cape: 0,
    armL: 25, forearmL: -40,
    armR: -30, forearmR: -45, sword: 65,
    legL: 10, shinL: 6,
    legR: -10, shinR: 6,
    mouth: 3,
  },

  // 2. Qilich bilan hujum / Zarba (Cutlass Slash)
  slash: {
    hx: 45, hy: -10, torso: 18, head: -12, cape: -20,
    armL: 45, forearmL: -25,
    armR: -45, forearmR: 20, sword: 115,
    legL: 35, shinL: 20,
    legR: -45, shinR: 45,
    mouth: 8,
  },

  // 3. Olg'a buyrug'i / Hujumga chorlash (Charge / Ahoy!)
  charge: {
    hx: 30, hy: -5, torso: 12, head: 5, cape: -15,
    armL: -60, forearmL: -30,
    armR: -90, forearmR: -20, sword: 135,
    legL: -25, shinL: 15,
    legR: 30, shinR: 25,
    mouth: 10,
  },

  // 4. "Yo-ho-ho!" — Qah-qaha otish (Hearty Pirate Laugh)
  laugh: {
    hx: 0, hy: 0, torso: -10, head: 16, cape: 5,
    armL: 35, forearmL: -60,
    armR: 35, forearmR: -60, sword: 40,
    legL: 14, shinL: 10,
    legR: -14, shinR: 10,
    mouth: 12,
  },

  // 5. Uzoqqa qarab yer qidirish (Lookout / "Yer ko'rindi!")
  lookout: {
    hx: 15, hy: 10, torso: 8, head: -8, cape: 10,
    armL: -85, forearmL: -75,
    armR: 20, forearmR: -35, sword: 50,
    legL: 22, shinL: 18,
    legR: -25, shinR: 15,
    mouth: 2,
  },

  // 6. Dengizchi yurishi (Sailor Swagger Walk)
  walk: {
    hx: 25, hy: 0, torso: 6, head: -3, cape: 12,
    armL: -35, forearmL: 15,
    armR: 35, forearmR: -30, sword: 55,
    legL: -32, shinL: 18,
    legR: 32, shinR: 30,
    mouth: 3,
  },
};

/**
 * Qaroqchi personajini sahnaga render qilish
 */
export function drawPirateCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `pirate_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  // ChatGPT universal kodi orqali qaroqchining to'liq SVG kodini yaratamiz
  const charConfig: UniversalCharacterConfig = {
    ...PIRATE_DEFAULT_CONFIG,
    idPrefix,
  };
  const markup = getUniversalCharacterMarkup(charConfig);

  // SVG konteyner guruhini yaratamiz
  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'pirate',
    'class': 'rigged-pirate-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  // DOMParser yordamida SVG elementlarini guruhga kiritamiz
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  // Poza burchaklarini o'rnatamiz
  const poseName = config.pose || 'stand';
  const basePose = PIRATE_PRESET_POSES[poseName] || PIRATE_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyUniversalPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
