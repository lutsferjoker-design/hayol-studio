import { CharacterConfig, DrawContext } from '../core/types';

export function drawDragonCharacter(ctx: DrawContext, config: CharacterConfig) {
  const dragon = ctx.svg.group().attr({ 'aria-label': 'storybook-dragon' });
  dragon.transform({
    translate: [config.x, config.y],
    rotate: config.rotation,
    scale: config.scale * (config.flipX ? -1 : 1),
  });

  const ink = config.strokeColor || ctx.style.strokeColor || '#1d1722';
  const body = config.fillColor || '#548b62';
  const wing = '#a9514d';
  const stroke = { color: ink, width: 5, linejoin: 'round' as const, linecap: 'round' as const };

  dragon.path('M-42 3 C-78-9-103-27-126-61 C-111-16-94 8-67 19 C-93 32-117 36-145 29 C-110 51-74 42-42 24')
    .fill(body).stroke(stroke);
  dragon.path('M-40-3 C-70-35-104-89-90-124 C-57-104-36-83-15-47 C2-94 22-117 56-126 C52-82 38-51 19-24')
    .fill(wing).stroke(stroke);
  dragon.path('M-25 3 C-2-18 22-22 45-10 C59-2 67 7 79 11 C53 33 21 34-13 23Z')
    .fill(body).stroke(stroke);
  dragon.path('M41-11 C56-31 71-48 94-48 C108-47 118-39 126-26 L151-21 Q157-11 143-6 L120-4 Q104 12 83 10 L68 5Z')
    .fill(body).stroke(stroke);
  dragon.path('M75-43 L67-63 L88-49 M101-45 L103-65 L116-43')
    .fill('#e6bd70').stroke(stroke);
  dragon.path('M-4 13 C-26 25-34 39-38 49 L-15 46 L2 24 M36 15 C42 29 50 36 66 39 L57 20')
    .fill(body).stroke(stroke);
  dragon.path('M-15-42 C-1-69 12-88 31-101 C29-73 23-53 13-34 M-56-17 C-41-35-25-45-9-50')
    .fill('none').stroke({ color: '#e8c37c', width: 5, linecap: 'round' as const });
  dragon.path('M111-31 Q124-36 132-28').fill('none').stroke({ color: '#f4df9d', width: 3, linecap: 'round' as const });
  dragon.ellipse(6, 8).center(111, -33).fill('#fff1b0').stroke({ color: ink, width: 2 });
  dragon.circle(3).center(112, -33).fill(ink);
  dragon.path('M137-13 Q145-10 149-14').fill('none').stroke({ color: ink, width: 2 });
  return dragon;
}
