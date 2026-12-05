import { drawSword, drawSpear, drawShield } from './weapons';
import { drawCrown } from './crown';
import { drawFlask, drawTestTube, drawTable } from './scienceProps';
import { drawRock, drawTree, drawBook, drawChair } from './environmentProps';
import { drawHorse } from './horse';
import { drawCastle, drawMountain, drawCloud, drawBush, drawGrass } from './environmentAssets';
import { ANTWERP_PROPS } from './antwerpProps';
import {
  drawWolf,
  drawBear,
  drawLion,
  drawTiger,
  drawFox,
  drawDog,
  drawCat,
  drawEagle,
  drawOwl,
  drawSnake,
  drawBull,
  drawSheep,
  drawDove,
  drawShark,
} from './animalAssets';
import { DrawContext, Point2D } from '../core/types';

export interface PropItem {
  id: string;
  name: string;
  category: 'hand' | 'head' | 'scene';
  render: (ctx: DrawContext, pos: Point2D | { x: number; y: number }, options?: any) => void;
}

export const PROP_REGISTRY: Record<string, PropItem> = {
  sword: {
    id: 'sword',
    name: 'Sword',
    category: 'hand',
    render: (ctx, pos, options) => drawSword(ctx, pos as Point2D, options?.angle ?? -45, options?.scale ?? 1),
  },
  spear: {
    id: 'spear',
    name: 'Spear',
    category: 'hand',
    render: (ctx, pos, options) => drawSpear(ctx, pos as Point2D, options?.angle ?? 0, options?.scale ?? 1),
  },
  shield: {
    id: 'shield',
    name: 'Shield',
    category: 'hand',
    render: (ctx, pos, options) => drawShield(ctx, pos as Point2D, options?.angle ?? 0, options?.scale ?? 1),
  },
  crown: {
    id: 'crown',
    name: 'Crown',
    category: 'head',
    render: (ctx, pos, options) => drawCrown(ctx, pos as Point2D, options?.headRadius ?? 22, options?.scale ?? 1),
  },
  balloon: {
    id: 'balloon',
    name: 'Red Balloon',
    category: 'hand',
    render: (ctx, pos, options) => {
      const { svg } = ctx;
      const g = svg.group();
      const p = `bal_${Math.random().toString(36).substring(2, 6)}_`;
      const x = pos.x;
      const y = pos.y;
      // Balloon body (glossy red)
      g.ellipse(26, 32).cx(x).cy(y - 65).fill('#ef4444').stroke({ color: '#b91c1c', width: 2 });
      // Specular shine
      g.ellipse(7, 14).cx(x - 8).cy(y - 74).fill('#ffffff').opacity(0.65);
      // Knot
      g.polygon([[x - 3, y - 33], [x + 3, y - 33], [x, y - 30]]).fill('#b91c1c');
      // Thin string reaching hand
      g.path(`M ${x} ${y - 30} Q ${x + 8} ${y - 15} ${x} ${y}`).fill('none').stroke({ color: '#cbd5e1', width: 1.5 });
    },
  },
  shar: {
    id: 'shar',
    name: 'Shar',
    category: 'hand',
    render: (ctx, pos, options) => PROP_REGISTRY.balloon.render(ctx, pos, options),
  },
  flask: {
    id: 'flask',
    name: 'Chemical Flask',
    category: 'hand',
    render: (ctx, pos, options) => drawFlask(ctx, pos as Point2D, options?.color ?? '#10b981', options?.scale ?? 1),
  },
  testTube: {
    id: 'testTube',
    name: 'Test Tube',
    category: 'hand',
    render: (ctx, pos, options) => drawTestTube(ctx, pos as Point2D, options?.color ?? '#ec4899', options?.scale ?? 1),
  },
  table: {
    id: 'table',
    name: 'Laboratory Table',
    category: 'scene',
    render: (ctx, pos, options) => drawTable(ctx, pos.x, pos.y, options?.width ?? 320, options?.height ?? 90),
  },
  chair: {
    id: 'chair',
    name: 'Chair',
    category: 'scene',
    render: (ctx, pos, options) => drawChair(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  rock: {
    id: 'rock',
    name: 'Rock / Boulder',
    category: 'scene',
    render: (ctx, pos, options) => drawRock(ctx, pos.x, pos.y, options?.width ?? 140, options?.height ?? 70),
  },
  smallRock: {
    id: 'smallRock',
    name: 'Small Rock',
    category: 'scene',
    render: (ctx, pos, options) => drawRock(ctx, pos.x, pos.y,
      80 * (options?.scale ?? 1),
      45 * (options?.scale ?? 1)),
  },
  mediumRock: {
    id: 'mediumRock',
    name: 'Medium Rock',
    category: 'scene',
    render: (ctx, pos, options) => drawRock(ctx, pos.x, pos.y,
      120 * (options?.scale ?? 1),
      65 * (options?.scale ?? 1)),
  },
  largeRock: {
    id: 'largeRock',
    name: 'Large Rock',
    category: 'scene',
    render: (ctx, pos, options) => drawRock(ctx, pos.x, pos.y,
      200 * (options?.scale ?? 1),
      110 * (options?.scale ?? 1)),
  },
  tree: {
    id: 'tree',
    name: 'Tree',
    category: 'scene',
    render: (ctx, pos, options) => drawTree(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  book: {
    id: 'book',
    name: 'Book',
    category: 'hand',
    render: (ctx, pos, options) => drawBook(ctx, pos as Point2D, options?.scale ?? 1),
  },
  horse: {
    id: 'horse',
    name: 'Cartoon Horse',
    category: 'scene',
    render: (ctx, pos, options) => drawHorse(ctx, pos.x, pos.y, options?.scale ?? 1, options?.color, options?.maneColor),
  },
  castle: {
    id: 'castle',
    name: 'Castle',
    category: 'scene',
    render: (ctx, pos, options) => drawCastle(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  mountain: {
    id: 'mountain',
    name: 'Mountain',
    category: 'scene',
    render: (ctx, pos, options) => drawMountain(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  cloud: {
    id: 'cloud',
    name: 'Cloud',
    category: 'scene',
    render: (ctx, pos, options) => drawCloud(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  bush: {
    id: 'bush',
    name: 'Bush',
    category: 'scene',
    render: (ctx, pos, options) => drawBush(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  grass: {
    id: 'grass',
    name: 'Grass',
    category: 'scene',
    render: (ctx, pos, options) => drawGrass(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  // ── Animals Collection ──
  wolf: {
    id: 'wolf',
    name: 'Yovvoyi Bo‘ri',
    category: 'scene',
    render: (ctx, pos, options) => drawWolf(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  bear: {
    id: 'bear',
    name: 'Qo‘ng‘ir Ayiq',
    category: 'scene',
    render: (ctx, pos, options) => drawBear(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  lion: {
    id: 'lion',
    name: 'Shohona Arslon',
    category: 'scene',
    render: (ctx, pos, options) => drawLion(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  tiger: {
    id: 'tiger',
    name: 'Yo‘lbars',
    category: 'scene',
    render: (ctx, pos, options) => drawTiger(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  fox: {
    id: 'fox',
    name: 'Ayyor Tulki',
    category: 'scene',
    render: (ctx, pos, options) => drawFox(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  dog: {
    id: 'dog',
    name: 'Vafodor It',
    category: 'scene',
    render: (ctx, pos, options) => drawDog(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  cat: {
    id: 'cat',
    name: 'Yumron Mushuk',
    category: 'scene',
    render: (ctx, pos, options) => drawCat(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  eagle: {
    id: 'eagle',
    name: 'Qoya Burguti',
    category: 'scene',
    render: (ctx, pos, options) => drawEagle(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  owl: {
    id: 'owl',
    name: 'Donishmand Boyo‘g‘li',
    category: 'scene',
    render: (ctx, pos, options) => drawOwl(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  snake: {
    id: 'snake',
    name: 'Zaharli Kobra',
    category: 'scene',
    render: (ctx, pos, options) => drawSnake(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  bull: {
    id: 'bull',
    name: 'Baquvvat Buqa',
    category: 'scene',
    render: (ctx, pos, options) => drawBull(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  sheep: {
    id: 'sheep',
    name: 'Momiq Qo‘zichoq',
    category: 'scene',
    render: (ctx, pos, options) => drawSheep(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  dove: {
    id: 'dove',
    name: 'Tinchlik Kabutari',
    category: 'scene',
    render: (ctx, pos, options) => drawDove(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  shark: {
    id: 'shark',
    name: 'Yirtqich Akula',
    category: 'scene',
    render: (ctx, pos, options) => drawShark(ctx, pos.x, pos.y, options?.scale ?? 1),
  },
  ...ANTWERP_PROPS,
};

export function getProp(id?: string): PropItem | undefined {
  if (!id) return undefined;
  return PROP_REGISTRY[id];
}
