// ============================================================================
// ANTWERP HEIST BACKGROUNDS — COMPLETE CATALOG & MOUNT HELPERS
// 12 Authentic Historical Scenes + 1 Dark Prop Insert Scene
// ============================================================================

export * from './detectiveOffice';
export * from './antwerpStreet';
export * from './leonardoOffice';
export * from './vaultCorridor';
export * from './vaultDoor';
export * from './vaultInsideNight';
export * from './gangHideout';
export * from './forestRoad';
export * from './policeLab';
export * from './vaultMondayEmpty';
export * from './courtroom';
export * from './nightRoad';
export * from './plainDark';

import { detectiveOffice } from './detectiveOffice';
import { antwerpStreet } from './antwerpStreet';
import { leonardoOffice } from './leonardoOffice';
import { vaultCorridor } from './vaultCorridor';
import { vaultDoor } from './vaultDoor';
import { vaultInsideNight } from './vaultInsideNight';
import { gangHideout } from './gangHideout';
import { forestRoad } from './forestRoad';
import { policeLab } from './policeLab';
import { vaultMondayEmpty } from './vaultMondayEmpty';
import { courtroom } from './courtroom';
import { nightRoad } from './nightRoad';
import { plainDark } from './plainDark';
import { BackgroundDefinition } from '../watts/wattsBackgrounds';
import { DrawContext } from '../../core/types';

export const ANTWERP_BACKGROUNDS: Record<string, BackgroundDefinition> = {
  detective_office: detectiveOffice,
  antwerp_street: antwerpStreet,
  leonardo_office: leonardoOffice,
  vault_corridor: vaultCorridor,
  vault_door: vaultDoor,
  vault_inside_night: vaultInsideNight,
  gang_hideout: gangHideout,
  forest_road: forestRoad,
  police_lab: policeLab,
  vault_monday_empty: vaultMondayEmpty,
  courtroom: courtroom,
  night_road: nightRoad,
  plain_dark: plainDark,
};

/**
 * Mount Antwerp background into an SVG parent with live animated updates.
 */
export function mountAntwerpBackground(def: BackgroundDefinition, parent: Element) {
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('data-bg', def.id);
  group.innerHTML = def.render(0);
  parent.appendChild(group);

  return {
    group,
    update: (t: number) => {
      group.innerHTML = def.render(t);
    },
    remove: () => group.remove(),
  };
}

/**
 * Draw Antwerp background into DrawContext with optional responsive scaling.
 */
export function drawAntwerpBackground(
  def: BackgroundDefinition,
  ctx: DrawContext,
  width: number,
  height: number
) {
  const root = ctx.svg.group();
  root.addClass('live-css-sway');
  root.attr({
    'data-bg': def.id,
    'aria-label': `bg-${def.id}`,
    'class': 'live-css-sway',
  });
  if (width && height && (width !== 1280 || height !== 720)) {
    root.attr('transform', `scale(${width / 1280}, ${height / 720})`);
  }
  (root as any).svg(def.render(0));
  return root;
}
