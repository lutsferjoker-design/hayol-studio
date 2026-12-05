// ============================================================================
// SHIFOKOR (DOCTOR) — UNIVERSAL PARAMETRIC RIG PERSONAJI (AYOL)
// Universal modelning ayol qahramon (Female) namunasini to'liq namoyish etadi:
// Elegant soch turmagi, tabassum, kostyum-yubka, krossovkalar va stetoskop/trubka.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import {
  UniversalCharacterConfig,
  CHARACTER_PRESETS,
  getUniversalCharacterMarkup,
  applyUniversalPose,
} from './universalCharacter';

export function drawDoctorCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `doc_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const charConfig: UniversalCharacterConfig = {
    ...CHARACTER_PRESETS.doctor,
    idPrefix,
  };
  const markup = getUniversalCharacterMarkup(charConfig);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'doctor',
    'class': 'rigged-doctor-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const pose = (config as any).rigPose || {};
  applyUniversalPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
