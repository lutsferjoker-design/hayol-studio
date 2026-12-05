// ============================================================================
// INVESTIGATION CAST (TERGOV VA SUD PERSONAJLARI)
// Detailed stylized character rigs for investigation storylines & Antwerp Heist
// ============================================================================

export * from './catalog';
export * from './render';
export * from './antwerpDetails';
export * from './antwerpFace';
export * from './antwerpRender';

import { createInvestigationRenderer } from './render';
import { DrawContext, CharacterConfig } from '../../core/types';
import { isAntwerp, antwerpMarkup } from './antwerpRender';

export const drawInvestigationDetective = createInvestigationRenderer('detective');
export const drawInvestigationPoliceChief = createInvestigationRenderer('policeChief');
export const drawInvestigationFbiAgent = createInvestigationRenderer('fbiAgent');
export const drawInvestigationDnaExpert = createInvestigationRenderer('dnaExpert');
export const drawInvestigationPoliceOfficer = createInvestigationRenderer('policeOfficer');
export const drawInvestigationSuspect = createInvestigationRenderer('suspect');
export const drawInvestigationSuspectCourt = createInvestigationRenderer('suspectCourt');
export const drawInvestigationJudge = createInvestigationRenderer('judge');
export const drawInvestigationRoommateOne = createInvestigationRenderer('roommateOne');
export const drawInvestigationRoommateTwo = createInvestigationRenderer('roommateTwo');

// Antwerp Heist Rigs (100% Articulated FK Rigs matching studio hierarchy & Lip-Sync)
export const drawInvestigationBob = createInvestigationRenderer('bob');
export const drawInvestigationLeonardo = createInvestigationRenderer('leonardo');
export const drawInvestigationLeonardoCourt = createInvestigationRenderer('leonardoCourt');
export const drawInvestigationElectronicsExpert = createInvestigationRenderer('electronicsExpert');
export const drawInvestigationLocksmith = createInvestigationRenderer('locksmith');
export const drawInvestigationLookout = createInvestigationRenderer('lookout');
export const drawInvestigationMonster = createInvestigationRenderer('monster');
export const drawInvestigationForestOwner = createInvestigationRenderer('forestOwner');

function drawAntwerpCharacterWrapper(ctx: DrawContext, config: CharacterConfig, type: string) {
  const root = ctx.svg.group();
  const rawScale = Number.isFinite(config.scale) && config.scale! > 0 ? config.scale! : 1.0;
  // Standard studio size normalization: 1.95x matches ~400px height
  const scale = rawScale * 1.95;
  // Reset inner offset so antwerpMarkup does not double-translate coordinates off-screen:
  const markup = antwerpMarkup({ ...config, x: 0, y: 0, rotation: 0, flipX: false, type, scale: 1 });

  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
    for (const child of Array.from(doc.documentElement.childNodes)) {
      root.node.appendChild(document.importNode(child, true));
    }
  } else {
    (root as any).svg(markup);
  }

  root.attr({
    transform: `translate(${config.x || 0}, ${config.y || 0}) scale(${config.flipX ? -scale : scale}, ${scale}) rotate(${config.rotation || 0})`,
    'data-character-id': config.id || type,
    class: `antwerp-character character-${type}`,
  });
  return root;
}
