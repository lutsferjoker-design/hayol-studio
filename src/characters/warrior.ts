import { CharacterConfig, DrawContext } from '../core/types';
import { getSampleHeroMarkup, HERO_PRESET_POSES, applyHeroPose } from './sampleRiggedCharacter';

export function drawWarriorCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `wr_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;
  const markup = getSampleHeroMarkup(idPrefix, 0, 0);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'warrior',
    'class': 'rigged-warrior-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = HERO_PRESET_POSES[poseName] || HERO_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applyHeroPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
