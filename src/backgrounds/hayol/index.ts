// ============================================================================
// HAYOL STUDIO — 22 TA JONLI SAHNA VA 2 TA PERSONAJ INTEGRATSIYASI
// ============================================================================

import { DrawContext, CharacterConfig } from '../../core/types';

export * from './bazaar';
export * from './bus-stops';
export * from './crime-action';
export * from './fantasy-characters';
export * from './forests';
export * from './new-scenes';
export * from './scenes';
export * from './tree-mysteries';
export * from './catalog';

import { bazaar } from './bazaar';
import { cityBusStop, rainyBusStop, villageBusStop } from './bus-stops';
import {
  crimeAlley,
  crimeCourtyard,
  crimeForestRoad,
  zombieCity,
  zombieWarehouse,
} from './crime-action';
import { centaur, orc } from './fantasy-characters';
import { sunlitForest, moonlitForest } from './forests';
import { desert, rainyStreet, autumnLake, observatory } from './new-scenes';
import {
  drawSpringGardenBg,
  drawMoonHarborBg,
  drawOldLibraryBg,
  drawCrystalCaveBg,
} from './scenes';
import { bodyUnderOak, bodyUnderPine } from './tree-mysteries';

/**
 * 22 ta Hayol sahnasini DrawContext ichiga xavfsiz va to'liq jonli tarzda chizish.
 * SVG ichidagi barcha <defs>, gradientlar, jonli animatsiyalar (SMIL animate/animateTransform)
 * to'g'ridan-to'g'ri guruh ichiga o'rnatiladi.
 */
export function drawHayolBackground(
  svgFn: () => string,
  ctx: DrawContext,
  width: number,
  height: number,
  bgId: string
) {
  const root = ctx.svg.group();
  root.addClass('live-css-sway');
  root.attr({
    'data-bg': bgId,
    'aria-label': `bg-${bgId}`,
    'class': 'live-css-sway',
  });

  if (width && height && (width !== 1280 || height !== 720)) {
    root.attr('transform', `scale(${width / 1280}, ${height / 720})`);
  }

  const rawSvg = svgFn();
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const svgEl = doc.documentElement;
  for (const child of Array.from(svgEl.childNodes)) {
    root.node.appendChild(document.importNode(child, true));
  }
  return root;
}

/**
 * 22 ta Hayol sahnasi ro'yxati va ularning renderer funksiyalari
 */
export const HAYOL_SCENE_RENDERERS: Record<string, () => string> = {
  city_bus_stop: cityBusStop,
  rainy_bus_stop: rainyBusStop,
  village_bus_stop: villageBusStop,
  body_under_oak: bodyUnderOak,
  body_under_pine: bodyUnderPine,
  zombie_city: zombieCity,
  zombie_warehouse: zombieWarehouse,
  crime_alley: crimeAlley,
  crime_courtyard: crimeCourtyard,
  crime_forest_road: crimeForestRoad,
  sunlit_forest: sunlitForest,
  moonlit_forest: moonlitForest,
  desert_railway: desert,
  rainy_old_street: rainyStreet,
  autumn_lake: autumnLake,
  space_observatory: observatory,
  uzbek_bazaar_day: () => bazaar(false),
  uzbek_bazaar_evening: () => bazaar(true),
  spring_garden: () => drawSpringGardenBg(null, 1280, 720),
  moon_harbor: () => drawMoonHarborBg(null, 1280, 720),
  old_library: () => drawOldLibraryBg(null, 1280, 720),
  crystal_cave: () => drawCrystalCaveBg(null, 1280, 720),
};

/**
 * Ork jangchisini (orc_warrior) sahnaga personaj sifatida chizish (shaffof fon bilan)
 */
export function drawOrcWarriorCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const rawId = config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7);
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const x = config.x ?? 640;
  const y = config.y ?? 420;

  // Personaj SVG ni olish va orqa fon to'sig'ini olib tashlash
  let rawSvg = orc();
  rawSvg = rawSvg.replace(/<g data-backdrop="true">[\s\S]*?<\/g>/, '');

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'orc_warrior',
    'class': 'animated-orc-character',
    'transform': `translate(${x}, ${y}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const svgEl = doc.documentElement;

  // Ork markazi 640, 360 atrofida joylashgani uchun uni (0, 0) koordinataga moslashtiruvchi ichki guruh
  const innerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  innerGroup.setAttribute('transform', 'translate(-640, -380)');

  for (const child of Array.from(svgEl.childNodes)) {
    innerGroup.appendChild(document.importNode(child, true));
  }
  containerGroup.node.appendChild(innerGroup);

  return containerGroup;
}

/**
 * Kentavr qo'riqchisini (centaur_guardian) sahnaga personaj sifatida chizish (shaffof fon bilan)
 */
export function drawCentaurGuardianCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const rawId = config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7);
  const scale = (config.scale || 1.0) * 0.95;
  const flip = config.flipX ? -1 : 1;
  const x = config.x ?? 640;
  const y = config.y ?? 420;

  let rawSvg = centaur();
  rawSvg = rawSvg.replace(/<g data-backdrop="true">[\s\S]*?<\/g>/, '');

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'centaur_guardian',
    'class': 'animated-centaur-guardian-character',
    'transform': `translate(${x}, ${y}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const svgEl = doc.documentElement;

  const innerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  innerGroup.setAttribute('transform', 'translate(-640, -380)');

  for (const child of Array.from(svgEl.childNodes)) {
    innerGroup.appendChild(document.importNode(child, true));
  }
  containerGroup.node.appendChild(innerGroup);

  return containerGroup;
}

