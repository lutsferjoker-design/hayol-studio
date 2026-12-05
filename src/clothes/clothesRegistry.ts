import { drawShirt, drawPants } from './shirt';
import { drawBoots, drawCape } from './boots';
import { drawKingRobe, drawArmor } from './kingRobe';
import { drawHelmet, drawLabCoat } from './helmet';
import { DrawContext, SkeletonJoints } from '../core/types';

export interface ClothingItem {
  id: string;
  name: string;
  render: (ctx: DrawContext, joints: SkeletonJoints, headRadius: number) => void;
}

export const CLOTHES_REGISTRY: Record<string, ClothingItem> = {
  none: {
    id: 'none',
    name: 'None',
    render: () => {},
  },
  shirt: {
    id: 'shirt',
    name: 'Shirt & Pants',
    render: (ctx, joints) => {
      drawPants(ctx, joints);
      drawShirt(ctx, joints);
    },
  },
  boots: {
    id: 'boots',
    name: 'Boots',
    render: (ctx, joints) => drawBoots(ctx, joints),
  },
  cape: {
    id: 'cape',
    name: 'Cape',
    render: (ctx, joints) => drawCape(ctx, joints),
  },
  kingRobe: {
    id: 'kingRobe',
    name: 'Royal King Robe & Cape',
    render: (ctx, joints) => {
      drawCape(ctx, joints, '#dc2626');
      drawKingRobe(ctx, joints, '#7e22ce', '#fef08a');
    },
  },
  armor: {
    id: 'armor',
    name: 'Warrior Armor & Boots',
    render: (ctx, joints) => {
      drawPants(ctx, joints, '#334155');
      drawBoots(ctx, joints, '#475569');
      drawArmor(ctx, joints);
    },
  },
  helmet: {
    id: 'helmet',
    name: 'Knight Helmet',
    render: (ctx, joints, headRadius) => drawHelmet(ctx, joints, headRadius),
  },
  labCoat: {
    id: 'labCoat',
    name: 'Scientist Lab Coat',
    render: (ctx, joints) => {
      drawPants(ctx, joints, '#1e293b');
      drawLabCoat(ctx, joints);
    },
  },
};

export function getClothing(id?: string): ClothingItem | undefined {
  if (!id) return undefined;
  return CLOTHES_REGISTRY[id];
}
