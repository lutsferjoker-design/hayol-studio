// index.ts — 6 ta fon va ularni sahnaga ulash uchun yordamchi
import { BgDef, BgInstance, BgState, mk } from './core';
import { town } from './town';
import { house } from './house';
import { station } from './station';
import { lab } from './lab';
import { home } from './home';
import { court } from './court';
import { DrawContext } from '../../core/types';

export type { BgDef, BgInstance, BgState };
export { W, H } from './core';
export { town, house, station, lab, home, court };

/** Hikoya tartibida: 1-sahnadan 6-sahnagacha */
export const IDAHO_BACKGROUNDS: BgDef[] = [town, house, station, lab, home, court];

/**
 * Fonni istalgan <svg> yoki <g> ichiga qo'yadi (SVG.js bilan: mountBackground(def, draw.node)).
 * Qaytgan update(t, state) ni har kadrda chaqiring; remove() fonni olib tashlaydi.
 */
export function mountBackground(def: BgDef, parent: Element) {
  const group = mk(parent, 'g', { 'data-bg': def.id });
  const inst = def.build(group);
  inst.update(0);
  return { group, update: inst.update.bind(inst), remove: () => group.remove() };
}

/**
 * Stickman Studio DrawContext orqali fonni chizish va avtomatik jonlantirish
 */
export function drawIdahoBackground(
  def: BgDef,
  ctx: DrawContext,
  width: number,
  height: number,
  defaultState?: BgState
): { group: SVGElement; update: (t: number, state?: BgState) => void; remove: () => void } {
  const parent = ctx.svg.node as unknown as Element;
  const group = mk(parent, 'g', {
    'data-bg': def.id,
    'aria-label': `bg-${def.id}`,
  });

  if (width && height && (width !== 1280 || height !== 720)) {
    group.setAttribute('transform', `scale(${width / 1280}, ${height / 720})`);
  }

  const inst = def.build(group);
  inst.update(0, defaultState);

  // Brauzerda fon o'rnatilgan bo'lsa (DOM), avtomatik jonli ambient harakat
  if (typeof window !== 'undefined' && typeof requestAnimationFrame === 'function') {
    const startTime = performance.now();
    const animLoop = (now: number) => {
      if (!group.isConnected) return;
      const t = (now - startTime) / 1000;
      inst.update(t, defaultState);
      requestAnimationFrame(animLoop);
    };
    requestAnimationFrame(animLoop);
  }

  return {
    group,
    update: inst.update.bind(inst),
    remove: () => group.remove(),
  };
}

export const drawMoscowNightBg = (ctx: DrawContext, w: number, h: number) =>
  drawIdahoBackground(town, ctx, w, h);

export const drawRentalHouseBg = (ctx: DrawContext, w: number, h: number) =>
  drawIdahoBackground(house, ctx, w, h);

export const drawPoliceStationBg = (ctx: DrawContext, w: number, h: number) =>
  drawIdahoBackground(station, ctx, w, h);

export const drawDnaLabBg = (ctx: DrawContext, w: number, h: number) =>
  drawIdahoBackground(lab, ctx, w, h);

export const drawParentsHomeBg = (ctx: DrawContext, w: number, h: number) =>
  drawIdahoBackground(home, ctx, w, h);

export const drawCourtroomBg = (ctx: DrawContext, w: number, h: number) =>
  drawIdahoBackground(court, ctx, w, h);
